'use strict';/*teil*/

const ALLCOURSE = [
  /* ================= Lernbereich 1 ================= */
  {
    block: 0, title: 'Fehler finden', sub: 'C9 1',
    steps: [
      /*@ein*/
      { id: 'a1e1', pts: 1, ein: 1, erst: 2,
        q: 'In Andersens Märchen „Des Kaisers neue Kleider“ loben alle die prächtigen Stoffe, weil niemand als dumm gelten will. Dabei ist da gar nichts. Was zählt in der Naturwissenschaft?',
        how: 'Hör dir an, was behauptet wird, und schau dann selbst hin.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Ein leerer Kleiderständer mit einem Bügel, daneben Sprechblasen');
          s.append(sv('path', { d: 'M210 200v-150M170 200h80M210 50l-60 30h120z', fill: 'none', stroke: '#c8a060', 'stroke-width': 4, 'stroke-linejoin': 'round' }), sv('path', { d: 'M202 50a8 8 0 1 1 8 8', fill: 'none', stroke: '#c8a060', 'stroke-width': 3 }));
          const B = ['Welch feiner Stoff!', 'Die Farben!', 'Herrlich gewebt!'].map((t, i) => { const g = sv('g', { opacity: 0, style: 'transition:opacity .5s' }); g.append(sv('rect', { x: i % 2 ? 280 : 20, y: 30 + i * 50, width: 120, height: 34, rx: 10, fill: '#1b1070', stroke: '#5058b0' })); tx(g, (i % 2 ? 280 : 20) + 60, 52 + i * 50, t, 'sm'); s.append(g); return g; });
          const look = sv('rect', { x: 140, y: 70, width: 140, height: 120, rx: 8, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2, 'stroke-dasharray': '6 5', opacity: 0 }); s.append(look);
          sbtn(ctx, 'Was alle sagen', () => B.forEach((g, i) => ctx.later(() => g.setAttribute('opacity', 1), i * 300)));
          sbtn(ctx, 'Selbst hinsehen', () => { look.setAttribute('opacity', 1); ctx.cap('Auf dem Bügel hängt nichts.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'was man messen und prüfen kann', ok: 1 }, { t: 'was die meisten Leute sagen', fb: 'Alle irrten sich. Schau selbst hin.' }, { t: 'was wichtige Leute darüber sagen', fb: 'Auch Kaiser und Minister lagen falsch.' }],
          ok: 'Eine Aussage gilt in der Naturwissenschaft, wenn Versuche sie bestätigen, die jeder wiederholen kann. Wer sie aufstellt, spielt keine Rolle.' })
      },
      /*@/ein*/
      {
        id: 'a1', pts: 2, erst: 1,
        q: 'Lena will wissen, ob Puderzucker sich schneller löst als Würfelzucker. Was stimmt an ihrem Versuch nicht?',
        how: 'Tippe auf ein Glas, um seine Temperatur zu ändern.',
        scene: ctx => { const s = XBILD(ctx, 'Becherglas mit Würfelzucker in kaltem Wasser, Becherglas mit Puderzucker in warmem Wasser, je mit Thermometer', 140, 300), T = [20, 50], B = [], L = [];
          [[50, 'Würfelzucker'], [290, 'Puderzucker']].forEach(([x, n], i) => { const g = sv('g', {}); s.append(g); const d = xg(g, ''); B.push([d, x]); L.push([tx(s, x + 80, 428, '', 'sm'), n]); g.append(sv('rect', { x: x - 6, y: 170, width: 182, height: 226, fill: 'transparent' })); tap(g, () => { T[i] = T[i] === 20 ? 50 : 20; draw(); }, n); });
          const r = RND(2); let m = `<rect x="110" y="330" width="36" height="36" rx="3" fill="#eef2fb"/>`; for (let i = 0; i < 46; i++) m += `<circle cx="${(312 + r() * 82).toFixed(1)}" cy="${(290 + r() * 96).toFixed(1)}" r="1.7" fill="#eef2fb"/>`; const zk = xg(s, m); zk.style.pointerEvents = 'none';
          xg(s, XL(250, 176, 'Thermometer', 170, 188)).style.pointerEvents = 'none';
          const draw = () => { B.forEach(([d, x], i) => { d.innerHTML = XBECHER(x, 234, 170, 160, 0.7, T[i] === 20 ? '#7fb0ff' : '#ff8a80') + XTHERMO(x + 119, 186, 386, 0, 100, T[i]); L[i][0].textContent = `${L[i][1]} · ${T[i]} °C`; L[i][0].setAttribute('class', 't sm ' + (T[i] === 20 ? 'b' : 'r')); }); ctx.cap(T[0] === T[1] ? 'Jetzt unterscheidet sich nur noch die Körnung.' : ''); }; draw(); return s; },
        ui: Task.mc({ opts: [{ t: 'Sie verändert zwei Größen gleichzeitig.', ok: 1 }, { t: 'Sie nimmt zu wenig Zucker.', fb: 'Die Menge ist in beiden Gläsern gleich.' }, { t: 'Puderzucker ist kein Zucker.', fb: 'Puderzucker ist fein gemahlener Haushaltszucker.' }],
          ok: 'Löst sich der Puderzucker schneller, weiß man nicht, ob es an der Körnung oder an der Wärme liegt.' })
      },
      /*@ein*/
      { id: 'a2e1', pts: 1, ein: 1, erst: 2,
        q: 'Ein Würfel wird immer wieder geworfen. Was passiert mit dem Mittelwert der Augenzahlen, je öfter man würfelt?',
        how: 'Würfle zehnmal, dann noch öfter.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Würfel und der Mittelwert der bisherigen Würfe'), r = RND(13);
          const die = sv('g', {}); s.append(die); const m = tx(s, 300, 90, '', 'y big'), n0 = tx(s, 300, 130, '', 'sm'); s.append(sv('line', { x1: 220, y1: 160, x2: 400, y2: 160, stroke: '#5058b0' })); tx(s, 404, 164, '', 'sm');
          const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
          let sum = 0, n = 0;
          const roll = k => { let last = 1; for (let i = 0; i < k; i++) { last = 1 + Math.floor(r() * 6); sum += last; n++; } die.innerHTML = ''; die.append(sv('rect', { x: 70, y: 60, width: 80, height: 80, rx: 12, fill: '#eef2fb' })); P[last].forEach(([a, b]) => die.append(sv('circle', { cx: 110 + a * 22, cy: 100 + b * 22, r: 7, fill: '#1b1070' }))); m.textContent = 'Mittelwert ' + dn(sum / n, 2); n0.textContent = n + ' Würfe'; };
          sbtn(ctx, '10-mal würfeln', () => roll(10)); sbtn(ctx, '100-mal würfeln', () => roll(100));
          roll(1); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er nähert sich 3,5.', ok: 1 }, { t: 'Er wird immer größer.', fb: 'Würfle öfter und beobachte den Mittelwert.' }, { t: 'Er springt immer weiter wild hin und her.', fb: 'Am Anfang schon, später kaum noch.' }],
          ok: 'Zufällige Abweichungen gleichen sich bei vielen Versuchen aus. Darum wiederholt man Messungen und bildet den Mittelwert.' })
      },
      /*@/ein*/
      {
        id: 'a2', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Zufälliger oder systematischer Fehler?',
        how: 'Miss mehrmals und beobachte die Mittelwerte.',
        scene: ctx => { const s = board(ctx, 420, 210, 'Zwei Zielscheiben: Treffer gestreut um die Mitte, Treffer eng beieinander, aber daneben'), H = [], M = [];
          [[110, 'zufällig: gestreut'], [310, 'systematisch: verschoben']].forEach(([x, t], k) => { [60, 42, 24].forEach((r, i) => s.append(sv('circle', { cx: x, cy: 95, r, fill: i % 2 ? '#1b1070' : '#2c2080', stroke: '#5058b0' }))); s.append(sv('circle', { cx: x, cy: 95, r: 6, fill: '#ffc52e' })); tx(s, x, 190, t, k ? 'r' : 'b');
            const P = k ? [[28, -30], [34, -24], [24, -22], [31, -34], [37, -28]] : [[-30, 8], [22, -26], [6, 34], [-14, -20], [28, 18]]; H.push(P.slice()); P.forEach(([a, b]) => s.append(sv('circle', { cx: x + a, cy: 95 + b, r: 4.5, fill: k ? '#ff8a80' : '#7fb0ff', stroke: '#0d1630' })));
            const m = sv('g', { opacity: 0 }); m.append(sv('path', { d: 'M-8 0H8M0 -8V8', stroke: '#ffffff', 'stroke-width': 3 })); s.append(m); M.push([m, x]); });
          const r = RND(5), nrm = () => (r() + r() + r() - 1.5) * 1.4; let n = 0;
          sbtn(ctx, 'Noch fünfmal messen', b => { n++; [0, 1].forEach(k => { for (let i = 0; i < 5; i++) { const p = k ? [31 + nrm() * 4, -28 + nrm() * 4] : [nrm() * 24, nrm() * 24]; H[k].push(p); s.insertBefore(sv('circle', { cx: M[k][1] + p[0], cy: 95 + p[1], r: 4.5, fill: k ? '#ff8a80' : '#7fb0ff', stroke: '#0d1630' }), M[0][0]); }
              const mx = H[k].reduce((a, p) => a + p[0], 0) / H[k].length, my = H[k].reduce((a, p) => a + p[1], 0) / H[k].length; M[k][0].setAttribute('opacity', 1); M[k][0].setAttribute('transform', `translate(${(M[k][1] + mx).toFixed(1)} ${(95 + my).toFixed(1)})`); });
            ctx.cap(`Weiße Kreuze: Mittelwerte aus ${H[0].length} Messungen. Links nähert er sich der Mitte, rechts nicht.`); if (n >= 4) b.disabled = true; }); return s; },
        ui: Task.classify({ cats: ['zufällig', 'systematisch'],
          items: [{ t: 'Die Waage ist falsch geeicht.', a: 1 }, { t: 'Mal zu früh, mal zu spät gestoppt.', a: 0 }, { t: 'Das Thermometer zeigt immer 2 °C zu viel.', a: 1 }, { t: 'Die Anzeige schwankt beim Ablesen.', a: 0 }],
          ok: 'Zufällige Fehler mitteln sich bei vielen Messungen heraus. Systematische Fehler bleiben, bis man die Ursache findet.' })
      },
      {
        id: 'a3', pts: 2, erst: { max: 1 },
        q: 'Vier Gruppen stoppen, wie lange sich eine Brausetablette auflöst: 20 s, 22 s, 21 s und 21 s. Welcher Mittelwert ergibt sich?',
        how: 'Nimm die Messungen nacheinander auf.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Tabelle mit vier Messwerten, daneben eine Stoppuhr'), V = [20, 22, 21, 21];
          s.append(sv('circle', { cx: 320, cy: 100, r: 60, fill: '#1b1070', stroke: '#d4dcf0', 'stroke-width': 3 }), sv('rect', { x: 312, y: 30, width: 16, height: 12, rx: 3, fill: '#d4dcf0' }));
          const hand = sv('line', { x1: 320, y1: 100, x2: 320, y2: 50, stroke: '#ffc52e', 'stroke-width': 3, style: 'transition:transform .8s;transform-origin:320px 100px' }); s.append(hand);
          const R = V.map((v, i) => { const t = tx(s, 120, 50 + i * 36, '', ''); return t; }); tx(s, 60, 26, 'Gruppe', 'dim sm'); tx(s, 160, 26, 'Zeit', 'dim sm');
          const set = n => { R.forEach((t, i) => t.textContent = i < n ? `${i + 1}        ${V[i]} s` : ''); hand.style.transform = `rotate(${n ? V[n - 1] * 6 : 0}deg)`; };
          slider(ctx, { label: 'Messungen', min: 0, max: 4, step: 1, value: 0, fmt: v => v, on: set }); set(0);
          return s;
        },
        ui: Task.num({ sym: 'Mittelwert', post: 's', v: 21, tol: 0.05, nopm: true, diag: v => v === 84 ? 'Das ist die Summe. Teile durch die Zahl der Messungen.' : v === 21.5 || v === 20.5 ? 'Rechne nach: 20 + 22 + 21 + 21 = 84.' : null,
          ok: `${Z(`${FR('(20 + 22 + 21 + 21) s', '4')} = ${FR('84 s', '4')} = 21 s`)}. Die Werte streuen um 1 s: Das ist die Messunsicherheit.` })
      },
      {
        id: 'a4', pts: 2, erst: 1,
        q: 'Fünf Messungen der Masse eines Stoffes: 48 g, 50 g, 49 g, 62 g, 51 g. Was tust du mit dem Wert 62 g?',
        how: 'Zeichne die Messwerte ein.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Zahlenstrahl mit fünf Messwerten'), V = [48, 50, 49, 62, 51], X = v => 40 + (v - 45) * 20;
          s.append(sv('line', { x1: 40, y1: 110, x2: 400, y2: 110, stroke: '#8f9cc0', 'stroke-width': 2 })); [45, 50, 55, 60, 63].forEach(v => { s.append(sv('line', { x1: X(v), y1: 106, x2: X(v), y2: 114, stroke: '#8f9cc0' })); tx(s, X(v), 132, v, 'dim sm'); });
          const D = V.map(v => { const c = sv('circle', { cx: X(v), cy: 110, r: 7, fill: v > 60 ? '#ff7a7a' : '#ffc52e', opacity: 0 }); s.append(c); return c; });
          sbtn(ctx, 'Werte eintragen', b => { b.disabled = true; D.forEach((c, i) => ctx.later(() => c.setAttribute('opacity', 1), i * 250)); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nach dem Fehler suchen und nochmals messen', ok: 1 }, { t: 'Einfach mitteln, das gleicht sich schon aus', fb: 'Ein einzelner Ausreißer verschiebt den Mittelwert deutlich.' }, { t: 'Heimlich weglassen, er passt nicht', fb: 'Weglassen ohne Begründung verfälscht das Ergebnis.' }],
          ok: 'Ein Ausreißer hat oft eine Ursache, etwa ein vergessenes Wägeschälchen. Man sucht sie, notiert sie und wiederholt die Messung.' })
      },
      {
        id: 'a5', pts: 2, erst: 3,
        q: 'Du brauchst genau 25 mL einer Lösung. Womit misst du am genauesten?',
        how: 'Tippe auf ein Gefäß: Wie fein ist seine Skala?',
        scene: ctx => {
          const s = XBILD(ctx, 'Becherglas, Messzylinder und Bürette am Stativ mit ihren Skalen', 20, 420);
          const D = [['Becherglas', 'Striche alle 50 mL, nur zur Orientierung', 90], ['Messzylinder', 'Striche alle 1 mL', 250], ['Bürette', 'Striche alle 0,1 mL', 420]];
          const mz = x => { let g = `<rect x="${x - 30}" y="386" width="60" height="8" rx="2" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".7"/><rect x="${x - 13}" y="300" width="26" height="86" fill="#7fb0ff" opacity=".45"/><path d="M${x - 14} 140V386H${x + 14}V140" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="1.6"/>`;
            for (let k = 0; k <= 50; k++) g += `<path d="M${x - 14} ${(380 - k * 4.6).toFixed(1)}h${k % 10 ? 4 : k % 5 ? 6 : 10}" stroke="#eef3ff" stroke-opacity=".7" stroke-width=".8"/>`; return g; };
          const bu = x => { let g = XSTATIV(x - 50, 30) + XMUFFE(x - 50, 110, x - 10) + XKLEMME(x, 110, 12) + `<path d="M${x - 6} 40V330L${x - 2} 344V372H${x + 2}V344L${x + 6} 330V40" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="1.4"/><rect x="${x - 5}" y="140" width="10" height="190" fill="#7fb0ff" opacity=".45"/><rect x="${x - 10}" y="336" width="20" height="8" rx="2" fill="#4a6aa8"/>`;
            for (let k = 0; k <= 120; k++) g += `<path d="M${x - 6} ${(50 + k * 2.4).toFixed(1)}h${k % 10 ? 2.5 : 6}" stroke="#eef3ff" stroke-opacity=".7" stroke-width=".5"/>`; return g + `<rect x="${x - 16}" y="376" width="32" height="18" rx="3" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".6"/>`; };
          const mk = XMARK(s); D.forEach(([n, h, x], i) => { const g = sv('g', {}); g.append(sv('rect', { x: x - 70, y: 30, width: 140, height: 366, fill: 'transparent' })); xg(g, (i === 0 ? XBECHER(x - 60, 254, 120, 140, 0.3, '#7fb0ff') : i === 1 ? mz(x) : bu(x)) + `<text x="${x}" y="426" font-size="14" fill="#dfe6f5" text-anchor="middle">${n}</text>`); s.append(g); tap(g, () => { mk(x - 72, 26, 144, 412); ctx.cap(`${n}: ${h}`); }, n); });
          xg(s, XL(470, 380, 'Hahn', 432, 340));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'mit der Bürette', ok: 1 }, { t: 'mit dem Becherglas', fb: 'Seine Striche sind nur ungefähre Angaben.' }, { t: 'Alle sind gleich genau.', fb: 'Tippe auf die Gefäße und vergleiche die Skalen.' }],
          ok: 'Je feiner die Skala und je schmaler das Gefäß, desto genauer lässt sich ablesen. Für Titrationen nimmt man deshalb die Bürette.' })
      },
      {
        id: 'a7', pts: 2, erst: 1,
        q: 'In Wochen, in denen viel Eis verkauft wird, gibt es auch mehr Sonnenbrände. Macht Eisessen Sonnenbrand?',
        how: 'Schalte die Sonne dazu.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zwei Kurven über das Jahr: Eisverkauf und Sonnenbrände'), M = [1, 1, 2, 4, 6, 8, 9, 8, 5, 3, 1, 1], X = i => 50 + i * 30, Y = v => 180 - v * 15;
          s.append(sv('path', { d: 'M50 20V180H390', fill: 'none', stroke: '#8f9cc0' })); ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'].forEach((m, i) => tx(s, X(i), 198, m, 'dim sm'));
          s.append(sv('polyline', { points: M.map((v, i) => `${X(i)},${Y(v)}`).join(' '), fill: 'none', stroke: '#7fb0ff', 'stroke-width': 2.4 }), sv('polyline', { points: M.map((v, i) => `${X(i)},${Y(v * 0.8 + 0.5)}`).join(' '), fill: 'none', stroke: '#ff7a7a', 'stroke-width': 2.4 }));
          tx(s, 60, 20, 'Eisverkauf', 'b sm', 'start'); tx(s, 160, 20, 'Sonnenbrände', 'r sm', 'start');
          const sun = sv('polyline', { points: M.map((v, i) => `${X(i)},${Y(v * 1.05)}`).join(' '), fill: 'none', stroke: '#ffc52e', 'stroke-width': 3, 'stroke-dasharray': '6 4', opacity: 0 }); s.append(sun); const st = tx(s, 290, 20, '', 'y sm', 'start');
          sbtn(ctx, 'Sonnenstunden zeigen', b => { b.disabled = true; sun.setAttribute('opacity', 1); st.textContent = 'Sonnenstunden'; ctx.cap('Alle drei steigen und fallen gemeinsam.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein: Beides hängt vom Sonnenschein ab.', ok: 1 }, { t: 'Ja, die Kurven laufen doch gleich.', fb: 'Zeige die Sonnenstunden dazu.' }, { t: 'Ja, Eis macht die Haut empfindlich.', fb: 'Dafür gibt es keinen Beleg. Was steckt hinter beiden Kurven?' }],
          ok: 'Wenn zwei Größen zusammen steigen, muss nicht die eine die andere verursachen. Oft steckt eine dritte Größe dahinter. Erst ein Versuch, bei dem man nur eine Größe ändert, zeigt die Ursache.' })
      },
      {
        id: 'a14', pts: 2, erst: 1,
        q: 'Was macht ein Messergebnis zuverlässiger?',
        how: 'Tippe auf das Messgerät.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Waage mit Prüfgewicht');
          s.append(sv('rect', { x: 110, y: 110, width: 200, height: 12, rx: 3, fill: '#8f9cc0' }), sv('rect', { x: 100, y: 122, width: 220, height: 44, rx: 6, fill: '#1b1070', stroke: '#5058b0' }));
          const d = tx(s, 210, 152, '0,0 g', 'g'); const w = sv('g', { opacity: 0, style: 'transition:opacity .5s' }); w.append(sv('rect', { x: 186, y: 70, width: 48, height: 40, rx: 6, fill: '#c8a060' })); tx(w, 210, 96, '100 g', 'sm'); s.append(w);
          let auf = false; sbtn(ctx, 'Prüfgewicht auflegen', b => { auf = !auf; w.setAttribute('opacity', auf ? 1 : 0); d.textContent = auf ? '100,0 g' : '0,0 g'; b.textContent = auf ? 'Prüfgewicht abnehmen' : 'Prüfgewicht auflegen'; ctx.cap(auf ? 'Die Waage zeigt das Prüfgewicht richtig an.' : 'Ohne Gewicht zeigt sie wieder 0,0 g.'); });
          return s;
        },
        ui: Task.classify({ cats: ['sinnvoll', 'nicht sinnvoll'],
          items: [{ t: 'die Messung mehrmals wiederholen', a: 0 }, { t: 'nur den schönsten Wert behalten', a: 1 }, { t: 'das Messgerät mit einem Prüfgewicht kontrollieren', a: 0 }, { t: 'das Ergebnis an die Erwartung anpassen', a: 1, fb: 'Dann misst man nur noch, was man ohnehin glaubt.' }, { t: 'Bedingungen wie die Temperatur notieren', a: 0 }],
          ok: 'Wiederholen, kontrollieren, genau protokollieren: So kann jeder das Ergebnis nachprüfen.' })
      },
      {
        id: 'a8', pts: 2, erst: 5,
        q: 'Viele Wörter der Naturwissenschaft kommen aus dem Griechischen. Was bedeuten sie ursprünglich?',
        how: 'Tippe auf ein Wort: Wo begegnet es dir in der Chemie?',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Fünf Fachwörter griechischer Herkunft');
          [['Hypothese', 'Die Vermutung, die ein Versuch prüft.'], ['Analyse', 'Man zerlegt einen Stoff, um zu sehen, woraus er besteht.'], ['Synthese', 'Man baut einen Stoff aus anderen auf.'], ['Theorie', 'Eine gut geprüfte Erklärung für viele Beobachtungen.'], ['Methode', 'Der geplante Weg zu einem Ergebnis.']].forEach(([w, h], i) => { const x = 46 + i * 82, g = sv('g', {}); g.append(sv('rect', { x: x - 40, y: 50, width: 80, height: 50, rx: 8, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x, 80, w, 'y sm'); s.append(g); tap(g, () => ctx.cap(`${w}: ${h}`), w); });
          return s;
        },
        ui: Task.match({ pairs: [['Hypothese', 'Unterstellung, Annahme'], ['Analyse', 'Auflösung'], ['Synthese', 'Zusammensetzung'], ['Theorie', 'Anschauung, Betrachtung'], ['Methode', 'Weg zu etwas hin']],
          ok: 'Die griechischen Philosophen fragten als Erste systematisch, woraus die Welt besteht. Ihre Wörter benutzen wir bis heute.' })
      },
      {
        id: 'a9', pts: 2, erst: 3,
        q: 'Welches Diagramm passt zu welchen Daten?',
        how: 'Tippe auf ein Diagramm.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Liniendiagramm, Säulendiagramm und Kreisdiagramm');
          const D = [['Liniendiagramm', 'zeigt, wie sich eine Größe stetig verändert', g => g.append(sv('polyline', { points: '40,130 70,100 100,90 130,60 150,50', fill: 'none', stroke: '#ffc52e', 'stroke-width': 3 }))],
            ['Säulendiagramm', 'vergleicht einzelne Werte nebeneinander', g => [60, 90, 40, 75].forEach((h, i) => g.append(sv('rect', { x: 170 + i * 22, y: 140 - h, width: 16, height: h, fill: '#7fb0ff' })))],
            ['Kreisdiagramm', 'zeigt Anteile an einem Ganzen', g => { g.append(sv('circle', { cx: 350, cy: 90, r: 46, fill: '#7fb0ff' }), sv('path', { d: 'M350 90L350 44A46 46 0 0 1 394 105z', fill: '#ffc52e' })); }]];
          D.forEach(([n, h, draw], i) => { const g = sv('g', {}); g.append(sv('rect', { x: 20 + i * 134, y: 20, width: 126, height: 140, rx: 8, fill: '#0c0640', stroke: '#5058b0' })); draw(g); s.append(g); tx(s, 83 + i * 134, 176, n, 'sm'); tap(g, () => ctx.cap(`${n}: ${h}`), n); });
          return s;
        },
        ui: Task.match({ pairs: [['Temperatur beim Erhitzen über die Zeit', 'Liniendiagramm'], ['Siedetemperaturen verschiedener Stoffe', 'Säulendiagramm'], ['Anteile der Gase in der Luft', 'Kreisdiagramm']],
          ok: 'Die Art der Daten bestimmt das Diagramm: Verlauf, Vergleich oder Anteil.' })
      },
      {
        id: 'a10', pts: 2, erst: 1,
        q: 'Auf dem Etikett von Brennspiritus stehen H- und P-Sätze. Was ist ein Gefahrenhinweis (H), was ein Sicherheitshinweis (P)?',
        how: 'Tippe auf das Etikett.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Etikett einer Spiritusflasche mit Gefahrenzeichen');
          s.append(sv('rect', { x: 80, y: 20, width: 260, height: 160, rx: 10, fill: '#eef2fb' })); ghsIn(s, 'flamme', 130, 80, 70); ghsIn(s, 'ausruf', 130, 140, 50);
          const t = tx(s, 260, 70, 'Brennspiritus', 'sm'); t.setAttribute('style', 'fill:#1b1070;font-weight:700'); const t2 = tx(s, 260, 100, 'GEFAHR', 'sm'); t2.setAttribute('style', 'fill:#b03040;font-weight:700');
          const hit = sv('rect', { x: 80, y: 20, width: 260, height: 160, fill: 'transparent' }); s.append(hit); tap(hit, () => ctx.cap('H-Sätze beschreiben die Gefahr, P-Sätze sagen, was zu tun ist.'), 'Etikett');
          return s;
        },
        ui: Task.classify({ cats: ['H-Satz: Gefahr', 'P-Satz: Sicherheit'],
          items: [{ t: 'Flüssigkeit und Dampf leicht entzündbar.', a: 0 }, { t: 'Verursacht schwere Augenreizung.', a: 0 }, { t: 'Von Hitze und Funken fernhalten.', a: 1 }, { t: 'Behälter dicht verschlossen halten.', a: 1 }, { t: 'Darf nicht in die Hände von Kindern gelangen.', a: 1 }],
          ok: 'H wie „hazard“ (Gefahr), P wie „precaution“ (Vorsicht). Zusammen mit dem Zeichen sagen sie, wie man sicher mit dem Stoff umgeht.' })
      },
      {
        id: 'a11', pts: 2, erst: 4,
        q: 'Du suchst Daten zur Giftigkeit von Methanol. Wie verlässlich sind die Quellen?',
        how: 'Tippe auf eine Quelle: Wer steht dahinter?',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Vier Quellen: Sicherheitsdatenblatt, Fachbuch, Forenbeitrag, Werbung');
          [['Sicherheitsdatenblatt', 'Vom Hersteller, gesetzlich vorgeschrieben und geprüft.'], ['Fachbuch', 'Von Fachleuten geschrieben und vom Verlag geprüft.'], ['Forenbeitrag', 'Ohne Namen, ohne Belege.'], ['Werbeprospekt', 'Will etwas verkaufen.']].forEach(([n, h], i) => { const x = 56 + i * 102, g = sv('g', {}); g.append(sv('rect', { x: x - 46, y: 30, width: 92, height: 110, rx: 6, fill: '#eef2fb' })); for (let k = 0; k < 5; k++) g.append(sv('rect', { x: x - 36, y: 50 + k * 14, width: 72 - (k % 2) * 20, height: 5, rx: 2, fill: '#8f9cc0' })); tx(s, x, 162, n, 'sm').setAttribute('style', 'font-size:11px'); s.append(g); tap(g, () => ctx.cap(`${n}: ${h}`), n); });
          return s;
        },
        ui: Task.classify({ cats: ['verlässlich', 'mit Vorsicht'],
          items: [{ t: 'Sicherheitsdatenblatt', a: 0 }, { t: 'Fachbuch', a: 0 }, { t: 'anonymer Forenbeitrag', a: 1 }, { t: 'Werbeprospekt', a: 1, fb: 'Werbung zeigt, was verkaufen hilft.' }],
          ok: 'Frage bei jeder Quelle: Wer schreibt? Mit welchem Ziel? Gibt es Belege? Wichtige Angaben prüft man in einer zweiten Quelle nach.' })
      },
      {
        id: 'a12', pts: 2, erst: 1,
        q: 'Soll man Diesel durch Biodiesel aus Rapsöl ersetzen? Ordne die Argumente.',
        how: 'Wechsle zwischen den Kraftstoffen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Rapsfeld und Erdölpumpe, daneben eine Zapfsäule');
          s.append(sv('path', { d: 'M0 168q100 -14 210 -4t210 2v24H0z', fill: '#3a4a30' })); const raps = sv('g', {}); raps.innerHTML = [...Array(16)].map((_, i) => { const x = 18 + i * 13.5, y = 92 + (i * 7) % 5 * 5; return `<path d="M${x} 168Q${x + 2} 130 ${x} ${y}M${x} 146q-8 -2 -10 -12M${x + 1} 136q8 -2 10 -12" fill="none" stroke="#5f9a4a" stroke-width="2.2"/>` + [[0, 0], [-5, 5], [5, 5], [-3, -6], [4, -5], [0, 9]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="3.4" fill="#ffe23a"/>`).join(''); }).join(''); s.append(raps);
          const oil = sv('g', { opacity: 0 }); oil.innerHTML = '<rect x="36" y="158" width="160" height="10" rx="2" fill="#5a6278"/><path d="M88 158l22 -78l22 78M97 128h26" fill="none" stroke="#8f9cc0" stroke-width="5" stroke-linejoin="round"/><path d="M52 84L172 58l3 11L55 95z" fill="#c0503a"/><path d="M40 74q-8 20 6 36l12 -4q-8 -16 -4 -30z" fill="#8f9cc0"/><path d="M46 108V158" stroke="#d4dcf0" stroke-width="2.4"/><circle cx="110" cy="78" r="6" fill="#d4dcf0"/><circle cx="166" cy="136" r="16" fill="#5a6278"/><path d="M166 136L168 66" stroke="#8f9cc0" stroke-width="5"/>'; s.append(oil);
          { const z = sv('g', {}); z.innerHTML = '<rect x="280" y="164" width="96" height="8" rx="2" fill="#8f9cc0"/><rect x="290" y="60" width="60" height="106" rx="7" fill="#3f6fc0" stroke="#a9c4ee"/><rect x="298" y="70" width="44" height="24" rx="3" fill="#1b2414"/><path d="M306 82h28" stroke="#7dff9a" stroke-width="3" stroke-dasharray="5 3"/><path d="M320 104c-9 12 -8 20 0 21c8 -1 9 -9 0 -21z" fill="#ffc52e"/><path d="M350 82q18 0 18 22v34q0 12 -9 12t-9 -12" fill="none" stroke="#1b2030" stroke-width="4.5"/><rect x="352" y="72" width="12" height="18" rx="3" fill="#ffc52e"/>'; s.append(z); } const lab = tx(s, 320, 50, 'Biodiesel', 'y');
          let bio = true; sbtn(ctx, 'Wechseln', () => { bio = !bio; raps.setAttribute('opacity', bio ? 1 : 0); oil.setAttribute('opacity', bio ? 0 : 1); lab.textContent = bio ? 'Biodiesel' : 'Diesel'; });
          return s;
        },
        ui: Task.classify({ cats: ['spricht für Biodiesel', 'spricht dagegen'],
          items: [{ t: 'Der Raps nimmt beim Wachsen CO₂ auf.', a: 0 }, { t: 'Rapsfelder brauchen Flächen, auf denen sonst Nahrung wächst.', a: 1 }, { t: 'Raps wächst jedes Jahr nach.', a: 0 }, { t: 'Anbau braucht Dünger und Maschinen, die Energie verbrauchen.', a: 1 }],
          ok: 'Bewerten heißt: Argumente beider Seiten sammeln, nach Kriterien wie Klima, Ernährung und Kosten gewichten und dann begründet entscheiden.' })
      }
    ]
  },
  {
    block: 0, title: 'Formelsprache', sub: 'C9 1',
    steps: [
      /*@ein*/
      { id: 'b1e1', pts: 1, ein: 1, erst: 3,
        q: 'Ein Haus lässt sich als Foto, als Grundriss oder als Seitenansicht zeigen. Welche Darstellung zeigt am besten, wie die Zimmer verteilt sind?',
        how: 'Wechsle die Ansicht.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein Haus in drei Darstellungen'), g = sv('g', {}); s.append(g);
          const V = { Ansicht: () => { const h = sv('g', {}); const fe = x => `<rect x="${x - 3}" y="107" width="36" height="32" rx="1" fill="#fbf4e4"/><rect x="${x}" y="110" width="30" height="26" fill="#8fd0f0"/><path d="M${x + 15} 110v26M${x} 123h30" stroke="#fbf4e4" stroke-width="2.4"/><path d="M${x + 3} 120l8 -8" stroke="#fff" stroke-opacity=".8" stroke-width="2"/><rect x="${x - 1}" y="139" width="32" height="6" rx="2" fill="#7a4a2a"/>` + [4, 12, 20, 27].map((d, i) => `<circle cx="${x + d}" cy="137" r="3.4" fill="${i % 2 ? '#ff7a8a' : '#ffd34d'}"/>`).join(''); h.innerHTML = '<path d="M40 182q90 -10 170 -4t180 2v22H40z" fill="#4a7a40"/><rect x="246" y="42" width="18" height="40" fill="#a8583a"/><rect x="242" y="38" width="26" height="6" fill="#d4dcf0"/><path d="M120 180V98l90 -58l90 58v82z" fill="#e8c48a"/><path d="M104 104L210 32l106 72l-8 9L210 48l-98 65z" fill="#a8442e"/><circle cx="210" cy="78" r="10" fill="#8fd0f0" stroke="#fbf4e4" stroke-width="3"/><rect x="186" y="126" width="48" height="54" fill="#fbf4e4"/><rect x="190" y="130" width="40" height="50" fill="#5f7a4a"/><path d="M196 137h12v16h-12zM212 137h12v16h-12zM196 159h12v15h-12zM212 159h12v15h-12z" fill="none" stroke="#3f5a30" stroke-width="1.6"/><circle cx="226" cy="157" r="2.4" fill="#ffd34d"/><rect x="182" y="180" width="56" height="5" fill="#b9c0cc"/>' + fe(140) + fe(250); g.append(h); },
            Grundriss: () => { g.append(sv('rect', { x: 110, y: 40, width: 200, height: 140, fill: 'none', stroke: '#eef2fb', 'stroke-width': 3 }), sv('path', { d: 'M210 40v90M110 120h100M210 100h100', stroke: '#eef2fb', 'stroke-width': 2 })); [['Küche', 160, 80], ['Bad', 160, 155], ['Wohnen', 260, 70], ['Flur', 260, 145]].forEach(([n, x, y]) => tx(g, x, y, n, 'sm')); },
            Schnitt: () => g.append(sv('path', { d: 'M120 180V100l90 -60l90 60v80zM120 120h180', fill: 'none', stroke: '#eef2fb', 'stroke-width': 2 })) };
          const show = k => { g.innerHTML = ''; V[k](); ctx.cap(k); };
          Object.keys(V).forEach(k => sbtn(ctx, k, () => show(k))); show('Ansicht');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'der Grundriss', ok: 1 }, { t: 'das Foto von außen', fb: 'Von außen sieht man keine Zimmer.' }, { t: 'Alle zeigen es gleich gut.', fb: 'Wechsle die Ansicht und vergleiche.' }],
          ok: 'Jede Darstellung zeigt etwas anderes. Bei Molekülen ist es genauso: Molekülformel, Valenzstrichformel und Skelettformel betonen jeweils anderes.' })
      },
      /*@/ein*/
      {
        id: 'fs1', pts: 2, erst: 4,
        q: 'Das Kugelmodell zeigt ein Ethanol-Molekül. Die Molekülformel zählt nur, wie viele Atome jeder Sorte darin stecken. Welche Molekülformel hat Ethanol?',
        how: 'Tippe auf die Atome, um sie zu zählen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Kugelmodell eines Ethanol-Moleküls'); const Z0 = { C: 0, H: 0, O: 0 }, lab = tx(s, 210, 188, 'C: 0 · H: 0 · O: 0', 'y sm');
          const A = [['C', 150, 100], ['C', 220, 100], ['O', 290, 100], ['H', 330, 72], ['H', 150, 54], ['H', 150, 146], ['H', 104, 100], ['H', 220, 54], ['H', 220, 146]];
          A.forEach(([e, x, y]) => { if (e === 'H') { const [bx, by] = x === 330 ? [290, 100] : x === 104 ? [150, 100] : [x, 100]; s.append(sv('line', { x1: bx, y1: by, x2: x, y2: y, stroke: '#d4dcf0', 'stroke-width': 3 })); } });
          s.append(sv('line', { x1: 150, y1: 100, x2: 290, y2: 100, stroke: '#d4dcf0', 'stroke-width': 3 }));
          A.forEach(([e, x, y]) => { const g = sv('g', {}); atom(g, x, y, e === 'H' ? 13 : 20, e); s.append(g); tap(g, () => { if (g.dataset.n) return; g.dataset.n = 1; g.setAttribute('opacity', 0.55); Z0[e]++; lab.textContent = `C: ${Z0.C} · H: ${Z0.H} · O: ${Z0.O}`; }, e + '-Atom'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'C₂H₆O', ok: 1 }, { t: 'C₂H₅O', fb: 'Zähle alle H-Atome, auch das am O-Atom.' }, { t: 'CH₃O', fb: 'Es sind zwei C-Atome.' }],
          ok: 'Die Molekülformel C₂H₆O zählt nur. Wie die Atome verbunden sind, zeigt erst eine Strukturformel: In der Valenzstrichformel steht jeder Strich für ein Elektronenpaar.' })
      },
      {
        id: 'fs2', pts: 2, erst: 1,
        q: 'In der Skelettformel lässt man die C-Atome und die H-Atome am Kohlenstoff weg. Jede Ecke und jedes Ende der Zickzacklinie ist ein C-Atom. Wie viele C-Atome hat Propan?',
        how: 'Vereinfache die Formel.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Valenzstrichformel von Propan, die zur Skelettformel vereinfacht wird'), V = sv('g', { style: 'transition:opacity .8s' }), K = sv('g', { opacity: 0, style: 'transition:opacity .8s' }); s.append(V, K);
          [130, 210, 290].forEach((x, i) => { tx(V, x, 106, 'C', 'big'); tx(V, x, 56, 'H', 'sm'); tx(V, x, 160, 'H', 'sm'); V.append(sv('path', { d: `M${x} 66V86M${x} 116V140`, stroke: '#d4dcf0', 'stroke-width': 2 })); });
          tx(V, 82, 106, 'H', 'sm'); tx(V, 338, 106, 'H', 'sm'); V.append(sv('path', { d: 'M92 100H118M144 100H196M224 100H276M304 100H328', stroke: '#d4dcf0', 'stroke-width': 2 }));
          skel(K, [[141, 120], [210, 80], [279, 120]], '#eef2fb', 3.5);
          sbtn(ctx, 'Vereinfachen', b => { const k = +K.getAttribute('opacity') < 0.5; K.setAttribute('opacity', k ? 1 : 0); V.setAttribute('opacity', k ? 0 : 1); b.textContent = k ? 'Zurück' : 'Vereinfachen'; ctx.cap(k ? 'Zwei Enden und eine Ecke.' : ''); });
          return s;
        },
        ui: Task.num({ sym: 'C-Atome', v: 3, tol: 0, nopm: true, diag: v => v === 2 ? 'Auch die beiden Enden sind C-Atome.' : v === 1 ? 'Zähle die Ecke und die beiden Enden.' : null,
          ok: 'Die Skelettformel ist die kürzeste Strukturformel. Andere Atome als C und H, etwa O, werden ausgeschrieben.' })
      },
      {
        id: 'b1', pts: 2, erst: 4,
        q: 'Ethanol in vier Schreibweisen. Welche ist welche?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Die Halbstrukturformel fasst die H-Atome an jedem C-Atom zusammen, zum Beispiel CH₃–CH₂–OH.</span>',
        how: 'Tippe auf eine Schreibweise.',
        scene: ctx => { const s = board(ctx, 420, 180, 'Ethanol als Molekülformel, Halbstrukturformel, Skelettformel und Valenzstrichformel'), R = [];
          [[0, 82], [84, 100], [186, 84], [272, 140]].forEach(([x, w]) => { const r = sv('rect', { x, y: 30, width: w, height: 140, rx: 10, fill: '#ffc52e', opacity: 0, style: 'transition:opacity .3s' }); s.append(r); R.push(r); });
          ethanolForms(s); R.forEach(r => { const h = sv('rect', { x: r.getAttribute('x'), y: 30, width: r.getAttribute('width'), height: 140, fill: 'transparent' }); s.append(h); tap(h, () => { R.forEach(q => q.setAttribute('opacity', q === r ? 0.12 : 0)); ctx.cap('In allen vier: 2 C-Atome, 6 H-Atome und 1 O-Atom.'); }, 'Schreibweise'); }); return s; },
        ui: Task.match({ pairs: [['A', 'Molekülformel'], ['B', 'Halbstrukturformel'], ['C', 'Skelettformel'], ['D', 'Valenzstrichformel']],
          ok: 'Die Molekülformel zählt nur Atome. Die anderen zeigen, wie sie verbunden sind, die Skelettformel am kürzesten.' })
      },
      {
        id: 'b2', pts: 2, erst: 6,
        q: 'In der Skelettformel steht jede Ecke und jedes Ende für ein C-Atom. Wie viele C-Atome hat diese Kette?',
        how: 'Tippe auf die Ecken und Enden: Dort sitzt je ein C-Atom.',
        scene: ctx => { const s = board(ctx, 420, 150, 'Zickzacklinie mit fünf Strecken'); const P = zig(90, 90, 6, 48, 34); skel(s, P, '#eef2fb', 4);
          P.forEach(([x, y]) => { const g = sv('g', {}), h = sv('circle', { cx: x, cy: y, r: 16, fill: 'transparent' }), c = sv('g', { opacity: 0, style: 'transition:opacity .3s' }); atom(c, x, y, 11, 'C'); g.append(h, c); s.append(g); tap(g, () => c.setAttribute('opacity', c.getAttribute('opacity') === '1' ? 0 : 1), 'Ecke'); }); return s; },
        ui: Task.num({ sym: 'C-Atome', v: 6, tol: 0, nopm: true, diag: v => v === 5 ? 'Gezählt sind die Striche. Gesucht sind Ecken und Enden.' : v === 4 ? 'Die beiden Enden zählen mit.' : null,
          ok: 'Sechs C-Atome: Hexan. Die H-Atome lässt die Skelettformel weg, man ergänzt sie in Gedanken.' })
      },
      {
        id: 'b3', pts: 2, erst: 4,
        q: 'Welche Molekülformel hat dieser Stoff?',
        how: 'Tippe auf die Ecken: Dort sitzt je ein C-Atom.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Skelettformel von Butan-1-ol'), P = zig(80, 110, 4, 50, 30);
          skel(s, P); s.append(sv('line', { x1: P[3][0], y1: P[3][1], x2: P[3][0] + 46, y2: P[3][1] + 26, stroke: '#eef2fb', 'stroke-width': 3 })); grp(s, P[3][0], P[3][1], P[3][0] + 46, P[3][1] + 26, 'OH', 'y');
          P.forEach(([x, y], i) => { const c = sv('circle', { cx: x, cy: y, r: 12, fill: 'transparent' }); s.append(c); tap(c, () => { c.setAttribute('fill', '#5b6788'); c.setAttribute('opacity', 0.6); ctx.cap(`C-Atom ${4 - i}`); }, 'Ecke ' + (4 - i)); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: `${CF('C4H10O')}`, ok: 1 }, { t: `${CF('C4H9O')}`, fb: 'Zähle das H-Atom der OH-Gruppe mit.' }, { t: `${CF('C3H8O')}`, fb: 'Zähle die Ecken und Enden: vier C-Atome.' }],
          ok: 'Vier C-Atome, die H-Atome ergänzt man so, dass jedes C vier Bindungen hat: CH₃–CH₂–CH₂–CH₂–OH = C₄H₁₀O, Butan-1-ol.' })
      },
      {
        id: 'b12', pts: 2, erst: 3,
        q: 'Welche Skelettformel zeigt Propan-2-ol?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Die Zahl vor -ol nennt das C-Atom, an dem die OH-Gruppe sitzt. Gezählt wird vom näheren Kettenende aus.</span>',
        how: 'Tippe auf eine Formel: Wo sitzt die OH-Gruppe?',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Drei Skelettformeln A, B, C');
          const F = [['A', [[30, 110], [70, 80], [110, 110]], [110, 110, 150, 80]], ['B', [[170, 110], [210, 80], [250, 110]], [210, 80, 210, 40]], ['C', [[300, 110], [340, 80], [380, 110]], null]];
          F.forEach(([L, P, oh], i) => { const g = sv('g', {}); g.append(sv('rect', { x: P[0][0] - 12, y: 30, width: 128, height: 140, fill: 'transparent' })); skel(g, P); if (oh) { g.append(sv('line', { x1: oh[0], y1: oh[1], x2: oh[2], y2: oh[3], stroke: '#eef2fb', 'stroke-width': 3 })); grp(g, oh[0], oh[1], oh[2], oh[3], 'OH', 'y sm'); } else { [336, 344].forEach(x => g.append(sv('line', { x1: x, y1: 78, x2: x, y2: 50, stroke: '#eef2fb', 'stroke-width': 3 }))); tx(g, 340, 44, 'O', 'y sm'); } tx(g, P[1][0], 160, L, 'y big'); s.append(g); tap(g, () => ctx.cap(`${L}: ${['OH am Kettenende', 'OH am mittleren C-Atom', 'Doppelbindung zu O am mittleren C-Atom'][i]}`), 'Formel ' + L); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'B', ok: 1 }, { t: 'A', fb: 'Hier sitzt die OH-Gruppe am C-Atom 1: Propan-1-ol.' }, { t: 'C', fb: 'Das ist ein Keton: Propanon (Aceton).' }],
          ok: 'Propan-2-ol: drei C-Atome, OH-Gruppe am mittleren. Die Zahl im Namen nennt den Platz der funktionellen Gruppe.' })
      },
      {
        id: 'b9', pts: 2, erst: 4,
        q: 'Derselbe Stoff oder ein Isomer?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Isomere haben dieselbe Molekülformel, ihre Atome sind aber anders verknüpft. Wie eine Kette gezeichnet ist, ändert daran nichts.</span>',
        how: 'Drehe die Formel im Kopf: Bleibt die Kette gleich?',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Vier Skelettformeln');
          [[zig(20, 100, 4, 26, 20), 'gerade Kette, 4 C'], [[[120, 70], [146, 90], [172, 70], [172, 40]], 'geknickt gezeichnet, 4 C in einer Reihe'], [[[220, 100], [246, 80], [272, 100]], 'Kette mit 3 C'], [[[320, 100], [346, 80], [372, 100]], 'Kette mit 3 C und Ast']].forEach(([P, h], i) => { const g = sv('g', {}); g.append(sv('rect', { x: [10, 110, 210, 310][i], y: 30, width: 96, height: 124, fill: 'transparent' })); skel(g, P); if (i === 3) g.append(sv('line', { x1: 346, y1: 80, x2: 346, y2: 48, stroke: '#eef2fb', 'stroke-width': 3 })); tx(g, [50, 146, 246, 346][i], 140, 'ABCD'[i], 'y'); s.append(g); tap(g, () => ctx.cap(`${'ABCD'[i]}: ${h}`), 'Formel ' + 'ABCD'[i]); });
          return s;
        },
        ui: Task.match({ pairs: [['A und B', 'derselbe Stoff: Butan'], ['A und D', 'Isomere: Butan und Methylpropan'], ['A und C', 'verschiedene Stoffe: Butan und Propan']],
          ok: 'Wie eine Kette gezeichnet ist, spielt keine Rolle. Entscheidend ist, welches Atom mit welchem verbunden ist.' })
      },
      {
        id: 'b5', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Propan verbrennt: C₃H₈ + □ O₂ → 3 CO₂ + 4 H₂O. Welche Zahl gehört in das Kästchen?',
        how: 'Nimm O₂-Moleküle dazu, bis die O-Atome stimmen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Links Propan und Sauerstoffmoleküle, rechts die Produkte mit ihren O-Atomen'), g = sv('g', {}); s.append(g); let n = 1;
          tx(s, 300, 40, 'rechts: 3 CO₂ + 4 H₂O', 'sm'); tx(s, 300, 64, '6 + 4 = 10 O-Atome', 'y sm');
          const lab = tx(s, 110, 180, '', 'sm');
          const draw = () => { g.innerHTML = ''; ftx(g, 60, 56, 'C3H8', 'y'); for (let i = 0; i < n; i++) mol(g, 50 + (i % 4) * 44, 100 + Math.floor(i / 4) * 34, 'O2', 10); lab.textContent = `links: ${2 * n} O-Atome`; };
          sbtn(ctx, '+ O₂', () => { n = n >= 8 ? 1 : n + 1; draw(); }); draw();
          return s;
        },
        ui: Task.num({ sym: 'O₂-Moleküle', v: 5, tol: 0, nopm: true, diag: v => v === 10 ? 'Das sind die O-Atome. Jedes O₂ bringt zwei mit.' : v === 7 ? '3 · 2 + 4 · 1 = 10 O-Atome, das sind 5 O₂.' : null,
          ok: `C₃H₈ + ${Z('5')} O₂ → 3 CO₂ + 4 H₂O. Rechts stehen 10 O-Atome, also braucht man links 5 O₂-Moleküle.` })
      },
      {
        id: 'b10', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Ethanol verbrennt: C₂H₅OH + □ O₂ → 2 CO₂ + 3 H₂O. Welche Zahl gehört in das Kästchen?',
        how: 'Zähle die O-Atome rechts und links.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zählhilfe für die O-Atome');
          const C = [['rechts in 2 CO₂', 4], ['rechts in 3 H₂O', 3], ['links im Ethanol', 1]].map(([n, k], i) => { const t = tx(s, 210, 40 + i * 34, '', 'sm'); return [t, n, k]; });
          let i = 0; sbtn(ctx, 'Weiter zählen', () => { if (i < 3) { const [t, n, k] = C[i]; t.textContent = `${n}: ${k} O-Atome`; i++; } if (i === 3) ctx.cap('Rechts 7, links schon 1 im Ethanol.'); });
          return s;
        },
        ui: Task.num({ sym: 'O₂-Moleküle', v: 3, tol: 0, nopm: true, diag: v => v === 7 ? 'Das sind die O-Atome rechts, nicht die Moleküle.' : v === 3.5 ? 'Vergiss das O-Atom im Ethanol nicht.' : null,
          ok: 'Rechts 4 + 3 = 7 O-Atome. Eines bringt das Ethanol mit, die übrigen 6 kommen aus 3 O₂.' })
      },
      {
        id: 'b6', pts: 2, erst: 5,
        q: 'Salze mit Molekül-Ionen: Welcher Name gehört zu welcher Formel?',
        how: 'Tippe auf ein Molekül-Ion.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Molekül-Ionen mit Ladung');
          [['NH₄⁺', 'Ammonium'], ['SO₄²⁻', 'Sulfat'], ['OH⁻', 'Hydroxid'], ['HCO₃⁻', 'Hydrogencarbonat'], ['NO₃⁻', 'Nitrat']].forEach(([f, n], i) => { const x = 46 + i * 82, g = sv('g', {}); g.append(sv('rect', { x: x - 38, y: 50, width: 76, height: 50, rx: 8, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x, 82, f, 'y'); s.append(g); tap(g, () => ctx.cap(`${f}: ${n}-Ion`), f); });
          return s;
        },
        ui: Task.match({ pairs: [[CF('(NH4)2SO4'), 'Ammoniumsulfat'], [CF('Ca(OH)2'), 'Calciumhydroxid'], [CF('NaHCO3'), 'Natriumhydrogencarbonat'], [CF('KNO3'), 'Kaliumnitrat']],
          ok: 'Molekül-Ionen bleiben im Salz zusammen. Kommen sie mehrfach vor, setzt man Klammern: (NH₄)₂SO₄ enthält zwei Ammonium-Ionen.' })
      },
      {
        id: 'b7', pts: 2, erst: 1,
        q: 'Wie viel Mol sind 88 g Kohlenstoffdioxid? M(C) = 12 g/mol, M(O) = 16 g/mol.',
        how: 'Tippe auf das Molekül: Wie schwer ist ein Mol?',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Kohlenstoffdioxidmolekül und eine Waage mit 88 g');
          const g = mol(s, 110, 80, 'CO2', 20); tap(g, () => ctx.cap('M(CO₂) = 12 + 2 · 16 = 44 g/mol'), 'Molekül');
          s.append(sv('rect', { x: 230, y: 100, width: 150, height: 10, rx: 3, fill: '#8f9cc0' }), sv('rect', { x: 220, y: 110, width: 170, height: 40, rx: 6, fill: '#1b1070', stroke: '#5058b0' })); tx(s, 305, 136, '88 g', 'g');
          return s;
        },
        ui: Task.num({ sym: '<i>n</i>', post: 'mol', v: 2, tol: 0, nopm: true, diag: v => v === 44 ? 'Das ist die molare Masse. Teile 88 g durch 44 g/mol.' : Math.abs(v - 88 / 28) < 0.1 ? 'CO₂ hat zwei O-Atome: 12 + 32 = 44.' : null,
          ok: `${Z(`n = ${FR('m', 'M')} = ${FR('88 g', '44 g/mol')} = 2 mol`)}. Das sind 2 · 6 · 10²³ Moleküle.` })
      },
      {
        id: 'b11', pts: 2, erst: 1,
        q: 'Wie viele nicht-bindende Elektronenpaare hat das O-Atom im Hydroxid-Ion OH⁻?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Das O-Atom hat 6 Außenelektronen, im OH⁻ kommt noch ein Elektron dazu. Eines davon bildet mit dem Elektron des H-Atoms die Bindung, ein gemeinsames Paar. Die übrigen ordnen sich zu Paaren, die nicht binden.</span>',
        how: 'Tippe auf das O-Atom.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Valenzstrichformel des Hydroxid-Ions'), m = { at: [[180, 80, 'O'], [250, 80, 'H']], b: [[0, 1, 1]], lp: [[0, 180], [0, 90], [0, -90]] };
          lewis(s, m.at, m.b, m.lp, { fs: 28 }); lad(s, 180, 80, '−', -135, 30, 'big');
          const hit = sv('circle', { cx: 180, cy: 80, r: 24, fill: 'transparent' }); s.append(hit); tap(hit, () => ctx.cap('O: 6 Valenzelektronen + 1 Extra-Elektron = 7, davon eines in der Bindung'), 'O-Atom');
          return s;
        },
        ui: Task.num({ sym: 'Paare', v: 3, tol: 0, nopm: true, diag: v => v === 2 ? 'So viele hat das O-Atom im Wasser. Im Hydroxid-Ion kommt ein Elektron hinzu.' : v === 4 ? 'Ein Paar ist die Bindung zum H.' : null,
          ok: 'Drei freie Paare und eine Bindung: Oktett. Das zusätzliche Elektron macht das Ion einfach negativ.' })
      },
      {
        id: 'b8', pts: 2, erst: 2,
        q: 'Welches Molekülmodell zeigt die Bindungswinkel am deutlichsten?',
        how: 'Wechsle das Modell.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Wassermolekül als Kalottenmodell und als Kugel-Stab-Modell'), g = sv('g', {}); s.append(g);
          const show = k => { g.innerHTML = ''; if (k === 'Kalotten') { g.append(sv('circle', { cx: 210, cy: 100, r: 50, fill: '#ff7a7a' }), sv('circle', { cx: 165, cy: 135, r: 30, fill: '#eef2fb' }), sv('circle', { cx: 255, cy: 135, r: 30, fill: '#eef2fb' })); } else { g.append(sv('line', { x1: 210, y1: 90, x2: 143, y2: 142, stroke: '#d4dcf0', 'stroke-width': 6 }), sv('line', { x1: 210, y1: 90, x2: 277, y2: 142, stroke: '#d4dcf0', 'stroke-width': 6 }), sv('circle', { cx: 210, cy: 90, r: 22, fill: '#ff7a7a' }), sv('circle', { cx: 143, cy: 142, r: 14, fill: '#eef2fb' }), sv('circle', { cx: 277, cy: 142, r: 14, fill: '#eef2fb' }), sv('path', { d: 'M187.9 107.2A28 28 0 0 0 232.1 107.2', fill: 'none', stroke: '#ffc52e', 'stroke-width': 2 })); tx(g, 210, 136, '104,5°', 'y sm'); } ctx.cap(k + (k === 'Kalotten' ? 'modell' : '-Modell')); };
          ['Kalotten', 'Kugel-Stab'].forEach(k => sbtn(ctx, k, () => show(k))); show('Kalotten');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'das Kugel-Stab-Modell', ok: 1 }, { t: 'das Kalottenmodell', fb: 'Die Kalotten überlappen. Die Winkel sieht man kaum.' }, { t: 'beide gleich', fb: 'Wechsle und vergleiche.' }],
          ok: 'Das Kalottenmodell zeigt dafür besser den Platzbedarf des Moleküls. Jedes Modell hat Stärken und Grenzen.' })
      }
    ]
  },

  /* ================= Lernbereich 2: Atombau ================= */
  {
    block: 1, title: 'Kern und Isotope', sub: 'C9 2',
    steps: [
      /*@ein*/
      { id: 'c1e1', pts: 1, ein: 1, erst: 1,
        q: 'Zwei Metallkugeln sehen genau gleich aus. Eine ist innen hohl. Wie findet man das heraus, ohne sie aufzuschneiden?',
        how: 'Lege die Kugeln auf die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zwei gleich aussehende Metallkugeln neben einer Balkenwaage');
          const beam = sv('g', { style: 'transition:transform 1s;transform-origin:210px 70px' }); beam.append(sv('rect', { x: 80, y: 66, width: 260, height: 8, rx: 3, fill: '#8f9cc0' }), sv('path', { d: 'M90 74v50M330 74v50', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('rect', { x: 60, y: 124, width: 60, height: 6, rx: 2, fill: '#8f9cc0' }), sv('rect', { x: 300, y: 124, width: 60, height: 6, rx: 2, fill: '#8f9cc0' }));
          s.append(sv('path', { d: 'M210 70L190 200h40z', fill: '#5058b0' }), beam);
          const K = [[150, 160], [270, 160]].map(([x, y]) => { const g = sv('g', { style: 'transition:transform 1s' }); g.append(sv('circle', { cx: x, cy: y, r: 22, fill: '#9aa6c4', stroke: '#0d1630', 'stroke-width': 1.4 }), sv('circle', { cx: x - 7, cy: y - 7, r: 6, fill: '#eef2fb', opacity: 0.4 })); s.append(g); return g; });
          sbtn(ctx, 'Auf die Waage legen', b => { b.disabled = true; K[0].style.transform = 'translate(-60px,-58px)'; K[1].style.transform = 'translate(60px,-58px)'; ctx.later(() => { beam.style.transform = 'rotate(8deg)'; K[0].style.transform = 'translate(-60px,-75px)'; K[1].style.transform = 'translate(60px,-41px)'; ctx.cap('Die rechte Kugel ist schwerer.'); }, 1000); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'durch Wiegen', ok: 1 }, { t: 'durch genaues Hinsehen', fb: 'Von außen sehen beide gleich aus.' }, { t: 'gar nicht', fb: 'Leg sie auf die Waage.' }],
          ok: 'Bei Atomen ist es ähnlich: Isotope eines Elements verhalten sich chemisch gleich. Sie unterscheiden sich nur in der Masse, weil ihr Kern verschieden viele Neutronen enthält.' })
      },
      /*@/ein*/
      {
        id: 'ki1', pts: 2, erst: 1,
        q: 'Ein Atomkern besteht aus Protonen und Neutronen, zusammen heißen sie Nukleonen. Der häufigste Kohlenstoff-Kern hat 6 Protonen und 6 Neutronen. Wie viele Nukleonen hat er?',
        how: 'Wechsle zwischen den beiden Kohlenstoff-Kernen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Atomkern aus roten Protonen und grauen Neutronen'), G = sv('g', {}); s.append(G); let n14 = false; const lab = tx(s, 210, 186, '', 'sm');
          const draw = () => { G.innerHTML = ''; const N = n14 ? 8 : 6, T = 6 + N; for (let i = 0; i < T; i++) { const a = i * 2.4, r = 6 + 4.2 * Math.sqrt(i); G.append(sv('circle', { cx: (210 + r * Math.cos(a)).toFixed(1), cy: (92 + r * Math.sin(a)).toFixed(1), r: 9, fill: i < 12 && i % 2 === 0 ? '#ff7a7a' : '#9aa6c4', stroke: '#0d1630' })); }
            lab.textContent = n14 ? 'Kohlenstoff-14: 6 Protonen, 8 Neutronen' : 'Kohlenstoff-12: 6 Protonen, 6 Neutronen'; };
          sbtn(ctx, 'Anderes Isotop', b => { n14 = !n14; draw(); ctx.cap(n14 ? 'Gleiches Element, zwei Neutronen mehr: ein anderes Isotop.' : ''); }); draw(); return s;
        },
        ui: Task.num({ sym: 'Nukleonen', v: 12, tol: 0, nopm: true, diag: v => v === 6 ? 'Zähle Protonen und Neutronen zusammen.' : null,
          ok: 'Die Nukleonenzahl steht im Namen: Kohlenstoff-12. Atome mit gleicher Protonenzahl, aber verschiedener Neutronenzahl heißen Isotope.' })
      },
      {
        id: 'c1', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Kohlenstoff-14 hat 6 Protonen. Wie viele Neutronen hat sein Kern?',
        how: 'Baue den Kern von Kohlenstoff-14.',
        scene: ctx => { const s = board(ctx, 420, 210, 'Kern von Kohlenstoff-12 mit 6 Protonen und 6 Neutronen, Kern von Kohlenstoff-14 zum Bauen');
          const nuc = (g, cx, n) => { g.innerHTML = ''; const P = []; for (let i = 0; i < 6 + n; i++) { const a = i * 2.4, d = 7 * Math.sqrt(i); P.push([cx + d * Math.cos(a), 92 + d * Math.sin(a), (i % 2 === 0 || i >= 2 * n) && P.filter(p => p[2]).length < 6]); } P.forEach(([x, y, p]) => g.append(sv('circle', { cx: x, cy: y, r: 9, fill: p ? '#ff7a7a' : '#9aa6c4', stroke: '#0d1630' }))); };
          const A = sv('g', {}), B = sv('g', {}); s.append(A, B); nuc(A, 110, 6); tx(s, 110, 176, 'Kohlenstoff-12', 'y'); const lb = tx(s, 310, 176, '', 'y'); let n = 0;
          s.append(sv('circle', { cx: 150, cy: 200, r: 6, fill: '#ff7a7a' })); tx(s, 160, 204, 'Proton', 'sm', 'start'); s.append(sv('circle', { cx: 240, cy: 200, r: 6, fill: '#9aa6c4' })); tx(s, 250, 204, 'Neutron', 'sm', 'start');
          const draw = () => { nuc(B, 310, n); lb.textContent = `Kohlenstoff-${6 + n}`; ctx.cap(n ? `6 Protonen und ${n} Neutron${n > 1 ? 'en' : ''}` : '6 Protonen, noch keine Neutronen'); };
          sbtn(ctx, '+ Neutron', () => { if (n < 10) n++; draw(); }); sbtn(ctx, '− Neutron', () => { if (n > 0) n--; draw(); }); draw(); return s; },
        ui: Task.num({ sym: 'Neutronen', v: 8, tol: 0, nopm: true, diag: v => v === 14 ? '14 ist die Nukleonenzahl: Protonen und Neutronen zusammen.' : v === 6 ? 'Sechs Neutronen hat Kohlenstoff-12.' : null,
          ok: `${Z('14 − 6 = 8')}. Die Zahl im Namen ist die Nukleonenzahl.` })
      },
      {
        id: 'c2', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Was bedeutet welcher Begriff?',
        how: 'Ändere die Zahl der Neutronen.',
        scene: ctx => { const s = board(ctx, 420, 170, 'Elementsymbol mit Nukleonenzahl oben und Protonenzahl unten'); tx(s, 210, 120, 'C', 'big').setAttribute('style', 'font-size:84px'); const top = tx(s, 176, 66, '14', 'y big', 'end'); tx(s, 176, 132, '6', 'b big', 'end'); tx(s, 300, 66, '← Nukleonenzahl', 'y sm', 'start'); tx(s, 300, 132, '← Protonenzahl', 'b sm', 'start');
          slider(ctx, { label: 'Neutronen', min: 6, max: 8, step: 1, value: 8, fmt: v => v, on: v => { top.textContent = 6 + v; ctx.cap(`Kohlenstoff-${6 + v}: Die untere Zahl bleibt 6.`); } }); return s; },
        ui: Task.match({ pairs: [['Protonenzahl', 'legt das Element fest'], ['Nukleonenzahl', 'Protonen und Neutronen zusammen'], ['Isotope', 'gleiche Protonenzahl, andere Neutronenzahl']],
          ok: 'Isotope eines Elements reagieren chemisch gleich, sie sind nur verschieden schwer.' })
      },
      {
        id: 'c4', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Das Chlorid-Ion ³⁵Cl⁻ hat 17 Protonen. Wie viele Elektronen hat es?',
        how: 'Baue das Ion: Setze Elektronen dazu.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Kern mit 17 Protonen und 18 Neutronen, darum Elektronen'), cx = 150, cy = 110, r = RND(5);
          s.append(sv('circle', { cx, cy, r: 92, fill: '#1b1070', opacity: 0.6, stroke: '#5058b0', 'stroke-dasharray': '4 5' }), sv('circle', { cx, cy, r: 18, fill: '#ff8a80', stroke: '#0d1630' })); tx(s, cx, cy + 5, '17+', 'sm fs-d');
          const P = [...Array(20)].map((_, i) => { const a = i / 20 * 6.283 + r() * 0.2, d = 36 + (i % 3) * 18 + r() * 8; return [cx + Math.cos(a) * d, cy + Math.sin(a) * d]; });
          const g = sv('g', {}); s.append(g); const t1 = tx(s, 400, 80, 'Protonen: 17', 'r', 'end'), t2 = tx(s, 400, 110, '', 'b', 'end'), t3 = tx(s, 400, 150, '', 'big', 'end'); let n = 17;
          const draw = () => { g.innerHTML = ''; for (let i = 0; i < n; i++) g.append(sv('circle', { cx: P[i][0], cy: P[i][1], r: 4.5, fill: '#7fb0ff' })); t2.textContent = 'Elektronen: ' + n; const q = 17 - n; t3.textContent = 'Ladung ' + (q > 0 ? q + '+' : q < 0 ? -q + '−' : '0'); t3.setAttribute('class', 't big ' + (q === -1 ? 'g' : 'dim')); };
          sbtn(ctx, '+ Elektron', () => { n = n < 20 ? n + 1 : 16; draw(); }); draw();
          return s;
        },
        ui: Task.num({ sym: 'Elektronen', v: 18, tol: 0, nopm: true, diag: v => v === 17 ? 'So viele hat das ungeladene Atom. Das Minus bedeutet ein Elektron mehr.' : v === 16 ? 'Ein Minus heißt: ein Elektron dazu, nicht weg.' : v === 35 ? '35 ist die Nukleonenzahl.' : null,
          ok: '17 Protonen, 18 Elektronen: Die Ladung ist 1−. Die 35 zählt Protonen und Neutronen, also hat der Kern 18 Neutronen.' })
      },
      {
        id: 'c5', pts: 2, erst: 6,
        q: 'Isotope desselben Elements oder verschiedene Elemente?',
        how: 'Tippe auf ein Atom: Was steckt im Kern?',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Sechs Atomkerne mit Symbolen');
          [['¹²C', 6, 6], ['¹⁴C', 6, 8], ['¹⁴N', 7, 7], ['¹⁶O', 8, 8], ['¹⁸O', 8, 10], ['¹H', 1, 0]].forEach(([n, p, nn], i) => { const x = 40 + i * 68, g = sv('g', {}); g.append(sv('rect', { x: x - 30, y: 20, width: 60, height: 120, rx: 10, fill: '#1b1070', stroke: '#5058b0' }));
            for (let k = 0; k < p + nn; k++) { const a = k * 2.4, d = 3 * Math.sqrt(k); g.append(sv('circle', { cx: x + Math.cos(a) * d, cy: 70 + Math.sin(a) * d, r: 3.4, fill: k % 2 || k >= 2 * p ? '#9aa6c4' : '#ff8a80', stroke: '#0d1630', 'stroke-width': 0.6 })); }
            tx(g, x, 124, n, 'y'); s.append(g); tap(g, () => ctx.cap(`${n}: ${p} Protonen, ${nn} Neutronen`), n); });
          return s;
        },
        ui: Task.classify({ cats: ['Isotope desselben Elements', 'verschiedene Elemente'],
          items: [{ t: '¹²C und ¹⁴C', a: 0 }, { t: '¹⁴C und ¹⁴N', a: 1, fb: 'Gleiche Nukleonenzahl, aber 6 und 7 Protonen: zwei Elemente.' }, { t: '¹⁶O und ¹⁸O', a: 0 }, { t: '¹⁶O und ¹⁴N', a: 1 }],
          ok: 'Über das Element entscheidet allein die Protonenzahl. Isotope unterscheiden sich nur in der Zahl der Neutronen.' })
      },
      {
        id: 'c6', pts: 2, erst: 3,
        q: 'Wasserstoff hat drei Isotope: Protium, Deuterium und Tritium. Wie viele Neutronen hat jedes?',
        how: 'Tippe auf einen Kern.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Drei Wasserstoffkerne mit null, einem und zwei Neutronen');
          [['¹H', 0], ['²H', 1], ['³H', 2]].forEach(([n, k], i) => { const x = 90 + i * 120, g = sv('g', {}); g.append(sv('circle', { cx: x, cy: 70, r: 44, fill: '#1b1070', stroke: '#5058b0', 'stroke-dasharray': '4 5' }), sv('circle', { cx: x - (k ? 6 : 0), cy: 70, r: 8, fill: '#ff8a80', stroke: '#0d1630' })); for (let j = 0; j < k; j++) g.append(sv('circle', { cx: x + 6 + j * 4, cy: 70 + (j ? -9 : 0), r: 8, fill: '#9aa6c4', stroke: '#0d1630' })); g.append(sv('circle', { cx: x + 40, cy: 52, r: 4.5, fill: '#7fb0ff' })); tx(g, x, 140, n, 'y'); s.append(g); tap(g, () => ctx.cap(`${n}: Nukleonenzahl ${k + 1}`), n); });
          return s;
        },
        ui: Task.match({ pairs: [['Protium ¹H', '0 Neutronen'], ['Deuterium ²H', '1 Neutron'], ['Tritium ³H', '2 Neutronen']],
          ok: 'Alle drei haben ein Proton und ein Elektron und reagieren gleich. „Schweres Wasser“ enthält Deuterium statt Protium.' })
      },
      {
        id: 'mi1', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Was König Midas berührte, wurde der Sage nach zu Gold. Alchemisten wollten Blei in Gold verwandeln. Welches Element vorliegt, entscheidet allein die Zahl der Protonen im Kern. Wie viele Protonen müsste ein Blei-Kern verlieren, damit ein Gold-Kern daraus wird?',
        how: 'Verändere die Protonenzahl und beobachte, welches Element entsteht.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Atomkern mit einstellbarer Protonenzahl, darunter Name und Symbol des Elements');
          const E = { 76: ['Os', 'Osmium'], 77: ['Ir', 'Iridium'], 78: ['Pt', 'Platin'], 79: ['Au', 'Gold'], 80: ['Hg', 'Quecksilber'], 81: ['Tl', 'Thallium'], 82: ['Pb', 'Blei'], 83: ['Bi', 'Bismut'] };
          const kern = sv('circle', { cx: 130, cy: 96, r: 58, fill: '#8f9cc0', stroke: '#0d1630', 'stroke-width': 2 }); s.append(kern);
          const zt = tx(s, 130, 92, '', 'big fs-d'), zu = tx(s, 130, 116, 'Protonen', 'sm fs-d');
          const sym = tx(s, 300, 100, '', 'big'), nam = tx(s, 300, 132, '', ''); sym.style.fontSize = '48px';
          tx(s, 300, 30, 'Element', 'dim sm');
          const set = z => { const [a, n] = E[z]; zt.textContent = z; sym.textContent = a; nam.textContent = n;
            const au = z === 79; kern.setAttribute('fill', au ? '#e8c24a' : '#8f9cc0'); [zt, zu].forEach(t => t.style.fill = au ? '#1a1530' : ''); sym.setAttribute('class', 't ' + (au ? 'y' : '')); sym.style.fontSize = '48px';
            ctx.cap(au ? 'Gold: genau 79 Protonen.' : z === 82 ? 'Blei: 82 Protonen.' : ''); };
          slider(ctx, { label: 'Protonen im Kern', min: 76, max: 83, step: 1, value: 82, fmt: v => v, on: set }); set(82);
          return s;
        },
        ui: Task.num({ sym: 'Protonen', v: 3, tol: 0, nopm: true, diag: v => v === 79 ? 'Das ist die Protonenzahl von Gold. Gefragt ist der Unterschied zu Blei.' : v === 82 ? 'Das ist die Protonenzahl von Blei. Wie viele müssen weg?' : null,
          ok: `${Z('82 − 79 = 3')}. Schon ein Proton mehr oder weniger ergibt ein anderes Element. Chemische Reaktionen verändern nur die Elektronenhülle, nie den Kern. Darum kann keine Reaktion Blei in Gold verwandeln, und Midas' Wunsch blieb eine Sage.` })
      },
      {
        id: 'c3', pts: 2, erst: { n: 4, oft: 1 },
        q: 'Chlor besteht zu drei Vierteln aus Cl-35 und zu einem Viertel aus Cl-37. Welche mittlere Atommasse hat Chlor?',
        how: 'Lege vier Atome auf die Waage, wie sie in der Natur vorkommen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Atomwaage, auf die nacheinander drei Atome Chlor-35 und ein Atom Chlor-37 gelegt werden'), M = [35, 35, 37, 35], g = sv('g', {}); let n = 0;
          s.append(sv('rect', { x: 60, y: 120, width: 300, height: 10, rx: 4, fill: '#c8ccd6' }), sv('rect', { x: 90, y: 130, width: 240, height: 54, rx: 8, fill: '#2b3350', stroke: '#8a93a6' }), sv('rect', { x: 140, y: 140, width: 140, height: 34, rx: 4, fill: '#1b2414' }), g); const l = tx(s, 210, 164, '', 'g big');
          const zeig = () => { g.innerHTML = ''; for (let i = 0; i < n; i++) { const x = 102 + i * 72, r = M[i] === 37 ? 33 : 30; g.append(sv('circle', { cx: x, cy: 120 - r, r, fill: M[i] === 37 ? '#2fa86e' : '#4fd494', stroke: '#0d1630' })); tx(g, x, 125 - r, M[i] + ' u', 'ink sm').setAttribute('style', 'font-weight:700'); } l.textContent = M.slice(0, n).reduce((a, b) => a + b, 0) + ' u'; };
          sbtn(ctx, 'Atom auflegen', () => { n = n >= 4 ? 0 : n + 1; zeig(); }); zeig();
          return s;
        },
        ui: Task.num({ sym: 'm', post: 'u', v: 35.5, tol: 0.02, nopm: true, diag: v => v === 36 ? 'Das wäre der Mittelwert, wenn beide Isotope gleich häufig wären.' : v === 142 ? 'So viel wiegen vier Atome zusammen.' : null,
          ok: `${Z(`${FR('3 · 35 u + 37 u', '4')} = 35,5 u`)}. Deshalb steht im Periodensystem bei Chlor keine ganze Zahl.` })
      }
    ]
  },
  {
    block: 1, title: 'Energiestufen', sub: 'C9 2',
    steps: [
      /*@ein*/
      { id: 'd1e1', pts: 1, ein: 1, erst: { max: 1 },
        q: 'Ein Ball liegt auf einer Treppe. Er kann auf jeder Stufe liegen bleiben. Kann er auch zwischen zwei Stufen liegen bleiben?',
        how: 'Schiebe den Ball die Treppe hinauf.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Eine Treppe mit vier Stufen und ein Ball');
          let d = 'M40 200'; for (let k = 0; k < 4; k++) d += `h70v-40`; d += 'h60V200z'; s.append(sv('path', { d, fill: '#5058b0', stroke: '#8f9cc0' }));
          const ball = sv('circle', { r: 14, fill: '#ffc52e', style: 'transition:cx .4s,cy .4s' }); s.append(ball); const lab = tx(s, 30, 30, '', 'y', 'start');
          const set = v => { const k = Math.round(v); ball.setAttribute('cx', 75 + k * 70); ball.setAttribute('cy', 200 - k * 40 - 14); lab.textContent = `Stufe ${k}`; };
          slider(ctx, { label: 'Ball schieben', min: 0, max: 4, step: 0.1, value: 0, fmt: v => 'Stufe ' + Math.round(v), on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein, er kann nur bestimmte Höhen haben.', ok: 1 }, { t: 'Ja, jede beliebige Höhe ist möglich.', fb: 'Schiebe langsam: Wo bleibt der Ball liegen?' }, { t: 'Nur auf der obersten Stufe.', fb: 'Er bleibt auf jeder Stufe liegen.' }],
          ok: 'Ganz ähnlich haben Elektronen im Atom nur bestimmte Energiewerte, die Energiestufen. Dazwischen gibt es keine.' })
      },
      /*@/ein*/
      {
        id: 'eb1', pts: 2, erst: { max: 1 },
        q: 'Um einem Atom ein Elektron zu entreißen, muss man Energie aufwenden: die Ionisierungsenergie. Welches Elektron eines Natrium-Atoms lässt sich am leichtesten entfernen?',
        how: 'Erhöhe die zugeführte Energie.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Natrium-Atom mit seinen Energiestufen; die zugeführte Energie ist einstellbar');
          const E = shells(s, 160, 100, [2, 8, 1], { R: [20, 42, 70], lab: 'Na', er: 5.5, nr: 13 }), e = E.find(o => o.k === 2).e, lab = tx(s, 330, 100, '', 'sm');
          slider(ctx, { label: 'Energie', min: 0, max: 600, step: 100, value: 0, fmt: v => v + ' kJ/mol', on: v => { const weg = v >= 500; e.style.transition = 'transform 1s'; e.style.transform = weg ? 'translate(150px,-60px)' : ''; lab.textContent = weg ? 'Na⁺ + e⁻' : 'Na'; ctx.cap(weg ? 'Ab etwa 500 kJ/mol löst sich das äußerste Elektron.' : v ? 'Noch zu wenig Energie.' : ''); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'das einzelne Elektron auf der äußersten Stufe', ok: 1 }, { t: 'ein Elektron ganz innen', fb: 'Innen ist das Elektron dem Kern am nächsten und wird am stärksten festgehalten.' }, { t: 'Alle lassen sich gleich leicht entfernen.', fb: 'Schiebe den Regler: Es löst sich zuerst nur eines.' }],
          ok: 'Das äußerste Elektron ist am weitesten vom Kern entfernt. Die Ionisierungsenergie verrät also, auf welcher Stufe ein Elektron sitzt.' })
      },
      {
        id: 'd1', pts: 2, erst: 3,
        q: 'Elektronen eines Natrium-Atoms werden nacheinander entfernt. Warum ist die zweite Ionisierungsenergie fast zehnmal so groß wie die erste?',
        how: 'Tippe auf einen Balken.',
        scene: ctx => { const s = board(ctx, 420, 230, 'Ionisierungsenergien von Natrium: eine kleine, dann acht mittlere, dann zwei sehr große'), V = [5.1, 47, 72, 99, 138, 172, 208, 264, 300, 1465, 1649], R = [];
          tx(s, 16, 18, 'Energie in eV (Stufen gestaucht)', 'dim sm', 'start'); s.append(sv('path', { class: 'ax', d: 'M30 200H410' }));
          V.forEach((v, i) => { const h = 20 + Math.log10(v) * 52, x = 40 + i * 33, r = sv('rect', { x, y: 200 - h, width: 24, height: h, rx: 3, fill: i === 0 ? '#ffc52e' : i < 9 ? '#7fb0ff' : '#ff7a7a' }); s.append(r); R.push(r); tx(s, x + 12, 216, i + 1, 'dim sm'); tap(r, () => { R.forEach(q => q.setAttribute('opacity', q === r ? 1 : 0.4)); ctx.cap(`Elektron ${i + 1}: ${dn(v, 1)} eV`); }, 'Elektron ' + (i + 1)); });
          tx(s, 52, 120, 'außen', 'y sm'); tx(s, 184, 56, '8 auf der mittleren Stufe', 'b sm'); tx(s, 324, 44, 'innen', 'r sm', 'end'); tx(s, 410, 230, 'Nr. des Elektrons', 'dim sm', 'end'); return s; },
        ui: Task.mc({ opts: [{ t: 'Das zweite Elektron sitzt auf einer tieferen Stufe.', ok: 1 }, { t: 'Das zweite Elektron ist schwerer.', fb: 'Alle Elektronen sind gleich.' }, { t: 'Nach dem ersten Elektron ist das Atom wieder ungeladen.', fb: 'Es ist dann ein positives Ion.' }],
          ok: 'Die Sprünge zeigen die Stufen: 1 Elektron außen, darunter 8, ganz innen 2. Natrium hat die Elektronenkonfiguration 2, 8, 1.' })
      },
      {
        id: 'd2', pts: 2,
        q: 'Setze die 17 Elektronen eines Chlor-Atoms auf die Energiestufen.<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Auf die erste Stufe passen 2 Elektronen, auf die zweite 8. Auf der dritten sitzen bis zum Element Argon höchstens 8. Im Periodensystem heißen die Spalten Hauptgruppen, die Zeilen Perioden.</span>',
        how: 'Tippe auf eine Stufe, um dort ein Elektron zu setzen.',
        scene: ctx => levelScene(ctx, 17),
        ui: Task.goal({ check: ctx => ctx.lv.join() === '2,8,7',
          diag: ctx => { const n = ctx.lv[0] + ctx.lv[1] + ctx.lv[2]; return n !== 17 ? `Gesetzt sind ${n} Elektronen, Chlor hat 17.` : 'Die unteren Stufen werden zuerst ganz gefüllt.'; },
          solve: ctx => { ctx.lv = [2, 8, 7]; ctx.lvDraw(); },
          ok: 'Chlor: 2, 8, 7. Auf der äußersten Stufe sitzen 7 Valenzelektronen, genau so viele wie die Nummer der Hauptgruppe.' })
      },
      {
        id: 'd4', pts: 2,
        q: 'Setze die 13 Elektronen eines Aluminium-Atoms auf die Energiestufen.',
        how: 'Tippe auf eine Stufe, um dort ein Elektron zu setzen.',
        scene: ctx => levelScene(ctx, 13),
        ui: Task.goal({ check: ctx => ctx.lv.join() === '2,8,3',
          diag: ctx => { const n = ctx.lv[0] + ctx.lv[1] + ctx.lv[2]; return n !== 13 ? `Gesetzt sind ${n} Elektronen, Aluminium hat 13.` : 'Fülle die unteren Stufen zuerst ganz.'; },
          solve: ctx => { ctx.lv = [2, 8, 3]; ctx.lvDraw(); },
          ok: 'Aluminium: 2, 8, 3. Drei Valenzelektronen, also III. Hauptgruppe, und drei besetzte Stufen, also 3. Periode.' })
      },
      {
        id: 'd3', pts: 2, erst: 3,
        q: 'Natrium färbt die Flamme gelb. Durch ein Prisma betrachtet, zeigt dieses Licht nur eine gelbe Linie. Warum keine ganze Farbskala?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">In der heißen Flamme werden Elektronen auf höhere Stufen gehoben. Fallen sie zurück, senden sie Licht aus. Die Stufen liegen fest.</span>',
        how: 'Wähle ein Element.',
        scene: ctx => { const s = board(ctx, 420, 210, 'Farbskala des Glühlampenlichts und Linienspektren von Natrium, Lithium und Kalium'), X = nm => 30 + (nm - 400) / 380 * 360;
          const d = sv('defs', {}); d.innerHTML = '<linearGradient id="spek"><stop offset="0" stop-color="#7a2cff"/><stop offset=".16" stop-color="#3060ff"/><stop offset=".3" stop-color="#20c8e0"/><stop offset=".42" stop-color="#40d040"/><stop offset=".52" stop-color="#f0e030"/><stop offset=".62" stop-color="#ff8a20"/><stop offset=".78" stop-color="#e02020"/><stop offset="1" stop-color="#600000"/></linearGradient>'; s.append(d);
          tx(s, 30, 30, 'Glühlampe', 'dim sm', 'start'); s.append(sv('rect', { x: 30, y: 38, width: 360, height: 30, fill: 'url(#spek)' }));
          const lab = tx(s, 30, 102, '', 'y sm', 'start'), g = sv('g', {}); s.append(sv('rect', { x: 30, y: 110, width: 360, height: 30, fill: '#05070f', stroke: '#5058b0' }), g);
          tx(s, 30, 160, 'violett', 'dim sm', 'start'); tx(s, 390, 160, 'rot', 'dim sm', 'end');
          const L = { Natrium: [[589, '#ffb000']], Lithium: [[610, '#ff8a20'], [671, '#ff2a55']], Kalium: [[404, '#8a40ff'], [767, '#c00000']] };
          const show = k => { g.innerHTML = ''; lab.textContent = k; L[k].forEach(([nm, c]) => g.append(sv('rect', { x: X(nm) - 2, y: 110, width: 4, height: 30, fill: c }))); };
          Object.keys(L).forEach(k => sbtn(ctx, k, () => show(k))); show('Natrium'); tx(s, 210, 194, 'Jedes Element hat seine eigenen Linien.', 'dim sm'); return s; },
        ui: Task.mc({ opts: [{ t: 'Elektronen springen nur zwischen festen Energiestufen.', ok: 1 }, { t: 'Das Prisma lässt nur den gelben Teil des Lichts hindurch.', fb: 'Glühlampenlicht zeigt durch dasselbe Prisma alle Farben.' }, { t: 'Natrium-Atome sind selbst gelb.', fb: 'Das Licht entsteht erst in der heißen Flamme.' }],
          ok: 'In der Flamme werden Elektronen auf höhere Stufen gehoben. Fallen sie zurück, wird genau die Energiedifferenz als Licht frei. Die Linien sind ein Fingerabdruck des Elements und ein Beleg für die Energiestufen.' })
      },
      {
        id: 'd8', pts: 2, erst: 3,
        q: 'Ein unbekanntes Salz färbt die Flamme. Sein Licht zeigt im Spektroskop die Linien ganz unten. Welches Element enthält es?',
        how: 'Vergleiche die Linien mit den bekannten Spektren.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Linienspektren von Lithium, Natrium, Kalium und einer unbekannten Probe'), X = nm => 60 + (nm - 400) * 0.92;
                    const L = [['Lithium', [610, 670]], ['Natrium', [589]], ['Kalium', [405, 766]], ['Probe', [610, 670]]];
          L.forEach(([n, ls], i) => { const y = 20 + i * 50; s.append(sv('rect', { x: X(400), y, width: X(780) - X(400), height: 32, fill: '#05070f', stroke: '#5058b0' })); tx(s, 52, y + 21, n, i === 3 ? 'y sm' : 'sm', 'end'); ls.forEach(nm => s.append(sv('rect', { x: X(nm) - 2, y, width: 4, height: 32, fill: nm < 450 ? '#6a3cd0' : nm < 600 ? '#f0e040' : nm < 640 ? '#ff9a30' : '#e03030' }))); });
          const hl = sv('rect', { x: X(400) - 4, y: 16, width: X(780) - X(400) + 8, height: 40, rx: 6, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2, opacity: 0 }); s.append(hl);
          L.slice(0, 3).forEach(([n], i) => sbtn(ctx, n, () => { hl.setAttribute('y', 16 + i * 50); hl.setAttribute('opacity', 1); ctx.cap(`Vergleich mit ${n}`); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Lithium', ok: 1 }, { t: 'Natrium', fb: 'Natrium hat eine einzige gelbe Linie.' }, { t: 'Kalium', fb: 'Kalium hat Linien ganz links und ganz rechts.' }],
          ok: 'Jedes Element hat seine eigenen Linien, wie einen Fingerabdruck. So entdeckte man sogar Helium zuerst im Licht der Sonne.' })
      },
      {
        id: 'd9', pts: 2, erst: 1,
        q: 'Ein Elektron springt von einer höheren auf eine tiefere Stufe und sendet Licht aus. Welcher Sprung gibt das energiereichere, blauere Licht?',
        how: 'Lass die Elektronen springen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Energiestufen mit zwei Sprüngen: einem großen und einem kleinen');
          [190, 120, 80, 60].forEach((y, k) => { s.append(sv('line', { x1: 60, y1: y, x2: 380, y2: y, stroke: '#5058b0', 'stroke-width': 2 })); tx(s, 54, y + 5, (k + 1) + '.', 'dim sm', 'end'); });
          const J = [[140, 60, 120, '#3a7aff', 'A', 10], [280, 80, 120, '#e03030', 'B', 15]].map(([x, y1, y2, c, n, h]) => /* h: halbe Wellenlänge, 2 : 3 passend zu den Stufenabständen 60 und 40 */ { const e = sv('circle', { cx: x, cy: y1, r: 7, fill: '#7fb0ff', style: 'transition:cy .8s' }), w = sv('path', { d: `M${x + 14} ${(y1 + y2) / 2}q${h / 2} -8 ${h} 0${`t${h} 0`.repeat(60 / h - 1)}`, fill: 'none', stroke: c, 'stroke-width': 3, opacity: 0, style: 'transition:opacity .4s' }); s.append(sv('path', { d: `M${x} ${y1 + 8}V${y2 - 8}`, stroke: '#8f9cc0', 'stroke-dasharray': '3 3' }), e, w); tx(s, x, 214, 'Sprung ' + n, 'y sm'); return [e, w, y1, y2]; });
          sbtn(ctx, 'Springen lassen', () => { J.forEach(([e, w, y1, y2]) => { e.setAttribute('cy', y1); w.setAttribute('opacity', 0); ctx.later(() => { e.setAttribute('cy', y2); ctx.later(() => w.setAttribute('opacity', 1), 600); }, 100); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sprung A, denn er überbrückt den größeren Energieunterschied.', ok: 1 }, { t: 'Sprung B, denn er beginnt weiter unten.', fb: 'Entscheidend ist der Abstand zwischen Anfang und Ende.' }, { t: 'Beide gleich, denn beide enden auf derselben Stufe.', fb: 'Vergleiche, wo die Sprünge beginnen.' }],
          ok: 'Je größer der Sprung, desto energiereicher das Licht: blau und violett. Kleine Sprünge geben rotes Licht.' })
      },
      {
        id: 'd6', pts: 2, erst: 4,
        q: 'In der I. Hauptgruppe sinkt die erste Ionisierungsenergie von Lithium bis Rubidium. Warum lässt sich das Außenelektron immer leichter abtrennen?',
        how: 'Tippe auf ein Atom.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Atome von Lithium bis Rubidium, daneben die erste Ionisierungsenergie');
          [['Li', 520, 2], ['Na', 496, 3], ['K', 419, 4], ['Rb', 403, 5]].forEach(([e, E, n], i) => { const x = 60 + i * 96, g = sv('g', {}); g.append(sv('rect', { x: x - 46, y: 20, width: 92, height: 186, fill: 'transparent' })); for (let k = 1; k <= n; k++) g.append(sv('circle', { cx: x, cy: 80, r: 8 + k * 8, fill: 'none', stroke: '#5058b0' })); g.append(sv('circle', { cx: x, cy: 80, r: 5, fill: '#ff8a80' }), sv('circle', { cx: x + 8 + n * 8, cy: 80, r: 4, fill: '#7fb0ff' })); tx(g, x, 150, e, 'y');
            const bar = sv('rect', { x: x - 20, y: 200 - E / 10, width: 40, height: E / 10, fill: '#ffc52e', opacity: 0 }); g.append(bar); s.append(g); tap(g, () => { bar.setAttribute('opacity', 0.8); ctx.cap(`${e}: ${E} kJ/mol, ${n} besetzte Stufen`); }, e); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Außenelektron ist weiter vom Kern entfernt.', ok: 1 }, { t: 'Der Kern hat von oben nach unten weniger Protonen.', fb: 'Die Protonenzahl steigt von Li zu Rb sogar.' }, { t: 'Die Atome haben mehr Valenzelektronen.', fb: 'Alle Alkalimetalle haben genau ein Valenzelektron.' }],
          ok: 'Darum reagieren die Alkalimetalle nach unten immer heftiger: Ihr einziges Außenelektron geben sie immer leichter ab.' })
      },
      {
        id: 'd7', pts: 2, erst: { max: 1 },
        q: 'In der 2. Periode werden die Atome von Lithium bis Fluor kleiner, obwohl Elektronen hinzukommen. Warum?',
        how: 'Gehe die Periode entlang.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Atomradien in der zweiten Periode'), D = [['Li', 152, 3], ['Be', 112, 4], ['B', 85, 5], ['C', 77, 6], ['N', 75, 7], ['O', 73, 8], ['F', 72, 9]];
          const C = D.map(([e, r], i) => { const x = 34 + i * 58, c = sv('circle', { cx: x, cy: 90, r: r / 5.6, fill: '#1b1070', stroke: '#5058b0' }); s.append(c); tx(s, x, 160, e, 'sm'); return c; });
          const core = sv('circle', { cy: 90, r: 4, fill: '#ff8a80' }), lab = tx(s, 210, 190, '', 'y sm'); s.append(core);
          const set = i => { C.forEach((c, k) => c.setAttribute('stroke', k === i ? '#ffc52e' : '#5058b0')); core.setAttribute('cx', 34 + i * 58); lab.textContent = `${D[i][0]}: ${D[i][2]} Protonen, Radius ${D[i][1]} pm`; };
          slider(ctx, { label: 'Element', min: 0, max: 6, step: 1, value: 0, fmt: v => D[v][0], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Kernladung steigt und zieht die Elektronen stärker an.', ok: 1 }, { t: 'Die Elektronen werden kleiner.', fb: 'Elektronen sind alle gleich.' }, { t: 'Es kommt eine neue Stufe hinzu, die viel näher am Kern liegt.', fb: 'In einer Periode bleibt die Zahl der besetzten Stufen gleich.' }],
          ok: 'In der Periode wächst die Kernladung, in der Gruppe kommt eine Stufe hinzu. So erklären sich die Trends im Periodensystem.' })
      }
    ]
  },
  {
    block: 1, title: 'Edelgasregel', sub: 'C9 2',
    steps: [
      /*@ein*/
      { id: 'e1e1', pts: 1, ein: 1, erst: 2,
        q: 'Ein Ballon ist mit Wasserstoff gefüllt, einer mit Helium. Beide werden an eine Kerzenflamme gehalten. Warum füllt man Partyballons mit Helium?',
        how: 'Halte die Ballons an die Flamme.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Ballons an Schnüren, darunter eine brennende Kerze auf dem Labortisch', 40, 400);
          xg(s, XKERZE(260, 90, true) + XL(380, 360, 'Kerze', 272, 340));
          const B = [[150, '#ff7a7a', 'H₂', 'Wasserstoff'], [370, '#7fb0ff', 'He', 'Helium']].map(([x, c, n, w]) => { const g = sv('g', { style: 'transition:transform .8s' }); xg(g, `<path d="M${x} 166q-6 40 4 90" stroke="#d4dcf0" fill="none"/><ellipse cx="${x}" cy="120" rx="38" ry="46" fill="${c}" stroke="#0d1630"/><path d="M${x - 5} 166h10l-5 -6z" fill="${c}"/><ellipse cx="${x - 12}" cy="100" rx="8" ry="14" fill="#fff" opacity=".25"/><text x="${x}" y="126" font-size="16" font-weight="700" fill="#0d1630" text-anchor="middle">${n}</text><text x="${x}" y="62" font-size="12" fill="#aeb8d0" text-anchor="middle">${w}</text>`); s.append(g); return [g, x]; });
          const boom = sv('g', { opacity: 0, style: 'transition:opacity .2s' }); let bm = ''; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; bm += `<path d="M${(260 + Math.cos(a) * 26).toFixed(1)} ${(196 + Math.sin(a) * 26).toFixed(1)}L${(260 + Math.cos(a) * 60).toFixed(1)} ${(196 + Math.sin(a) * 60).toFixed(1)}" stroke="#ffc52e" stroke-width="3"/>`; } boom.innerHTML = bm + `<circle cx="260" cy="196" r="30" fill="url(#x-hell)"/>`; s.append(boom);
          sbtn(ctx, 'Wasserstoff-Ballon', b => { b.disabled = true; B[0][0].style.transform = 'translate(110px,76px)'; ctx.later(() => { B[0][0].setAttribute('opacity', 0); boom.setAttribute('opacity', 1); ctx.cap('Knall: Der Wasserstoff verbrennt schlagartig.'); ctx.later(() => boom.setAttribute('opacity', 0), 600); }, 800); });
          sbtn(ctx, 'Helium-Ballon', b => { B[1][0].style.transform = 'translate(-110px,76px)'; ctx.later(() => { ctx.cap('Der Ballon platzt höchstens, aber nichts brennt.'); B[1][0].style.transform = ''; }, 1400); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Helium reagiert nicht mit Sauerstoff.', ok: 1 }, { t: 'Helium ist etwas schwerer als Wasserstoff.', fb: 'Leichter als Luft sind beide. Der Unterschied zeigt sich an der Flamme.' }, { t: 'Helium riecht besser.', fb: 'Beide Gase sind geruchlos.' }],
          ok: 'Helium ist ein Edelgas. Edelgase gehen fast keine Reaktionen ein. Warum, erklärt ihre Elektronenhülle.' })
      },
      /*@/ein*/
      {
        id: 'e1', pts: 2, erst: 3,
        q: 'Schwefel steht in der VI. Hauptgruppe. Wie viele Valenzelektronen hat ein Schwefel-Atom?',
        how: 'Tippe auf ein Element.',
        scene: ctx => pseScene(ctx, ['S']),
        ui: Task.num({ sym: 'Valenzelektronen', v: 6, tol: 0, nopm: true, diag: v => v === 3 ? 'Die 3 ist die Periode. Die Hauptgruppe nennt die Valenzelektronen.' : v === 16 ? '16 sind alle Elektronen, gefragt sind die äußersten.' : null,
          ok: 'Hauptgruppe VI: 6 Valenzelektronen. Die Periode nennt die Zahl der besetzten Stufen.' })
      },
      {
        id: 'e4', pts: 2, erst: 4,
        q: 'Die Edelgase tragen griechische Namen. Was bedeuten sie?',
        how: 'Tippe auf ein Edelgas: Wofür nutzt man es?',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Vier Leuchtröhren mit Neon, Argon, Krypton und Xenon');
          [['Ne', 'Neon', '#ff5a3a', '1898 als neues, bis dahin unbekanntes Gas in der Luft entdeckt. Leuchtet rot-orange in Leuchtreklamen.'], ['Ar', 'Argon', '#c08aff', 'Reagiert mit nichts, ist also untätig, träge. Schutzgas in Glühlampen und beim Schweißen.'], ['Kr', 'Krypton', '#d8e8ff', 'Hielt sich in winzigen Mengen in flüssiger Luft versteckt, bis man es fand.'], ['Xe', 'Xenon', '#a8c8ff', 'Wurde als fremdes, unbekanntes Gas in den Krypton-Resten gefunden. Helles Licht in Scheinwerfern.']].forEach(([e, n, c, h], i) => {
            const x = 60 + i * 100, g = sv('g', {}); g.append(sv('rect', { x: x - 16, y: 20, width: 32, height: 110, rx: 16, fill: c, opacity: 0.35, stroke: '#d4dcf0' }), sv('rect', { x: x - 8, y: 28, width: 16, height: 94, rx: 8, fill: c, opacity: 0.8 })); tx(g, x, 154, e, 'y big'); tx(g, x, 178, n, 'sm'); s.append(g); tap(g, () => ctx.cap(`${n}: ${h}`), n); });
          return s;
        },
        ui: Task.match({ pairs: [['Neon', 'das Neue'], ['Argon', 'das Träge'], ['Krypton', 'das Verborgene'], ['Xenon', 'das Fremde']],
          ok: 'Argon, „das Träge“, sagt es schon: Mit acht Valenzelektronen (Helium: zwei) haben die Edelgase eine besonders stabile Hülle und reagieren kaum.' })
      },
      {
        id: 'e2', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Welches Ion bildet ein Magnesium-Atom? Edelgase haben eine volle äußerste Stufe.',
        how: 'Nimm dem Atom nacheinander Elektronen weg. Wann hat es die Stufen eines Edelgases?',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Magnesium-Atom, dem nacheinander Elektronen entzogen werden'), g = sv('g', {}); s.append(g); let e = 12;
          const zeig = () => { g.innerHTML = ''; const L = []; let n = e; [2, 8, 8].forEach(k => { if (n > 0) { L.push(Math.min(k, n)); n -= k; } }); shells(g, 130, 112, L, { R: [26, 54, 86], lab: 'Mg', er: 6 }); tx(g, 320, 74, '12 Protonen', ''); tx(g, 320, 104, e + ' Elektronen', ''); tx(g, 320, 134, 'Stufen ' + L.join(', '), 'y'); tx(g, 320, 164, e === 10 ? 'wie das Edelgas Neon' : 'kein Edelgas', e === 10 ? 'g' : 'dim'); };
          sbtn(ctx, '1 Elektron abgeben', () => { e = e <= 9 ? 12 : e - 1; zeig(); }); zeig();
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'zweifach positiv: Mg²⁺', ok: 1 }, { t: 'zweifach negativ: Mg²⁻', fb: 'Vergleiche Protonen und Elektronen: Wovon sind mehr da?' }, { t: 'einfach positiv: Mg⁺', fb: 'Mit einem Elektron weniger sind die Stufen noch nicht wie bei Neon.' }],
          ok: 'Mit 12 Protonen und 10 Elektronen ist das Ion zweifach positiv. Metalle geben ihre Valenzelektronen ab und erreichen so die Konfiguration des vorigen Edelgases.' })
      },
      {
        id: 'e3', pts: 2, erst: 2,
        q: 'Bildet das Element Kationen oder Anionen?',
        how: 'Tippe auf einen Kasten.',
        scene: ctx => { const s = board(ctx, 420, 170, 'Metalle links geben Elektronen ab, Nichtmetalle rechts nehmen Elektronen auf');
          [[20, '#2c4f8f', 'Metalle', 'geben e⁻ ab → +', 1], [230, '#1f5c43', 'Nichtmetalle', 'nehmen e⁻ auf → −', -1]].forEach(([x, c, n, t, d]) => { const g = sv('g', {}); g.append(sv('rect', { x, y: 30, width: 170, height: 110, rx: 12, fill: c })); tx(g, x + 85, 70, n, 'big'); tx(g, x + 85, 106, t, 'sm'); s.append(g);
            const e = sv('g', { opacity: 0 }); e.append(sv('circle', { r: 8, fill: '#7fb0ff', stroke: '#0d1630' })); tx(e, 0, 4, '−', 'ink sm').setAttribute('style', 'font-weight:700'); s.append(e);
            tap(g, () => { const [p, q] = d > 0 ? [[x + 150, 46], [x + 196, 14]] : [[x - 10, 14], [x + 22, 46]]; e.style.transition = 'none'; e.style.transform = `translate(${p[0]}px,${p[1]}px)`; e.style.opacity = 1; e.removeAttribute('opacity'); ctx.later(() => { e.style.transition = 'transform 1s, opacity 1s'; e.style.transform = `translate(${q[0]}px,${q[1]}px)`; if (d > 0) e.style.opacity = 0; }, 40); ctx.cap(d > 0 ? 'Ein Metall-Atom gibt ein Elektron ab.' : 'Ein Nichtmetall-Atom nimmt ein Elektron auf.')}, n); });
          return s; },
        ui: Task.classify({ cats: ['Kation', 'Anion'],
          items: [{ t: 'Natrium', a: 0 }, { t: 'Chlor', a: 1 }, { t: 'Sauerstoff', a: 1 }, { t: 'Aluminium', a: 0 }, { t: 'Kalium', a: 0 }, { t: 'Schwefel', a: 1 }],
          ok: 'Na⁺, K⁺, Al³⁺ sind Kationen. Cl⁻, O²⁻, S²⁻ sind Anionen. Alle haben danach acht Außenelektronen.' })
      },
      {
        id: 'e8', pts: 2, erst: 6,
        q: 'Welche Teilchen haben dieselbe Elektronenanordnung wie das Edelgas Neon (2, 8)?',
        how: 'Tippe auf ein Teilchen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Sechs Ionen mit ihren Elektronenzahlen');
          [['Na⁺', 11, 10], ['Mg²⁺', 12, 10], ['F⁻', 9, 10], ['O²⁻', 8, 10], ['Cl⁻', 17, 18], ['K⁺', 19, 18]].forEach(([n, p, e], i) => { const x = 40 + i * 68, g = sv('g', {}); g.append(sv('rect', { x: x - 30, y: 30, width: 60, height: 80, rx: 10, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x, 78, n, 'y'); s.append(g); tap(g, () => ctx.cap(`${n}: ${p} Protonen, ${e} Elektronen`), n); });
          return s;
        },
        ui: Task.classify({ cats: ['wie Neon', 'nicht wie Neon'],
          items: [{ t: 'Na⁺', a: 0 }, { t: 'Mg²⁺', a: 0 }, { t: 'F⁻', a: 0 }, { t: 'O²⁻', a: 0 }, { t: 'Cl⁻', a: 1, fb: 'Cl⁻ hat 18 Elektronen: wie Argon.' }, { t: 'K⁺', a: 1, fb: 'K⁺ hat 18 Elektronen: wie Argon.' }],
          ok: 'Atome bilden Ionen mit der Elektronenanordnung des nächsten Edelgases. Das ist die Edelgasregel.' })
      },
      {
        id: 'e9', pts: 2, erst: 1,
        q: 'Warum ist das Natrium-Ion Na⁺ viel kleiner als das Natrium-Atom?',
        how: 'Lass das Atom sein Außenelektron abgeben.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Natrium-Atom mit drei Stufen, daneben das Natrium-Ion'), cx = 160;
          const R = [20, 44, 76], rings = R.map(r => { const c = sv('circle', { cx, cy: 100, r, fill: 'none', stroke: '#5058b0', style: 'transition:opacity .8s' }); s.append(c); return c; });
          const cloud = sv('circle', { cx, cy: 100, r: 76, fill: '#7fb0ff', opacity: 0.12, style: 'transition:r .8s' }); s.prepend(cloud); s.append(sv('circle', { cx, cy: 100, r: 6, fill: '#ff8a80' }));
          const out = sv('circle', { cx: cx + 76, cy: 100, r: 5, fill: '#7fb0ff', style: 'transition:transform 1s,opacity 1s' }); s.append(out); const lab = tx(s, 340, 100, 'Na-Atom: 2, 8, 1', 'y');
          sbtn(ctx, 'Elektron abgeben', b => { b.disabled = true; out.style.transform = 'translate(140px,-60px)'; out.style.opacity = 0; rings[2].setAttribute('opacity', 0.1); cloud.setAttribute('r', 44); lab.textContent = 'Na⁺: 2, 8'; ctx.cap('Gemessen: Das Atom hat einen Radius von 186 pm, das Ion von 102 pm.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die äußerste Stufe ist leer geworden.', ok: 1 }, { t: 'Der Kern hat ein Proton verloren.', fb: 'Abgegeben wurde ein Elektron, der Kern bleibt gleich.' }, { t: 'Das Ion ist leichter und schrumpft deshalb.', fb: 'Ein Elektron wiegt fast nichts. Schau auf die Stufen.' }],
          ok: 'Kationen sind kleiner als ihre Atome, Anionen größer: Dort kommen Elektronen auf der äußersten Stufe hinzu.' })
      },
      {
        id: 'e7', pts: 2, erst: 3,
        q: 'Aluminium steht in der III., Schwefel in der VI. Hauptgruppe. Welche Formel hat Aluminiumsulfid?',
        how: 'Tippe auf die Elemente: Welche Ionen bilden sie?',
        scene: ctx => {
          return pseScene(ctx, ['Al', 'S']);
        },
        ui: Task.mc({ opts: [{ t: CF('Al2S3'), ok: 1 }, { t: CF('AlS'), fb: 'Al³⁺ und S²⁻ gleichen sich so nicht aus: +3 und −2.' }, { t: CF('Al3S2'), fb: 'Drei Al³⁺ bringen +9, zwei S²⁻ nur −4.' }],
          ok: `Aluminium gibt drei Elektronen ab (Al³⁺), Schwefel nimmt zwei auf (S²⁻). ${Z('2 · (+3) + 3 · (−2) = 0')}: ${CF('Al2S3')}.` })
      },
      {
        id: 'e5', pts: 2, erst: 1, vor: { q: 'Lithium, Natrium und Kalium stehen untereinander im Periodensystem. Welches reagiert mit Wasser am heftigsten?', o: ['Lithium', 'Natrium', 'Kalium'] },
        q: 'Gleich große Stücke Lithium, Natrium und Kalium kommen in Wasser. Welches reagiert am heftigsten?',
        how: 'Wirf die Metalle ins Wasser.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei Glaswannen mit Wasser und Phenolphthalein hinter einer Schutzscheibe für Lithium, Natrium und Kalium', 170, 270), M = [['Lithium', 1], ['Natrium', 2.5], ['Kalium', 5]], W = [];
          M.forEach(([n, k], i) => { const x = 90 + i * 170; xg(s, `<path d="M${x - 70} 320V392H${x + 70}V320" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="1.8"/><rect x="${x - 68}" y="336" width="136" height="54" fill="#7fb0ff" opacity=".4"/><text x="${x}" y="426" font-size="14" fill="#dfe6f5" text-anchor="middle">${n}</text>`);
            const sl = sv('rect', { x: x - 68, y: 336, width: 136, height: 54, fill: '#e04aa8', opacity: 0, style: 'transition:opacity 3s' }); s.append(sl);
            const p = sv('rect', { x: x - 7, y: 250, width: 14, height: 9, rx: 2, fill: '#c8ccd8', style: 'transition:transform .6s' }), fl = sv('path', { d: flamePath(x, 334, 12, 36), fill: '#c08aff', opacity: 0 }); s.append(p, fl); W.push({ p, fl, sl, x, k, B: [] }); });
          xg(s, `<rect x="6" y="196" width="508" height="96" rx="4" fill="#cfe2ff" opacity=".1" stroke="#d6e6ff" stroke-opacity=".5"/>` + `<text x="14" y="212" font-size="12" fill="#aeb8d0">Schutzscheibe</text><text x="506" y="212" font-size="12" fill="#aeb8d0" text-anchor="end">Wasser mit Phenolphthalein</text>`);
          let on = false, t = 0;
          ctx.add({ tick(dt) { if (!on) return; t += dt; W.forEach(w => { const r = REDUCED ? 0 : Math.sin(t * w.k * 3) * w.k * 5; w.p.setAttribute('transform', `translate(${r.toFixed(1)} 84)`); if (Math.random() < dt * w.k * 6) { const b = sv('circle', { cx: w.x + (Math.random() - 0.5) * 22, cy: 340, r: 2 + w.k * 0.5, fill: 'none', stroke: '#eef2fb' }); s.append(b); w.B.push(b); } w.B.forEach(b => b.setAttribute('cy', +b.getAttribute('cy') - dt * 40)); w.B = w.B.filter(b => +b.getAttribute('cy') > 296 || (b.remove(), false)); w.fl.setAttribute('opacity', w.k > 4 ? 0.85 : 0); }); } });
          sbtn(ctx, 'Metalle ins Wasser', b => { b.disabled = true; on = true; W.forEach(w => w.sl.setAttribute('opacity', 0.25 + 0.08 * w.k)); if (REDUCED) W.forEach(w => w.p.setAttribute('transform', 'translate(0 84)')); ctx.cap('Alle drei reagieren, aber verschieden heftig. Das Wasser färbt sich pink: Es entsteht eine Lauge.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Kalium', ok: 1 }, { t: 'Lithium', fb: 'Lithium reagiert am ruhigsten.' }, { t: 'Alle gleich, sie stehen in derselben Gruppe.', fb: 'Ähnlich ja, gleich nicht. Beobachte die drei Wannen.' }],
          ok: 'Kalium gibt sein Außenelektron am leichtesten ab, der Wasserstoff entzündet sich mit violetter Flamme. Elemente einer Gruppe ähneln sich, ihre Reaktionsfreude ändert sich aber von oben nach unten.' })
      },
      {
        id: 'e6', pts: 2, erst: 3,
        q: 'Die Namen Chlor, Brom und Iod und das Wort Halogen kommen aus dem Griechischen. Was bedeuten sie?',
        how: 'Tippe auf ein Gefäß.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Drei verschlossene Gefäße mit Chlor, Brom und Iod');
          [['Chlor', 'Cl₂', '#c8e070', 'gasförmig, gelbgrün, stechender Geruch'], ['Brom', 'Br₂', '#a0401c', 'flüssig, rotbraun, mit beißenden Dämpfen'], ['Iod', 'I₂', '#5a2a80', 'fest, grauschwarz, beim Erwärmen violetter Dampf']].forEach(([n, f, c, h], i) => {
            const x = 80 + i * 130, g = sv('g', {}); g.append(sv('path', { d: `M${x - 30} 40v130a8 8 0 0 0 8 8h44a8 8 0 0 0 8 -8v-130`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }), sv('rect', { x: x - 34, y: 30, width: 68, height: 12, rx: 3, fill: '#8f9cc0' }));
            if (i === 0) g.append(sv('rect', { x: x - 28, y: 44, width: 56, height: 132, fill: c, opacity: 0.35 }));
            if (i === 1) g.append(sv('rect', { x: x - 28, y: 140, width: 56, height: 36, fill: c, opacity: 0.9 }), sv('rect', { x: x - 28, y: 44, width: 56, height: 96, fill: c, opacity: 0.3 }));
            if (i === 2) { for (let k = 0; k < 6; k++) g.append(sv('rect', { x: x - 22 + k * 8, y: 164 - (k % 2) * 4, width: 8, height: 10, fill: '#3a3a44' })); g.append(sv('rect', { x: x - 28, y: 44, width: 56, height: 116, fill: '#9050c0', opacity: 0.2 })); }
            tx(g, x, 200, `${n} (${f})`, 'sm'); s.append(g); tap(g, () => ctx.cap(`${n}: ${h}`), n); });
          return s;
        },
        ui: Task.match({ pairs: [['Chlor', 'chlōrós: gelbgrün'], ['Brom', 'brōmos: Gestank'], ['Iod', 'iōdēs: veilchenfarben'], ['Halogen', 'Salzbildner']],
          ok: 'Halogene bilden mit Metallen Salze, etwa Natriumchlorid. Die Namen Chlor, Brom und Iod beschreiben, was man sieht und riecht.' })
      },
      {
        id: 'e10', pts: 2, erst: 1,
        q: 'Mendelejew ordnete 1869 die Elemente und ließ Lücken. Für eine Lücke unter Aluminium sagte er ein Metall mit der Dichte von etwa 6 g/cm³ voraus. 1875 fand man Gallium mit 5,9 g/cm³. Was zeigt das?',
        how: 'Tippe auf die Lücke.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ausschnitt aus dem Periodensystem mit einer Lücke unter Aluminium');
          const E = [['B', 0, 0], ['C', 1, 0], ['Al', 0, 1], ['Si', 1, 1], ['?', 0, 2], ['…', 1, 2]];
          E.forEach(([e, c, r]) => { const x = 130 + c * 90, y = 14 + r * 60, g = sv('g', {}); const rect = sv('rect', { x, y, width: 80, height: 52, rx: 8, fill: e === '?' ? '#2a3760' : '#1b1070', stroke: e === '?' ? '#ffc52e' : '#5058b0', 'stroke-dasharray': e === '?' ? '5 4' : '' }); g.append(rect); const t = tx(g, x + 40, y + 34, e, e === '?' ? 'y big' : 'sm'); s.append(g);
            if (e === '?') tap(g, () => { t.textContent = 'Ga'; rect.removeAttribute('stroke-dasharray'); ctx.cap('Gallium: 1875 entdeckt, Dichte 5,9 g/cm³, schmilzt schon in der warmen Hand.'); }, 'Lücke'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Ordnung erlaubt Vorhersagen über neue Elemente.', ok: 1 }, { t: 'Mendelejew hatte Gallium schon heimlich gefunden.', fb: 'Er kannte es nicht. Er schloss aus der Ordnung auf seine Eigenschaften.' }, { t: 'Der Treffer war Zufall.', fb: 'Er sagte noch weitere Elemente richtig voraus, etwa Germanium.' }],
          ok: 'Elemente einer Gruppe haben ähnliche Eigenschaften. Heute weiß man warum: Sie haben gleich viele Valenzelektronen.' })
      },
      {
        id: 'e11', pts: 2, erst: 3,
        q: 'Welche Elemente verhalten sich chemisch ähnlich wie Natrium?',
        how: 'Tippe auf ein Element: Gruppe und Periode erscheinen.',
        scene: ctx => pseScene(ctx, ['Na']),
        ui: Task.classify({ cats: ['ähnlich wie Natrium', 'anders als Natrium'],
          items: [{ t: 'Lithium', a: 0 }, { t: 'Kalium', a: 0 }, { t: 'Magnesium', a: 1, fb: 'Magnesium steht in derselben Periode, aber in der II. Hauptgruppe.' }, { t: 'Chlor', a: 1 }, { t: 'Aluminium', a: 1 }],
          ok: 'Ähnlich verhalten sich Elemente derselben Hauptgruppe, nicht derselben Periode. Lithium, Natrium und Kalium sind Alkalimetalle mit je einem Valenzelektron.' })
      }
    ]
  },

  /* ================= Lernbereich 3: Elektronenübergänge ================= */
  {
    block: 2, title: 'Oxidation und Reduktion', sub: 'C9 3',
    steps: [
      /*@ein*/
      { id: 'f1e1', pts: 1, ein: 1, erst: 2, vor: { q: 'Magnesium verbrennt im Tiegel. Wie ändert sich die Masse?', o: ['Sie wird kleiner.', 'Sie bleibt gleich.', 'Sie wird größer.'] },
        q: 'Was geschieht beim Verbrennen mit dem Magnesium?',
        how: 'Erhitze das Magnesium einmal in Luft, einmal in Argon. Argon ist ein Edelgas.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Tiegel mit Magnesium über Gasbrennern, daneben die Anzeige einer Waage', 90, 350), d = xg(s, ''), P = PROT(ctx, 'Masse im Tiegel');
          const T = [{ x: 130, n: 'in Luft', z: 0 }, { x: 390, n: 'in Argon', z: 0 }];
          const zeig = () => { d.innerHTML = T.map((t, i) => { const w = t.z === 2 && i === 0; return XBRENNER(t.x, t.z === 1 ? 'r' : '') + XDREIFUSS(t.x, 222, 86)
              + `<path d="M${t.x - 26} 180L${t.x - 18} 217H${t.x + 18}L${t.x + 26} 180Z" fill="#e8e4da" stroke="#b9b2a0" stroke-width="1.5"/>`
              + (w ? `<path d="M${t.x - 20} 186q20 -14 40 0z" fill="#ffffff" stroke="#c9cfdd"/>` : `<path d="M${t.x - 18} 186q9 -9 18 0t18 0" fill="none" stroke="#aeb6c8" stroke-width="4"/>`)
              + (t.z === 1 && i === 0 ? `<circle cx="${t.x}" cy="176" r="46" fill="#ffffff" opacity=".28"/><circle cx="${t.x}" cy="178" r="24" fill="#ffffff" opacity=".85"/>` : '')
              + XLCD(t.x + 46, 118, 76, w ? '2,0' : '1,2', 'g', 'Inhalt') + `<text x="${t.x}" y="428" font-size="15" fill="#dfe6f5" text-anchor="middle">${t.n}</text>`; }).join(''); };
          zeig();
          T.forEach((t, i) => sbtn(ctx, i ? 'In Argon erhitzen' : 'In Luft erhitzen', b => { if (t.z === 1) return; t.z = 1; zeig(); ctx.cap(''); ctx.later(() => { t.z = 2; zeig(); P(t.n, i ? '1,2 g → 1,2 g, das Metall bleibt grau' : '1,2 g → 2,0 g, ein weißer Stoff entsteht'); }, REDUCED ? 60 : 1500); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es verbindet sich mit Sauerstoff aus der Luft.', ok: 1 }, { t: 'Es zerfällt in der Hitze in viele leichtere Stoffe.', fb: 'Vergleiche die Massen: Der Inhalt des Tiegels wird schwerer.' }, { t: 'Die Hitze allein macht es weiß.', fb: 'In Argon wird es genauso heiß und bleibt trotzdem grau.' }],
          ok: 'Aus 1,2 g Magnesium und 0,8 g Sauerstoff werden 2,0 g Magnesiumoxid. Eine Reaktion mit Sauerstoff nannte man Oxidation. Was machen dabei die Elektronen?' })
      },
      /*@/ein*/
      {
        id: 'rx1', pts: 2, erst: { n: 4, oft: 1 },
        q: 'Magnesiumoxid ist ein Salz, es besteht aus Ionen. Welche Ionen entstehen nach der Edelgasregel aus Mg-Atomen und O-Atomen?',
        how: 'Nimm dem Mg-Atom Elektronen weg und gib dem O-Atom welche dazu, bis beide so viele haben wie Neon.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Ein Magnesium-Atom und ein Sauerstoff-Atom, deren Elektronenzahl sich ändern lässt'), A = sv('g', {}); s.append(A); let m = 12, o = 8;
          const stufen = n => { const r = []; [2, 8, 8].forEach(k => { if (n > 0) { r.push(Math.min(n, k)); n -= k; } }); return r; };
          const zeig = () => { A.innerHTML = ''; [[110, m, 12, 'Mg'], [310, o, 8, 'O']].forEach(([x, e, p, t]) => { shells(A, x, 88, stufen(e), { R: [20, 42, 64], lab: t, er: 5, nr: 14 });
              tx(A, x, 176, `${p} Protonen · ${e} Elektronen`, 'sm'); tx(A, x, 196, 'Stufen ' + stufen(e).join(', ') + (e === 10 ? ' wie Neon' : ''), 'sm ' + (e === 10 ? 'g' : 'dim')); }); };
          sbtn(ctx, 'Mg: 1 e⁻ weg', () => { m = m <= 9 ? 12 : m - 1; zeig(); }); sbtn(ctx, 'O: 1 e⁻ dazu', () => { o = o >= 11 ? 8 : o + 1; zeig(); }); zeig();
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Mg²⁺ und O²⁻', ok: 1 }, { t: 'Mg⁺ und O⁻', fb: 'Zähle bis zur Besetzung von Neon: Ein Elektron reicht nicht.' }, { t: 'Mg²⁻ und O²⁺', fb: 'Vergleiche Protonen und Elektronen: Wer hat mehr positive Ladungen?' }],
          ok: 'Mg²⁺: 12 Protonen, 10 Elektronen. O²⁻: 8 Protonen, 10 Elektronen. Beim Verbrennen werden aus Atomen Ionen.' })
      },
      {
        id: 'rx2', pts: 2, erst: 1,
        q: 'Beim Verbrennen werden aus Mg-Atomen und O-Atomen Mg²⁺- und O²⁻-Ionen. Wie viele Elektronen wandern dabei von einem Mg-Atom zu einem O-Atom?',
        how: 'Lass die Elektronen wechseln.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein Magnesium-Atom und ein Sauerstoff-Atom mit ihren Energiestufen');
          const E = shells(s, 110, 96, [2, 8, 2], { R: [18, 36, 56], lab: 'Mg', er: 5, nr: 12 }); shells(s, 310, 96, [2, 6], { R: [18, 40], lab: 'O', er: 5, nr: 12 });
          const aus = E.filter(o => o.k === 2), ziel = [2.29, 3.34].map(a => [310 + 40 * Math.cos(a), 96 + 40 * Math.sin(a)]);
          const la = tx(s, 110, 186, 'Mg-Atom: 2, 8, 2', 'sm'), lb = tx(s, 310, 186, 'O-Atom: 2, 6', 'sm'); let on = false;
          sbtn(ctx, 'Elektronen wechseln', b => { on = !on; aus.forEach((o, i) => { const x0 = +o.e.getAttribute('cx'), y0 = +o.e.getAttribute('cy'); o.e.style.transition = 'transform 1.4s'; o.e.style.transform = on ? `translate(${(ziel[i][0] - x0).toFixed(1)}px,${(ziel[i][1] - y0).toFixed(1)}px)` : ''; o.e.setAttribute('fill', on ? '#ffc52e' : '#7fb0ff'); });
            b.textContent = on ? 'Zurück auf Anfang' : 'Elektronen wechseln';
            ctx.later(() => { la.textContent = on ? 'Mg²⁺: 2, 8' : 'Mg-Atom: 2, 8, 2'; lb.textContent = on ? 'O²⁻: 2, 8' : 'O-Atom: 2, 6'; ctx.cap(on ? 'Beide Ionen haben jetzt die Stufen von Neon.' : ''); }, on && !REDUCED ? 1400 : 0); });
          return s;
        },
        ui: Task.num({ sym: 'Elektronen', v: 2, tol: 0, nopm: true, diag: v => v === 1 ? 'Das Magnesium-Ion ist zweifach positiv geladen.' : v === 4 ? 'Ein Mg-Atom gibt nur seine zwei Außenelektronen ab.' : null,
          ok: 'Zwei Elektronen wandern vom Magnesium zum Sauerstoff. Das ist der Kern der Oxidation des Magnesiums.' })
      },
      {
        id: 'rx3', pts: 2, erst: 2,
        q: 'Magnesium verbrennt in Sauerstoff, Natrium verbrennt in Chlor. Was haben beide Vorgänge gemeinsam?',
        how: 'Lass beide Reaktionen ablaufen und vergleiche.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zwei Reaktionen: Magnesium mit Sauerstoff und Natrium mit Chlor'), P = PROT(ctx, 'Beobachtung');
          const R = [['Mg', 'O', 2, 56, 'Mg²⁺', 'O²⁻', 'Magnesium + Sauerstoff'], ['Na', 'Cl', 1, 164, 'Na⁺', 'Cl⁻', 'Natrium + Chlor']].map(([a, b, n, y, ia, ib, name]) => {
            atom(s, 100, y, 30, a); atom(s, 320, y, 30, b); s.append(sv('path', { d: `M170 ${y}H246M246 ${y}l-9 -5v10z`, stroke: '#5058b0', fill: '#5058b0', 'stroke-width': 2 })); const la = tx(s, 40, y + 5, a, ''), lb = tx(s, 382, y + 5, b, '');
            const E = [...Array(n)].map((_, i) => { const e = sv('circle', { cx: 138, cy: y - (n - 1) * 9 + i * 18, r: 7, fill: '#7fb0ff', stroke: '#0d1630' }); s.append(e); return e; }); return { a, b, n, ia, ib, name, la, lb, E, on: false }; });
          R.forEach(r => sbtn(ctx, r.name, () => { r.on = !r.on; r.E.forEach(e => { e.style.transition = REDUCED ? 'none' : 'transform 1.2s'; e.style.transform = r.on ? 'translate(144px,0)' : ''; });
            ctx.later(() => { r.la.textContent = r.on ? r.ia : r.a; r.lb.textContent = r.on ? r.ib : r.b; if (r.on) P(r.name, `${r.a} ${r.n === 2 ? '2 Elektronen' : '1 Elektron'} weniger, ${r.b} ${r.n === 2 ? '2 Elektronen' : '1 Elektron'} mehr`); }, REDUCED || !r.on ? 0 : 1200); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Elektronen gehen vom Metall auf den Partner über.', ok: 1 }, { t: 'Das Metall verbindet sich jedes Mal mit Sauerstoff.', fb: 'Das gilt nur für eine der beiden Reaktionen.' }, { t: 'Es wechseln immer zwei Elektronen.', fb: 'Zähle bei Natrium und Chlor nach.' }],
          ok: 'Es kommt auf die Elektronen an, nicht auf den Sauerstoff. Darum heißt heute jede Abgabe von Elektronen Oxidation, jede Aufnahme Reduktion. Beides geschieht immer zusammen: eine Redoxreaktion.' })
      },
      {
        id: 'rx4', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Was ein Teilchen dabei abgibt, schreibt man als Teilgleichung. Elektronen kürzt man mit e⁻ ab. Wie viele e⁻ gehören auf die rechte Seite von Mg → Mg²⁺ + ? e⁻?',
        how: 'Füge Elektronen hinzu, bis die Ladung auf beiden Seiten gleich ist.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Teilgleichung der Oxidation von Magnesium mit Ladungsbilanz'); let n = 0;
          const g = tx(s, 210, 60, '', 'big'), l = tx(s, 110, 118, 'Ladung links: 0', 'sm'), r = tx(s, 310, 118, '', 'sm');
          const draw = () => { g.textContent = `Mg  →  Mg²⁺  +  ${n ? n + ' e⁻' : '…'}`; const q = 2 - n; r.textContent = `Ladung rechts: ${q > 0 ? '+' + q : q < 0 ? '−' + -q : 0}`; r.setAttribute('class', 't sm ' + (q === 0 ? 'g' : 'r')); ctx.cap(q === 0 ? 'Links 0, rechts +2 − 2 = 0: Die Ladung stimmt.' : ''); };
          sbtn(ctx, '+ 1 e⁻', () => { n = n >= 4 ? 0 : n + 1; draw(); }); draw();
          return s;
        },
        ui: Task.num({ sym: 'Elektronen', v: 2, tol: 0, nopm: true, diag: v => v === 1 ? 'Rechts stünde dann noch +1. Links ist die Ladung 0.' : null,
          ok: 'Mg → Mg²⁺ + 2 e⁻. Bei einer Oxidation stehen die Elektronen rechts: Sie werden abgegeben.' })
      },
      {
        id: 'rx5', pts: 2, erst: 1,
        q: 'Sauerstoff kommt als O₂-Molekül vor. Jedes der beiden O-Atome nimmt zwei Elektronen auf. Wie viele e⁻ gehören auf die linke Seite von O₂ + ? e⁻ → 2 O²⁻?',
        how: 'Lass das Molekül die Elektronen aufnehmen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Sauerstoff-Molekül nimmt Elektronen auf und wird zu zwei Oxid-Ionen');
          const a = sv('g', { style: 'transition:transform 1.2s' }), b = sv('g', { style: 'transition:transform 1.2s' }); atom(a, 190, 80, 22, 'O'); atom(b, 230, 80, 22, 'O'); s.append(a, b);
          const E = [0, 1, 2, 3].map(i => { const e = sv('circle', { cx: 40 + i * 18, cy: 150, r: 6, fill: '#7fb0ff', style: 'transition:transform 1.4s' }); s.append(e); return e; });
          const l1 = tx(s, 150, 40, '', 'y sm'), l2 = tx(s, 270, 40, '', 'y sm');
          sbtn(ctx, 'Elektronen aufnehmen', bt => { bt.disabled = true; a.style.transform = 'translate(-40px,0)'; b.style.transform = 'translate(40px,0)';
            E.forEach((e, i) => { const tx0 = i < 2 ? 150 + (i ? 14 : -14) : 270 + (i % 2 ? 14 : -14), ty0 = 106; e.style.transform = `translate(${tx0 - (40 + i * 18)}px,${ty0 - 150}px)`; });
            ctx.later(() => { l1.textContent = 'O²⁻'; l2.textContent = 'O²⁻'; ctx.cap('Zwei O-Atome mit je zwei neuen Elektronen.'); }, REDUCED ? 50 : 1400); });
          return s;
        },
        ui: Task.num({ sym: 'Elektronen', v: 4, tol: 0, nopm: true, diag: v => v === 2 ? 'Das reicht nur für ein O-Atom. Im O₂ sind es zwei.' : null,
          ok: 'O₂ + 4 e⁻ → 2 O²⁻. Bei einer Reduktion stehen die Elektronen links: Sie werden aufgenommen.' })
      },
      {
        id: 'rx6', pts: 2, erst: 1,
        q: 'Ein Mg-Atom gibt 2 Elektronen ab, ein O₂-Molekül braucht 4. Abgegebene und aufgenommene Elektronen müssen gleich viele sein. Wie viele Mg-Atome reagieren mit einem O₂-Molekül?',
        how: 'Nimm Mg-Atome dazu, bis die Bilanz aufgeht.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Elektronenbilanz zwischen Magnesium-Atomen und einem Sauerstoff-Molekül'), g = sv('g', {}); s.append(g); let n = 1;
          const ab = tx(s, 110, 150, '', 'sm'), auf = tx(s, 320, 150, 'aufgenommen: 4 e⁻', 'sm'); atom(s, 300, 80, 20, 'O'); atom(s, 336, 80, 20, 'O');
          const draw = () => { g.innerHTML = ''; for (let i = 0; i < n; i++) atom(g, 50 + i * 52, 80, 20, 'Mg'); ab.textContent = `abgegeben: ${2 * n} e⁻`; ab.setAttribute('class', 't sm ' + (2 * n === 4 ? 'g' : 'r')); ctx.cap(2 * n === 4 ? 'Die Bilanz geht auf: 2 Mg + O₂ → 2 MgO' : ''); };
          sbtn(ctx, '+ 1 Mg-Atom', () => { n = n >= 4 ? 1 : n + 1; draw(); }); draw();
          return s;
        },
        ui: Task.num({ sym: 'Mg-Atome', v: 2, tol: 0, nopm: true, diag: v => v === 4 ? 'Dann würden 8 Elektronen abgegeben, aufgenommen werden nur 4.' : v === 1 ? 'Ein Mg-Atom liefert nur 2 der 4 Elektronen.' : null,
          ok: 'Oxidation: 2 Mg → 2 Mg²⁺ + 4 e⁻. Reduktion: O₂ + 4 e⁻ → 2 O²⁻. Zusammen: 2 Mg + O₂ → 2 MgO. So entsteht jede Redoxgleichung.' })
      },
      {
        id: 'f1', pts: 2, erst: 4,
        q: 'Oxidation ist Elektronenabgabe, Reduktion ist Elektronenaufnahme. Was liegt vor?',
        how: 'Tippe auf jedes Teilchen und achte auf die Elektronen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Vier Teilchen vor und nach der Reaktion');
          [['Na', 'Na⁺', 1, 1], ['Cl₂', '2 Cl⁻', 2, 0], ['Cu²⁺', 'Cu', 2, 0], ['Zn', 'Zn²⁺', 2, 1]].forEach(([v, n, k, ab], i) => { const x = 8 + (i % 2) * 208, y = 8 + Math.floor(i / 2) * 110, g = sv('g', {}), F = { Na: '#c6a2f0', 'Cl₂': '#4fd494', 'Cu²⁺': '#dc8f50', Zn: '#b8c0d4' }[v]; let nach = false;
            g.append(sv('rect', { x, y, width: 196, height: 102, rx: 12, fill: '#1b1070', stroke: '#5058b0' }), sv('circle', { cx: x + 62, cy: y + 52, r: 32, fill: F, stroke: '#0d1630' })); const t = tx(g, x + 62, y + 58, v, 'ink'); t.setAttribute('style', 'font-weight:700');
            const E = [...Array(k)].map((_, j) => { const e = sv('circle', { cx: x + 160, cy: y + 52 + (j - (k - 1) / 2) * 24, r: 7, fill: '#7fb0ff', stroke: '#0d1630', style: REDUCED ? '' : 'transition:transform .9s' }); g.append(e); return e; });
            const set = () => { E.forEach(e => { e.style.transform = (ab ? !nach : nach) ? 'translateX(-62px)' : ''; }); t.textContent = nach ? n : v; }; set();
            s.append(g); tap(g, () => { nach = !nach; set(); }, v); });
          return s;
        },
        ui: Task.classify({ cats: ['Oxidation', 'Reduktion'],
          items: [{ t: 'Na → Na⁺ + e⁻', a: 0 }, { t: 'Cl₂ + 2 e⁻ → 2 Cl⁻', a: 1 }, { t: 'Cu²⁺ + 2 e⁻ → Cu', a: 1 }, { t: 'Zn → Zn²⁺ + 2 e⁻', a: 0 }],
          ok: 'Stehen die Elektronen rechts, werden sie abgegeben: Oxidation. Stehen sie links, werden sie aufgenommen: Reduktion.' })
      },
      {
        id: 'rx7', pts: 2, erst: 2,
        q: 'Welcher Stoff sorgt dafür, dass Natrium seine Elektronen loswird?',
        how: 'Erhitze Natrium einmal in Argon, einmal in Chlor.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Standzylinder, einer mit Argon, einer mit gelbgrünem Chlor, darin je ein Löffel mit heißem Natrium', 90, 350), d = xg(s, ''), P = PROT(ctx, 'Beobachtung'), Z0 = [0, 0];
          const zeig = () => { d.innerHTML = [[140, 'Argon', '#ffffff', 0.04], [370, 'Chlor', '#c8e070', 0.45]].map(([x, n, c, o], i) => { const a = Z0[i], w = i === 1 && a === 2;
              return XZYL(x - 48, 160, 96, 226, 0.98, w ? '#eef2fb' : c, 1, w ? 0.3 : o) + (a ? `<path d="M${x} 100V292" stroke="#9aa2b4" stroke-width="4"/>` + (i === 1 && a === 1 ? `<circle cx="${x}" cy="292" r="40" fill="#ffd34d" opacity=".45"/><circle cx="${x}" cy="292" r="20" fill="#fff6c0"/>` : '') + `<path d="M${x - 16} 292a16 10 0 0 0 32 0z" fill="#7a8296"/><path d="M${x - 11} 292q11 -12 22 0z" fill="${w ? '#ffffff' : '#c8ccd8'}"/>` : '') + `<text x="${x}" y="428" font-size="15" fill="#dfe6f5" text-anchor="middle">${n}</text>`; }).join(''); };
          zeig();
          ['In Argon halten', 'In Chlor halten'].forEach((t, i) => sbtn(ctx, t, () => { if (Z0[i] === 1) return; Z0[i] = 1; zeig(); ctx.later(() => { Z0[i] = 2; zeig(); P(i ? 'in Chlor' : 'in Argon', i ? 'gelbes Licht; aus Na wird Na⁺, aus Cl₂ wird Cl⁻' : 'keine Reaktion; Na bleibt Na'); }, REDUCED ? 60 : 1600); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Chlor: Es nimmt die Elektronen auf.', ok: 1 }, { t: 'Natrium allein, es braucht nur Hitze.', fb: 'In Argon ist es genauso heiß, und es passiert nichts.' }, { t: 'Argon.', fb: 'In Argon bleibt Natrium, wie es ist.' }],
          ok: 'Chlor bewirkt die Oxidation: Es heißt Oxidationsmittel und wird dabei selbst reduziert. Natrium ist das Reduktionsmittel. Wer Elektronen abgibt, heißt auch Elektronendonator (lateinisch donare: schenken), wer sie aufnimmt, Elektronenakzeptor (accipere: annehmen).' })
      },
      {
        id: 'f2', pts: 2, erst: 1,
        q: 'Wer gibt, wer nimmt?<span style="display:block;margin-top:.5em;font-weight:400;font-size:.8em;color:var(--ink2)"><b style="color:var(--ink)">Merkhilfe:</b> Sauerstoff ist das ursprüngliche Oxidationsmittel, daher der Name. Sauerstoff nimmt Elektronen auf. Also: Das Oxidationsmittel nimmt, das Reduktionsmittel gibt.</span>',
        how: 'Tippe auf Natrium.',
        scene: ctx => { const s = board(ctx, 420, 160, 'Reduktionsmittel gibt Elektronen an das Oxidationsmittel'), N = sv('g', {}), C = sv('g', {}); N.append(sv('rect', { x: 20, y: 40, width: 150, height: 70, rx: 12, fill: '#2c4f8f' })); C.append(sv('rect', { x: 250, y: 40, width: 150, height: 70, rx: 12, fill: '#1f5c43' })); const tn = tx(N, 95, 82, 'Natrium', 'big'), tc = tx(C, 325, 82, 'Chlor', 'big'); s.append(N, C); arrowL(s, 178, 75, 242, 75, '#ffc52e'); tx(s, 210, 64, 'e⁻', 'y');
          const e = sv('circle', { cx: 150, cy: 75, r: 7, fill: '#7fb0ff', stroke: '#0d1630', opacity: 0 }); s.append(e);
          tap(N, () => { e.style.transition = 'none'; e.style.transform = ''; e.setAttribute('opacity', 1); ctx.later(() => { e.style.transition = 'transform 1.2s'; e.style.transform = 'translate(120px,0)'; }, 40); ctx.later(() => { e.setAttribute('opacity', 0); tn.textContent = 'Na⁺'; tc.textContent = 'Cl⁻'; ctx.cap('Natrium hat ein Elektron abgegeben, Chlor hat es aufgenommen.'); }, REDUCED ? 60 : 1300); }, 'Natrium'); return s; },
        ui: Task.match({ pairs: [['Reduktionsmittel', 'Elektronendonator: gibt ab'], ['Oxidationsmittel', 'Elektronenakzeptor: nimmt auf'], ['Natrium hier', 'Reduktionsmittel'], ['Chlor hier', 'Oxidationsmittel']],
          ok: 'Das Reduktionsmittel wird selbst oxidiert, das Oxidationsmittel selbst reduziert.' })
      },
      {
        id: 'f4', pts: 2, erst: 1,
        q: 'Magnesium reagiert mit Chlor zu Magnesiumchlorid. Welche Teilgleichungen gehören dazu?',
        how: 'Lass die Elektronen wechseln.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Magnesium-Atom und ein Chlor-Molekül tauschen Elektronen');
          atom(s, 100, 100, 26, 'Mg'); const c1 = atom(s, 290, 90, 20, 'Cl'), c2 = atom(s, 326, 90, 20, 'Cl');
          const E = [0, 1].map(i => { const e = sv('circle', { cx: 126, cy: 92 + i * 16, r: 5, fill: '#7fb0ff', style: 'transition:transform 1.4s' }); s.append(e); return e; });
          const t1 = tx(s, 100, 160, 'Mg', 'sm'), t2 = tx(s, 308, 160, 'Cl₂', 'sm');
          sbtn(ctx, 'Elektronen wechseln', b => { b.disabled = true; E[0].style.transform = 'translate(146px,-10px)'; E[1].style.transform = 'translate(222px,-26px)'; ctx.later(() => { t1.textContent = 'Mg²⁺'; t2.textContent = '2 Cl⁻'; c2.setAttribute('transform', 'translate(20 0)'); ctx.cap('Ein Mg-Atom gibt zwei Elektronen ab, jedes Cl-Atom nimmt eines auf.'); }, 1400); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Mg → Mg²⁺ + 2 e⁻   und   Cl₂ + 2 e⁻ → 2 Cl⁻', ok: 1 }, { t: 'Mg → Mg⁺ + e⁻   und   Cl₂ + 2 e⁻ → 2 Cl⁻', fb: 'Magnesium steht in der II. Hauptgruppe: Es gibt zwei Elektronen ab.' }, { t: 'Mg + 2 e⁻ → Mg²⁺   und   Cl₂ → 2 Cl⁻ + 2 e⁻', fb: 'Metalle geben Elektronen ab, Nichtmetalle nehmen sie auf.' }],
          ok: `Abgegebene und aufgenommene Elektronen müssen gleich viele sein. Zusammen: Mg + Cl₂ → ${CF('MgCl2')}.` })
      },
      {
        id: 'f6', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Aluminium verbrennt: 4 Al + 3 O₂ → 2 Al₂O₃. Wie viele Elektronen wechseln insgesamt den Besitzer?',
        how: 'Zähle die Elektronen, die jedes Aluminium-Atom abgibt.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Vier Aluminium-Atome geben je drei Elektronen ab'), g = sv('g', {}); s.append(g); const cnt = tx(s, 400, 190, '', 'y', 'end'); let n = 0;
          const A = [0, 1, 2, 3].map(i => { const x = 60 + i * 100; atom(s, x, 70, 20, 'Al'); return x; });
          const draw = () => { g.innerHTML = ''; for (let i = 0; i < n; i++) { const a = Math.floor(i / 3), k = i % 3; g.append(sv('circle', { cx: A[a] - 16 + k * 16, cy: 130, r: 6, fill: '#7fb0ff' })); } cnt.textContent = n + ' Elektronen'; };
          sbtn(ctx, 'Atom oxidieren', () => { n = n >= 12 ? 0 : n + 3; draw(); }); draw();
          return s;
        },
        ui: Task.num({ sym: 'Elektronen', v: 12, tol: 0, nopm: true, diag: v => v === 3 ? 'Das gibt ein einzelnes Al-Atom ab. Es sind vier.' : v === 6 ? 'Zähle die Al-Atome: Es sind vier, nicht zwei.' : v === 4 ? 'Jedes Al-Atom gibt drei Elektronen ab.' : null,
          ok: `${Z('4 · 3 = 12')} Elektronen gibt das Aluminium ab, und 6 O-Atome nehmen je zwei auf: ${Z('6 · 2 = 12')}. Die Bilanz geht auf.` })
      },
      {
        id: 'f5', pts: 2, erst: 5,
        q: 'Redoxreaktion oder nicht?',
        how: 'Tippe auf jede Karte und vergleiche die Teilchen vorher und nachher.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Fünf Vorgänge, jeweils mit den Teilchen vorher und nachher');
          [['Natrium verbrennt', 'in Chlor', 'Na, Cl₂', 'Na⁺, Cl⁻'], ['Magnesium verbrennt', 'an der Luft', 'Mg, O₂', 'Mg²⁺, O²⁻'], ['Zink in', 'Kupfersulfatlösung', 'Zn, Cu²⁺', 'Zn²⁺, Cu'], ['Kochsalz löst', 'sich in Wasser', 'Na⁺, Cl⁻', 'Na⁺, Cl⁻'], ['Eis', 'schmilzt', 'H₂O', 'H₂O']].forEach(([a, b, v, n], i) => { const w = 132, x = i < 3 ? 6 + i * 138 : 75 + (i - 3) * 138, y = i < 3 ? 6 : 114, g = sv('g', {}); let auf = false;
            g.append(sv('rect', { x, y, width: w, height: 100, rx: 10, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x + w / 2, y + 22, a, 'sm'); tx(g, x + w / 2, y + 38, b, 'sm'); const t1 = tx(g, x + w / 2, y + 66, 'antippen', 'dim sm'), t2 = tx(g, x + w / 2, y + 86, '', 'sm y');
            s.append(g); tap(g, () => { auf = !auf; t1.textContent = auf ? 'vorher: ' + v : 'antippen'; t1.setAttribute('class', 't sm' + (auf ? '' : ' dim')); t2.textContent = auf ? 'nachher: ' + n : ''; }, a + ' ' + b); });
          return s;
        },
        ui: Task.classify({ cats: ['Redoxreaktion', 'keine Redoxreaktion'],
          items: [{ t: 'Natrium verbrennt in Chlor.', a: 0 }, { t: 'Magnesium verbrennt an der Luft.', a: 0 }, { t: 'Zink kommt in Kupfersulfatlösung.', a: 0, fb: 'Aus Zn wird Zn²⁺, aus Cu²⁺ wird Cu: Elektronen haben gewechselt.' }, { t: 'Kochsalz löst sich in Wasser.', a: 1, fb: 'Die Ionen waren schon vorher Ionen. Kein Elektron wechselt.' }, { t: 'Eis schmilzt.', a: 1 }],
          ok: 'Werden aus Atomen Ionen oder aus Ionen Atome, haben Elektronen gewechselt: Dann ist es eine Redoxreaktion, auch ohne Sauerstoff.' })
      },
      {
        id: 'f7', pts: 2, erst: 3,
        q: 'Silberbesteck läuft schwarz an: Aus Ag-Atomen werden Ag⁺-Ionen in Silbersulfid Ag₂S. Schwefelwasserstoff ist ein Gas, das zum Beispiel aus gekochten Eiern entweicht. Welcher Stoff nimmt die Elektronen des Silbers auf?',
        how: 'Stelle den Löffel in jedes der drei Gase.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei Standzylinder mit verschiedenen Gasen, in jeden kommt ein Silberlöffel', 90, 350), d = xg(s, ''), P = PROT(ctx, 'nach einem Tag'), A = [0, 0, 0];
          const N = [['Sauerstoff', ''], ['Schwefelwasserstoff', 'ohne Sauerstoff'], ['Schwefelwasserstoff', 'und Sauerstoff']];
          const zeig = () => { d.innerHTML = N.map(([n, m], i) => { const x = 90 + i * 170, c = i === 2 && A[i] === 2 ? '#50505c' : '#dfe4ee';
              return XZYL(x - 42, 170, 84, 200, 0.98, i ? '#e8d890' : '#9ac8ff', 1, i ? 0.14 : 0.12) + (A[i] ? `<ellipse cx="${x}" cy="222" rx="14" ry="22" fill="${c}" stroke="#8f9cc0"/><path d="M${x} 244V352" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` : '') + `<text x="${x}" y="412" font-size="14" fill="#dfe6f5" text-anchor="middle">${n}</text><text x="${x}" y="430" font-size="14" fill="#dfe6f5" text-anchor="middle">${m}</text>`; }).join(''); };
          zeig();
          ['Glas 1', 'Glas 2', 'Glas 3'].forEach((t, i) => sbtn(ctx, t, () => { if (A[i] === 1) return; A[i] = 1; zeig(); ctx.later(() => { A[i] = 2; zeig(); P(['Sauerstoff', 'Schwefelwasserstoff', 'beide zusammen'][i], i === 2 ? 'schwarz' : 'blank'); }, REDUCED ? 60 : 900); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'der Sauerstoff', ok: 1 }, { t: 'der Schwefelwasserstoff', fb: 'Mit Schwefelwasserstoff allein bleibt der Löffel blank.' }, { t: 'Das Silber behält sie.', fb: 'Aus Ag wird Ag⁺: Ein Elektron fehlt danach.' }],
          ok: 'Silber wird oxidiert: Ag → Ag⁺ + e⁻. Der Sauerstoff nimmt die Elektronen auf. Der Schwefelwasserstoff liefert nur das Sulfid, das die Ag⁺-Ionen zu schwarzem Silbersulfid bindet.' })
      },
      {
        id: 'f8', pts: 2, erst: 3,
        q: 'Halogene nehmen Elektronen auf, sie sind Oxidationsmittel. Das stärkere entreißt den Ionen des schwächeren die Elektronen. Ordne Chlor, Brom und Iod.',
        how: 'Führe alle drei Versuche durch.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei Reagenzgläser mit Lösungen von Kaliumbromid und Kaliumiodid, dazu Chlorwasser, Bromwasser und Iodwasser', 90, 350), d = xg(s, ''), P = PROT(ctx, 'Ergebnis'), A = [0, 0, 0];
          const V = [['Chlorwasser', 'in Kaliumbromid', '#dcecb0', '#e08a2a', 'Cl₂ und Br⁻ werden zu Cl⁻ und Br₂'], ['Bromwasser', 'in Kaliumiodid', '#e08a2a', '#6a3414', 'Br₂ und I⁻ werden zu Br⁻ und I₂'], ['Iodwasser', 'in Kaliumbromid', '#a8703a', '#c9a27a', 'I₂ und Br⁻ bleiben I₂ und Br⁻']];
          const zeig = () => { d.innerHTML = XRGST(90, 3, 170) + V.map(([a, b, p, n], i) => { const x = 90 + i * 170; return XRG(x, 230, 160, 42, A[i] ? 0.62 : 0.5, A[i] === 2 ? n : '#eef6ff', A[i] === 2 ? 0.8 : 0.35) + XPIPETTE(x, 212, A[i] ? '' : p) + (A[i] === 1 ? `<circle cx="${x}" cy="250" r="5" fill="${p}"/>` : '') + `<text x="${x}" y="412" font-size="14" fill="#dfe6f5" text-anchor="middle">${a}</text><text x="${x}" y="430" font-size="14" fill="#dfe6f5" text-anchor="middle">${b}</text>`; }).join(''); };
          zeig();
          V.forEach(([a, , , , e], i) => sbtn(ctx, a + ' zugeben', () => { if (A[i] === 1) return; A[i] = 1; zeig(); ctx.later(() => { A[i] = 2; zeig(); P(a, e); }, REDUCED ? 60 : 800); }));
          return s;
        },
        ui: Task.slots({ sym: false, html: 'stärkstes Oxidationsmittel [[0]] [[1]] [[2]] schwächstes', chips: [C('Cl₂', 'Chlor'), C('Br₂', 'Brom'), C('I₂', 'Iod')], want: ['Cl₂', 'Br₂', 'I₂'],
          ok: 'Chlor nimmt Bromid-Ionen die Elektronen weg, Brom den Iodid-Ionen. Im Periodensystem heißt das: je weiter oben das Halogen, desto stärker das Oxidationsmittel. Fluor ist das stärkste.' })
      },
      {
        id: 'f9', pts: 2, erst: 4,
        q: 'Oxidationsmittel oder Reduktionsmittel?<span style="display:block;margin-top:.4em;font-weight:400;font-size:.86em;color:var(--ink2)">Zn + Cu²⁺ → Zn²⁺ + Cu, 2 Na + Cl₂ → 2 NaCl</span>',
        how: 'Tippe auf jedes Teilchen: Wie ändert sich seine Ladung?',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Ladung von vier Teilchen vor und nach der Reaktion, dargestellt an einer Skala');
          [2, 1, 0, -1].forEach((q, i) => { const y = 34 + i * 42; s.append(sv('line', { x1: 56, x2: 410, y1: y, y2: y, stroke: q ? '#2a3760' : '#8f9cc0' })); tx(s, 44, y + 5, q > 0 ? '+' + q : q < 0 ? '−1' : '0', 'sm', 'end'); }); tx(s, 8, 16, 'Ladung', 'dim sm', 'start');
          [['Zn', 'Zn²⁺', 0, 2, '#b8c0d4'], ['Cu²⁺', 'Cu', 2, 0, '#dc8f50'], ['Na', 'Na⁺', 0, 1, '#c6a2f0'], ['Cl₂', 'Cl⁻', 0, -1, '#4fd494']].forEach(([v, n, a, b, c], i) => { const x = 104 + i * 88, Y = q => 34 + (2 - q) * 42, g = sv('g', { style: REDUCED ? '' : 'transition:transform .9s' }); let on = false;
            g.append(sv('circle', { cx: x, cy: Y(a), r: 21, fill: c, stroke: '#0d1630' })); const t = tx(g, x, Y(a) + 5, v, 'ink sm'); t.setAttribute('style', 'font-weight:700'); s.append(g); const l = tx(s, x, 212, 'vorher', 'dim sm');
            tap(g, () => { on = !on; g.style.transform = on ? `translateY(${Y(b) - Y(a)}px)` : ''; t.textContent = on ? n : v; l.textContent = on ? 'nachher' : 'vorher'; }, v); });
          return s;
        },
        ui: Task.classify({ cats: ['Reduktionsmittel', 'Oxidationsmittel'],
          items: [{ t: 'Zn', a: 0, fb: 'Die Ladung steigt: Elektronen wurden abgegeben.' }, { t: 'Cu²⁺', a: 1, fb: 'Die Ladung sinkt: Elektronen wurden aufgenommen.' }, { t: 'Na', a: 0, fb: 'Die Ladung steigt: Elektronen wurden abgegeben.' }, { t: 'Cl₂', a: 1, fb: 'Die Ladung sinkt: Elektronen wurden aufgenommen.' }],
          ok: 'Das Reduktionsmittel gibt Elektronen ab und wird dabei oxidiert. Das Oxidationsmittel nimmt sie auf und wird reduziert.' })
      },
      {
        id: 'f3', pts: 2, erst: { max: 1 },
        q: 'Natrium reagiert mit Chlor heftig zu Natriumchlorid. Welcher Schritt setzt die Energie frei?',
        how: 'Geh die Schritte mit dem Regler durch.',
        scene: ctx => { const s = board(ctx, 420, 220, 'Energiestufen der Salzbildung: Atome und Ionen bilden kostet Energie, der Aufbau des Ionengitters setzt mehr Energie frei'), Y = E => 92 - E * 0.2, S = [];
          tx(s, 26, 16, 'Energie', 'dim sm', 'start'); s.append(sv('path', { class: 'ax', d: 'M20 214V26' }), sv('path', { d: 'M20 20l-5 9h10z', fill: '#8f9cc0' }));
          s.append(sv('line', { x1: 120, y1: Y(0), x2: 410, y2: Y(0), stroke: '#8f9cc0', 'stroke-dasharray': '4 4' }));
          const step = (f) => { const g = sv('g', { style: 'transition:opacity .4s' }); f(g); s.append(g); S.push(g); return g; };
          const lev = (g, x1, x2, E, t, c) => { g.append(sv('line', { x1, y1: Y(E), x2, y2: Y(E), stroke: c || '#eef2fb', 'stroke-width': 3 })); tx(g, (x1 + x2) / 2, Y(E) + 18, t, 'sm'); };
          step(g => lev(g, 30, 120, 0, 'Natrium + Chlor'));
          step(g => { lev(g, 134, 220, 229, 'Atome'); arrowL(g, 127, Y(0), 127, Y(229) + 2, '#ff8a80'); tx(g, 121, Y(115), '+229 kJ', 'r sm', 'end'); });
          step(g => { lev(g, 234, 320, 376, 'Ionen'); arrowL(g, 227, Y(229), 227, Y(376) + 2, '#ff8a80'); tx(g, 221, Y(302) + 4, '+147 kJ', 'r sm', 'end'); });
          step(g => { lev(g, 334, 410, -411, 'Ionengitter', '#4fd494'); arrowL(g, 327, Y(376), 327, Y(-411) - 2, '#4fd494'); tx(g, 321, Y(-200), '−787 kJ', 'g sm', 'end'); });
          const T = ['Ausgangsstoffe', 'Atome bilden kostet Energie.', 'Ionen bilden kostet weitere Energie.', 'Das Gitter setzt viel Energie frei.'];
          slider(ctx, { label: 'Schritt', min: 0, max: 3, step: 1, value: 0, fmt: v => v + ' von 3', on: v => { S.forEach((g, i) => g.setAttribute('opacity', i <= v ? 1 : 0.12)); ctx.cap(T[v]); } }); S.forEach((g, i) => g.setAttribute('opacity', i ? 0.12 : 1)); ctx.cap(T[0]); return s; },
        ui: Task.mc({ opts: [{ t: 'Der Aufbau des Ionengitters aus den Ionen.', ok: 1 }, { t: 'Die Abgabe des Elektrons durch das Natrium-Atom.', fb: 'Die Ionen zu bilden kostet insgesamt Energie: roter Pfeil.' }, { t: 'Das Spalten der Chlor-Moleküle in Atome.', fb: 'Eine Bindung zu spalten kostet immer Energie.' }],
          ok: 'Atome und Ionen zu bilden kostet Energie. Im Gitter wird mehr frei, als vorher aufgewendet wurde: Die Salzbildung ist exotherm.' })
      }
    ]
  },
  {
    block: 2, title: 'Elektrolyse', sub: 'C9 3',
    steps: [
      /*@ein*/
      { id: 'g1e1', pts: 1, ein: 1, erst: 1,
        q: 'Beim Laden eines Akkus läuft eine Redoxreaktion rückwärts, die von selbst nicht ablaufen würde. Woher kommt die Energie dafür?',
        how: 'Stecke das Ladegerät ein.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Akku am Ladegerät, eine Anzeige zeigt den Ladestand');
          s.append(sv('rect', { x: 60, y: 60, width: 160, height: 80, rx: 10, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 3 }), sv('rect', { x: 220, y: 86, width: 12, height: 28, rx: 3, fill: '#d4dcf0' }));
          const lvl = sv('rect', { x: 66, y: 66, width: 20, height: 68, rx: 6, fill: '#4fd494', style: 'transition:width 2s' }); s.append(lvl); const pct = tx(s, 140, 164, 'Ladestand: 10 %', 'sm');
          s.append(sv('path', { d: 'M232 100H300V60h60', fill: 'none', stroke: '#8f9cc0', 'stroke-width': 3 }), sv('rect', { x: 340, y: 40, width: 50, height: 40, rx: 6, fill: '#5058b0' })); tx(s, 365, 66, '~', 'big');
          let voll = false; sbtn(ctx, 'Laden', b => { voll = !voll; lvl.setAttribute('width', voll ? 148 : 20); pct.textContent = voll ? 'Ladestand: 100 %' : 'Ladestand: 10 %'; b.textContent = voll ? 'Entladen: Lampe anschließen' : 'Laden'; ctx.cap(voll ? 'Der Ladestand steigt: Das Ladegerät erzwingt die Reaktion.' : 'Beim Entladen läuft die Reaktion von selbst zurück und liefert Strom.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'aus der Steckdose', ok: 1 }, { t: 'aus dem Akku selbst', fb: 'Der Akku war leer. Die Energie muss von außen kommen.' }, { t: 'aus der Luft', fb: 'Folge dem Kabel.' }],
          ok: 'Eine von außen erzwungene Redoxreaktion heißt Elektrolyse. Beim Entladen läuft sie freiwillig zurück und liefert Strom.' })
      },
      /*@/ein*/
      {
        id: 'g1', pts: 2, erst: 1,
        q: 'Durch Kupferchloridlösung fließt Strom. Warum scheidet sich Kupfer am Minuspol ab?',
        scene: ctx => electrolysis(ctx),
        ui: Task.mc({ opts: [{ t: 'Cu²⁺-Ionen nehmen dort Elektronen auf.', ok: 1 }, { t: 'Kupfer-Atome geben dort Elektronen ab.', fb: 'In der Lösung sind Kupfer-Ionen, keine Atome.' }, { t: 'Das Kupfer kommt aus dem Draht.', fb: 'Die Elektrode ist aus Graphit.' }],
          ok: 'Die Spannungsquelle erzwingt die Reaktion: eine erzwungene Redoxreaktion. Am Minuspol werden Kationen reduziert, am Pluspol Anionen oxidiert.' })
      },
      {
        id: 'g2', pts: 2, erst: 1,
        q: 'Ergänze die Zahl der Elektronen in beiden Teilgleichungen.',
        how: 'Lass die Elektronen wandern.',
        scene: ctx => { const s = board(ctx, 420, 190, 'Am Minuspol nimmt ein Kupfer-Ion Elektronen auf und wird zum Atom, am Pluspol geben zwei Chlorid-Ionen Elektronen ab und bilden ein Chlor-Molekül');
          const T = (p, x, y, t, cl, an) => tx(p, x, y, t, cl, an), teil = (x, y, c, t, r = 15) => { const g = sv('g', { style: 'transition:opacity .6s' }); g.append(sv('circle', { cx: x, cy: y, r, fill: c, stroke: '#0d1630' })); T(g, x, y + 4, t, 'ink sm').setAttribute('style', 'font-weight:700'); s.append(g); return g; };
          const el_ = (x, y) => { const e = sv('circle', { cx: x, cy: y, r: 5, fill: '#7fb0ff', stroke: '#0d1630' }); s.append(e); return e; };
          T(s, 14, 22, 'Minuspol · Reduktion', 'b sm', 'start'); T(s, 14, 112, 'Pluspol · Oxidation', 'r sm', 'start');
          T(s, 14, 88, 'vom Minuspol', 'dim sm', 'start'); const cu2 = teil(130, 62, '#3a8fd8', 'Cu²⁺'); arrowR(s, 170, 220, 62); const cu = teil(262, 62, '#dc8f50', 'Cu');
          const cl1 = teil(80, 152, '#4fd494', 'Cl⁻'), cl2 = teil(122, 152, '#4fd494', 'Cl⁻'); arrowR(s, 170, 220, 152); const cl = [teil(252, 152, '#4fd494', 'Cl', 14), teil(278, 152, '#4fd494', 'Cl', 14)]; T(s, 404, 182, 'zum Pluspol', 'dim sm', 'end');
          const A = [el_(30, 56), el_(30, 70)], B = [el_(80, 134), el_(122, 134)];
          const start = () => { A.forEach(e => { e.style.transition = 'none'; e.style.transform = ''; e.style.opacity = 1; }); B.forEach(e => { e.style.transition = 'none'; e.style.transform = ''; e.style.opacity = 0; });
            cu2.setAttribute('opacity', 1); cu.setAttribute('opacity', 0.15); [cl1, cl2].forEach(g => g.setAttribute('opacity', 1)); cl.forEach(g => g.setAttribute('opacity', 0.15)); };
          start(); let laeuft = false;
          sbtn(ctx, 'Elektronen wandern lassen', bt => { if (laeuft) return; laeuft = true; start(); const d = REDUCED ? 0 : 1;
            ctx.later(() => { A.forEach((e, i) => { e.style.transition = 'transform 1.2s'; e.style.transform = `translate(${94 + i * 8}px,${i ? -8 : 6}px)`; }); B.forEach(e => { e.style.opacity = 1; }); }, 60 * d);
            ctx.later(() => { A.forEach(e => { e.style.transition = 'opacity .4s'; e.style.opacity = 0; }); cu2.setAttribute('opacity', 0.3); cu.setAttribute('opacity', 1);
              B.forEach((e, i) => { e.style.transition = 'transform 1.2s'; e.style.transform = `translate(${300 - i * 42}px,${16 + i * 10}px)`; }); }, 1400 * d);
            ctx.later(() => { B.forEach(e => { e.style.transition = 'opacity .4s'; e.style.opacity = 0; }); [cl1, cl2].forEach(g => g.setAttribute('opacity', 0.3)); cl.forEach(g => g.setAttribute('opacity', 1));
              ctx.cap('Oben werden Elektronen aufgenommen, unten abgegeben.'); bt.textContent = 'Noch einmal'; laeuft = false; }, 2800 * d); });
          return s; },
        ui: Task.slots({ formula: true, reuse: true, html: `Cu<sup>2+</sup> + [[0]] e<sup>−</sup> → Cu<br>2 Cl<sup>−</sup> → ${CF('Cl2')} + [[1]] e<sup>−</sup>`, chips: [C(1), C(2), C(3), C(4)], want: ['2', '2'],
          ok: 'Am Minuspol werden zwei Elektronen aufgenommen, am Pluspol zwei abgegeben. Die Zahl muss in beiden Teilgleichungen gleich sein.' })
      },
      {
        id: 'g3', pts: 2, erst: 1,
        q: 'Bei der Elektrolyse entstehen Stoffe an den beiden Polen. Was entsteht wo?',
        how: 'Elektrolysiere Zinkiodidlösung.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'U-Rohr mit Zinkiodidlösung und zwei Elektroden');
          s.append(sv('path', { d: 'M120 40v120a30 30 0 0 0 30 30h120a30 30 0 0 0 30 -30v-120', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 3 }), sv('path', { d: 'M124 80v80a26 26 0 0 0 26 26h120a26 26 0 0 0 26 -26v-80z', fill: '#eef6ff', opacity: 0.35 }));
          s.append(sv('rect', { x: 132, y: 30, width: 10, height: 100, fill: '#5b6788' }), sv('rect', { x: 278, y: 30, width: 10, height: 100, fill: '#5b6788' })); tx(s, 137, 22, '−', 'b big'); tx(s, 283, 22, '+', 'r big');
          const zn = sv('path', { d: 'M130 90h14v40h-14z', fill: '#d8dce8', opacity: 0 }), iod = sv('path', { d: 'M286 96q20 20 4 60q-14 -20 -4 -60z', fill: '#7a3a14', opacity: 0 }); s.append(zn, iod);
          const rr = RND(1426), J = []; for (let n = 0; n < 9; n++) { const p = n < 3, /* 3 Zn²⁺ und 6 I⁻: zusammen neutral */ x = 160 + rr() * 100, y = 116 + rr() * 54, g = sv('g', {}); g.append(sv('circle', { r: p ? 10 : 8, fill: p ? '#9aa6c4' : '#a87ae0', stroke: '#0d1630' })); const t = sv('text', { y: 4, 'text-anchor': 'middle', fill: '#0d1630', style: 'font:700 9px var(--f-body)' }); t.textContent = p ? 'Zn²⁺' : 'I⁻'; g.append(t); s.append(g); J.push({ g, x, y, p }); }
          const setz = () => J.forEach(q => q.g.setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`)); setz();
          let an = false, k = 0; ctx.add({ tick(dt) { if (!an) return; if (k < 1) { k = REDUCED ? 1 : Math.min(1, k + dt / 2.5); zn.setAttribute('opacity', k.toFixed(3)); iod.setAttribute('opacity', (0.8 * k).toFixed(3)); } if (REDUCED) return; J.forEach(q => { q.x += (q.p ? -1 : 1) * 28 * dt; if (q.p && q.x < 150) q.x = 268; if (!q.p && q.x > 270) q.x = 152; }); setz(); } });
          sbtn(ctx, 'Strom einschalten', b => { an = !an; b.textContent = an ? 'Strom ausschalten' : 'Strom einschalten'; ctx.cap(an ? 'Die Zn²⁺-Ionen wandern nach links, die I⁻-Ionen nach rechts. Links wächst ein silbriger Belag, rechts zieht braune Farbe in die Lösung.' : 'Ohne Strom hört die Abscheidung auf.'); });
          return s;
        },
        ui: Task.classify({ cats: ['am Minuspol', 'am Pluspol'],
          items: [{ t: 'Zink aus Zn²⁺‑Ionen', a: 0, fb: 'Zn²⁺ ist positiv geladen. Der Minuspol zieht es an.' }, { t: 'Iod aus I⁻‑Ionen', a: 1, fb: 'I⁻ ist negativ geladen. Der Pluspol zieht es an.' }, { t: 'Kupfer aus Cu²⁺‑Ionen', a: 0, fb: 'Cu²⁺ ist positiv geladen. Der Minuspol zieht es an.' }, { t: 'Chlor aus Cl⁻‑Ionen', a: 1, fb: 'Cl⁻ ist negativ geladen. Der Pluspol zieht es an.' }],
          ok: 'Am Minuspol nehmen Metall-Kationen Elektronen auf (Reduktion), am Pluspol geben Nichtmetall-Anionen Elektronen ab (Oxidation).' })
      },
      {
        id: 'g8', pts: 2, erst: 2, vor: { q: 'Ein Schlüssel soll in Kupfersulfatlösung verkupfert werden. An welchen Pol gehört er?', o: ['Minuspol', 'Pluspol', 'egal'] },
        q: 'An welchen Pol schließt man den Schlüssel zum Verkupfern an, und warum?',
        how: 'Schließe den Schlüssel an einen Pol an.',
        scene: ctx => {
          const s = XBILD(ctx, 'Netzgerät, Becherglas mit Kupfersulfatlösung, ein Schlüssel und ein Kupferblech als Elektroden', 60, 380);
          const d = xg(s, ''); let pol = 0;
          const z = () => { const keyF = pol === 1 ? '#c87840' : pol === 2 ? '#9aa0b0' : '#c8ccd8', kx = 170, cx = 320, kab = (x, plus, y) => pol ? XKABEL(`M${plus ? 438 : 368} 166Q${plus ? 438 : 368} 196 ${x} 120V${y}`, plus ? '#e0463b' : '#2f6fd6') : XKABEL(`M${x - 26} 134Q${x - 24} 112 ${x} 120V${y}`, '#8f9cc0'); /* vor der Wahl: lose Kabelenden */
            d.innerHTML = XNETZ(330, 64, pol ? '4,0' : '0,0', pol ? '0,40' : '0,00', !!pol) + XBECHER(110, 230, 280, 164, 0.86, '#3a8ad8', 0.7)
              + `<path d="M${kx} 262v114h12v-16h10v-10h-10v-14h12v-10h-12v-64z" fill="${keyF}" stroke="#0d1630"/><rect x="${cx - 8}" y="176" width="16" height="150" fill="#c87840" stroke="#7a4520"/>`
              + kab(kx + 6, pol === 2, 262) + kab(cx, pol === 1, 176) + (pol && !REDUCED ? XELEKTR(`M368 166Q368 196 ${pol === 1 ? kx + 6 : cx} 120V${pol === 1 ? 262 : 176}`, 3, 1.8) : '')
              + XL(60, 220, 'Schlüssel', kx, 290, '', 1) + XL(420, 260, 'Kupferblech', cx + 10, 280) + XL(400, 300, 'Kupfer(II)-sulfat-', 386, 320, 'lösung'); };
          z(); const lab = tx(s, 200, 100, '', 'y big');
          sbtn(ctx, 'Schlüssel an Minuspol', () => { pol = 1; z(); lab.textContent = 'Schlüssel: Minuspol'; ctx.cap('Der Schlüssel überzieht sich mit Kupfer.'); });
          sbtn(ctx, 'Schlüssel an Pluspol', () => { pol = 2; z(); lab.textContent = 'Schlüssel: Pluspol'; ctx.cap('Am Schlüssel scheidet sich nichts ab, er löst sich eher auf.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'an den Minuspol: Dort bekommen Cu²⁺-Ionen Elektronen.', ok: 1 }, { t: 'an den Pluspol: Dort bekommen Cu²⁺-Ionen Elektronen.', fb: 'Am Pluspol überzog sich der Schlüssel nicht mit Kupfer.' }, { t: 'Das ist egal.', fb: 'Probiere beide Pole aus.' }],
          ok: 'Am Minuspol werden Cu²⁺-Ionen reduziert: Cu²⁺ + 2 e⁻ → Cu. So verchromt, vernickelt oder vergoldet man Gegenstände: Galvanisieren.' })
      },
      {
        id: 'g5', pts: 2, erst: 2, vor: { q: 'Schwarzes Kupferoxid wird stark erhitzt. Reicht das, um Kupfer zu gewinnen?', o: ['Ja, Hitze genügt.', 'Nein, es braucht einen Partner.'] },
        q: 'Hephaistos, bei den Römern Vulcanus, war in der Sage der Gott der Schmiede. Schon früh gewannen Schmiede Kupfer aus Kupferoxid CuO. Welcher Stoff ist dabei das Reduktionsmittel?',
        how: 'Erhitze Kupferoxid einmal allein, einmal mit Holzkohle. Kalkwasser wird mit Kohlenstoffdioxid trüb.',
        scene: ctx => {
          const s = XBILD(ctx, 'Reagenzglas mit schwarzem Kupferoxid über dem Brenner, ein Rohr führt das Gas in Kalkwasser', 90, 350), d = xg(s, ''), P = PROT(ctx, 'Beobachtung'); let v = -1, k = 0;
          const zeig = () => { const rot = v === 1 && k === 2; d.innerHTML = XSTATIV(56, 110) + `<path d="M56 160H150" stroke="#8a93a6" stroke-width="5"/>` + XBRENNER(150, k === 1 ? 'r' : '')
              + XRG(150, 130, 112, 30, 0, 'none', 0, 0.24, v < 0 ? '#1c1c20' : rot ? '#c87840' : '#1c1c20') + (v === 1 && !rot ? [0, 1, 2, 3].map(i => `<rect x="${140 + i * 6}" y="${222 + (i % 2) * 6}" width="5" height="5" fill="#4a4a52"/>`).join('') : '')
              + `<rect x="138" y="122" width="24" height="12" rx="2" fill="#7a4a2a"/><path d="M150 124V108H350V352" fill="none" stroke="#d6e6ff" stroke-opacity=".85" stroke-width="5"/>` + XRGST(350, 1, 0) + XRG(350, 230, 160, 44, 0.6, rot ? '#f4f4f4' : '#eaf2ff', rot ? 0.88 : 0.35)
              + (k === 1 && v === 1 ? [0, 1, 2].map(i => `<circle cx="${356 + (i % 2) * 6}" cy="${340 - i * 18}" r="4" fill="none" stroke="#eef2fb"/>`).join('') : '')
              + XL(212, 214, 'Kupferoxid', 164, 230, v === 1 ? 'und Holzkohle' : '') + XL(400, 300, 'Kalkwasser', 372, 312); };
          zeig();
          ['Kupferoxid allein', 'mit Holzkohle'].forEach((t, i) => sbtn(ctx, t, () => { if (k === 1) return; v = i; k = 1; zeig(); ctx.later(() => { k = 2; zeig(); P(i ? 'mit Holzkohle' : 'allein', i ? 'rötliches Kupfer, Kalkwasser trüb' : 'bleibt schwarz, Kalkwasser klar'); }, REDUCED ? 60 : 1700); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'der Kohlenstoff, der Elektronen abgibt', ok: 1 }, { t: 'das Kupferoxid, das Sauerstoff abgibt', fb: 'Die Cu²⁺-Ionen nehmen Elektronen auf. Von wem?' }, { t: 'die Hitze', fb: 'Heiß war es beide Male. Nur einmal entstand Kupfer.' }],
          ok: '2 CuO + C → 2 Cu + CO₂. So arbeitete schon die Schmiede: Holzkohle liefert Hitze und Elektronen. Von Vulcanus stammt übrigens das Wort Vulkan.' })
      },
      {
        id: 'g7', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Im Hochofen wird Eisenoxid zu Eisen: Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂. Wie viele Elektronen nimmt ein Fe³⁺-Ion dabei auf?',
        how: 'Gib dem Eisen-Ion Elektronen, bis ein Atom daraus geworden ist.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Schnitt durch einen Hochofen, daneben ein vergrößertes Eisen-Ion'); let n = 0;
          [['Erz und Koks', 26, '#6a5a4a'], ['Reduktion', 74, '#a0582a'], ['Schmelze', 122, '#e06a20'], ['Roheisen', 170, '#ffb040']].forEach(([t, y, c], i) => { const b = 62 + i * 9; s.append(sv('path', { d: `M${100 - b} ${y}H${100 + b}L${100 + b + 9} ${y + 46}H${91 - b}Z`, fill: c, opacity: 0.88, stroke: '#0d1630' })); tx(s, 100, y + 28, t, 'sm').setAttribute('style', i === 3 ? 'fill:#0d1630' : ''); });
          s.append(sv('path', { d: 'M176 96L236 60M176 100L236 150', stroke: '#8f9cc0', 'stroke-dasharray': '4 4' })); const c = sv('circle', { cx: 310, cy: 100, r: 50, fill: '#d08a5a', stroke: '#0d1630' }), g = sv('g', {}); s.append(c, g); const t = tx(s, 310, 108, '', 'ink big'), l = tx(s, 310, 186, '', '');
          const zeig = () => { const q = 3 - n; t.textContent = q > 0 ? 'Fe' + ['', '⁺', '²⁺', '³⁺'][q] : q === 0 ? 'Fe' : 'Fe⁻'; c.setAttribute('fill', q === 0 ? '#c8ccd8' : '#d08a5a'); l.textContent = 'Ladung ' + (q > 0 ? '+' + q : q === 0 ? '0' : '−1'); g.innerHTML = ''; for (let i = 0; i < n; i++) g.append(sv('circle', { cx: 310 + 62 * Math.cos(-0.9 + i * 0.6), cy: 100 + 62 * Math.sin(-0.9 + i * 0.6), r: 7, fill: '#7fb0ff', stroke: '#0d1630' })); };
          sbtn(ctx, '+ 1 e⁻', () => { n = n >= 4 ? 0 : n + 1; zeig(); }); zeig();
          return s;
        },
        ui: Task.num({ sym: 'Elektronen', v: 3, tol: 0, nopm: true, diag: v => v === 6 ? 'Das gilt für zwei Fe³⁺-Ionen zusammen.' : v === 2 ? 'Dann bleibt noch die Ladung +1.' : null,
          ok: 'Fe³⁺ + 3 e⁻ → Fe. Die Elektronen liefert das Kohlenstoffmonooxid, das zu CO₂ oxidiert wird.' })
      },
      {
        id: 'g6', pts: 2, erst: 5,
        q: 'Aluminium gewinnt man nur durch Elektrolyse, Eisen dagegen mit Kohlenstoff. Warum?',
        how: 'Erhitze jedes Metalloxid mit Kohlenstoff auf 1500 °C und vergleiche.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Fünf Tiegel mit Metalloxiden und Kohlenstoff, darüber eine Leiter von unedel nach edel'), P = [['Mg', 0, 'Magnesiumoxid'], ['Al', 0, 'Aluminiumoxid'], ['Zn', 1, 'Zinkoxid'], ['Fe', 1, 'Eisenoxid'], ['Cu', 1, 'Kupferoxid']];
          s.append(sv('line', { x1: 24, x2: 396, y1: 40, y2: 40, stroke: '#8f9cc0', 'stroke-width': 3 })); tx(s, 24, 14, 'gibt leicht Elektronen ab: unedel', 'dim sm', 'start'); tx(s, 396, 14, 'edel', 'dim sm', 'end');
          P.forEach(([e, ok, n], i) => { const x = 46 + i * 82, g = sv('g', {}); let on = false; g.append(sv('rect', { x: x - 38, y: 54, width: 76, height: 160, rx: 10, fill: 'transparent' }), sv('circle', { cx: x, cy: 40, r: 15, fill: '#1b1070', stroke: '#8f9cc0' })); tx(g, x, 45, e, 'sm');
            const gl = sv('ellipse', { cx: x, cy: 134, rx: 34, ry: 32, fill: '#ff9a3a', opacity: 0, style: 'transition:opacity .4s' }), f = sv('path', { d: `M${x - 22} 118q22 -14 44 0z`, fill: { Mg: '#eef2fb', Al: '#eef2fb', Zn: '#f4f0dc', Fe: '#a0452a', Cu: '#26262c' }[e], stroke: '#0d1630' });
            g.append(gl, sv('path', { d: `M${x - 28} 116L${x - 20} 160H${x + 20}L${x + 28} 116Z`, fill: '#cfc8b8', stroke: '#8a8270' }), f); tx(g, x, 180, n.replace('oxid', '-'), 'sm').setAttribute('style', 'font-size:11.5px'); tx(g, x, 193, 'oxid', 'sm').setAttribute('style', 'font-size:11.5px'); const l = tx(g, x, 212, '', 'sm'); s.append(g);
            tap(g, () => { if (on) return; on = true; gl.setAttribute('opacity', 0.6); ctx.later(() => { gl.setAttribute('opacity', 0); on = false; if (ok) f.setAttribute('fill', { Zn: '#b8c0d4', Fe: '#8a90a0', Cu: '#dc8f50' }[e]); l.textContent = ok ? 'Metall' : 'bleibt Oxid'; l.setAttribute('class', 't sm ' + (ok ? 'g' : 'r')); }, REDUCED ? 60 : 900); }, n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Kohlenstoff kann Al³⁺-Ionen keine Elektronen aufzwingen.', ok: 1 }, { t: 'Aluminiumoxid wird im Tiegel mit Kohle nicht heiß genug.', fb: 'Alle Tiegel waren gleich heiß.' }, { t: 'Aluminium ist zu edel.', fb: 'Schau auf die Leiter: Aluminium steht weit links.' }],
          ok: 'Je unedler ein Metall, desto fester bleibt es im Zustand des Ions. Dann hilft nur der elektrische Strom, der die Elektronen erzwingt.' })
      }
    ]
  },
  {
    block: 2, title: 'Batterien', sub: 'C9 3',
    steps: [
      /*@ein*/
      { id: 'h1e1', pts: 1, ein: 1, erst: 2,
        q: 'Ein schwarz angelaufener Silberlöffel soll in heißem Salzwasser wieder blank werden. Aus Ag⁺-Ionen werden dabei Ag-Atome. Wer liefert die Elektronen?',
        how: 'Probiere es einmal ohne und einmal mit Alufolie.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Glasschalen mit Salzwasser, eine ohne, eine mit Alufolie, darin je ein angelaufener Silberlöffel', 150, 290), d = xg(s, ''), P = PROT(ctx, 'nach einigen Minuten'), A = [0, 0];
          const zeig = () => { d.innerHTML = [[136, 'nur Salzwasser'], [384, 'Salzwasser und Alufolie']].map(([x, n], i) => { const c = i && A[i] === 2 ? '#e4e8f0' : '#50505c', y = A[i] ? 366 : 210;
              return XBECHER(x - 100, 290, 200, 100, 0.72, '#9ac8ff', 0.3) + (i ? `<path d="M${x - 90} 382l14 -4l16 5l18 -5l20 4l18 -4l22 5l20 -5l18 4l24 0" fill="none" stroke="#d8dee8" stroke-width="5"/>` + (A[i] === 2 ? [0, 1, 2, 3].map(k => `<circle cx="${x - 40 + k * 18}" cy="380" r="3" fill="#0d1630"/>`).join('') : '') : '')
                + `<ellipse cx="${x - 52}" cy="${y}" rx="24" ry="11" fill="${c}" stroke="#8f9cc0"/><path d="M${x - 30} ${y}H${x + 70}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` + `<text x="${x}" y="428" font-size="15" fill="#dfe6f5" text-anchor="middle">${n}</text>`; }).join(''); };
          zeig();
          ['Ohne Alufolie', 'Mit Alufolie'].forEach((t, i) => sbtn(ctx, t, () => { if (A[i] === 1) return; A[i] = 1; zeig(); ctx.later(() => { A[i] = 2; zeig(); P(t, i ? 'Löffel blank, Folie bekommt kleine Löcher' : 'Löffel bleibt schwarz'); }, REDUCED ? 60 : 1400); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'das Aluminium', ok: 1 }, { t: 'das Salzwasser', fb: 'Salzwasser allein ließ den Löffel schwarz.' }, { t: 'das Silber selbst', fb: 'Die Ag⁺-Ionen nehmen Elektronen auf. Sie müssen von woanders kommen.' }],
          ok: 'Aluminium gibt Elektronen ab und geht als Al³⁺ in Lösung, darum die Löcher. Die Elektronen wandern zum Silber. Genau so arbeitet jede Batterie.' })
      },
      /*@/ein*/
      {
        id: 'ba1', pts: 2, erst: { max: 1 }, vor: { q: 'Ein Zinkblech taucht in blaue Kupfer(II)-sulfatlösung. Was passiert?', o: ['nichts', 'Das Zink überzieht sich mit Kupfer.', 'Das Zink färbt sich blau.'] },
        q: 'Wer gibt hier Elektronen ab, wenn Zink in Kupfer(II)-sulfatlösung taucht?',
        how: 'Lass die Zeit laufen. Der Zähler zeigt, welche Ionen in der Lösung sind.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zinkblech in Kupfersulfatlösung im Becherglas, mit Thermometer und einem Zähler für die Ionen in der Lösung', 100, 340);
          const d = xg(s, ''); xg(s, XL(92, 140, 'Zinkblech', 188, 160, '', 1) + XL(330, 150, 'Thermometer', 294, 176));
          const set = v => { const k = v / 30, n = Math.round(10 * k); d.innerHTML = XSTATIV(40, 130) + XMUFFE(40, 170, 180) + XKLEMME(200, 170, 30) + XBECHER(110, 234, 200, 160, 0.7, XMIX('#2a6fd8', '#b8cce4', 0.85 * k), 0.75 - 0.35 * k)
              + `<rect x="186" y="150" width="28" height="226" rx="2" fill="#b8c0cc"/><rect x="${186 - 3 * k}" y="282" width="${28 + 6 * k}" height="${94 + 3 * k}" rx="2" fill="#c8773a" opacity="${Math.min(1, 1.6 * k).toFixed(2)}"/>` + XTHERMO(290, 160, 386, 0, 50, 20 + 15 * k)
              + `<rect x="336" y="222" width="172" height="162" rx="10" fill="#1b1070" stroke="#5058b0"/><text x="422" y="244" font-size="13" fill="#aeb8d0" text-anchor="middle">Ionen in der Lösung</text>` + [...Array(10)].map((_, i) => { const x = 356 + (i % 5) * 33, y = 280 + Math.floor(i / 5) * 40, zn = i < n; return `<circle cx="${x}" cy="${y}" r="15" fill="${zn ? '#b8c0d4' : '#3a8fd8'}" stroke="#0d1630"/><text x="${x}" y="${y + 4}" font-size="11" font-weight="700" fill="#0d1630" text-anchor="middle">${zn ? 'Zn²⁺' : 'Cu²⁺'}</text>`; }).join('') + `<text x="422" y="366" font-size="13" fill="#dfe6f5" text-anchor="middle">${10 - n} Cu²⁺ · ${n} Zn²⁺</text>`; };
          slider(ctx, { label: 'Zeit', min: 0, max: 30, step: 3, value: 0, fmt: v => v + ' min', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'das Zink: Zn → Zn²⁺ + 2 e⁻', ok: 1 }, { t: 'die Kupfer-Ionen: Cu²⁺ → Cu + 2 e⁻', fb: 'Aus Cu²⁺ wird Cu: Dafür braucht es zwei Elektronen mehr.' }, { t: 'das Wasser', fb: 'Verfolge, welche Ionen verschwinden und welche neu auftauchen.' }],
          ok: 'Für jedes Cu²⁺, das als Kupfer abgeschieden wird, erscheint ein Zn²⁺. Zink ist unedler als Kupfer und gibt die Elektronen direkt weiter. Die Energie wird als Wärme frei. Wie lässt sie sich als Strom nutzen?' })
      },
      {
        id: 'ba2', pts: 2, erst: 2,
        q: 'Zink steht in Zinksulfatlösung, Kupfer in Kupfersulfatlösung. Ein Draht mit Lämpchen verbindet die Metalle. Was muss zwischen den beiden Lösungen wandern können, damit das Lämpchen leuchtet?',
        how: 'Verbinde die Gefäße mit einem Papierstreifen: erst trocken, dann mit Salzlösung getränkt.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Bechergläser mit Zinkblech und Kupferblech, verbunden über Draht und Lämpchen; ein Papierstreifen verbindet die Lösungen', 40, 400), d = xg(s, ''), P = PROT(ctx, 'Lämpchen'); let st = 0;
          const zeig = () => { const on = st === 2; d.innerHTML = XBECHER(40, 244, 170, 150, 0.7, '#c8ccd8', 0.35) + XBECHER(310, 244, 170, 150, 0.7, '#2a6fd8', 0.7)
              + `<rect x="80" y="180" width="26" height="190" fill="#b8c0cc" stroke="#6b7590"/><rect x="414" y="180" width="26" height="190" fill="#c8773a" stroke="#7a4520"/>` + XKABEL('M93 180V96H240', '#2f6fd6') + XKABEL('M280 96H427V180', '#e0463b') + `<circle cx="260" cy="96" r="18" fill="${on ? '#ffe68a' : '#2b3142'}" stroke="#d4dcf0" stroke-width="2"/>` + (on ? `<circle cx="260" cy="96" r="34" fill="url(#x-hell)"/>` : '') + (on ? XELEKTR('M93 180V96H427V180', 5, 3) : '')
              + (st ? `<path d="M160 350V222H360V350" fill="none" stroke="${on ? '#cfd8ea' : '#f4efe2'}" stroke-width="16" stroke-linejoin="round"/>` + (on ? `<text x="200" y="227" font-size="13" font-weight="700" fill="#0d1630" text-anchor="middle">Na⁺ →</text><text x="312" y="227" font-size="13" font-weight="700" fill="#0d1630" text-anchor="middle">← SO₄²⁻</text>` : '') : '')
              + XL(30, 160, 'Zinkblech', 92, 200, '', 1) + XL(444, 158, 'Kupfer', 430, 190) + XL(320, 60, 'Lämpchen', 276, 86) + (st ? XL(262, 190, on ? 'Papier mit Salzlösung' : 'trockenes Papier', 258, 212) : ''); };
          zeig(); sbtn(ctx, 'Trockenes Papier', () => { st = 1; zeig(); P('trockenes Papier', 'bleibt dunkel'); }); sbtn(ctx, 'Papier mit Salzlösung', () => { st = 2; zeig(); P('Papier mit Salzlösung', 'leuchtet'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ionen', ok: 1 }, { t: 'Elektronen', fb: 'Verfolge die blauen Punkte: Die Elektronen laufen durch den Draht, nicht durch die Lösung.' }, { t: 'Zink-Atome', fb: 'Zwischen trockenem und getränktem Papier ist nur die Salzlösung neu. Was enthält sie?' }],
          ok: 'Das getränkte Papier ist eine Salzbrücke: Ionen wandern hindurch und schließen den Stromkreis. Die Elektronen nehmen den Weg durch den Draht. Diese Anordnung heißt Daniell-Element.' })
      },
      {
        id: 'h1', pts: 2, erst: { max: 1 },
        q: 'Am Minuspol einer Batterie werden Elektronen abgegeben. Welches Metall ist im Daniell-Element der Minuspol?',
        how: 'Lass die Zelle laufen und beobachte beide Bleche.',
        scene: ctx => {
          const s = XBILD(ctx, 'Daniell-Element mit Motor; unter jedem Blech steht seine Masse', 40, 400), d = xg(s, '');
          const set = h => { const k = h / 10; d.innerHTML = XBECHER(40, 244, 170, 150, 0.7, '#c8ccd8', 0.35) + XBECHER(310, 244, 170, 150, 0.7, '#2a6fd8', 0.7 - 0.35 * k)
              + `<path d="M160 350V222H360V350" fill="none" stroke="#cfd8ea" stroke-width="16" stroke-linejoin="round"/><path d="M${93 - 14 + 7 * k} 180h${28 - 14 * k}v190h${-28 + 14 * k}z" fill="#b8c0cc" stroke="#6b7590"/><path d="M${427 - 14 - 6 * k} 180h${28 + 12 * k}v190h${-28 - 12 * k}z" fill="#c8773a" stroke="#7a4520"/>` + XKABEL('M93 180V96H236', '#d4dcf0') + XKABEL('M284 96H427V180', '#d4dcf0')
              + `<circle cx="260" cy="96" r="24" fill="#2b3142" stroke="#d4dcf0" stroke-width="2"/><text x="260" y="102" font-size="16" fill="#eef2fb" text-anchor="middle">M</text>` + `<text x="260" y="248" font-size="13" fill="#aeb8d0" text-anchor="middle">Salzbrücke</text>`
              + `<text x="125" y="420" font-size="15" fill="#dfe6f5" text-anchor="middle">Zink: ${dn(20 - 6.5 * k, 1)} g</text><text x="395" y="420" font-size="15" fill="#dfe6f5" text-anchor="middle">Kupfer: ${dn(20 + 6.4 * k, 1)} g</text>`; };
          slider(ctx, { label: 'Zeit', min: 0, max: 10, step: 1, value: 0, fmt: v => v + ' h', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zink: Es wird leichter, aus Zn-Atomen werden Zn²⁺-Ionen.', ok: 1 }, { t: 'Kupfer: Es wird schwerer, weil Elektronen dazukommen.', fb: 'Elektronen wiegen fast nichts. Schwerer wird das Blech durch Cu-Atome aus Cu²⁺ und Elektronen.' }, { t: 'die Salzbrücke', fb: 'Sie schließt den Stromkreis. Ein Pol ist immer ein Blech.' }],
          ok: 'Zn → Zn²⁺ + 2 e⁻: Die Elektronen fließen vom Zink durch den Draht zum Kupfer. Dort werden Cu²⁺-Ionen zu Cu-Atomen, das Blech wird schwerer.' })
      },
      {
        id: 'h2', pts: 2, erst: 4,
        q: 'Ein Metall, das leicht Elektronen abgibt, heißt unedel. Ordne Zink, Kupfer und Silber.',
        how: 'Tauche jedes Blech in seine Lösung. Wo scheidet sich ein anderes Metall ab?',
        scene: ctx => {
          const s = XBILD(ctx, 'Vier Reagenzgläser mit Metallstreifen in Salzlösungen anderer Metalle', 110, 330), d = xg(s, ''), P = PROT(ctx, 'Beobachtung'), A = [0, 0, 0, 0];
          const V = [['Zink', 'in Kupfersulfat', '#b8c0cc', '#2a6fd8', '#c8773a', 'Kupfer scheidet sich ab'], ['Kupfer', 'in Zinksulfat', '#c8773a', '#eef6ff', '', 'keine Reaktion'], ['Kupfer', 'in Silbernitrat', '#c8773a', '#eef6ff', '#e4e8f0', 'Silber scheidet sich ab'], ['Silber', 'in Kupfersulfat', '#e4e8f0', '#2a6fd8', '', 'keine Reaktion']];
          const zeig = () => { d.innerHTML = XRGST(66, 4, 129) + V.map(([m, l, c, f, b], i) => { const x = 66 + i * 129, y = A[i] ? 220 : 140, fl = i === 2 && A[i] === 2 ? '#a8ccf0' : f; return XRG(x, 230, 160, 44, 0.62, i === 0 && A[i] === 2 ? '#a8c4e8' : fl, i === 1 || (i === 2 && A[i] < 2) ? 0.35 : 0.6) + `<rect x="${x - 7}" y="${y}" width="14" height="150" fill="${c}" stroke="#0d1630" stroke-opacity=".5"/>` + (b && A[i] === 2 ? `<path d="M${x - 10} 296q-3 20 1 40t2 38h14q-1 -20 2 -38t1 -40z" fill="${b}" stroke="#0d1630" stroke-opacity=".4"/>` : '') + `<text x="${x}" y="414" font-size="14" fill="#dfe6f5" text-anchor="middle">${m}</text><text x="${x}" y="431" font-size="12.5" fill="#dfe6f5" text-anchor="middle">${l}</text>`; }).join(''); };
          zeig();
          V.forEach(([m, l, , , , e], i) => sbtn(ctx, ['Glas 1', 'Glas 2', 'Glas 3', 'Glas 4'][i], () => { if (A[i] === 1) return; A[i] = 1; zeig(); ctx.later(() => { A[i] = 2; zeig(); P(`${m} ${l}`, e); }, REDUCED ? 60 : 800); }));
          return s;
        },
        ui: Task.slots({ sym: false, html: 'unedel [[0]] [[1]] [[2]] edel', chips: [C('Zn', 'Zink'), C('Cu', 'Kupfer'), C('Ag', 'Silber')], want: ['Zn', 'Cu', 'Ag'],
          ok: 'Zink gibt Elektronen an Cu²⁺ ab, Kupfer an Ag⁺, umgekehrt geschieht nichts. Regel: Das unedlere Metall geht in Lösung, das edlere scheidet sich ab.' })
      },
      {
        id: 'h3', pts: 2, erst: 6,
        q: 'Ordne die Metalle von unedel nach edel.<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Je heftiger ein Metall mit Salzsäure reagiert, desto unedler ist es. Wo nichts passiert, hilft die Regel von der letzten Folie: Das edlere Metall scheidet sich ab.</span>',
        how: 'Tippe auf ein Metall: Wie reagiert es mit Salzsäure?',
        scene: ctx => {
          const s = XBILD(ctx, 'Sechs Reagenzgläser mit Salzsäure und je einem Metall im Ständer', 170, 270);
          xg(s, XRGST(50, 6, 84) + XL(460, 196, 'Salzsäure', 476, 330)); const mk = XMARK(s);
          [['Kupfer', 0, 'keine Reaktion; in Silbersalzlösung überzieht es sich aber mit Silber'], ['Magnesium', 5, 'heftige Gasentwicklung'], ['Gold', 0, 'keine Reaktion, auch nicht nach Tagen'], ['Zink', 3, 'deutliche Gasentwicklung'], ['Silber', 0, 'keine Reaktion; in Goldsalzlösung überzieht es sich mit Gold'], ['Eisen', 1, 'langsame Gasentwicklung']].forEach(([n, k, h], i) => { const x = 50 + i * 84, g = sv('g', {}); g.append(sv('rect', { x: x - 40, y: 200, width: 80, height: 196, fill: 'transparent' }));
            let m = XRG(x, 236, 150, 32, 0.6, '#eef6ff', 0.3) + `<rect x="${x - 7}" y="362" width="14" height="14" rx="2" fill="${n === 'Gold' ? '#ffc52e' : n === 'Kupfer' ? '#c87840' : '#c8ccd8'}"/>`;
            for (let j = 0; j < k * 2; j++) m += `<circle cx="${x - 7 + (j * 5) % 14}" cy="${352 - j * 7}" r="2" fill="none" stroke="#eef2fb"/>`;
            xg(g, m + `<text x="${x}" y="426" font-size="12" fill="#dfe6f5" text-anchor="middle">${n}</text>`); s.append(g); tap(g, () => { mk(x - 40, 206, 80, 232); ctx.cap(`${n}: ${h}`); }, n); });
          return s;
        },
        ui: Task.slots({ sym: false, html: 'unedel [[0]] [[1]] [[2]] [[3]] [[4]] [[5]] edel',
          chips: [C('Mg', 'Mg'), C('Zn', 'Zn'), C('Fe', 'Fe'), C('Cu', 'Cu'), C('Ag', 'Ag'), C('Au', 'Au')], want: ['Mg', 'Zn', 'Fe', 'Cu', 'Ag', 'Au'],
          ok: 'Je unedler ein Metall, desto leichter gibt es Elektronen ab. Die Reihe heißt Redoxreihe der Metalle.' })
      },
      {
        id: 'h8', pts: 2, erst: { max: 1 },
        q: 'Im Märchen vom Froschkönig fällt die goldene Kugel der Königstochter in einen tiefen Brunnen. Als der Frosch sie heraufholt, glänzt sie wie zuvor. Eine Eisenkugel wäre nach Jahren verrostet. Warum bleibt Gold blank?',
        how: 'Lass die Jahre im Brunnen vergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Ein Brunnen mit Wasser, darin eine goldene und eine eiserne Kugel');
          s.append(sv('path', { d: 'M80 40h260v170h-260z', fill: '#2a3760', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('rect', { x: 84, y: 90, width: 252, height: 116, fill: '#3a7ab8', opacity: 0.45 }));
          for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) s.append(sv('rect', { x: 66 + c * 48 + (r % 2) * 24, y: 10 + r * 10, width: 44, height: 8, rx: 2, fill: '#5b6788' }));
          s.append(sv('circle', { cx: 160, cy: 180, r: 20, fill: '#ffc52e', stroke: '#8a6a1c' }), sv('circle', { cx: 154, cy: 174, r: 6, fill: '#fff6c0', opacity: 0.7 }));
          const fe = sv('circle', { cx: 260, cy: 180, r: 20, fill: '#9aa6c4', stroke: '#0d1630' }); s.append(fe); tx(s, 160, 70, 'Gold', 'y sm'); tx(s, 260, 70, 'Eisen', 'sm');
          const mix = k => `rgb(${Math.round(154 + 6 * k)},${Math.round(166 - 92 * k)},${Math.round(196 - 156 * k)})`;
          const set = y => { fe.setAttribute('fill', mix(y / 20)); ctx.cap(y ? `Nach ${y} Jahren` : ''); };
          slider(ctx, { label: 'Jahre im Brunnen', min: 0, max: 20, step: 2, value: 0, fmt: v => v + ' Jahre', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Gold gibt als edles Metall kaum Elektronen ab.', ok: 1 }, { t: 'Im tiefen Brunnenwasser ist gar kein Sauerstoff.', fb: 'Die Eisenkugel rostet im selben Wasser. Es liegt am Metall.' }, { t: 'Die Kugel wurde regelmäßig geputzt.', fb: 'Sie lag lange unberührt am Grund.' }],
          ok: 'Gold ist das edelste Gebrauchsmetall. Darum findet man Goldschmuck aus der Antike noch heute glänzend, Eisen aus derselben Zeit dagegen nur verrostet.' })
      },
      {
        id: 'h4', pts: 2, erst: 3,
        q: 'Zwei verschiedene Metalle in Salzlösung liefern eine Spannung. Wovon hängt sie ab?',
        how: 'Miss die Spannung aller drei Metallpaare.',
        scene: ctx => {
          const P = PROT(ctx, 'Spannung'), s = board(ctx, 420, 220, 'Redoxreihe und ein Spannungsmessgerät'), X = { Mg: 60, Zn: 140, Fe: 190, Cu: 320 };
          s.append(sv('line', { x1: 40, y1: 160, x2: 380, y2: 160, stroke: '#8f9cc0', 'stroke-width': 3 })); Object.entries(X).forEach(([e, x]) => { s.append(sv('circle', { cx: x, cy: 160, r: 16, fill: '#1b1070', stroke: '#8f9cc0' })); tx(s, x, 166, e, 'sm'); });
          const br = sv('path', { fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4 }); s.append(br);
          s.append(sv('rect', { x: 150, y: 20, width: 120, height: 60, rx: 8, fill: '#1b1070', stroke: '#5058b0' })); const v = tx(s, 210, 60, '', 'g big');
          [['Mg', 2.7], ['Zn', 1.1], ['Fe', 0.8]].forEach(([e, U]) => sbtn(ctx, e + '/Cu', () => { br.setAttribute('d', `M${X[e]} 140V112H${X.Cu}V140`); v.textContent = dn(U, 1) + ' V'; P(e + '/Cu', dn(U, 1) + ' V'); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie hängt vom Abstand in der Redoxreihe ab.', ok: 1 }, { t: 'Je schwerer das Metall, desto größer die Spannung.', fb: 'Magnesium ist das leichteste und liefert die größte Spannung.' }, { t: 'Die Spannung hängt nur vom Kupfer ab.', fb: 'Kupfer ist in allen drei Paaren dabei, die Spannung ist trotzdem verschieden.' }],
          ok: 'Der Abstand in der Redoxreihe ist ein Maß dafür, wie stark die Elektronen vom unedlen zum edlen Metall drängen.' })
      },
      {
        id: 'h6', pts: 2, erst: { max: 1 }, vor: { q: 'Drei Eisennägel liegen eine Woche in verschlossenen Gläsern. Wo rostet der Nagel?', o: ['in allen Gläsern', 'nur mit Wasser und Luft', 'nur in trockener Luft'] },
        q: 'Was braucht Eisen, damit es rostet?',
        how: 'Lass die Tage vergehen und vergleiche die drei Nägel. Abkochen vertreibt die Luft aus dem Wasser.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Drei Gläser: trockene Luft mit Trockenmittel, abgekochtes Wasser unter Öl, Wasser mit Luft');
          const N = [['trockene Luft', 0, '#ffffff'], ['abgekochtes Wasser unter Öl', 0, '#7fb0ff'], ['Wasser und Luft', 1, '#7fb0ff']].map(([n, r, c], i) => { const x = 80 + i * 130; s.append(sv('path', { d: `M${x - 34} 40v140a8 8 0 0 0 8 8h52a8 8 0 0 0 8 -8v-140`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }), sv('rect', { x: x - 38, y: 32, width: 76, height: 10, rx: 3, fill: '#8f9cc0' }));
            if (i === 0) for (let k = 0; k < 8; k++) s.append(sv('circle', { cx: x - 24 + (k % 4) * 16, cy: 178 - Math.floor(k / 4) * 10, r: 5, fill: '#e8e0c0' }));
            if (i > 0) s.append(sv('rect', { x: x - 32, y: i === 1 ? 70 : 100, width: 64, height: i === 1 ? 116 : 86, fill: c, opacity: 0.4 })); if (i === 1) s.append(sv('rect', { x: x - 32, y: 62, width: 64, height: 10, fill: '#e8c040', opacity: 0.7 }));
            const nail = sv('rect', { x: x - 3, y: 80, width: 6, height: 90, fill: '#9aa6c4' }); s.append(nail); tx(s, x, 208, n, 'sm').setAttribute('style', 'font-size:10.5px'); return [nail, r]; });
          const set = d => N.forEach(([nail, r]) => nail.setAttribute('fill', r && d > 0 ? `rgb(${154 + d * 2},${166 - d * 12},${196 - d * 20})` : '#9aa6c4'));
          slider(ctx, { label: 'Zeit', min: 0, max: 7, step: 1, value: 0, fmt: v => v + ' Tage', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wasser und Luft zugleich', ok: 1 }, { t: 'nur Wasser, keine Luft', fb: 'Im abgekochten Wasser unter Öl blieb der Nagel blank.' }, { t: 'nur Luft, kein Wasser', fb: 'In trockener Luft blieb der Nagel blank.' }],
          ok: 'Eisen rostet nur, wenn Wasser und Sauerstoff zugleich da sind. Salz beschleunigt das Rosten, darum rosten Autos im Winter schneller.' })
      },
      {
        id: 'h5', pts: 2, erst: 3, vor: { q: 'Welcher Block am Schiffsrumpf schützt Stahl vor Rost?', o: ['Zink', 'Kupfer', 'keiner von beiden'] },
        q: 'An Schiffsrümpfe aus Stahl schraubt man Zinkblöcke. Warum?',
        how: 'Vergleiche drei Rümpfe nach zwei Jahren im Meer.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Drei Stücke Schiffsrumpf unter Wasser: ohne Block, mit Zinkblock, mit Kupferblock'), P = PROT(ctx, 'nach zwei Jahren');
          s.append(sv('rect', { x: 0, y: 56, width: 420, height: 164, fill: '#3a7ab8', opacity: 0.35 }));
          const B = [['ohne Block', null, 'Rost'], ['Zinkblock', '#c8ccd8', 'kein Rost, Block fast aufgebraucht'], ['Kupferblock', '#dc8f50', 'viel Rost, Block unverändert']].map(([n, c, t], i) => { const x = 12 + i * 136; s.append(sv('path', { d: `M${x} 26h124l-10 124h-104z`, fill: '#6b7896', stroke: '#0d1630' })); const r = sv('g', { opacity: 0, style: 'transition:opacity 1.2s' }), rn = RND(5 + i); for (let k = 0; k < [16, 0, 34][i]; k++) r.append(sv('ellipse', { cx: x + 18 + rn() * 88, cy: 66 + rn() * 76, rx: 5 + rn() * 7, ry: 4 + rn() * 5, fill: '#b0522a', opacity: 0.85 })); s.append(r);
            const b = c ? sv('rect', { x: x + 34, y: 150, width: 56, height: 22, rx: 3, fill: c, stroke: '#0d1630', style: 'transition:all 1.2s' }) : null; if (b) s.append(b); tx(s, x + 62, 202, n, 'sm'); return { r, b, i, x, t, n, on: false }; });
          B.forEach(o => sbtn(ctx, o.n, () => { o.on = !o.on; o.r.setAttribute('opacity', o.on ? 1 : 0); if (o.i === 1) { o.b.setAttribute('width', o.on ? 14 : 56); o.b.setAttribute('x', o.x + (o.on ? 55 : 34)); o.b.setAttribute('height', o.on ? 9 : 22); } if (o.on) P(o.n, o.t); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zink ist unedler und gibt die Elektronen ab.', ok: 1 }, { t: 'Jeder Metallblock hält das Wasser fern.', fb: 'Mit Kupferblock rostet der Rumpf sogar stärker.' }, { t: 'Zink ist edler als Eisen und löst sich nicht auf.', fb: 'Sieh dir den Zinkblock nach zwei Jahren an.' }],
          ok: 'Das Zink opfert sich: Opferanode. Am Kupferblock gibt dagegen das Eisen die Elektronen ab, denn Kupfer ist edler.' })
      },
      {
        id: 'h7', pts: 2, erst: 3,
        q: 'Warum enthalten moderne Akkus für Handys und Elektroautos Lithium?',
        how: 'Wähle ein Metall. Jede Menge liefert gleich viele Elektronen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Vergleich von Lithium, Zink und Blei: Masse und Spannung gegen Kupfer'), P = PROT(ctx, 'Masse · Spannung gegen Kupfer'); const g = sv('g', {}); s.append(g);
          const D = [['Lithium', 7, 3.4, '#e4e8f0', 0.53], ['Zink', 33, 1.1, '#b8c0cc', 7.1], ['Blei', 104, 0.5, '#7a8296', 11.3]];
          const zeig = i => { g.innerHTML = ''; const [n, m, U, c, r] = D[i] || ['', 0, 0, '', 1], a = Math.cbrt(m / r) * 22;
            g.append(sv('rect', { x: 30, y: 150, width: 160, height: 12, rx: 3, fill: '#c8ccd6' }), sv('rect', { x: 40, y: 162, width: 140, height: 36, rx: 6, fill: '#2b3350', stroke: '#8a93a6' }), sv('rect', { x: 66, y: 168, width: 88, height: 24, rx: 3, fill: '#1b2414' })); tx(g, 110, 186, m ? m + ' g' : '0 g', 'g');
            if (m) { g.append(sv('rect', { x: 110 - a / 2, y: 150 - a, width: a, height: a, rx: 3, fill: c, stroke: '#0d1630' })); tx(g, 110, 40, n, ''); }
            g.append(sv('rect', { x: 256, y: 60, width: 128, height: 120, rx: 10, fill: '#e0b52e', stroke: '#7a5a10' }), sv('rect', { x: 268, y: 74, width: 104, height: 48, rx: 4, fill: '#b8c8a8' })); const t = tx(g, 320, 108, (m ? dn(U, 1) : '0,0') + ' V', 'big ink'); t.setAttribute('style', 'fill:#1b2414'); tx(g, 320, 156, 'gegen Kupfer', 'sm').setAttribute('style', 'fill:#2b2f3a'); };
          zeig(-1); D.forEach(([n, m, U], i) => sbtn(ctx, n, () => { zeig(i); P(n, `${m} g · ${dn(U, 1)} V`); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Lithium liefert die höchste Spannung bei der kleinsten Masse.', ok: 1 }, { t: 'Lithium ist besonders edel.', fb: 'Die Spannung gegen Kupfer ist am größten: Lithium steht weit auf der unedlen Seite.' }, { t: 'Lithium liefert mehr Elektronen als die anderen Mengen.', fb: 'Alle drei Mengen liefern gleich viele Elektronen. Vergleiche Masse und Spannung.' }],
          ok: 'Lithium ist das leichteste Metall und gibt sein Elektron sehr leicht ab. Darum speichern Lithium-Akkus viel Energie pro Kilogramm.' })
      },
      {
        id: 'h9', pts: 2, erst: { max: 1 },
        q: 'Eine Zink-Kohle-Batterie liefert keinen Strom mehr. Was ist mit dem Zinkbecher geschehen?',
        how: 'Entlade die Batterie und vergleiche Becher und Kohlestab.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Aufgeschnittene Zink-Kohle-Batterie mit Zinkbecher und Kohlestab, dazu ihre Massen');
          const cup = sv('path', { fill: '#c8ccd8', stroke: '#0d1630' }); s.append(sv('rect', { x: 150, y: 30, width: 120, height: 170, rx: 8, fill: '#3a3040' }), cup, sv('rect', { x: 198, y: 20, width: 24, height: 150, fill: '#1a1a1a', stroke: '#5b6788' }), sv('rect', { x: 200, y: 12, width: 20, height: 10, rx: 3, fill: '#8f9cc0' }));
          tx(s, 72, 92, 'Zinkbecher', ''); const a = tx(s, 72, 118, '', 'y'); tx(s, 346, 92, 'Kohlestab', ''); tx(s, 346, 118, '5 g', 'y'); tx(s, 210, 190, 'Zn²⁺-Ionen im Inneren:', 'sm').setAttribute('style', 'font-size:10px'); const z = tx(s, 346, 172, '', 'sm');
          const set = k => { const w = 14 * (1 - k / 100) + 1.5; cup.setAttribute('d', `M150 34h${w}v${166 - w}h${120 - 2 * w}v${-166 + w}h${w}v166h-120z`); a.textContent = dn(10 - 0.09 * k, 1) + ' g'; z.textContent = k === 0 ? 'im Inneren: kaum Zn²⁺' : k < 70 ? 'im Inneren: mehr Zn²⁺' : 'im Inneren: viel Zn²⁺'; };
          slider(ctx, { label: 'Entladen', min: 0, max: 100, step: 10, value: 0, fmt: v => v + ' %', on: set }); set(0); s.querySelectorAll('text').forEach(t => { if (t.textContent.startsWith('Zn²⁺-Ionen')) t.remove(); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Zink ist großteils zu Zn²⁺-Ionen oxidiert.', ok: 1 }, { t: 'Das Zink hat sich in Kohle verwandelt.', fb: 'Der Kohlestab wiegt so viel wie vorher.' }, { t: 'Das Zink ist als Strom davongeflossen.', fb: 'Durch den Draht fließen nur Elektronen. Schau, was im Inneren mehr wird.' }],
          ok: 'Jede Batterie ist eine freiwillig ablaufende Redoxreaktion. Ist das Reduktionsmittel verbraucht, ist sie leer. Darum gehören Altbatterien in die Sammelbox.' })
      }
    ]
  },

  /* ================= Lernbereich 4: Moleküle ================= */
  {
    block: 3, title: 'Valenzstrichformeln', sub: 'C9 4',
    steps: [
      /*@ein*/
      { id: 'i1e1', pts: 1, ein: 1, erst: { n: 2, oft: 1 },
        q: 'Im Molekülbaukasten hat die Kugel für Sauerstoff zwei Löcher, die für Wasserstoff eines. Wie viele H-Kugeln passen an eine O-Kugel?',
        how: 'Stecke H-Kugeln an die O-Kugel.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine rote Sauerstoffkugel mit zwei Löchern und weiße Wasserstoffkugeln'), cx = 210, cy = 110, A = [-142, -38].map(a => a * Math.PI / 180);
          const g = sv('g', {}); s.append(g); atom(s, cx, cy, 30, 'O'); A.forEach(a => s.append(sv('circle', { cx: cx + Math.cos(a) * 28, cy: cy + Math.sin(a) * 28, r: 4, fill: '#0d1630' })));
          const lab = tx(s, 400, 190, '', 'y', 'end'); let n = 0;
          sbtn(ctx, '+ H-Kugel', () => { if (n >= 2) { ctx.cap('Kein Loch mehr frei.'); return; } const a = A[n]; g.append(sv('line', { x1: cx, y1: cy, x2: cx + Math.cos(a) * 66, y2: cy + Math.sin(a) * 66, stroke: '#d4dcf0', 'stroke-width': 5 })); atom(s, cx + Math.cos(a) * 70, cy + Math.sin(a) * 70, 18, 'H'); n++; lab.textContent = n + ' H'; ctx.cap(n === 2 ? 'Beide Löcher sind besetzt.' : ''); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'zwei', ok: 1 }, { t: 'eine', fb: 'Es ist noch ein Loch frei.' }, { t: 'vier', fb: 'Die O-Kugel hat nur zwei Löcher.' }],
          ok: 'Die Löcher stehen für die Bindigkeit: Sauerstoff ist zweibindig, Wasserstoff einbindig. So entsteht H₂O.' })
      },
      /*@/ein*/
      {
        id: 'i1', pts: 2, erst: 1,
        q: 'Ein Strich steht für ein Elektronenpaar. Wie viele nicht-bindende Elektronenpaare hat das O-Atom im Wassermolekül?',
        how: 'Tippe auf das O-Atom.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Valenzstrichformel von Wasser'); const m = SHAPES['H₂O'], A = m.at.map(([x, y, e]) => [x, y + 10, e]); lewis(s, A, m.b, m.lp, { fs: 30, r: 15 }); tx(s, 70, 180, 'weiß: bindend', 'sm', 'start'); tx(s, 250, 180, 'gelb: nicht-bindend', 'y sm', 'start');
          const ring = sv('circle', { cx: A[0][0], cy: A[0][1], r: 40, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2, 'stroke-dasharray': '5 5', opacity: 0, style: 'transition:opacity .4s' }), h = sv('circle', { cx: A[0][0], cy: A[0][1], r: 24, fill: 'transparent' }); s.append(ring, h);
          tap(h, () => { ring.setAttribute('opacity', 1); ctx.cap('Um das O-Atom stehen 8 Elektronen, also 4 Paare.'); }, 'O-Atom'); return s; },
        ui: Task.num({ sym: 'Paare', v: 2, tol: 0, nopm: true, diag: v => v === 4 ? 'Das sind alle Elektronenpaare um das O-Atom. Gefragt sind nur die nicht-bindenden.' : null,
          ok: 'Zwei bindende und zwei nicht-bindende Paare: Das O-Atom ist von acht Elektronen umgeben, wie ein Edelgas.' })
      },
      {
        id: 'i2', pts: 2, erst: 2,
        q: 'Bindigkeit: Wie viele Bindungen geht ein Atom ein?',
        how: 'Tippe auf das Zentralatom.',
        scene: ctx => { const s = board(ctx, 420, 180, 'Valenzstrichformeln von Methan und Ammoniak'); const a = SHAPES['CH₄'], b = SHAPES['NH₃'], A = a.at.map(([x, y, e]) => [x - 100, y - 10, e]), B = b.at.map(([x, y, e]) => [x + 100, y - 4, e]); lewis(s, A, a.b, a.lp); lewis(s, B, b.b, b.lp);
          [[A[0], 'C: vier Bindungen zu H-Atomen'], [B[0], 'N: drei Bindungen und ein freies Paar']].forEach(([[x, y, e], t]) => { const h = sv('circle', { cx: x, cy: y, r: 20, fill: 'transparent' }), r = sv('circle', { cx: x, cy: y, r: 18, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2, opacity: 0 }); s.append(r, h); tap(h, () => { r.setAttribute('opacity', 1); ctx.cap(t); }, e + '-Atom'); }); return s; },
        ui: Task.match({ pairs: [['H', 'einbindig'], ['O', 'zweibindig'], ['N', 'dreibindig'], ['C', 'vierbindig']],
          ok: 'Jedes Atom geht so viele Bindungen ein, wie ihm bis zum Edelgas Elektronen fehlen; H bis zum Helium, also eine.' })
      },
      {
        id: 'i3', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Wie sind die beiden Atome im Stickstoffmolekül verbunden?',
        how: 'Zähle die Elektronen um jedes Atom.',
        scene: ctx => { const s = board(ctx, 420, 160, 'Valenzstrichformel des Stickstoffmoleküls'); lewis(s, [[170, 80, 'N'], [250, 80, 'N']], [[0, 1, 3]], [[0, 180], [1, 0]], { fs: 34, r: 18 });
          const R = [[170, '#7fb0ff'], [250, '#ffc52e']].map(([x, c]) => { const e = sv('ellipse', { cx: x, cy: 80, rx: 0, ry: 38, fill: 'none', stroke: c, 'stroke-width': 2, 'stroke-dasharray': '5 4', opacity: 0, style: 'transition:opacity .4s' }); s.append(e); return e; });
          let k = 0; sbtn(ctx, 'Elektronen zählen', b => { const r = R[k % 2], x = k % 2 ? 250 : 170; R.forEach(q => q.setAttribute('opacity', 0)); r.setAttribute('cx', x + (k % 2 ? -6 : 6)); r.setAttribute('rx', 58); r.setAttribute('opacity', 1); ctx.cap(`Die gemeinsamen Paare zählen für beide Atome. ${k % 2 ? 'Rechtes' : 'Linkes'} N: 3 · 2 + 2 = 8 Elektronen.`); k++; }); return s; },
        ui: Task.mc({ opts: [{ t: 'Dreifachbindung', ok: 1 }, { t: 'Doppelbindung', fb: 'Zähle die Striche zwischen den Atomen.' }, { t: 'Ionenbindung', fb: 'Zwei Nichtmetall-Atome teilen Elektronen, sie geben keine ab.' }],
          ok: 'Drei gemeinsame Elektronenpaare und je ein freies: Jedes N-Atom hat acht Elektronen. Deshalb ist Stickstoff so reaktionsträge.' })
      },
      {
        id: 'i6', pts: 2, erst: 1,
        q: 'Wie viele Elektronenpaare umgeben das N-Atom im Ammoniakmolekül NH₃ insgesamt?',
        how: 'Tippe auf das N-Atom.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Valenzstrichformel von Ammoniak'), m = { at: [[210, 90, 'N'], [140, 140, 'H'], [280, 140, 'H'], [210, 170, 'H']], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], lp: [[0, -90]] };
          const g = lewis(s, m.at, m.b, m.lp, { fs: 26 }); const hl = sv('circle', { cx: 210, cy: 90, r: 50, fill: 'none', stroke: '#ffc52e', 'stroke-dasharray': '4 4', opacity: 0 }); s.append(hl);
          const hit = sv('circle', { cx: 210, cy: 90, r: 22, fill: 'transparent' }); s.append(hit); tap(hit, () => { hl.setAttribute('opacity', 1); ctx.cap('Zähle Striche zum H und den Strich ohne Partner.'); }, 'N-Atom');
          return s;
        },
        ui: Task.num({ sym: 'Paare', v: 4, tol: 0, nopm: true, diag: v => v === 3 ? 'Das sind die bindenden Paare. Das freie Paar oben gehört auch dazu.' : v === 8 ? 'Das sind Elektronen. Gefragt sind Paare.' : v === 1 ? 'Das ist nur das nicht-bindende Paar.' : null,
          ok: 'Drei bindende und ein nicht-bindendes Paar: vier Paare, also acht Elektronen. Das N-Atom hat ein Oktett wie das Edelgas Neon.' })
      },
      {
        id: 'i7', pts: 2, erst: 3,
        q: 'Welche Valenzstrichformel hat Kohlenstoffdioxid?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Gemessen: Beide Bindungen im CO₂ sind gleich lang.</span>',
        how: 'Zähle für jedes Atom die Elektronenpaare.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Drei Vorschläge für die Valenzstrichformel von Kohlenstoffdioxid'), V = [
            ['A', { at: [[90, 50, 'O'], [150, 50, 'C'], [210, 50, 'O']], b: [[0, 1, 1], [1, 2, 1]], lp: [[0, 180], [0, 90], [0, -90], [2, 0], [2, 90], [2, -90]] }],
            ['B', { at: [[90, 120, 'O'], [150, 120, 'C'], [210, 120, 'O']], b: [[0, 1, 2], [1, 2, 2]], lp: [[0, 135], [0, -135], [2, 45], [2, -45]] }],
            ['C', { at: [[90, 190, 'O'], [150, 190, 'C'], [210, 190, 'O']], b: [[0, 1, 3], [1, 2, 1]], lp: [[0, 180], [2, 0], [2, 90], [2, -90]] }]];
          V.forEach(([L, m], i) => { lewis(s, m.at, m.b, m.lp, { fs: 22 }); tx(s, 40, 58 + i * 70, L, 'y big'); const hit = sv('rect', { x: 60, y: 22 + i * 70, width: 180, height: 56, fill: 'transparent' }); s.append(hit);
            tap(hit, () => ctx.cap(['A: Das C-Atom hat nur zwei Paare, kein Oktett.', 'B: Jedes Atom hat vier Paare.', 'C: Oktett überall, aber die Bindungen wären ungleich lang: eine Dreifach-, eine Einfachbindung.'][i]), 'Formel ' + L); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'B: O=C=O', ok: 1 }, { t: 'A: O–C–O', fb: 'Das C-Atom hätte nur zwei Elektronenpaare.' }, { t: 'C: O≡C–O', fb: 'Dann wären die beiden Bindungen verschieden lang. Messungen zeigen aber zwei gleich lange Bindungen.' }],
          ok: 'In O=C=O hat jedes Atom vier Elektronenpaare: Die Oktettregel ist erfüllt. Die beiden Doppelbindungen sind gleich lang.' })
      },
      {
        id: 'i8', pts: 2, erst: 5,
        q: 'Richtig oder falsch gezeichnet?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Freie Elektronenpaare sind hier weggelassen. Prüfe nur die Zahl der Bindungen.</span>',
        how: 'Tippe auf ein Atom: Wie viele Bindungen geht es ein?',
        scene: ctx => {
          const s = board(ctx, 420, 120, 'Elementsymbole mit ihrer Bindigkeit');
          [['H', 1], ['O', 2], ['N', 3], ['C', 4], ['Cl', 1]].forEach(([e, n], i) => { const x = 50 + i * 80, g = sv('g', {}); g.append(sv('circle', { cx: x, cy: 60, r: 28, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x, 68, e, 'y big'); s.append(g); tap(g, () => ctx.cap(`${e}: ${['', 'ein', 'zwei', 'drei', 'vier'][n]}bindig`), e); });
          return s;
        },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'H–O–H', a: 0 }, { t: 'H=O=H', a: 1, fb: 'H ist einbindig.' }, { t: 'H–C≡N', a: 0 }, { t: 'H–Cl', a: 0 }, { t: 'H–N–H (ohne weiteres H)', a: 1, fb: 'N ist dreibindig. Es fehlt ein Bindungspartner oder eine Ladung.' }],
          ok: 'Die Frage ist immer: Hat jedes Atom so viele Bindungen, wie seine Bindigkeit sagt? Zeichnet man die freien Elektronenpaare dazu, hat in den richtigen Formeln jedes Atom außer H ein Oktett.' })
      }
    ]
  },
  {
    block: 3, title: 'Ladungen in Molekülen', sub: 'C9 4',
    steps: [
      {
        id: 'fl1', pts: 2, erst: 1,
        q: 'Die Formalladung eines Atoms: Man zählt seine nicht-bindenden Elektronen ganz und von jeder Bindung ein Elektron. Ist das weniger als im freien Atom, ist es positiv. Welche Formalladung hat das O-Atom im Oxonium-Ion H₃O⁺?',
        how: 'Teile die Elektronen zu.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Valenzstrichformel des Oxonium-Ions mit drei Bindungen und einem freien Elektronenpaar');
          [[96, 66], [224, 66], [160, 172]].forEach(([x, y]) => { const dx = x - 160, dy = y - 104, d = Math.hypot(dx, dy); s.append(sv('line', { x1: (160 + dx / d * 18).toFixed(1), y1: (104 + dy / d * 18).toFixed(1), x2: (x - dx / d * 14).toFixed(1), y2: (y - dy / d * 14).toFixed(1), stroke: '#d4dcf0', 'stroke-width': 3 })); tx(s, x, y + 8, 'H', 'big'); });
          tx(s, 160, 114, 'O', 'big'); s.append(sv('path', { d: 'M150 80h20', stroke: '#d4dcf0', 'stroke-width': 3 }), sv('path', { d: 'M84 44h-8v144h8M236 44h8v144h-8', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 })); tx(s, 252, 52, '+', 'big'); tx(s, 160, 200, 'Strich über dem O: freies Elektronenpaar', 'dim sm'); const lab = tx(s, 260, 60, '', 'sm', 'start'), l2 = tx(s, 260, 86, '', 'sm', 'start'), l3 = tx(s, 260, 112, '', 'y sm', 'start');
          sbtn(ctx, 'Elektronen zuteilen', b => { b.disabled = true; lab.textContent = 'freies Paar: 2 Elektronen'; l2.textContent = '3 Bindungen: je 1, also 3'; l3.textContent = 'zugeteilt: 5 · im O-Atom: 6'; ctx.cap('Dem O-Atom fehlt ein Elektron gegenüber dem freien Atom.'); });
          return s;
        },
        ui: Task.num({ sym: 'Formalladung', v: 1, tol: 0, nopm: false, diag: v => v === -1 ? 'Zugeteilt sind weniger Elektronen als im Atom: positiv.' : v === 0 ? '6 − 5 ergibt nicht 0.' : null,
          ok: `${Z('6 − 5 = +1')}: Das O-Atom trägt die positive Formalladung des Oxonium-Ions.` })
      },
      {
        id: 'i4', pts: 2, erst: 4,
        q: 'Welche Formalladung trägt das markierte Atom?',
        how: 'Tippe auf ein gelbes Atom.',
        scene: ctx => { const s = board(ctx, 420, 220, 'Valenzstrichformeln von Ammonium-Ion, Ammoniak, Hydroxid-Ion und Wasser'), o = { fs: 18, r: 10 };
          lewis(s, [[55, 86, 'N', '#ffc52e'], [55, 52, 'H'], [55, 120, 'H'], [21, 86, 'H'], [89, 86, 'H']], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], [], o); lad(s, 55, 86, '+', -45, 22, '');
          lewis(s, [[160, 86, 'N', '#ffc52e'], [126, 86, 'H'], [194, 86, 'H'], [160, 120, 'H']], [[0, 1, 1], [0, 2, 1], [0, 3, 1]], [[0, -90]], o);
          lewis(s, [[254, 86, 'O', '#ffc52e'], [288, 86, 'H']], [[0, 1, 1]], [[0, 180], [0, -90], [0, 90]], o); lad(s, 254, 86, '−', -135, 23, '');
          lewis(s, [[366, 80, 'O', '#ffc52e'], [338, 108, 'H'], [394, 108, 'H']], [[0, 1, 1], [0, 2, 1]], [[0, -125], [0, -55]], o);
          [[55, 86, 'N', 5], [160, 86, 'N', 5], [254, 86, 'O', 6], [366, 80, 'O', 6]].forEach(([x, y, e, v]) => { const h = sv('circle', { cx: x, cy: y, r: 16, fill: 'transparent' }); s.append(h); tap(h, () => ctx.cap(`${e} steht in der ${v === 5 ? 'V.' : 'VI.'} Hauptgruppe: ${v} Valenzelektronen. Jetzt die zugeordneten zählen.`), e + '-Atom'); });
          [[55, 'NH₄⁺'], [160, 'NH₃'], [268, 'OH⁻'], [366, 'H₂O']].forEach(([x, t]) => tx(s, x, 156, t, 'dim sm'));
          tx(s, 210, 188, 'Formalladung = Valenzelektronen − zugeordnete Elektronen', 'sm'); tx(s, 210, 208, 'zugeordnet: freie Paare ganz, Bindungen zur Hälfte', 'dim sm'); return s; },
        ui: Task.classify({ cats: ['+1', '0', '−1'],
          items: [{ t: 'N im NH₄⁺', a: 0 }, { t: 'N im NH₃', a: 1, fb: '5 − (2 + 3) = 0' }, { t: 'O im OH⁻', a: 2, fb: '6 − (6 + 1) = −1' }, { t: 'O im H₂O', a: 1, fb: '6 − (4 + 2) = 0' }],
          ok: 'N im NH₄⁺: 5 Valenzelektronen, zugeordnet sind nur 4, je eines aus vier Bindungen: +1. Alle Formalladungen zusammen ergeben die Ladung des Teilchens.' })
      },
      {
        id: 'i5', pts: 2, erst: 3,
        q: 'Das Carbonat-Ion lässt sich mit drei Formeln darstellen. Welche beschreibt das echte Ion?',
        how: 'Tippe auf eine Grenzformel.',
        scene: ctx => { const s = board(ctx, 420, 210, 'Drei Grenzformeln des Carbonat-Ions, die Doppelbindung jeweils zu einem anderen O-Atom'), o = { fs: 17, r: 10 }, G = [];
          const one = (cx, k) => { const g = sv('g', { style: 'transition:opacity .3s' }), A = [[cx, 98, 'C'], [cx, 58, 'O'], [cx - 36, 120, 'O'], [cx + 36, 120, 'O']], lp = [];
            [1, 2, 3].forEach(i => { const b = Math.atan2(A[0][1] - A[i][1], A[0][0] - A[i][0]) * 180 / Math.PI + 180; (i === k ? [b - 60, b + 60] : [b - 90, b, b + 90]).forEach(a => lp.push([i, a])); });
            lewis(g, A, [1, 2, 3].map(i => [0, i, i === k ? 2 : 1]), lp, o); tx(g, cx + 46, 46, '2−', 'y sm'); g.append(sv('rect', { x: cx - 60, y: 30, width: 120, height: 120, fill: 'transparent' })); s.append(g); G.push(g);
            tap(g, () => { G.forEach(q => q.setAttribute('opacity', q === g ? 1 : 0.3)); ctx.cap(`Grenzformel ${k}: Die Doppelbindung zeigt ${['', 'nach oben', 'nach links unten', 'nach rechts unten'][k]}.`); }, 'Grenzformel ' + k); };
          one(64, 1); one(210, 2); one(356, 3); tx(s, 137, 104, '↔', 'big'); tx(s, 283, 104, '↔', 'big');
          tx(s, 210, 178, 'gemessen: alle drei C–O-Bindungen gleich lang', 'dim sm'); tx(s, 210, 198, 'Eine C=O-Doppelbindung ist kürzer als eine C–O-Einfachbindung.', 'dim sm'); return s; },
        ui: Task.mc({ opts: [{ t: 'Keine allein, die Elektronen sind gleichmäßig verteilt.', ok: 1 }, { t: 'Die linke', fb: 'Alle drei sind gleich gut. Gemessen sind drei gleich lange Bindungen.' }, { t: 'Das Ion springt ständig zwischen den drei Formeln hin und her.', fb: 'Der Pfeil ↔ meint kein Hin und Her. Das Ion ist immer im selben Zustand dazwischen.' }],
          ok: 'Das ist das Mesomerie-Modell: Mehrere Grenzformeln beschreiben ein Teilchen, der wirkliche Zustand liegt dazwischen. Die verteilte Ladung macht das Ion stabiler.' })
      },
      {
        id: 'i9', pts: 2, erst: 1,
        q: 'Ammoniak nimmt ein Proton auf: NH₃ + H⁺ → NH₄⁺. Woher stammen die beiden Elektronen der neuen N–H-Bindung?',
        how: 'Lass das Proton andocken.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ammoniakmolekül mit freiem Elektronenpaar, daneben ein Proton');
          const m = { at: [[180, 110, 'N'], [120, 150, 'H'], [240, 150, 'H'], [180, 176, 'H']], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] }; lewis(s, m.at, m.b, [], { fs: 24 });
          /* freies Paar am N-Atom: wird nach dem Andocken zur vierten Bindung */
          const fp = sv('line', { x1: 175, y1: 92, x2: 185, y2: 92, stroke: '#ffc52e', 'stroke-width': 2.4, style: 'transition:transform .8s;transform-origin:180px 92px' }); s.append(fp);
          const p = sv('g', { style: 'transition:transform 1.2s' }), kugel = sv('circle', { cx: 330, cy: 40, r: 14, fill: '#ff8a80', style: 'transition:opacity .4s' }); p.append(kugel); const pt = tx(p, 330, 46, 'H⁺', 'sm fs-d'); s.append(p);
          const ch = lad(s, 180, 110, '', -45, 22, 'y big');
          sbtn(ctx, 'Proton andocken', b => { b.disabled = true; p.style.transform = 'translate(-150px,4px)'; ctx.later(() => { fp.style.transform = 'translateY(-15px) rotate(90deg) scaleX(4.2)'; kugel.setAttribute('opacity', 0); pt.textContent = 'H'; pt.setAttribute('class', 't'); pt.setAttribute('y', 48.6); pt.setAttribute('style', 'font:700 24px var(--f-display);fill:#eef2fb'); ch.textContent = '+'; ctx.cap('Verfolge die Elektronen: Woher kommen sie?'); }, 1200); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beide vom N-Atom des Ammoniaks', ok: 1 }, { t: 'Je eines von N und H⁺', fb: 'Das Proton H⁺ hat gar kein Elektron.' }, { t: 'Von einem anderen Ammoniakmolekül', fb: 'Schau auf das N-Atom: Es hat ein freies Paar.' }],
          ok: 'Darum trägt das N-Atom im NH₄⁺ die Formalladung +1. Freie Elektronenpaare machen Moleküle zu Partnern für Protonen.' })
      }
    ]
  },
  {
    block: 3, title: 'Orbitale', sub: 'C9 4',
    steps: [
      {
        id: 'or1', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Wo genau ein Elektron ist, lässt sich nicht sagen. Man kann nur angeben, wo es sich mit großer Wahrscheinlichkeit aufhält. Was zeigt das Bild nach vielen Messungen?',
        how: 'Bestimme den Ort des Elektrons oft hintereinander.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Wasserstoff-Atom: Punkte für gemessene Orte des Elektrons'), G = sv('g', {}); s.append(G, sv('circle', { cx: 210, cy: 100, r: 7, fill: '#ff7a7a' })); let n = 0; const r = RND(11), cnt = tx(s, 210, 200, '', 'dim sm');
          sbtn(ctx, '50-mal messen', () => { for (let i = 0; i < 50; i++) { const a = r() * 6.283, d = -26 * Math.log(1 - r() * 0.98); G.append(sv('circle', { cx: (210 + d * Math.cos(a)).toFixed(1), cy: (100 + d * Math.sin(a)).toFixed(1), r: 1.8, fill: '#7fb0ff', opacity: 0.8 })); } n += 50; cnt.textContent = n + ' Messungen'; if (n >= 150) ctx.cap('Wo liegen die Punkte dicht, wo dünn?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'eine Wolke, die nach außen dünner wird', ok: 1 }, { t: 'eine feste Kreisbahn rund um den Kern', fb: 'Die Punkte liegen nicht auf einem Kreis.' }, { t: 'Das Elektron sitzt im Kern.', fb: 'Die Punkte liegen um den Kern herum.' }],
          ok: 'Der Raum, in dem sich ein Elektron mit großer Wahrscheinlichkeit aufhält, heißt Orbital. Beim Wasserstoff-Atom ist es kugelförmig.' })
      },
      {
        id: 'j1', pts: 2, erst: 2,
        q: 'Was hält die beiden Atome im Wasserstoffmolekül zusammen?',
        how: 'Halte die beiden Elektronen einmal außen, einmal zwischen den Kernen fest. Was tun die Kerne?',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Zwei Wasserstoffkerne und zwei Elektronen, Pfeile zeigen die Bewegung der Kerne'), P = PROT(ctx, 'Die Kerne …');
          const K = [170, 250].map(x => { const g = sv('g', { style: REDUCED ? '' : 'transition:transform 1.2s' }); g.append(sv('circle', { cx: x, cy: 100, r: 15, fill: '#ff7a7a', stroke: '#0d1630' })); tx(g, x, 106, '+', 'ink big'); s.append(g); return g; });
          const E = [0, 1].map(() => { const e = sv('circle', { cx: 210, cy: 100, r: 8, fill: '#7fb0ff', stroke: '#0d1630', opacity: 0 }); s.append(e); return e; }), W = sv('ellipse', { cx: 210, cy: 100, rx: 60, ry: 34, fill: '#7fb0ff', opacity: 0 }); s.prepend(W);
          const los = i => { K.forEach(k => k.style.transform = ''); const pos = i ? [[210, 86], [210, 114]] : [[70, 100], [350, 100]]; E.forEach((e, j) => { e.setAttribute('cx', pos[j][0]); e.setAttribute('cy', pos[j][1]); e.setAttribute('opacity', 1); }); W.setAttribute('opacity', i ? 0.16 : 0);
            ctx.later(() => { K[0].style.transform = `translateX(${i ? 14 : -56}px)`; K[1].style.transform = `translateX(${i ? -14 : 56}px)`; P(i ? 'Elektronen zwischen den Kernen' : 'Elektronen außen', i ? 'rücken zusammen' : 'fliegen auseinander'); }, REDUCED ? 40 : 500); };
          sbtn(ctx, 'Elektronen außen', () => los(0)); sbtn(ctx, 'Elektronen dazwischen', () => los(1)); tx(s, 210, 190, 'Rot: Kerne (positiv), blau: Elektronen (negativ)', 'dim sm');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beide Kerne ziehen das Elektronenpaar an.', ok: 1 }, { t: 'Die beiden Kerne ziehen sich an.', fb: 'Sind die Elektronen außen, fliegen die Kerne auseinander.' }, { t: 'Die beiden Elektronen kleben fest aneinander.', fb: 'Elektronen stoßen sich ab. Entscheidend ist, wo sie sind.' }],
          ok: 'Überlappen die Orbitale zweier Atome, halten sich beide Elektronen vor allem zwischen den Kernen auf: ein bindendes Orbital. Das ist die Elektronenpaarbindung.' })
      },
      {
        id: 'j4', pts: 2, erst: { n: 8, oft: 1 },
        q: 'Zwei Wasserstoff-Atome nähern sich. Bei welchem Abstand ist die Energie am niedrigsten?',
        how: 'Verändere den Abstand der Kerne und beobachte die Energie.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Energie zweier Wasserstoff-Atome in Abhängigkeit vom Kernabstand'), X = d => 60 + d * 1.6, E = d => { const r = d / 74, q = 1 - Math.exp(-1.8 * (r - 1)); return 110 - 80 * (q * q - 1); };
          s.append(sv('path', { d: 'M60 20V200H400', fill: 'none', stroke: '#8f9cc0', 'stroke-width': 1.6 })); tx(s, 400, 192, 'Abstand in pm', 'dim sm', 'end'); tx(s, 66, 18, 'Energie', 'dim sm', 'start');
          [0, 50, 100, 150, 200].forEach(d => { s.append(sv('line', { x1: X(d), y1: 200, x2: X(d), y2: 204, stroke: '#8f9cc0' })); tx(s, X(d), 216, d, 'dim sm'); });
          let p = ''; for (let d = 40; d <= 210; d += 2) p += (d === 40 ? 'M' : 'L') + X(d).toFixed(1) + ' ' + Math.max(20, E(d)).toFixed(1); s.append(sv('path', { d: p, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4 }));
          const dot = sv('circle', { r: 6, fill: '#7fb0ff' }); s.append(dot); const A = [sv('circle', { r: 9, fill: '#eef2fb' }), sv('circle', { r: 9, fill: '#eef2fb' })]; A.forEach(a => s.append(a));
          const set = d => { dot.setAttribute('cx', X(d)); dot.setAttribute('cy', Math.max(20, E(d))); A[0].setAttribute('cx', 300 - d / 4); A[1].setAttribute('cx', 300 + d / 4); A.forEach(a => a.setAttribute('cy', 40)); };
          slider(ctx, { label: 'Kernabstand', min: 40, max: 200, step: 2, value: 200, fmt: v => v + ' pm', on: set }); set(200);
          return s;
        },
        ui: Task.num({ sym: '<i>d</i>', post: 'pm', v: 74, tol: 4, nopm: true, diag: v => v < 50 ? 'Bei so kleinem Abstand steigt die Energie steil an: Die Kerne stoßen sich ab.' : v > 150 ? 'Bei großem Abstand ziehen sich die Atome kaum an.' : null,
          ok: 'Bei etwa 74 pm ist die Energie am tiefsten: Das ist die Bindungslänge im H₂-Molekül. Anziehung und Abstoßung halten sich dort die Waage.' })
      },
      {
        id: 'j2', pts: 2, erst: { n: 6, oft: 1 },
        q: 'Warum rücken die beiden Kerne nicht noch näher zusammen als 74 pm?',
        how: 'Verändere den Abstand und vergleiche die beiden Balken.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Zwei Kerne mit veränderlichem Abstand, darunter Balken für Anziehung und Abstoßung'), g = sv('g', {}); s.append(g);
          const set = d => { const an = 90 * Math.exp(-(d - 74) / 55), ab = 90 * Math.exp(-(d - 74) / 22), x = d * 0.75; g.innerHTML = ''; g.append(sv('ellipse', { cx: 210, cy: 52, rx: 40 + x / 2, ry: 34, fill: '#7fb0ff', opacity: 0.16 }));
            [210 - x / 2, 210 + x / 2].forEach(c => { g.append(sv('circle', { cx: c, cy: 52, r: 11, fill: '#ff7a7a', stroke: '#0d1630' })); tx(g, c, 58, '+', 'ink'); });
            [['Anziehung durch die Elektronen', an, '#4fd494', 116], ['Abstoßung der Kerne', ab, '#ff7a7a', 164]].forEach(([t, w, c, y]) => { tx(g, 30, y, t, 'sm', 'start'); g.append(sv('rect', { x: 30, y: y + 8, width: Math.min(360, w * 1.6), height: 16, rx: 4, fill: c })); }); };
          slider(ctx, { label: 'Abstand der Kerne', min: 50, max: 146, step: 4, value: 130, fmt: v => v + ' pm', on: set }); set(130); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Näher zusammen überwiegt die Abstoßung der positiven Kerne.', ok: 1 }, { t: 'Näher zusammen hört die Anziehung auf.', fb: 'Der grüne Balken wird sogar länger. Welcher wächst noch schneller?' }, { t: 'Es gibt keinen Grund, sie könnten verschmelzen.', fb: 'Schiebe die Kerne ganz nah zusammen und sieh dir den roten Balken an.' }],
          ok: 'Bei 74 pm halten sich Anziehung und Abstoßung die Waage. Dort ist die Energie am kleinsten: Das ist die Bindungslänge.' })
      },
      {
        id: 'j3', pts: 2, erst: 3,
        q: 'Welche Kohlenstoff-Kohlenstoff-Bindung ist am kürzesten und am festesten?',
        how: 'Tippe auf eine Bindung.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Drei C–C-Bindungen mit verschiedener Länge'), D = [['C–C', 1, 154, 348], ['C=C', 2, 134, 614], ['C≡C', 3, 120, 839]];
          D.forEach(([n, k, L, E], i) => { const y = 40 + i * 60, w = L * 1.2, x0 = 210 - w / 2, g = sv('g', {}); g.append(sv('rect', { x: 30, y: y - 26, width: 360, height: 52, fill: 'transparent' }), sv('circle', { cx: x0, cy: y, r: 14, fill: '#5b6788' }), sv('circle', { cx: x0 + w, cy: y, r: 14, fill: '#5b6788' }));
            (k === 1 ? [0] : k === 2 ? [-4, 4] : [-6, 0, 6]).forEach(dy => g.append(sv('line', { x1: x0 + 14, y1: y + dy, x2: x0 + w - 14, y2: y + dy, stroke: '#eef2fb', 'stroke-width': 2.4 }))); tx(g, 40, y + 5, n, 'y', 'start'); s.append(g);
            tap(g, () => ctx.cap(`${n}: ${L} pm lang, ${E} kJ/mol nötig, um sie zu spalten`), n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'die Dreifachbindung C≡C', ok: 1 }, { t: 'die Einfachbindung C–C', fb: 'Tippe auf alle drei Bindungen und vergleiche Länge und Energie.' }, { t: 'Alle sind gleich, es sind ja immer zwei C-Atome.', fb: 'Vergleiche die Längen.' }],
          ok: 'Je mehr gemeinsame Elektronenpaare, desto stärker ziehen sie die Kerne zusammen: kürzer und fester. Eine Doppelbindung ist aber nicht doppelt so fest wie eine Einfachbindung.' })
      }
    ]
  },
  {
    block: 3, title: 'Gestalt der Moleküle', sub: 'C9 4',
    steps: [
      /*@ein*/
      { id: 'k1e1', pts: 1, ein: 1, erst: 3, vor: { q: 'Vier Luftballons werden an den Enden zusammengebunden. Wie ordnen sie sich an?', o: ['flach im Quadrat', 'räumlich verteilt', 'alle auf einer Seite'] },
        q: 'Vier aufgeblasene Luftballons werden an ihren Enden zusammengebunden. Wie ordnen sie sich an?',
        how: 'Binde zwei, drei oder vier Ballons zusammen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zusammengebundene Luftballons'), g = sv('g', {}); s.append(g); const C = ['#ff7a7a', '#7fb0ff', '#4fd494', '#ffc52e'];
          const show = n => { g.innerHTML = ''; const V = { 2: [[-1, 0], [1, 0]], 3: [[0, -1], [0.87, 0.5], [-0.87, 0.5]], 4: [[0.1, 0.25], [0, -1], [-0.85, 0.45], [0.85, 0.45]] }[n];
            V.forEach(([x, y], i) => { const z = n === 4 && i === 0 ? 0.6 : 1; g.append(sv('ellipse', { cx: 210 + x * 66, cy: 110 + y * 66, rx: 34 * z, ry: 26 * z, fill: C[i], opacity: n === 4 && i === 0 ? 0.5 : 0.9, stroke: '#0d1630', transform: `rotate(${Math.atan2(y, x) * 180 / Math.PI} ${210 + x * 66} ${110 + y * 66})` })); });
            g.append(sv('circle', { cx: 210, cy: 110, r: 6, fill: '#d4dcf0' })); ctx.cap(['', '', '2 Ballons: in einer Linie, 180°', '3 Ballons: flach, je 120°', '4 Ballons: räumlich, wie ein Tetraeder, je 109,5°'][n]); };
          [2, 3, 4].forEach(n => sbtn(ctx, n + ' Ballons', () => show(n))); show(2);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'so weit wie möglich voneinander weg', ok: 1 }, { t: 'flach wie die Ecken eines Quadrats', fb: 'Binde vier zusammen: Liegen sie flach?' }, { t: 'alle auf einer Seite', fb: 'Die Ballons drücken sich gegenseitig weg.' }],
          ok: 'Genau so verhalten sich Elektronenpaare um ein Atom: Sie stoßen sich ab und gehen so weit wie möglich auseinander.' })
      },
      /*@/ein*/
      {
        id: 'k1', pts: 2, erst: 4,
        q: 'Elektronenpaare stoßen sich ab und gehen so weit wie möglich auseinander. Welche Gestalt hat welches Molekül?',
        how: 'Sieh dir die vier Moleküle an.',
        scene: ctx => shapeScene(ctx),
        ui: Task.match({ pairs: [['CH₄', 'tetraedrisch'], ['NH₃', 'pyramidal'], ['H₂O', 'gewinkelt'], ['CO₂', 'linear']],
          ok: 'Bei CH₄, NH₃ und H₂O zeigen vier Elektronenpaare in die Ecken eines Tetraeders. Wie viele davon binden, bestimmt die Gestalt. Für CO₂ mit seinen Doppelbindungen gilt das nicht, dazu gleich mehr.' })
      },
      {
        id: 'k2', pts: 2, erst: 3,
        q: 'Warum ist der Winkel im Wassermolekül mit 104,5° kleiner als im Methan?',
        how: 'Vergleiche die drei Moleküle.',
        scene: ctx => { const s = board(ctx, 420, 190, 'Methan, Ammoniak und Wasser mit Bindungswinkeln'), g = sv('g', {}); s.append(g);
          const show = k => { g.innerHTML = ''; const m = SHAPES[k], dy = k === 'CH₄' ? -22 : 0; lewis(g, m.at.map(([x, y, e]) => [x, y + dy, e]), m.b, m.lp, { fs: 26, r: 14 }); tx(g, 210, 182, `${k}: ${m.w} · ${m.lp.length} freie${m.lp.length === 1 ? 's' : ''} Paar${m.lp.length === 1 ? '' : 'e'}`, 'y'); };
          ['CH₄', 'NH₃', 'H₂O'].forEach(k => sbtn(ctx, k, () => show(k))); show('H₂O'); return s; },
        ui: Task.mc({ opts: [{ t: 'Die freien Paare drücken die Bindungen zusammen.', ok: 1 }, { t: 'Die H-Atome ziehen sich an.', fb: 'Die H-Atome sind leicht positiv geladen und stoßen sich eher ab.' }, { t: 'Das Sauerstoffatom ist kleiner als das Kohlenstoffatom.', fb: 'Die Atomgröße erklärt den Winkel nicht.' }],
          ok: 'Methan 109,5°, Ammoniak 107°, Wasser 104,5°: Je mehr freie Paare, desto kleiner der Winkel.' })
      },
      {
        id: 'k3', pts: 2, erst: 4,
        q: 'Warum ist das Kohlenstoffdioxidmolekül linear gebaut?',
        how: 'Wähle ein Molekül.',
        scene: ctx => shapeScene(ctx),
        ui: Task.mc({ opts: [{ t: 'Zwei Doppelbindungen stehen sich am C-Atom gegenüber.', ok: 1 }, { t: 'Kohlenstoff ist in allen seinen Molekülen linear gebunden.', fb: 'Im Methan bildet Kohlenstoff ein Tetraeder.' }, { t: 'Die O-Atome ziehen sich an.', fb: 'Beide O-Atome sind leicht negativ geladen und stoßen sich eher ab.' }],
          ok: 'Eine Doppelbindung zählt beim Elektronenpaarabstoßungsmodell wie eine Wolke. Zwei Wolken ergeben eine Linie, drei ein flaches Dreieck, vier ein Tetraeder.' })
      },
      {
        id: 'k4', pts: 2, erst: 1,
        q: 'Methanal H₂C=O: Welche Gestalt haben die Bindungen am C-Atom?',
        how: 'Tippe auf das C-Atom.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Valenzstrichformel von Methanal'), m = { at: [[200, 100, 'C'], [168, 155, 'H'], [168, 45, 'H'], [290, 100, 'O']], b: [[0, 1, 1], [0, 2, 1], [0, 3, 2]], lp: [[3, 45], [3, -45]] };
          lewis(s, m.at, m.b, m.lp, { fs: 24 }); const arc = sv('path', { d: 'M222 100A22 22 0 0 0 189 81', fill: 'none', stroke: '#ffc52e', 'stroke-width': 2, opacity: 0 }); s.append(arc);
          const hit = sv('circle', { cx: 200, cy: 100, r: 22, fill: 'transparent' }); s.append(hit); tap(hit, () => { arc.setAttribute('opacity', 1); ctx.cap('Drei Elektronenwolken am C-Atom: zwei Einfachbindungen und eine Doppelbindung.'); }, 'C-Atom');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'trigonal planar, 120°', ok: 1 }, { t: 'tetraedrisch, 109,5°', fb: 'Am C-Atom sind nur drei Elektronenwolken. Die Doppelbindung zählt als eine.' }, { t: 'linear, 180°', fb: 'Linear wäre es mit zwei Wolken.' }],
          ok: 'Drei Wolken weichen sich in einer Ebene aus: 120°. Methanal ist ein flaches Molekül.' })
      }
    ]
  },
  {
    block: 3, title: 'Kohlenwasserstoffe', sub: 'C9 4',
    steps: [
      /*@ein*/
      { id: 'l1e1', pts: 1, ein: 1, erst: 2,
        q: 'In alten Sagen locken Irrlichter Wanderer nachts in den Sumpf. Heute erklärt man sie oft mit Sumpfgas, das aus dem Moor aufsteigt. Was für ein Gas ist das?',
        how: 'Prüfe aufgefangenes Sumpfgas mit einer Flamme und das Verbrennungsgas mit Kalkwasser.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Reagenzgläser: eines mit Sumpfgas vor einer Flamme, eines mit Kalkwasser', 120, 320), d = xg(s, ''), P = PROT(ctx, 'Beobachtung'), A = [0, 0];
          const zeig = () => { d.innerHTML = XRGST(150, 2, 210) + XRG(150, 220, 170, 46, 0, 'none') + (A[0] ? `<path d="M150 216C132 190 140 164 150 138C160 164 168 190 150 216Z" fill="#6f8fff" opacity=".85"/><path d="M150 214C142 200 146 188 150 174C154 188 158 200 150 214Z" fill="#bfe8ff"/>` : '') + `<path d="M70 240L128 214" stroke="#c8a060" stroke-width="5" stroke-linecap="round"/><path d="M128 214c-7 -9 -4 -18 2 -28c5 10 6 20 -2 28z" fill="#ffb04a"/>`
              + XRG(360, 220, 170, 46, 0.5, A[1] ? '#f4f4f4' : '#eaf2ff', A[1] ? 0.88 : 0.35) + `<text x="150" y="428" font-size="15" fill="#dfe6f5" text-anchor="middle">Sumpfgas</text><text x="360" y="428" font-size="15" fill="#dfe6f5" text-anchor="middle">Verbrennungsgas in Kalkwasser</text>`; };
          zeig();
          ['Flamme an die Öffnung', 'Mit Kalkwasser schütteln'].forEach((t, i) => sbtn(ctx, t, () => { A[i] = 0; zeig(); ctx.later(() => { A[i] = 1; zeig(); P(i ? 'Kalkwasser' : 'Flamme', i ? 'trüb: Beim Verbrennen entsteht CO₂' : 'Das Gas brennt mit blauer Flamme'); }, REDUCED ? 60 : 600); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Methan, ein brennbares Gas', ok: 1 }, { t: 'Wasserdampf aus dem Moor', fb: 'Wasserdampf brennt nicht.' }, { t: 'Wasserstoff aus dem Wasser', fb: 'Wasserstoff brennt zwar, daraus entsteht aber kein CO₂.' }],
          ok: 'Methan CH₄ entsteht, wenn Pflanzen ohne Luft verrotten. Es ist der einfachste Kohlenwasserstoff und Hauptbestandteil von Erdgas. Ob es wirklich die Irrlichter erklärt, ist bis heute nicht ganz sicher.' })
      },
      /*@/ein*/
      {
        id: 'kw1', pts: 2, erst: 1,
        q: 'Vier C-Atome lassen sich als gerade Kette oder verzweigt verbinden. Jedes C-Atom hat vier Bindungen, die freien Plätze tragen H-Atome. Wie viele H-Atome hat das verzweigte Molekül?',
        how: 'Wechsle zwischen den beiden Anordnungen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Vier Kohlenstoff-Atome als gerade Kette oder verzweigt'), G = sv('g', {}); s.append(G); let vz = false; const lab = tx(s, 210, 200, '', 'sm');
          const draw = () => { G.innerHTML = ''; const C = vz ? [[150, 110], [210, 110], [270, 110], [210, 50]] : [[110, 110], [170, 110], [230, 110], [290, 110]], B = vz ? [[0, 1], [1, 2], [1, 3]] : [[0, 1], [1, 2], [2, 3]];
            B.forEach(([a, b]) => G.append(sv('line', { x1: C[a][0], y1: C[a][1], x2: C[b][0], y2: C[b][1], stroke: '#d4dcf0', 'stroke-width': 3 })));
            const D = [[0, -1], [0, 1], [-1, 0], [1, 0]]; let h = 0;
            C.forEach(([x, y], i) => { const frei = D.filter(([dx, dy]) => !C.some(([u, v], j) => j !== i && Math.abs(u - (x + dx * 60)) < 1 && Math.abs(v - (y + dy * 60)) < 1)).slice(0, 4 - B.filter(b => b.includes(i)).length);
              frei.forEach(([dx, dy]) => { h++; G.append(sv('line', { x1: x, y1: y, x2: x + dx * 30, y2: y + dy * 30, stroke: '#8f9cc0', 'stroke-width': 2 })); atom(G, x + dx * 34, y + dy * 34, 9, 'H'); }); atom(G, x, y, 15, 'C'); });
            lab.textContent = vz ? 'verzweigt: Zähle die H-Atome.' : `gerade Kette: ${h} H-Atome`; };
          sbtn(ctx, 'Anordnung wechseln', b => { vz = !vz; draw(); ctx.cap(vz ? 'Ein C-Atom sitzt jetzt seitlich.' : ''); }); draw(); return s;
        },
        ui: Task.num({ sym: 'H-Atome', v: 10, tol: 0, nopm: true, diag: v => v === 8 ? 'Das mittlere C-Atom trägt ein H, die drei äußeren je drei.' : v === 12 ? 'Jedes C-Atom hat nur vier Bindungen.' : null,
          ok: 'Beide Moleküle haben die Molekülformel C₄H₁₀, aber verschiedene Strukturen. Solche Moleküle heißen Isomere: Butan und Methylpropan.' })
      },
      {
        id: 'l1', pts: 2, erst: 2,
        q: 'Butan und Methylpropan: Was ist gleich, was verschieden?',
        how: 'Tippe auf ein Molekül.',
        scene: ctx => { const s = board(ctx, 420, 180, 'Skelettformeln von Butan und Methylpropan'), C = (pts, n) => { const g = sv('g', {}), a = sv('g', { opacity: 0, style: 'transition:opacity .3s' }); pts.forEach(([x, y]) => atom(a, x, y, 9, 'C')); g.append(sv('rect', { x: Math.min(...pts.map(p => p[0])) - 24, y: 24, width: Math.max(...pts.map(p => p[0])) - Math.min(...pts.map(p => p[0])) + 48, height: 112, fill: 'transparent' }), a); s.append(g); tap(g, () => { a.setAttribute('opacity', 1); ctx.cap(`${n}: ${pts.length} C-Atome, 10 H-Atome`); }, n); };
          skel(s, zig(50, 100, 4, 40, 28), '#eef2fb', 4); skel(s, [[270, 110], [310, 86], [350, 110]], '#eef2fb', 4); skel(s, [[310, 86], [310, 40]], '#eef2fb', 4);
          C(zig(50, 100, 4, 40, 28), 'Butan'); C([[270, 110], [310, 86], [350, 110], [310, 40]], 'Methylpropan'); tx(s, 110, 160, 'Butan', 'y'); tx(s, 310, 160, 'Methylpropan', 'y'); return s; },
        ui: Task.mc({ opts: [{ t: 'Gleiche Molekülformel C₄H₁₀, verschiedene Struktur', ok: 1 }, { t: 'Es ist derselbe Stoff, nur anders gezeichnet.', fb: 'Die Siedetemperaturen unterscheiden sich: −1 °C und −12 °C.' }, { t: 'Methylpropan hat ein C-Atom weniger.', fb: 'Zähle Ecken und Enden: Beide haben vier.' }],
          ok: 'Solche Moleküle heißen Konstitutionsisomere. Der Name nennt die längste Kette und ihre Seitenketten.' })
      },
      {
        id: 'l2', pts: 2, erst: 3,
        q: 'Welche Bindung zwischen den C-Atomen?',
        how: 'Tippe auf ein Molekül.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Valenzstrichformeln von Ethan, Ethen und Ethin');
          lewis(s, [[50, 100, 'C'], [90, 100, 'C'], [50, 60, 'H'], [50, 140, 'H'], [18, 100, 'H'], [90, 60, 'H'], [90, 140, 'H'], [122, 100, 'H']], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1], [1, 7, 1]], [], { fs: 16, r: 9 });
          lewis(s, [[190, 100, 'C'], [230, 100, 'C'], [168, 70, 'H'], [168, 130, 'H'], [252, 70, 'H'], [252, 130, 'H']], [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]], [], { fs: 16, r: 9 });
          lewis(s, [[330, 100, 'C'], [370, 100, 'C'], [298, 100, 'H'], [402, 100, 'H']], [[0, 1, 3], [0, 2, 1], [1, 3, 1]], [], { fs: 16, r: 9 });
          ['A', 'B', 'C'].forEach((l, i) => tx(s, [70, 210, 350][i], 184, l, 'y'));
          [[70, 'C₂H₆: Jedes C-Atom hat vier Bindungen.'], [210, 'C₂H₄: zwei H-Atome weniger, jedes C hat trotzdem vier Bindungen.'], [350, 'C₂H₂: nur zwei H-Atome, jedes C hat trotzdem vier Bindungen.']].forEach(([x, t]) => { const h = sv('rect', { x: x - 64, y: 44, width: 128, height: 112, fill: 'transparent' }); s.append(h); tap(h, () => ctx.cap(t), 'Molekül'); }); return s; },
        ui: Task.match({ pairs: [['A Ethan', 'Einfachbindung'], ['B Ethen', 'Doppelbindung'], ['C Ethin', 'Dreifachbindung']],
          ok: 'Alkane enden auf -an, Alkene mit Doppelbindung auf -en, Alkine mit Dreifachbindung auf -in.' })
      },
      {
        id: 'l3', pts: 2, erst: 1,
        q: 'Bromwasser wird zu zwei farblosen Flüssigkeiten gegeben. Welche enthält eine Doppelbindung?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Brom reagiert mit C=C-Doppelbindungen und verliert dabei seine braune Farbe. An Einfachbindungen reagiert es nicht.</span>',
        how: 'Gib Bromwasser zu.',
        scene: ctx => { const s = XBILD(ctx, 'Zwei Reagenzgläser mit Hexan und Hexen im Ständer, darüber Tropfpipetten mit Bromwasser', 110, 330);
          const d = xg(s, ''); let st = 0;
          const z = () => { const c1 = st ? '#c8742a' : '#eef2fb', c2 = st === 1 ? '#c8742a' : '#eef2fb'; d.innerHTML = XRGST(150, 2, 220) + XRG(150, 230, 160, 40, 0.5, c1, st ? 0.9 : 0.25) + XRG(370, 230, 160, 40, 0.5, c2, st === 1 ? 0.9 : 0.25) + XPIPETTE(150, 214, '#c8742a') + XPIPETTE(370, 214, '#c8742a')
              + `<text x="150" y="428" font-size="15" fill="#dfe6f5" text-anchor="middle">Probe 1</text><text x="370" y="428" font-size="15" fill="#dfe6f5" text-anchor="middle">Probe 2</text>` + XL(230, 150, 'Bromwasser', 158, 150) ; };
          z(); sbtn(ctx, 'Bromwasser zugeben', b => { b.disabled = true; st = 1; z(); ctx.later(() => { st = 2; z(); ctx.cap('Probe 2 wird wieder farblos, Probe 1 bleibt braun.'); }, 1800); }); return s; },
        ui: Task.mc({ opts: [{ t: 'Probe 2', ok: 1 }, { t: 'Probe 1', fb: 'Dort bleibt das Brom unverbraucht und braun.' }],
          ok: 'Brom-Moleküle lagern sich an die Doppelbindung an. Das Brom wird verbraucht, die braune Farbe verschwindet.' })
      },
      {
        id: 'l4', pts: 2, erst: 2,
        q: 'Z-But-2-en und E-But-2-en sind zwei verschiedene Stoffe mit verschiedenen Siedetemperaturen. Bei Butan gibt es keine zwei solchen Formen. Warum?',
        how: 'Versuche, in beiden Molekülen die rechte Hälfte zu drehen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Skelettformeln von Butan und Z-But-2-en, deren rechte Hälfte gedreht werden soll'), P = PROT(ctx, 'rechte Hälfte');
          const M = [['Butan', 78, 0], ['Z-But-2-en', 286, 1]].map(([n, x, db]) => { skel(s, [[x - 26, 50], [x, 100]], '#eef2fb', 4); const L = (db ? [-4, 4] : [0]).map(o => { const l = sv('line', { x1: x, y1: 100 + o, x2: x + 56, y2: 100 + o, stroke: db ? '#ffc52e' : '#eef2fb', 'stroke-width': 4, 'stroke-linecap': 'round' }); s.append(l); return l; });
            const a = sv('g', { style: `${REDUCED ? '' : 'transition:transform .9s;'}transform-origin:${x + 56}px 100px` }); skel(a, [[x + 56, 100], [x + 82, 50]], '#eef2fb', 4); s.append(a); tx(s, x + 28, 190, n, ''); tx(s, x + 28, 208, db ? 'Doppelbindung' : 'Einfachbindung', 'dim sm'); return { a, L, db, n, um: false }; });
          M.forEach(m => sbtn(ctx, m.n + ' drehen', () => { if (!m.db) { m.um = !m.um; m.a.style.transform = m.um ? 'scaleY(-1)' : ''; P(m.n, 'dreht sich frei'); return; }
            m.a.style.transform = 'scaleY(.7)'; m.L.forEach(l => l.setAttribute('stroke', '#ff5a5a')); ctx.later(() => { m.a.style.transform = ''; m.L.forEach(l => l.setAttribute('stroke', '#ffc52e')); P(m.n, 'federt zurück'); }, REDUCED ? 200 : 900); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Um eine Doppelbindung lässt sich nicht frei drehen.', ok: 1 }, { t: 'Butan hat weniger C-Atome.', fb: 'Zähle Ecken und Enden: Beide haben vier C-Atome.' }, { t: 'But-2-en-Moleküle sind insgesamt viel zu schwer zum Drehen.', fb: 'Beide Moleküle sind fast gleich schwer. Vergleiche die Bindung in der Mitte.' }],
          ok: 'Dreht sich die eine Hälfte frei, gehen alle Formen ineinander über. Bei der Doppelbindung bleiben sie getrennt: Z steht für zusammen (Siedetemperatur 4 °C), E für entgegen (1 °C).' })
      },
      {
        id: 'l6', pts: 2, erst: 2,
        q: 'Alkane heißen auch Paraffine, von lateinisch parum affinis, „wenig verwandt“: Sie reagieren kaum. Welche Reaktion gehen sie trotzdem ein?',
        how: 'Prüfe Kerzenwachs mit Bromwasser und mit der Flamme.',
        scene: ctx => {
          const s = XBILD(ctx, 'Paraffin-Kerze und ein Reagenzglas mit geschmolzenem Paraffin im Ständer, darüber eine Tropfpipette mit Bromwasser', 110, 330);
          const kz = xg(s, ''), rg = xg(s, ''), gl = sv('g', { style: 'transition:transform 1s, opacity .5s', transform: 'translate(0 -200)', opacity: 0 }); s.append(gl);
          let h = 96, brom = 0, brennt = true, beschl = 0;
          const zk = () => { kz.innerHTML = XKERZE(130, h, brennt) + XL(20, 220, 'Paraffinkerze', 118, 300, '', 1); };
          /* Bromwasser ist schwerer als Paraffin und sammelt sich unten; ein Teil des Broms löst sich im Paraffin und färbt es bräunlich */
          const zr = () => { rg.innerHTML = XRGST(370, 1, 0) + XRG(370, 230, 160, 40, (brom ? 54 + 18 * brom : 44) / 160, ['#f4eed8', '#f1dfb8', '#eed09c', '#ebc184'][Math.round(3 * brom)], 0.9, brom ? (14 + 18 * brom) / 160 : 0, '#c8742a') + XPIPETTE(370, 214, '#c8742a') + XL(260, 170, 'Tropfpipette', 364, 170, 'Bromwasser', 1) + XL(250, 400, 'Paraffin', 352, brom ? 356 - 18 * brom : 370, '', 1); };
          zk(); zr();
          gl.innerHTML = `<g transform="rotate(180 130 270)">${XBECHER(80, 150, 100, 130, 0, 'none')}</g>`; const tau = xg(gl, '');
          sbtn(ctx, 'Bromwasser zugeben', b => { b.disabled = true; let n = 0; const tr = () => { n++; const d = sv('circle', { cx: 370, cy: 220, r: 3, fill: '#c8742a' }); s.append(d); d.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(100px)' }], { duration: REDUCED ? 1 : 500 }).onfinish = () => { d.remove(); brom = Math.min(1, n / 3); zr(); if (n < 3) ctx.later(tr, 150); else ctx.cap('Die braune Farbe verschwindet nicht: keine Reaktion mit dem Paraffin.'); }; }; tr(); });
          sbtn(ctx, 'Kerze brennen lassen', b => { b.disabled = true; gl.setAttribute('opacity', 1); gl.setAttribute('transform', 'translate(0 -20)'); ctx.add({ tick(dt) { if (h > 70) { h = Math.max(70, h - dt * 4); zk(); } beschl = Math.min(1, beschl + dt / 4); let m = '', rr = RND(5); for (let i = 0; i < 22; i++) m += `<circle cx="${(88 + rr() * 84).toFixed(0)}" cy="${(264 + rr() * 36).toFixed(0)}" r="${(2.2 * beschl).toFixed(2)}" fill="#cfe6ff" opacity=".8"/>`; tau.innerHTML = m; } });
            ctx.later(() => ctx.cap('Am kalten Glas schlägt sich Wasser nieder. Mit Kalkwasser ließe sich auch Kohlenstoffdioxid nachweisen: Paraffin verbrennt zu CO₂ und H₂O.'), REDUCED ? 50 : 3500); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'die Verbrennung', ok: 1 }, { t: 'die Reaktion mit Bromwasser', fb: 'Die braune Farbe verschwindet nicht. Alkane haben keine Doppelbindung.' }, { t: 'gar keine', fb: 'Eine Kerze brennt doch.' }],
          ok: 'Alkane haben nur feste Einfachbindungen und reagieren nur unter harten Bedingungen, vor allem beim Verbrennen. Darum taugen sie als Brennstoffe und als Wachs.' })
      },
      {
        id: 'l7', pts: 2, erst: 3,
        q: 'Pentan, Methylbutan und Dimethylpropan haben alle die Formel C₅H₁₂. Welche Siedetemperatur gehört zu welchem Isomer?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Je stärker sich Moleküle anziehen, desto höher siedet der Stoff. Lange, gestreckte Moleküle berühren sich auf größerer Fläche und ziehen sich stärker an als kugelige.</span>',
        how: 'Tippe auf ein Molekül.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Kohlenstoffgerüste der drei Pentan-Isomere'), G = [
            ['Pentan', [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], [[0, 1], [1, 2], [2, 3], [3, 4]], 'lang gestreckt, viel Berührungsfläche'],
            ['Methylbutan', [[0, 0], [1, 0], [2, 0], [3, 0], [1, -1]], [[0, 1], [1, 2], [2, 3], [1, 4]], 'eine Verzweigung'],
            ['Dimethylpropan', [[0, 0], [1, 0], [2, 0], [1, -1], [1, 1]], [[0, 1], [1, 2], [1, 3], [1, 4]], 'fast kugelig, wenig Berührungsfläche']];
          G.forEach(([n, P, E, h], i) => { const x0 = 30 + i * 136, g = sv('g', {}); g.append(sv('rect', { x: x0 - 16, y: 30, width: 128, height: 140, rx: 10, fill: '#0c0640', stroke: '#5058b0' }));
            E.forEach(([u, v]) => g.append(sv('line', { x1: x0 + P[u][0] * 24 + 2, y1: 100 + P[u][1] * 30, x2: x0 + P[v][0] * 24 + 2, y2: 100 + P[v][1] * 30, stroke: '#d4dcf0', 'stroke-width': 2.4 })));
            P.forEach(([a, b]) => g.append(sv('circle', { cx: x0 + a * 24 + 2, cy: 100 + b * 30, r: 8, fill: '#5b6788' }))); tx(g, x0 + 48, 190, n, 'sm'); s.append(g); tap(g, () => ctx.cap(`${n}: ${h}`), n); });
          return s;
        },
        ui: Task.match({ pairs: [['Pentan', '36 °C'], ['Methylbutan', '28 °C'], ['Dimethylpropan', '10 °C']],
          ok: 'Je verzweigter das Molekül, desto kleiner die Berührungsfläche zu den Nachbarn und desto schwächer die Anziehung: Es siedet früher.' })
      },
      {
        id: 'l8', pts: 2, erst: 1,
        q: 'Wie heißt dieses Alkan? CH₃–CH(CH₃)–CH₂–CH₃',
        how: 'Suche die längste Kette und zähle.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Kohlenstoffgerüst mit einer Seitenkette'), P = [[80, 110], [160, 110], [240, 110], [320, 110], [160, 40]], L = [[0, 1], [1, 2], [2, 3], [1, 4]];
          L.forEach(([a, b]) => s.append(sv('line', { x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1], stroke: '#d4dcf0', 'stroke-width': 3 })));
          const C = P.map(([x, y]) => { const c = sv('circle', { cx: x, cy: y, r: 16, fill: '#5b6788' }); s.append(c); tx(s, x, y + 5, 'C', 'sm'); return c; });
          const nums = sv('g', { opacity: 0 }); [[80, 1], [160, 2], [240, 3], [320, 4]].forEach(([x, n]) => tx(nums, x, 150, n, 'y')); s.append(nums);
          sbtn(ctx, 'Hauptkette markieren', b => { b.disabled = true; [0, 1, 2, 3].forEach(i => C[i].setAttribute('fill', '#c8803a')); nums.setAttribute('opacity', 1); ctx.cap('Zähle die markierte Kette von beiden Enden. Wo sitzt der Seitenarm?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: '2-Methylbutan', ok: 1 }, { t: 'Pentan', fb: 'Die längste durchgehende Kette hat nur vier C-Atome.' }, { t: '3-Methylbutan', fb: 'Man nummeriert so, dass die Seitenkette die kleinste Zahl bekommt.' }],
          ok: 'Längste Kette: Butan. Seitenkette: Methyl am C-Atom 2. Also 2-Methylbutan, C₅H₁₂.' })
      },
      {
        id: 'l9', pts: 2, erst: { max: 1 },
        q: 'Wie ändert sich die Siedetemperatur in der homologen Reihe der Alkane, und warum?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">In der homologen Reihe hat jedes Glied eine CH₂-Gruppe mehr als das vorige.</span>',
        how: 'Verlängere die Kette.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Siedetemperaturen der Alkane von Methan bis Octan'), D = [['Methan', -162], ['Ethan', -89], ['Propan', -42], ['Butan', -1], ['Pentan', 36], ['Hexan', 69], ['Heptan', 98], ['Octan', 126]], Y = T => 120 - T * 0.5;
          s.append(sv('line', { x1: 40, y1: Y(0), x2: 400, y2: Y(0), stroke: '#8f9cc0' })); tx(s, 36, Y(0) + 4, '0 °C', 'dim sm', 'end');
          const B = D.map(([n, T], i) => { const x = 50 + i * 44, b = sv('rect', { x, width: 32, y: Math.min(Y(T), Y(0)), height: Math.abs(Y(T) - Y(0)), fill: T < 20 ? '#7fb0ff' : '#ffc52e', opacity: 0 }); s.append(b); const t = tx(s, x + 16, 218, n.slice(0, 4), 'sm'); t.setAttribute('opacity', 0); return [b, t]; });
          const set = n => B.forEach(([b, t], i) => { b.setAttribute('opacity', i < n ? 0.85 : 0); t.setAttribute('opacity', i < n ? 1 : 0); ctx.cap(`${D[n - 1][0]}: ${MI(D[n - 1][1])} °C`); });
          slider(ctx, { label: 'C-Atome', min: 1, max: 8, step: 1, value: 1, fmt: v => v, on: set }); set(1);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie steigt, weil längere Moleküle sich stärker anziehen.', ok: 1 }, { t: 'Sie sinkt, weil längere Moleküle schwerer sind.', fb: 'Verlängere die Kette und beobachte die Balken.' }, { t: 'Sie bleibt gleich, es sind ja alles Alkane.', fb: 'Vergleiche Methan und Octan.' }],
          ok: 'Bei 20 °C sind die Alkane bis Butan Gase, ab Pentan Flüssigkeiten. Die Anziehung zwischen den Molekülen untersucht die Kräfte-Werkstatt genauer.' })
      }
    ]
  },

  /* ================= Lernbereich 5: Wechselwirkungen ================= */
  {
    block: 4, title: 'Polare Bindungen', sub: 'C9 5',
    steps: [
      /*@ein*/
      { id: 'm1e1', pts: 1, ein: 1, erst: 1,
        q: 'Ein geriebener Kunststoffstab wird neben einen dünnen Wasserstrahl gehalten. Der Strahl biegt sich zum Stab. Ein Strahl aus Benzin tut das kaum. Was unterscheidet die beiden Flüssigkeiten?',
        how: 'Halte den geriebenen Stab an die Strahlen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zwei dünne Flüssigkeitsstrahlen aus Büretten, daneben ein Kunststoffstab');
          const J = [[120, '#7fb0ff', 1, 'Wasser'], [300, '#f0e0a0', 0.1, 'Benzin']].map(([x, c, k, n]) => { s.append(sv('rect', { x: x - 8, y: 10, width: 16, height: 40, rx: 3, fill: '#d4dcf0', opacity: 0.6 })); const p = sv('path', { fill: 'none', stroke: c, 'stroke-width': 3 }); s.append(p); tx(s, x, 214, n, 'sm'); return { p, x, k }; });
          const rod = sv('rect', { x: 0, y: 110, width: 12, height: 70, rx: 5, fill: '#e8504a', opacity: 0, style: 'transition:opacity .5s' }); s.append(rod);
          const set = on => J.forEach(j => { const b = on ? 34 * j.k : 0; j.p.setAttribute('d', `M${j.x} 50Q${j.x} 130 ${j.x + b} 200`); });
          let on = false; sbtn(ctx, 'Stab anhalten', b => { on = !on; rod.setAttribute('opacity', on ? 1 : 0); rod.setAttribute('x', 160); set(on); b.textContent = on ? 'Stab wegnehmen' : 'Stab anhalten'; ctx.cap(on ? 'Der Wasserstrahl biegt sich deutlich.' : ''); });
          set(false); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wassermoleküle haben Plus- und Minuspol.', ok: 1 }, { t: 'Wasser ist deutlich leichter als Benzin.', fb: 'Mit der Masse hat die Ablenkung nichts zu tun. Es ist eine elektrische Anziehung.' }, { t: 'Wasser ist magnetisch.', fb: 'Der Stab ist elektrisch geladen, nicht magnetisch.' }],
          ok: 'Wassermoleküle sind Dipole: Das O-Atom zieht die Bindungselektronen stärker an. Benzin besteht aus unpolaren Molekülen.' })
      },
      /*@/ein*/
      {
        id: 'm1', pts: 2, erst: 4,
        q: 'Die Elektronegativität EN misst, wie stark ein Atom Bindungselektronen anzieht. Welche Bindung?',
        how: 'Tippe auf zwei Balken.',
        scene: ctx => { const s = board(ctx, 420, 220, 'Elektronegativitäten von Natrium, Wasserstoff, Kohlenstoff, Stickstoff, Chlor, Sauerstoff und Fluor'), D = [['Na', 0.9], ['H', 2.2], ['C', 2.6], ['N', 3.0], ['Cl', 3.2], ['O', 3.4], ['F', 4.0]], R = []; let sel = [];
          D.forEach(([e, v], i) => { const x = 30 + i * 54, h = v * 32, r = sv('rect', { x, y: 150 - h, width: 40, height: h, rx: 4, fill: ELC[e] || '#d4dcf0', 'stroke-width': 3 }); s.append(r); R.push(r); tx(s, x + 20, 168, e, ''); tx(s, x + 20, 144 - h, v.toFixed(1).replace('.', ','), 'dim sm');
            tap(r, () => { sel = sel.length >= 2 ? [i] : sel.concat(i); R.forEach((q, j) => q.setAttribute('stroke', sel.includes(j) ? '#ffc52e' : 'none')); if (sel.length === 2) { const [a, b] = sel.map(j => D[j]); ctx.cap(`${a[0]} und ${b[0]}: Unterschied ${dn(Math.abs(a[1] - b[1]), 1)}`); } else ctx.cap(`${e}: ${dn(v, 1)} – tippe auf einen zweiten Balken.`); }, e); });
          tx(s, 210, 196, 'Faustformel für den EN-Unterschied:', 'dim sm'); tx(s, 210, 214, 'unter 0,5 unpolar · bis 1,7 polar · darüber ionisch', 'y sm'); return s; },
        ui: Task.classify({ cats: ['unpolar', 'polar', 'ionisch'],
          items: [{ t: 'H–H', a: 0 }, { t: 'C–H', a: 0, fb: 'Unterschied 0,4.' }, { t: 'O–H', a: 1, fb: 'Unterschied 1,2.' }, { t: 'Na–Cl', a: 2, fb: 'Unterschied 2,3.' }],
          ok: 'Das elektronegativere Atom erhält eine negative Teilladung δ−, das andere eine positive δ+.' })
      },
      {
        id: 'm5', pts: 2, erst: 3,
        q: 'Welches Element hat die größte Elektronegativität?',
        how: 'Tippe auf ein Element.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ausschnitt des Periodensystems mit Elektronegativitätswerten'), D = [['H', 0, 0, 2.2], ['Li', 0, 1, 1.0], ['C', 3, 1, 2.6], ['N', 4, 1, 3.0], ['O', 5, 1, 3.4], ['F', 6, 1, 4.0], ['Na', 0, 2, 0.9], ['Cl', 6, 2, 3.2]];
          D.forEach(([e, c, r, en]) => { const x = 20 + c * 56, y = 14 + r * 60, g = sv('g', {}); g.append(sv('rect', { x, y, width: 50, height: 52, rx: 6, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x + 25, y + 30, e, 'y'); const v = tx(g, x + 25, y + 46, '', 'sm'); s.append(g); tap(g, () => { v.textContent = dn(en, 1); ctx.cap(`${e}: EN = ${dn(en, 1)}`); }, e); });
          tx(s, 400, 196, 'nach rechts und nach oben steigt die EN', 'dim sm', 'end');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Fluor', ok: 1 }, { t: 'Chlor', fb: 'Chlor steht unter Fluor. Nach oben steigt die EN.' }, { t: 'Natrium', fb: 'Natrium gibt Elektronen leicht ab: kleinste EN der Auswahl.' }],
          ok: 'Fluor zieht Bindungselektronen am stärksten an: EN = 4,0. Metalle links unten haben kleine Werte.' })
      },
      {
        id: 'm3', pts: 2, erst: 3,
        q: 'Welche Teilladung trägt das Atom: δ+ oder δ−?',
        how: 'Tippe auf ein Molekül.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Moleküle Chlorwasserstoff, Wasser und Ammoniak mit Elektronegativitätswerten');
          [['HCl', 'H 2,2 · Cl 3,2'], ['H2O', 'H 2,2 · O 3,4'], ['NH3', 'H 2,2 · N 3,0']].forEach(([k, h], i) => { const x = 80 + i * 130, g = sv('g', {}); g.append(sv('rect', { x: x - 58, y: 20, width: 116, height: 120, rx: 10, fill: '#0c0640', stroke: '#5058b0' })); mol(g, x, 80, k === 'HCl' ? 'HCl' : k, 16); s.append(g); ftx(s, x, 164, k, 'sm'); tap(g, () => ctx.cap(`EN: ${h}`), k); });
          return s;
        },
        ui: Task.classify({ cats: ['δ+', 'δ−'],
          items: [{ t: 'H im HCl', a: 0 }, { t: 'Cl im HCl', a: 1 }, { t: 'O im H₂O', a: 1 }, { t: 'H im NH₃', a: 0 }, { t: 'N im NH₃', a: 1 }],
          ok: 'Das Atom mit der größeren Elektronegativität zieht die Bindungselektronen zu sich: Es wird teilweise negativ, δ−.' })
      },
      {
        id: 'm2', pts: 2, erst: 1,
        q: 'Kohlenstoffdioxid hat zwei polare Bindungen. Warum ist das Molekül trotzdem unpolar?',
        how: 'Zeige die Ladungsschwerpunkte.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Kohlenstoffdioxid linear, Wasser gewinkelt, jeweils mit Teilladungen'); const c = SHAPES['CO₂']; lewis(s, c.at.map(([x, y, e]) => [x - 100, y - 30, e]), c.b, c.lp, { fs: 18, r: 10 });
          tx(s, 40, 62, 'δ−', 'r sm'); tx(s, 110, 62, 'δ+', 'b sm'); tx(s, 180, 62, 'δ−', 'r sm'); tx(s, 110, 130, 'unpolar', 'g');
          const w = SHAPES['H₂O']; lewis(s, w.at.map(([x, y, e]) => [x + 110, y - 30, e]), w.b, w.lp, { fs: 18, r: 10 }); tx(s, 336, 36, 'δ−', 'r sm'); tx(s, 262, 128, 'δ+', 'b sm'); tx(s, 378, 128, 'δ+', 'b sm'); tx(s, 320, 160, 'polar: Dipol', 'r');
          const M = sv('g', { opacity: 0, style: 'transition:opacity .6s' }), mk = (x, y, c) => M.append(sv('circle', { cx: x, cy: y, r: 7, fill: 'none', stroke: c, 'stroke-width': 3 }));
          mk(110, 80, '#ff8a80'); M.append(sv('circle', { cx: 110, cy: 80, r: 3, fill: '#7fb0ff' })); mk(320, 60, '#ff8a80'); M.append(sv('circle', { cx: 320, cy: 105, r: 6, fill: '#7fb0ff' })); M.append(sv('line', { x1: 320, y1: 68, x2: 320, y2: 99, stroke: '#ffc52e', 'stroke-dasharray': '3 3' })); s.append(M);
          sbtn(ctx, 'Schwerpunkte zeigen', b => { b.disabled = true; M.setAttribute('opacity', 1); ctx.cap('Rot: Schwerpunkt der negativen, blau: der positiven Teilladungen.'); }); return s; },
        ui: Task.mc({ opts: [{ t: 'Das Molekül ist linear; die Ladungsschwerpunkte fallen zusammen.', ok: 1 }, { t: 'C und O haben fast die gleiche Elektronegativität.', fb: 'Der Unterschied beträgt 0,8, die Bindungen sind polar.' }, { t: 'Doppelbindungen sind nie polar.', fb: 'Auch Doppelbindungen können polar sein.' }],
          ok: 'Beim gewinkelten Wassermolekül liegen die Schwerpunkte der Teilladungen an verschiedenen Orten: Wasser ist ein Dipol.' })
      },
      {
        id: 'm4', pts: 2, erst: 4,
        q: 'Dipolmolekül oder nicht?',
        how: 'Wähle ein Molekül und betrachte seine Gestalt.',
        scene: ctx => shapeScene(ctx),
        ui: Task.classify({ cats: ['Dipolmolekül', 'kein Dipolmolekül'],
          items: [{ t: 'H₂O', a: 0 }, { t: 'CO₂', a: 1, fb: 'Linear: Die Teilladungen heben sich auf.' }, { t: 'NH₃', a: 0 }, { t: 'CH₄', a: 1, fb: 'Tetraedrisch und C–H kaum polar.' }, { t: 'HCl', a: 0 }],
          ok: 'Ein Dipol braucht polare Bindungen und eine Gestalt, in der die Ladungsschwerpunkte nicht zusammenfallen.' })
      }
    ]
  },
  {
    block: 4, title: 'Funktionelle Gruppen', sub: 'C9 5',
    steps: [
      {
        id: 'fg1', pts: 2, erst: 1,
        q: 'Ersetzt man im Ethan-Molekül ein H-Atom durch eine Hydroxygruppe –OH, entsteht Ethanol. Es ist flüssig und mischt sich mit Wasser, Ethan ist ein Gas. Was bewirkt die neue Gruppe?',
        how: 'Hänge eine Gruppe an.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ethan-Molekül, an das eine Hydroxygruppe gehängt wird'); let f = ftx(s, 210, 90, 'CH₃–CH₃', 'big'); const n = tx(s, 210, 140, 'Ethan: Gas, mischt sich nicht mit Wasser', 'sm'); let on = false;
          sbtn(ctx, '–OH anhängen', b => { on = !on; f.remove(); f = ftx(s, 210, 90, on ? 'CH₃–CH₂–OH' : 'CH₃–CH₃', 'big'); n.textContent = on ? 'Ethanol: flüssig, mischt sich mit Wasser' : 'Ethan: Gas, mischt sich nicht mit Wasser'; b.textContent = on ? 'Gruppe wieder entfernen' : '–OH anhängen'; ctx.cap(on ? 'Eine kleine Gruppe, ganz neue Eigenschaften.' : ''); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie bestimmt die Eigenschaften des Stoffes.', ok: 1 }, { t: 'Nichts, das Molekül bleibt ja fast genau gleich.', fb: 'Vergleiche: Gas gegen Flüssigkeit.' }, { t: 'Sie macht das Molekül nur schwerer.', fb: 'Das allein erklärt nicht, warum sich Ethanol mit Wasser mischt.' }],
          ok: 'Eine solche Atomgruppe heißt funktionelle Gruppe. Sie legt die Stoffklasse fest: –OH Alkohole, –CHO Aldehyde, –CO– Ketone, –COOH Carbonsäuren.' })
      },
      {
        id: 'n1', pts: 2, erst: 4,
        q: 'Die funktionelle Gruppe bestimmt die Stoffklasse. Welche gehört wozu?',
        how: 'Tippe auf eine Formel.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Halbstrukturformeln von Ethanol, Ethanal, Propanon und Ethansäure mit hervorgehobener Gruppe'), Y = '#ffc52e';
          ftxp(s, 210, 40, [['A  CH3–CH2–', ''], ['OH', Y]], ''); ftxp(s, 210, 82, [['B  CH3–', ''], ['CHO', Y]], ''); ftxp(s, 210, 124, [['C  CH3–', ''], ['CO', Y], ['–CH3', '']], ''); ftxp(s, 210, 166, [['D  CH3–', ''], ['COOH', Y]], '');
          ['Ethanol', 'Ethanal', 'Propanon', 'Ethansäure'].forEach((n, i) => { const h = sv('rect', { x: 60, y: 18 + i * 42, width: 300, height: 36, rx: 6, fill: 'transparent' }); s.append(h); tap(h, () => ctx.cap(`${'ABCD'[i]} heißt ${n}.`), n); }); return s; },
        ui: Task.match({ pairs: [['A Hydroxygruppe', 'Alkohol'], ['B Carbonylgruppe am Kettenende', 'Aldehyd'], ['C Carbonylgruppe in der Kette', 'Keton'], ['D Carboxygruppe', 'Carbonsäure']],
          ok: 'Ethanol, Ethanal, Propanon und Ethansäure. Die Endungen -ol, -al, -on und -säure verraten die Gruppe.' })
      },
      {
        id: 'n2', pts: 2, erst: 1,
        q: `Wie heißt ${CF('CH3–CH2–CH2–OH')}?`,
        how: 'Nummeriere einmal andersherum.',
        scene: ctx => { const s = board(ctx, 420, 160, 'Skelettformel von Propan-1-ol mit nummerierten C-Atomen'); skel(s, [[120, 100], [170, 70], [220, 100]], '#eef2fb', 4); skel(s, [[220, 100], [262, 76]], '#ffc52e', 4); grp(s, 220, 100, 262, 76, 'OH', 'y'); const N = [[120, 124], [170, 52], [220, 124]].map(([x, y]) => tx(s, x, y, '', 'dim sm'));
          let rev = false; const set = () => { (rev ? ['1', '2', '3'] : ['3', '2', '1']).forEach((n, i) => { N[i].textContent = n; }); ctx.cap(rev ? 'So bekäme die OH-Gruppe die Nummer 3. Gewählt wird die kleinere Nummer.' : ''); };
          sbtn(ctx, 'Andersherum nummerieren', b => { rev = !rev; set(); b.textContent = rev ? 'Zurück' : 'Andersherum nummerieren'; }); set(); return s; },
        ui: Task.mc({ opts: [{ t: 'Propan-1-ol', ok: 1 }, { t: 'Propan-2-ol', fb: 'Die OH-Gruppe sitzt am Kettenende, also an C-Atom 1.' }, { t: 'Propanal', fb: '-al steht für die Aldehydgruppe.' }],
          ok: 'Stammname nach der Zahl der C-Atome, die Zahl nennt die Stelle der Gruppe, die Endung -ol den Alkohol.' })
      },
      {
        id: 'n5', pts: 2, erst: 4,
        q: 'Wie heißen die Alkohole?',
        how: 'Tippe auf eine Formel: Wo sitzt die OH-Gruppe?',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Vier Halbstrukturformeln von Alkoholen');
          [['CH3–OH', 'A'], ['CH3–CH2–OH', 'B'], ['CH3–CH(OH)–CH3', 'C'], ['CH3–CH2–CH2–CH2–OH', 'D']].forEach(([f, L], i) => { const y = 30 + i * 40, g = sv('g', {}); g.append(sv('rect', { x: 20, y: y - 22, width: 380, height: 34, rx: 6, fill: '#0c0640', stroke: '#5058b0' })); tx(g, 40, y, L, 'y', 'start'); ftx(g, 70, y, f, '', 'start'); s.append(g); const n = (f.match(/C/g) || []).length; tap(g, () => ctx.cap(`${L}: ${n} C-Atom${n === 1 ? '' : 'e'}`), 'Formel ' + L); });
          return s;
        },
        ui: Task.match({ pairs: [['A', 'Methanol'], ['B', 'Ethanol'], ['C', 'Propan-2-ol'], ['D', 'Butan-1-ol']],
          ok: 'Name des Alkans plus Endung -ol. Die Zahl nennt das C-Atom, an dem die OH-Gruppe sitzt.' })
      },
      {
        id: 'n7', pts: 2, erst: 1,
        q: 'Essig enthält Essigsäure CH₃–COOH. Zu welcher Stoffklasse gehört sie?',
        how: 'Tippe auf die Gruppe am Kettenende.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Valenzstrichformel der Essigsäure'), m = { at: [[110, 100, 'C'], [200, 100, 'C'], [235, 40, 'O'], [235, 160, 'O'], [305, 160, 'H'], [110, 40, 'H'], [50, 100, 'H'], [110, 160, 'H']], b: [[0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [0, 5, 1], [0, 6, 1], [0, 7, 1]], lp: [[2, -30], [2, -150], [3, 75], [3, 165]] };
          lewis(s, m.at, m.b, m.lp, { fs: 22 }); const hl = sv('rect', { x: 180, y: 14, width: 150, height: 176, rx: 12, fill: 'none', stroke: '#ffc52e', 'stroke-dasharray': '5 4', opacity: 0 }); s.append(hl);
          const hit = sv('rect', { x: 180, y: 14, width: 150, height: 176, fill: 'transparent' }); s.append(hit); tap(hit, () => { hl.setAttribute('opacity', 1); ctx.cap('–COOH: Carbonylgruppe und Hydroxygruppe am selben C-Atom'); }, 'Gruppe');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Carbonsäure', ok: 1 }, { t: 'Alkohol', fb: 'Eine OH-Gruppe ist zwar dabei, aber am C-Atom sitzt zusätzlich ein doppelt gebundenes O.' }, { t: 'Aldehyd', fb: 'Beim Aldehyd fehlt die OH-Gruppe.' }],
          ok: 'Die Carboxygruppe –COOH macht die Säure. Der systematische Name der Essigsäure ist Ethansäure.' })
      },
      {
        id: 'n3', pts: 2, erst: 1,
        q: 'Ethanol mischt sich mit Wasser in jedem Verhältnis, Octan-1-ol kaum. Warum?',
        how: 'Gib beide Alkohole zu Wasser und schüttle.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Reagenzgläser mit Wasser im Ständer, dazu Ethanol und Octanol', 120, 320);
          const glas = (x, n, f) => XRG(x, 214, 176, 44, f, '#7fb0ff', 0.45) + `<text x="${x}" y="428" font-size="14" fill="#dfe6f5" text-anchor="middle">${n}</text>`; /* f: Füllhöhe, Ethanol und Wasser zusammen 0,745 */
          const T = [[150, 'Ethanol', 0], [370, 'Octan-1-ol', 1]].map(([x, n, k]) => { const G = xg(s, glas(x, n, 0.45)), top = sv('rect', { x: x - 20, y: 258, width: 40, height: 52, fill: '#f0e0a0', opacity: 0, style: 'transition:opacity .6s' }); s.append(top); return [top, k, () => { G.innerHTML = glas(x, n, 0.745); }]; });
          xg(s, XRGST(150, 2, 220) + XL(410, 230, 'Octanol-Schicht', 392, 280) + XL(410, 350, 'Wasser', 392, 350) + `<text x="260" y="146" font-size="13" fill="#aeb8d0" text-anchor="middle">CH₃–CH₂–OH  ·  CH₃–(CH₂)₇–OH</text>`);
          sbtn(ctx, 'Zugeben und schütteln', b => { b.disabled = true; T.forEach(([top, k, steigt]) => { if (k) top.setAttribute('opacity', 0.85); else steigt(); }); ctx.cap('Ethanol mischt sich ganz mit dem Wasser, Octanol bildet eine eigene Schicht.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beim Octanol überwiegt der unpolare Rest.', ok: 1 }, { t: 'Octanol hat keine OH-Gruppe.', fb: 'Die Endung -ol zeigt die OH-Gruppe an.' }, { t: 'Octanol ist schwerer als Wasser und sinkt.', fb: 'Octanol schwimmt sogar oben.' }],
          ok: 'Die OH-Gruppe ist hydrophil, die Alkylkette hydrophob. Je länger die Kette, desto weniger löst sich der Alkohol in Wasser.' })
      },
      {
        id: 'n4', pts: 2, erst: 3,
        q: 'Viele Fachwörter der Chemie stammen aus dem Griechischen. Was bedeuten diese Wortteile?',
        how: 'Tippe auf ein Fachwort.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Drei Fachwörter: hydrophil, hydrophob, lipophil');
          [['hydrophil', 'Die OH-Gruppe ist hydrophil: Sie zieht Wassermoleküle an.'], ['hydrophob', 'Eine Alkylkette ist hydrophob: Wasser meidet sie.'], ['lipophil', 'Öl und Fett lösen lipophile Stoffe.']].forEach(([w, h], i) => { const x = 70 + i * 140, g = sv('g', {}); g.append(sv('rect', { x: x - 62, y: 40, width: 124, height: 60, rx: 10, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x, 76, w, 'y'); s.append(g); tap(g, () => ctx.cap(h), w); });
          return s;
        },
        ui: Task.match({ pairs: [['hydor', 'Wasser'], ['philos', 'Freund'], ['phobos', 'Furcht'], ['lipos', 'Fett']],
          ok: 'hydrophil heißt also „wasserfreundlich“, hydrophob „wasserscheu“, lipophil „fettfreundlich“. Die Griechen gaben der Naturwissenschaft viele ihrer Wörter.' })
      },
      {
        id: 'n6', pts: 2, erst: 1,
        q: 'Ethanol (46 u) siedet bei 78 °C, das fast gleich schwere Propan (44 u) schon bei −42 °C. Woran liegt das?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Ethanol hat eine OH-Gruppe. Zwischen OH-Gruppen verschiedener Moleküle wirken starke Anziehungskräfte, Wasserstoffbrücken. Zwischen unpolaren Molekülen wie Propan wirken nur schwache Kräfte, London-Kräfte.</span>',
        how: 'Vergleiche die Moleküle.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Zwei Ethanolmoleküle mit Wasserstoffbrücke, daneben zwei Propanmoleküle');
          ftx(s, 110, 30, 'Ethanol', 'y'); ftx(s, 310, 30, 'Propan', 'y');
          [[60, 80], [60, 150]].forEach(([x, y]) => { ftx(s, x, y, 'C2H5–O–H', '', 'start'); }); const hb = sv('line', { x1: 118, y1: 85, x2: 102, y2: 135, stroke: '#ffc52e', 'stroke-width': 2.4, 'stroke-dasharray': '4 4', opacity: 0 }); s.append(hb);
          [[270, 80], [270, 150]].forEach(([x, y]) => ftx(s, x, y, 'C3H8', '', 'start'));
          sbtn(ctx, 'Anziehung zeigen', b => { b.disabled = true; hb.setAttribute('opacity', 1); ctx.cap('Zwischen den Ethanolmolekülen: Wasserstoffbrücken. Zwischen Propanmolekülen nur schwache London-Kräfte.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ethanolmoleküle bilden Wasserstoffbrücken zueinander.', ok: 1 }, { t: 'Ethanol ist schwerer.', fb: '46 u und 44 u: fast gleich. Daran liegt es nicht.' }, { t: 'Propan ist ein Gas, das kann nicht sieden.', fb: 'Auch Gase haben eine Siedetemperatur. Sie liegt nur tiefer.' }],
          ok: 'Bei gleicher Masse entscheidet die Art der Anziehung. Wasserstoffbrücken sind viel stärker als London-Kräfte.' })
      }
    ]
  },
  {
    block: 4, title: 'Kräfte zwischen Molekülen', sub: 'C9 5',
    steps: [
      /*@ein*/
      { id: 'o1e1', pts: 1, ein: 1, erst: 1,
        q: 'Ein Gecko läuft kopfüber an einer Glasscheibe, ganz ohne Klebstoff und Saugnäpfe. Seine Zehen tragen Millionen feinster Härchen. Was hält ihn?',
        how: 'Setze den Gecko an die Scheibe.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Ein Gecko an einer Glasscheibe, daneben eine Vergrößerung der Zehe');
          s.append(sv('rect', { x: 20, y: 10, width: 200, height: 200, fill: '#a8e6ff', opacity: 0.12, stroke: '#a8e6ff' }));
          const g = sv('g', { style: 'transition:transform 1.2s', transform: 'translate(0 120)' }); g.append(sv('ellipse', { cx: 120, cy: 60, rx: 18, ry: 40, fill: '#7ac060' }), sv('circle', { cx: 120, cy: 18, r: 14, fill: '#7ac060' }), sv('path', { d: 'M120 98q10 40 -10 70', stroke: '#7ac060', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }));
          [[-1, 40], [1, 40], [-1, 84], [1, 84]].forEach(([d, y]) => g.append(sv('path', { d: `M120 ${y}l${d * 30} ${-12}`, stroke: '#7ac060', 'stroke-width': 6, 'stroke-linecap': 'round' }), sv('circle', { cx: 120 + d * 32, cy: y - 13, r: 6, fill: '#9ad080' })));
          s.append(g);
          const z = sv('g', { opacity: 0, style: 'transition:opacity .8s' }); z.append(sv('circle', { cx: 320, cy: 110, r: 80, fill: '#0c0640', stroke: '#d4dcf0', 'stroke-width': 3 })); for (let i = 0; i < 16; i++) z.append(sv('line', { x1: 260 + i * 8, y1: 150, x2: 262 + i * 8, y2: 80, stroke: '#9ad080', 'stroke-width': 2 })); z.append(sv('rect', { x: 250, y: 70, width: 140, height: 10, fill: '#a8e6ff', opacity: 0.4 })); s.append(z);
          sbtn(ctx, 'An die Scheibe', b => { b.disabled = true; g.setAttribute('transform', 'translate(0 0)'); ctx.later(() => { z.setAttribute('opacity', 1); ctx.cap('Jedes Härchen kommt dem Glas ganz nahe.'); }, 1200); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'schwache Anziehungskräfte zwischen Molekülen', ok: 1 }, { t: 'ein klebriger Schleim zwischen den vielen Härchen', fb: 'Geckofüße sind trocken.' }, { t: 'Magnetismus', fb: 'Glas ist nicht magnetisch.' }],
          ok: 'Jede einzelne Van-der-Waals-Kraft ist winzig. Millionen Härchen, die dem Glas ganz nahe kommen, tragen zusammen das ganze Tier.' })
      },
      /*@/ein*/
      {
        id: 'kr1', pts: 2, erst: { max: 1 },
        q: 'Methan CH₄ und Wasser H₂O haben fast gleich schwere Moleküle. Methan siedet bei −162 °C, Wasser erst bei 100 °C. Woran liegt das?',
        how: 'Erwärme beide Stoffe.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Methan-Moleküle und Wassermoleküle bei einstellbarer Temperatur'), G = sv('g', {}); s.append(G); tx(s, 110, 200, 'Methan', 'sm'); tx(s, 310, 200, 'Wasser', 'sm');
          s.append(sv('rect', { x: 20, y: 20, width: 180, height: 160, rx: 10, fill: 'none', stroke: '#5058b0' }), sv('rect', { x: 220, y: 20, width: 180, height: 160, rx: 10, fill: 'none', stroke: '#5058b0' }));
          const draw = T => { G.innerHTML = ''; const gm = T > -162, gw = T >= 100, r = RND(3);
            for (let i = 0; i < 9; i++) { const x = gm ? 36 + r() * 148 : 70 + (i % 3) * 36, y = gm ? 36 + r() * 128 : 110 + Math.floor(i / 3) * 24; G.append(sv('circle', { cx: x, cy: y, r: 9, fill: '#5b6788', stroke: '#eef2fb' })); }
            for (let i = 0; i < 9; i++) { const x = gw ? 236 + r() * 148 : 270 + (i % 3) * 36, y = gw ? 36 + r() * 128 : 110 + Math.floor(i / 3) * 24; G.append(sv('circle', { cx: x, cy: y, r: 9, fill: '#ff7a7a' })); if (!gw && i % 3 < 2) G.append(sv('line', { x1: x + 9, y1: y, x2: x + 27, y2: y, stroke: '#7fb0ff', 'stroke-dasharray': '3 3' })); } };
          slider(ctx, { label: 'Temperatur', min: -180, max: 120, step: 20, value: -180, fmt: v => MI(v) + ' °C', on: T => { draw(T); ctx.cap(T > -162 && T < 100 ? 'Methan ist schon gasförmig, Wasser noch nicht.' : ''); } }); draw(-180); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wassermoleküle ziehen sich viel stärker an.', ok: 1 }, { t: 'Wassermoleküle sind viel schwerer.', fb: 'Methan: 16 u, Wasser: 18 u. Das ist fast gleich.' }, { t: 'Wasser enthält Sauerstoff, der brennt nicht.', fb: 'Mit Brennen hat das Sieden nichts zu tun.' }],
          ok: 'Zwischen Molekülen wirken Anziehungskräfte. Zwischen unpolaren Molekülen sind es nur schwache Van-der-Waals-Kräfte (genauer: London-Kräfte), zwischen Wassermolekülen starke Wasserstoffbrücken (gestrichelt).' })
      },
      {
        id: 'o1', pts: 2, erst: 4,
        q: 'Welches ist die stärkste Art von Anziehung, die zwischen den Molekülen vorkommt?',
        how: 'Tippe auf einen Stoff.',
        scene: ctx => { const s = board(ctx, 420, 220, 'Siedetemperaturen von Methan, Chlorwasserstoff, Ethanol und Wasser'), D = [['Methan', -162, 'CH₄: nur C–H-Bindungen'], ['Chlorwasserstoff', -85, 'HCl: polare Bindung, H an Cl'], ['Ethanol', 78, 'C₂H₅OH: H am O-Atom'], ['Wasser', 100, 'H₂O: zwei H am O-Atom']], Y = T => 126 - T * 0.43; s.setAttribute('viewBox', '0 6 420 208');
          s.append(sv('line', { x1: 20, y1: Y(0), x2: 400, y2: Y(0), stroke: '#8f9cc0' })); tx(s, 24, Y(0) - 6, '0 °C', 'dim sm', 'start');
          D.forEach(([n, T, c], i) => { const x = 70 + i * 90, y = Y(T), g = sv('g', {}); g.append(sv('rect', { x: x - 40, y: 10, width: 80, height: 196, fill: 'transparent' }), sv('rect', { x: x - 24, y: Math.min(y, Y(0)), width: 48, height: Math.abs(Y(0) - y), rx: 4, fill: T < 0 ? '#7fb0ff' : '#ff8a80' })); tx(g, x, T < 0 ? y + 16 : y - 6, MI(T) + ' °C', 'sm'); tx(g, x, 22, n, 'dim sm'); s.append(g); tap(g, () => ctx.cap(c), n); }); return s; },
        ui: Task.classify({ cats: ['London-Kräfte', 'Dipol-Dipol', 'H-Brücken'],
          items: [{ t: 'Methan', a: 0 }, { t: 'Chlorwasserstoff', a: 1 }, { t: 'Ethanol', a: 2 }, { t: 'Wasser', a: 2 }],
          ok: 'London-Kräfte wirken zwischen allen Molekülen. Wasserstoffbrücken (H-Brücken) bilden sich, wo H an O, N oder F gebunden ist. Sie sind viel stärker als London-Kräfte; darum siedet Wasser so hoch.' })
      },
      {
        id: 'o2', pts: 2, erst: 3,
        q: 'Warum steigt die Siedetemperatur der Alkane mit der Kettenlänge?',
        how: 'Tippe auf einen Punkt.',
        scene: ctx => { const s = board(ctx, 420, 210, 'Siedetemperaturen der Alkane mit 1 bis 8 C-Atomen'), V = [-162, -89, -42, -1, 36, 69, 98, 126], N = ['Methan', 'Ethan', 'Propan', 'Butan', 'Pentan', 'Hexan', 'Heptan', 'Octan'], Y = T => 110 - T * 0.5, mg = sv('g', {});
          s.append(sv('line', { x1: 20, y1: Y(0), x2: 400, y2: Y(0), stroke: '#8f9cc0' })); s.append(sv('polyline', { class: 'cv', points: V.map((T, i) => `${50 + i * 46},${Y(T)}`).join(' ') })); s.append(mg);
          V.forEach((T, i) => { const g = sv('g', {}), c = sv('circle', { cx: 50 + i * 46, cy: Y(T), r: 5, fill: '#ffc52e' }); g.append(sv('circle', { cx: 50 + i * 46, cy: Y(T), r: 16, fill: 'transparent' }), c); s.append(g); tx(s, 50 + i * 46, 202, i + 1, 'dim sm');
            tap(g, () => { mg.innerHTML = ''; alkane(mg, 300, 156, i + 1, 6); ctx.cap(`${N[i]}: ${MI(T)} °C`); }, N[i]); });
          tx(s, 410, 186, 'C-Atome', 'dim sm', 'end'); tx(s, 24, Y(0) - 6, '0 °C', 'dim sm', 'start'); tx(s, 56, 40, 'Siedetemperatur', 'dim sm', 'start'); tx(s, 372, Y(126) - 10, '126 °C', 'sm', 'end'); return s; },
        ui: Task.mc({ opts: [{ t: 'Die London-Kräfte werden stärker.', ok: 1 }, { t: 'Längere Moleküle sind polarer.', fb: 'Alle Alkane sind praktisch unpolar.' }, { t: 'Lange Moleküle bilden Wasserstoffbrücken.', fb: 'Alkane haben keine H-Atome an O, N oder F.' }],
          ok: 'Je größer die Berührungsfläche zwischen den Molekülen, desto mehr Energie braucht es, sie zu trennen.' })
      },
      {
        id: 'o3', pts: 2, erst: 3,
        q: 'Ordne die Anziehungskräfte zwischen ähnlich großen Molekülen von schwach nach stark.',
        how: 'Tippe auf ein Molekülpaar.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Drei Molekülpaare: Methan, Chlorwasserstoff, Wasser');
          [['CH4', 'London-Kräfte', 'CH4'], ['HCl', 'Dipol-Dipol-Kräfte', 'HCl'], ['H2O', 'Wasserstoffbrücken', 'H2O']].forEach(([k, h], i) => { const x = 80 + i * 130, g = sv('g', {}); g.append(sv('rect', { x: x - 58, y: 20, width: 116, height: 120, rx: 10, fill: '#0c0640', stroke: '#5058b0' })); mol(g, x - 22, 60, k, 11); mol(g, x + 22, 104, k, 11); s.append(g); ftx(s, x, 166, k, 'sm'); tap(g, () => ctx.cap(`${k}: ${h}`), k); });
          return s;
        },
        ui: Task.slots({ sym: false, html: 'schwach [[0]] < [[1]] < [[2]] stark',
          chips: [C('lon', 'London-Kräfte'), C('dd', 'Dipol-Dipol-Kräfte'), C('hb', 'Wasserstoffbrücken')], want: ['lon', 'dd', 'hb'],
          ok: 'London-Kräfte wirken zwischen allen Molekülen. Dipole ziehen sich stärker an, am stärksten sind Wasserstoffbrücken. London- und Dipol-Dipol-Kräfte heißen zusammen Van-der-Waals-Kräfte.' })
      },
      {
        id: 'o4', pts: 2, erst: 3,
        q: 'Welche Stoffe bilden Wasserstoffbrücken zwischen ihren Molekülen?',
        how: 'Tippe auf ein Atom im Periodensystem.',
        scene: ctx => pseScene(ctx, ['N', 'O', 'F']),
        ui: Task.classify({ cats: ['bildet Wasserstoffbrücken', 'bildet keine'],
          items: [{ t: 'Wasser H₂O', a: 0 }, { t: 'Ammoniak NH₃', a: 0 }, { t: 'Fluorwasserstoff HF', a: 0 }, { t: 'Ethanol', a: 0 }, { t: 'Methan CH₄', a: 1, fb: 'C–H ist kaum polar.' }, { t: 'Chlorwasserstoff HCl', a: 1, fb: 'Das Cl-Atom ist zu groß für eine echte Wasserstoffbrücke.' }],
          ok: 'Eine Wasserstoffbrücke braucht ein H-Atom an F, O oder N und ein freies Elektronenpaar an F, O oder N des Nachbarmoleküls.' })
      },
      {
        id: 'o5', pts: 2, erst: 3,
        q: 'Wasser H₂O siedet bei 100 °C, Schwefelwasserstoff H₂S bei −60 °C, obwohl H₂S schwerer ist. Warum?',
        how: 'Tippe auf einen Balken.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Siedetemperaturen von H2O, H2S und H2Se'), D = [['H2O', 100], ['H2S', -60], ['H2Se', -41]], Y = T => 120 - T * 0.9;
          s.append(sv('line', { x1: 60, y1: Y(0), x2: 380, y2: Y(0), stroke: '#8f9cc0' })); tx(s, 56, Y(0) + 4, '0 °C', 'dim sm', 'end');
          D.forEach(([k, T], i) => { const x = 100 + i * 100, b = sv('rect', { x, width: 60, y: Math.min(Y(T), Y(0)), height: Math.abs(Y(T) - Y(0)), fill: i ? '#7fb0ff' : '#ffc52e' }); s.append(b); ftx(s, x + 30, 212, k, 'sm'); tap(b, () => ctx.cap(`${k.replace('2', '₂')}: ${MI(T)} °C`), k); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nur Wassermoleküle bilden Wasserstoffbrücken.', ok: 1 }, { t: 'H₂S ist schon ein Gas und kann gar nicht mehr sieden.', fb: 'Auch H₂S siedet, nur eben bei −60 °C.' }, { t: 'Wasser ist schwerer.', fb: 'H₂S (34 u) ist schwerer als H₂O (18 u).' }],
          ok: 'Ohne Wasserstoffbrücken würde Wasser nach dem Trend etwa bei −80 °C sieden. Es gäbe kein flüssiges Wasser auf der Erde.' })
      },
      {
        id: 'o6', pts: 2, erst: 1,
        q: 'Ein Iodkristall kommt in ein Glas mit Wasser und Waschbenzin. Wo löst er sich?',
        how: 'Gib den Kristall hinein und schüttle.',
        scene: ctx => {
          const s = XBILD(ctx, 'Reagenzglas mit Wasser unten und Waschbenzin oben, mit Stopfen, im Ständer', 110, 330);
          xg(s, XRGST(250, 1, 0) + XRG(250, 190, 200, 50, 0.42, '#7fb0ff', 0.4) + XL(330, 350, 'Wasser', 272, 350));
          const top = sv('rect', { x: 227, y: 250, width: 46, height: 56, fill: '#f6f0dc', opacity: 0.35, style: 'transition:fill 1.4s,opacity 1.4s' }); s.append(top); xg(s, XL(330, 270, 'Waschbenzin', 272, 280));
          const k = sv('rect', { x: 244, y: 150, width: 12, height: 8, fill: '#3a3a44', style: 'transition:transform 1s,opacity 1s' }); s.append(k); xg(s, XL(120, 150, 'Iodkristall', 242, 154, '', 1));
          sbtn(ctx, 'Iod hinein, schütteln', b => { b.disabled = true; k.style.transform = 'translateY(110px)'; k.style.opacity = 0; ctx.later(() => { top.setAttribute('fill', '#a050c0'); top.setAttribute('opacity', 0.8); ctx.cap('Die Benzinschicht färbt sich violett, das Wasser kaum.'); }, 900); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'im Waschbenzin, denn beide sind unpolar', ok: 1 }, { t: 'im Wasser, denn Iod ist ein polarer Stoff', fb: 'Schau, welche Schicht sich färbt.' }, { t: 'in beiden gleich', fb: 'Vergleiche die Farbe der beiden Schichten.' }],
          ok: 'Ähnliches löst sich in Ähnlichem: Das unpolare I₂-Molekül löst sich in unpolarem Benzin. So lässt sich Iod aus Wasser herausziehen: Extraktion.' })
      }
    ]
  },
  {
    block: 4, title: 'Wasser und Lösungen', sub: 'C9 5',
    steps: [
      /*@ein*/
      { id: 'p1e1', pts: 1, ein: 1, erst: 2,
        q: 'Im Märchen der Brüder Grimm schneit es auf der Erde, wenn Frau Holle ihre Betten schüttelt. Fängt man echte Schneeflocken auf, sieht man unter der Lupe: Welche Form haben sie fast alle?',
        how: 'Lass es schneien und schau mit der Lupe hin.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Fallende Schneeflocken vor dunklem Himmel, eine Lupe zeigt eine Flocke vergrößert');
          const F = [...Array(24)].map((_, i) => { const e = sv('circle', { r: 2 + (i % 3), fill: '#eef2fb', opacity: 0.85 }); s.append(e); return { e, x: (i * 53) % 260 + 10, y: (i * 37) % 200, v: 14 + (i % 4) * 6 }; });
          let on = false; ctx.add({ tick(dt) { F.forEach(f => { if (on && !REDUCED) { f.y = (f.y + f.v * dt) % 220; } f.e.setAttribute('cx', f.x + Math.sin(f.y / 20) * 6); f.e.setAttribute('cy', f.y); }); } });
          const lupe = sv('g', { opacity: 0, style: 'transition:opacity .8s' }); lupe.append(sv('circle', { cx: 340, cy: 100, r: 70, fill: '#0c0640', stroke: '#d4dcf0', 'stroke-width': 3 }));
          for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, c = Math.cos(a), si = Math.sin(a); lupe.append(sv('line', { x1: 340, y1: 100, x2: 340 + c * 52, y2: 100 + si * 52, stroke: '#eef2fb', 'stroke-width': 3 })); [24, 38].forEach(r0 => [1, -1].forEach(d => { const b = a + d * 0.6; lupe.append(sv('line', { x1: 340 + c * r0, y1: 100 + si * r0, x2: 340 + c * r0 + Math.cos(b) * 12, y2: 100 + si * r0 + Math.sin(b) * 12, stroke: '#eef2fb', 'stroke-width': 2 })); })); }
          s.append(lupe);
          sbtn(ctx, 'Schneien lassen', b => { b.disabled = true; on = true; });
          sbtn(ctx, 'Lupe', () => { lupe.setAttribute('opacity', 1); ctx.cap('Sechs Arme, jeder fein verzweigt.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'sechseckig, mit sechs Armen', ok: 1 }, { t: 'viereckig', fb: 'Schau durch die Lupe und zähle die Arme.' }, { t: 'kugelrund wie Tropfen', fb: 'Tropfen sind rund, Kristalle nicht.' }],
          ok: 'Die sechs Arme kommen vom Eisgitter: Jedes Wassermolekül ist über Wasserstoffbrücken mit Nachbarn zu Sechsringen verbunden.' })
      },
      /*@/ein*/
      {
        id: 'wa1', pts: 2, erst: { n: 5, oft: 1 },
        q: 'Fast alle Stoffe werden beim Abkühlen dichter. Bei Wasser ist das anders. Bei welcher Temperatur hat flüssiges Wasser die größte Dichte?',
        how: 'Fahre mit dem Regler über die Kurve.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Dichte von Wasser zwischen 0 und 10 Grad Celsius'), X = t => 60 + t * 32, Y = r => 170 - (r - 0.9997) * 4.5e5, rho = t => 1 - 7e-6 * (t - 4) * (t - 4);
          s.append(sv('path', { d: 'M60 170H390M60 170V20', stroke: '#8f9cc0', 'stroke-width': 1.5 })); tx(s, 396, 204, 't in °C', 'dim sm', 'end'); tx(s, 64, 16, 'Dichte', 'dim sm', 'start');
          for (let t = 0; t <= 10; t += 2) tx(s, X(t), 186, t, 'dim sm');
          s.append(sv('path', { d: [...Array(51).keys()].map(i => { const t = i / 5; return (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(rho(t)).toFixed(1); }).join(''), fill: 'none', stroke: '#7fb0ff', 'stroke-width': 2.5 }));
          const p = sv('circle', { r: 6, fill: '#ffc52e', cx: X(10), cy: Y(rho(10)) }); s.append(p);
          slider(ctx, { label: 'Temperatur', min: 0, max: 10, step: 1, value: 10, fmt: v => v + ' °C', on: t => { p.setAttribute('cx', X(t)); p.setAttribute('cy', Y(rho(t))); ctx.cap(t === 4 ? 'Hier liegt der Punkt am höchsten.' : ''); } });
          return s;
        },
        ui: Task.num({ sym: '<i>ϑ</i>', post: '°C', v: 4, tol: 0, nopm: true, diag: v => v === 0 ? 'Bei 0 °C ist die Dichte schon wieder kleiner.' : null,
          ok: 'Wasser ist bei 4 °C am dichtesten. Kühlt es weiter ab, braucht es wieder mehr Platz, und Eis ist sogar leichter als Wasser. Diese Besonderheit heißt Anomalie des Wassers.' })
      },
      {
        id: 'p1', pts: 2, erst: { n: 5, oft: 1 },
        q: 'Warum friert ein See von oben her zu?',
        how: 'Schiebe den Regler über die Temperaturen.',
        scene: ctx => { const s = board(ctx, 420, 220, 'Dichte von Wasser zwischen 0 und 12 Grad mit Höchstwert bei 4 Grad, daneben ein See mit Eis oben und 4 Grad am Grund'), D = [[0, 0.99984], [2, 0.99994], [4, 0.99997], [6, 0.99994], [8, 0.99985], [10, 0.9997], [12, 0.9995]], X = T => 40 + T * 13, Y = d => 170 - (d - 0.9994) * 220000;
          s.append(sv('path', { class: 'ax', d: 'M40 190V30M40 190H200' })); tx(s, 46, 30, 'Dichte', 'dim sm', 'start'); tx(s, 200, 206, '°C', 'dim sm', 'end');
          s.append(sv('polyline', { class: 'cv', points: D.map(([T, d]) => `${X(T)},${Y(d).toFixed(1)}`).join(' ') })); s.append(sv('line', { x1: X(4), y1: Y(0.99997), x2: X(4), y2: 190, stroke: '#ffc52e', 'stroke-dasharray': '4 4' })); tx(s, X(4), 206, '4', 'y sm');
          s.append(sv('path', { d: 'M230 60H410V200H230z', fill: '#16409a', opacity: 0.6 }), sv('rect', { x: 230, y: 52, width: 180, height: 14, fill: '#d8f0ff' })); tx(s, 320, 46, 'Eis 0 °C', 'sm'); tx(s, 320, 110, '1 bis 3 °C', 'sm'); tx(s, 320, 186, '4 °C am Grund', 'y sm');
          const dot = sv('circle', { r: 6, fill: '#ffc52e' }); s.append(dot);
          const set = T => { const i = Math.min(5, Math.floor(T / 2)), f = (T - i * 2) / 2, d = D[i][1] + (D[i + 1][1] - D[i][1]) * f; dot.setAttribute('cx', X(T)); dot.setAttribute('cy', Y(d).toFixed(1)); ctx.cap(T === 4 ? 'Bei 4 °C ist Wasser am dichtesten: Es sinkt nach unten.' : T < 4 ? 'Kälter als 4 °C: leichter, es bleibt oben.' : 'Wärmer als 4 °C: wieder leichter.'); };
          slider(ctx, { label: 'Temperatur', min: 0, max: 12, step: 1, value: 10, fmt: v => v + ' °C', on: set }); set(10); return s; },
        ui: Task.mc({ opts: [{ t: 'Wasser von 4 °C sinkt nach unten, Eis schwimmt oben.', ok: 1 }, { t: 'Oben ist es kälter, deshalb gefriert es dort zuerst.', fb: 'Das allein erklärt nicht, warum das kalte Wasser oben bleibt.' }, { t: 'Eis ist schwerer als Wasser.', fb: 'Eis hat die kleinere Dichte, sonst würde es sinken.' }],
          ok: 'Das ist die Dichteanomalie des Wassers. Wasserstoffbrücken halten die Moleküle im Eis auf Abstand.' })
      },
      {
        id: 'p2', pts: 2, erst: 2,
        q: 'Ähnliches löst sich in Ähnlichem. Worin löst sich der Stoff?',
        how: 'Gib einen Stoff in beide Gläser.',
        scene: ctx => { const s = XBILD(ctx, 'Becherglas mit Wasser (polar) und Becherglas mit Benzin (unpolar)', 170, 270);
          xg(s, XBECHER(50, 234, 170, 160, 0.7, '#7fb0ff') + XBECHER(300, 234, 170, 160, 0.7, '#ffd36a') + `<text x="135" y="428" font-size="15" fill="#7fb0ff" text-anchor="middle">Wasser: polar</text><text x="385" y="428" font-size="15" fill="#ffc52e" text-anchor="middle">Benzin: unpolar</text>`);
          const G = sv('g', {}); s.append(G);
          const put = (k) => { G.innerHTML = ''; const r = RND(k === 'salz' ? 4 : 9); [[50, k === 'salz'], [300, k !== 'salz']].forEach(([x, los]) => { for (let i = 0; i < 16; i++) { const c = los ? sv('circle', { cx: x + 14 + r() * 140, cy: 290 + r() * 96, r: 1.8, fill: k === 'salz' ? '#eef2fb' : '#ffe9a8', opacity: 0.8 }) : sv('rect', { x: x + 50 + (i % 6) * 12, y: 378 - Math.floor(i / 6) * 10, width: 10, height: 9, rx: 1.5, fill: k === 'salz' ? '#eef2fb' : '#ffe9a8' }); G.append(c); } }); ctx.cap(k === 'salz' ? 'Kochsalz verteilt sich im Wasser, im Benzin bleibt es liegen.' : 'Butter löst sich im Benzin, im Wasser bleibt sie liegen.'); };
          sbtn(ctx, 'Kochsalz', () => put('salz')); sbtn(ctx, 'Butter', () => put('butter')); return s; },
        ui: Task.classify({ cats: ['in Wasser', 'in Benzin'],
          items: [{ t: 'Kochsalz', a: 0 }, { t: 'Zucker', a: 0 }, { t: 'Speiseöl', a: 1 }, { t: 'Kerzenwachs', a: 1 }],
          ok: 'Salz und Zucker sind hydrophil, Öl und Wachs hydrophob, also lipophil.' })
      },
      {
        id: 'p3', pts: 2, erst: 2,
        q: 'Kochsalz löst sich in Wasser. Wie richten sich die Wassermoleküle um ein Natrium-Ion aus, und warum?',
        how: 'Gib nacheinander beide Ionen ins Wasser und vergleiche.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Wassermoleküle ordnen sich um ein Ion'), g = sv('g', {}), P = PROT(ctx, 'zum Ion zeigt'); s.append(g); let ion = 0; const r = RND(5), W = [...Array(6)].map((_, i) => ({ w: i * 60 + 30, z: r() * 360 }));
          const zeig = () => { g.innerHTML = ''; if (ion) { g.append(sv('circle', { cx: 210, cy: 112, r: ion > 0 ? 19 : 28, fill: ion > 0 ? '#c6a2f0' : '#4fd494', stroke: '#0d1630' })); tx(g, 210, 118, ion > 0 ? 'Na⁺' : 'Cl⁻', 'ink sm').setAttribute('style', 'font-weight:700'); }
            W.forEach(m => { const R = ion < 0 ? 84 : 74, x = 210 + R * 1.25 * Math.cos(m.w * Math.PI / 180), y = 112 + R * Math.sin(m.w * Math.PI / 180), zur = Math.atan2(112 - y, 210 - x) * 180 / Math.PI, w = !ion ? m.z : ion > 0 ? zur + 180 : zur, q = sv('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(1)})` });
              [52, -52].forEach(a => q.append(sv('circle', { cx: 17 * Math.cos(a * Math.PI / 180), cy: 17 * Math.sin(a * Math.PI / 180), r: 9, fill: '#eef2fb', stroke: '#0d1630' }))); q.append(sv('circle', { r: 14, fill: '#ff7a7a', stroke: '#0d1630' })); g.append(q); }); };
          zeig(); tx(s, 14, 222, 'rot: O (δ−)   weiß: H (δ+)', 'dim sm', 'start');
          sbtn(ctx, 'Na⁺ ins Wasser', () => { ion = 1; zeig(); P('Na⁺', 'das O-Atom'); }); sbtn(ctx, 'Cl⁻ ins Wasser', () => { ion = -1; zeig(); P('Cl⁻', 'die H-Atome'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Mit dem O-Atom, denn dieses ist leicht negativ geladen.', ok: 1 }, { t: 'Mit den H-Atomen zum Ion, denn sie sind deutlich kleiner.', fb: 'So liegen sie beim Chlorid-Ion. Auf die Größe kommt es nicht an, sondern auf die Ladung.' }, { t: 'Ganz zufällig, wie vor der Zugabe.', fb: 'Vergleiche die sechs Moleküle um das Ion.' }],
          ok: 'Eine solche Hülle heißt Hydrathülle. Dabei wird Energie frei, die hilft, das Ionengitter aufzulösen.' })
      },
      {
        id: 'p4', pts: 2, erst: 1,
        q: 'Eine Büroklammer aus Stahl liegt auf dem Wasser und geht nicht unter. Was trägt sie?',
        how: 'Gib Spülmittel zu.',
        scene: ctx => { const s = XBILD(ctx, 'Büroklammer liegt auf der Wasseroberfläche in einer Kristallisierschale, nach Zugabe von Spülmittel sinkt sie', 150, 290);
          xg(s, `<rect x="92" y="300" width="336" height="90" fill="#7fb0ff" opacity=".45"/><path d="M80 290V388a6 6 0 0 0 6 6H434a6 6 0 0 0 6 -6V290" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="1.8"/>` + XPIPETTE(400, 280, '#9ad8a0') + XL(280, 196, 'Tropfpipette', 394, 200, 'Spülmittel', 1) + XL(40, 240, 'Kristallisierschale', 90, 320, '', 1));
          const c = sv('g', { style: 'transition:transform 1.6s ease-in;transform-box:fill-box;transform-origin:center' }); c.append(sv('path', { d: 'M220 298h64a7 7 0 0 1 0 14h-58a5 5 0 0 1 0 -10h50', fill: 'none', stroke: '#c8d0e0', 'stroke-width': 3 })); s.append(c);
          const dent = sv('path', { d: 'M206 300Q252 312 298 300', fill: 'none', stroke: '#d8f0ff', 'stroke-width': 1.5, style: 'transition:opacity .4s' }); s.append(dent); xg(s, XL(168, 270, 'Büroklammer', 222, 300, '', 1));
          sbtn(ctx, 'Spülmittel zugeben', b => { b.disabled = true; c.style.transform = 'translate(0,76px) rotate(6deg)'; dent.setAttribute('opacity', 0); ctx.cap('Die Klammer sinkt sofort.'); }); return s; },
        ui: Task.mc({ opts: [{ t: 'Die Wassermoleküle halten zusammen wie eine Haut.', ok: 1 }, { t: 'Stahl ist leichter als Wasser.', fb: 'Stahl hat eine viel größere Dichte. Bricht die Oberfläche, sinkt die Klammer.' }, { t: 'Unter der Klammer sitzen viele kleine Luftblasen.', fb: 'Dann würde Spülmittel nichts ändern.' }],
          ok: 'Das ist die Oberflächenspannung. Spülmittel schiebt sich zwischen die Wassermoleküle an der Oberfläche und schwächt den Zusammenhalt: Die Klammer sinkt.' })
      },
      {
        id: 'p5', pts: 2, erst: 1,
        q: 'Eine Glasflasche mit 900 g Wasser kommt ins Gefrierfach. Eis hat die Dichte 0,9 g/cm³. Welches Volumen hat das Eis?',
        how: 'Lass die Flasche gefrieren.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Eine verschlossene Glasflasche mit Wasser im Gefrierfach, der Hals ist noch leer');
          s.append(sv('rect', { x: 100, y: 10, width: 220, height: 200, rx: 8, fill: '#1b1070', stroke: '#a8e6ff' }));
          /* 900 cm³ Wasser füllen den Bauch, 1000 cm³ Eis die ganze Flasche bis oben */
          const FL = 'M196 30h28v30l14 10v130h-56v-130l14 -10z', inn = sv('clipPath', { id: 'fl-innen' }), fuell = sv('g', { 'clip-path': 'url(#fl-innen)' }); inn.append(sv('path', { d: FL }));
          const liq = sv('rect', { x: 182, y: 30, width: 56, height: 170, fill: '#7fb0ff', opacity: 0.6, style: 'transition:fill 1.4s,transform 1.4s;transform:translateY(40px)' }); fuell.append(liq); s.append(inn, fuell, sv('path', { d: FL, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }));
          const crack = sv('path', { d: 'M200 90l12 20l-8 18l14 24M232 120l-10 14l6 18', fill: 'none', stroke: '#ff7a7a', 'stroke-width': 2, opacity: 0 }); s.append(crack);
          qbox(ctx, s, 10, 80, 84, 'Eis', 'V = ?', '1000 cm³');
          sbtn(ctx, 'Gefrieren lassen', b => { b.disabled = true; liq.setAttribute('fill', '#e8f4ff'); liq.style.transform = 'translateY(0)'; ctx.later(() => { crack.setAttribute('opacity', 1); ctx.cap('Die Flasche platzt.'); }, 1400); });
          return s;
        },
        done: REV,
        ui: Task.num({ sym: '<i>V</i>', post: 'cm³', v: 1000, tol: 1, nopm: true, diag: v => v === 900 ? 'So viel Volumen hat das flüssige Wasser. Eis hat eine kleinere Dichte.' : v === 810 ? 'Teile die Masse durch die Dichte, statt malzunehmen.' : null,
          ok: `${Z(`V = ${FR('900 g', '0,9 g/cm³')} = 1000 cm³`)}. Das Eis braucht ein Neuntel mehr Platz. Die Wasserstoffbrücken halten die Moleküle im Eis auf Abstand.` })
      },
      {
        id: 'p6', pts: 2, erst: 1,
        q: 'Wasserläufer sind Insekten, die über die Wasseroberfläche eines Teichs laufen. Was geschieht mit ihnen, wenn Spülwasser in den Teich gelangt?',
        how: 'Gib Spülmittel zu.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Teich mit einem Wasserläufer auf der Oberfläche');
          s.append(sv('path', { d: 'M60 80h300v100h-300z', fill: '#7fb0ff', opacity: 0.4, stroke: '#d4dcf0' }));
          const cl = sv('g', { style: 'transition:transform 1.2s' }), cz = sv('g', { transform: 'translate(196 78) scale(1.8) translate(-196 -78)' }); cl.append(cz); cz.append(sv('path', { d: 'M180 72l-24 8M180 72l-18 -6M196 72l2 8M196 72l-2 -8M212 72l26 8M212 72l20 -6', stroke: '#c8ccd8', 'stroke-width': 1.6, fill: 'none' }), sv('ellipse', { cx: 196, cy: 72, rx: 20, ry: 4, fill: '#5b4a30' }), sv('circle', { cx: 218, cy: 71, r: 3, fill: '#5b4a30' })); [156, 162, 198, 238, 232].forEach(x => cz.append(sv('ellipse', { cx: x, cy: 80, rx: 5, ry: 1.6, fill: 'none', stroke: '#d8f0ff' }))); s.append(cl);
          const d = sv('circle', { cx: 300, cy: 30, r: 5, fill: '#4fd494', style: 'transition:transform .8s' }); s.append(d);
          sbtn(ctx, 'Spülmittel', b => { b.disabled = true; d.style.transform = 'translateY(50px)'; ctx.later(() => { cl.style.transform = 'translateY(40px) rotate(8deg)'; ctx.cap('Der Wasserläufer bricht ein.'); }, 800); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie brechen durch die Oberfläche ein.', ok: 1 }, { t: 'Sie laufen noch leichter.', fb: 'Denk an die Büroklammer: Was macht Spülmittel mit der Wasserhaut?' }, { t: 'Nichts, sie sind ja keine Büroklammer.', fb: 'Auch sie trägt nur die Wasserhaut.' }],
          ok: 'Spülmittelteilchen schieben sich zwischen die Wassermoleküle an der Oberfläche und stören deren Wasserstoffbrücken. Die „Haut“ reißt.' })
      },
      {
        id: 'p7', pts: 2, erst: 1,
        q: 'Ein Kühlpack enthält ein Salz und Wasser. Drückt man es, löst sich das Salz und das Pack wird kalt. Was sagt das über die Energie beim Lösen?',
        how: 'Drücke das Kühlpack.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein Kühlpack mit Thermometer');
          s.append(sv('rect', { x: 80, y: 60, width: 180, height: 100, rx: 18, fill: '#7fb0ff', opacity: 0.4, stroke: '#d4dcf0' }));
          const salt = sv('g', { style: 'transition:opacity 1.4s' }); for (let i = 0; i < 18; i++) salt.append(sv('rect', { x: 100 + (i % 6) * 24, y: 90 + Math.floor(i / 6) * 18, width: 8, height: 8, fill: '#eef2fb' })); s.append(salt);
          s.append(sv('rect', { x: 320, y: 30, width: 14, height: 140, rx: 7, fill: '#0c0640', stroke: '#d4dcf0' }), sv('circle', { cx: 327, cy: 176, r: 10, fill: '#7fb0ff' }));
          const col = sv('rect', { x: 323, width: 8, fill: '#7fb0ff', style: 'transition:y 1.6s,height 1.6s' }); s.append(col); const rd = tx(s, 350, 120, '20 °C', 'y', 'start');
          const set = T => { const y = 170 - (T + 10) * 3.5; col.setAttribute('y', y); col.setAttribute('height', 176 - y); rd.textContent = T + ' °C'; }; set(20);
          sbtn(ctx, 'Drücken', b => { b.disabled = true; salt.setAttribute('opacity', 0); set(2); ctx.cap('Die Temperatur fällt von 20 °C auf 2 °C: Beim Lösen wird Wärme verbraucht.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Lösen kostet insgesamt Energie.', ok: 1 }, { t: 'Beim Lösen entsteht Kälte als neuer Stoff.', fb: 'Kälte ist kein Stoff. Es fehlt Wärme.' }, { t: 'Das Wasser verdunstet im Pack.', fb: 'Das Pack ist dicht verschlossen.' }],
          ok: 'Die fehlende Energie nimmt das Pack als Wärme aus der Umgebung: Es kühlt. Bei manchen Salzen ist es umgekehrt, dann wird die Lösung warm.' })
      }
    ]
  }
];