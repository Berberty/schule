'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 3, title: 'Wozu arbeiten?', sub: 'E9 4',
    steps: [
      { id: 'p4a1e', pts: 1, ein: 1,
        q: 'Nach Äsop: Die Ameise schuftet den ganzen Sommer, die Grille singt. Im Winter hungert die Grille und bittet um Futter. Die Ameise sagt: „Hast du im Sommer gesungen, dann tanze jetzt.“ Was zeigt die Fabel, und was fehlt ihr?',
        how: 'Lass den Winter kommen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Wiese im Sommer mit Ameisenhügel und singender Grille; dann fällt Schnee');
          const wiese = sv('rect', { x: 0, y: 120, width: 420, height: 40, fill: '#3f8f4a' }); s.append(wiese, sv('path', { d: 'M90 120Q120 70 150 120Z', fill: '#8a5a2c' }));
          for (let i = 0; i < 5; i++) s.append(sv('circle', { cx: 100 + i * 10, cy: 116 - (i % 2) * 6, r: 2.5, fill: '#1a1008' }));
          const gr = sv('g', { transform: 'translate(290 110)' }); gr.append(sv('ellipse', { cx: 0, cy: 0, rx: 14, ry: 7, fill: '#5fb05a' }), sv('circle', { cx: 14, cy: -3, r: 5, fill: '#4f9a4a' }), sv('path', { d: 'M16 -7q10 -14 20 -12M-6 5l-8 10M6 5l6 10', stroke: '#3f7a3a', 'stroke-width': 1.5, fill: 'none' })); s.append(gr);
          const note = tx(s, 320, 80, '♪ ♫', 'y'); const schnee = sv('g', { opacity: 0 }); const r = RND(4); for (let i = 0; i < 40; i++) schnee.append(sv('circle', { cx: (r() * 420).toFixed(0), cy: (r() * 120).toFixed(0), r: 2, fill: '#fff' })); s.append(schnee);
          sbtn(ctx, 'Winter', b => { b.disabled = true; wiese.setAttribute('fill', '#dfe6f5'); schnee.setAttribute('opacity', 1); note.textContent = ''; ctx.cap('Wer nicht vorsorgt, hat es schwer. Aber ist Singen nichts wert?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Fleiß ist wichtig, aber auch Kunst und Mitgefühl haben einen Wert.', ok: 1 }, { t: 'Arbeit ist das Einzige, was zählt. Der Fabel fehlt nichts.', fb: 'Das sagt die Ameise. Aber hat sie ganz recht? Und ist sie hilfsbereit?' }, { t: 'Singen ist Faulheit.', fb: 'Musiker arbeiten oft hart. Die Fabel ist hier einseitig.' }],
          ok: 'Nach Äsop. Spätere Fassungen lassen die Ameise teilen, oder die Grille wird als Künstlerin geachtet. Die Frage bleibt: Was ist Arbeit wert, und welche?' })
      },
      { id: 'p4a1', pts: 2,
        q: 'Arbeit bringt mehr als Geld. Was gibt sie in diesen Beispielen?',
        how: 'Tippe auf die Arbeitsplätze.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Vier Personen bei verschiedenen Arbeiten: Pflegerin, Schreiner, Forscherin, Busfahrer');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#2a2a3a' }));
          const A = [[60, '#eef2fb', 'Pflege'], [160, '#ff8a4c', 'Werkstatt'], [260, '#a58bff', 'Labor'], [360, '#ffc52e', 'Bus']];
          const T = ['Pflege: Kranke und Alte werden versorgt. Ohne diese Arbeit ginge es vielen schlecht.', 'Werkstatt: Aus rohem Holz wird ein Tisch, den eine Familie jahrelang benutzt.', 'Labor: Hier wird geforscht, etwa an neuen Medikamenten.', 'Bus: Jeden Morgen kommen viele Menschen sicher zur Arbeit und zur Schule.'], L = [];
          A.forEach(([x, c, n], i) => { i % 2 ? figurSeite(s, x, 140, c, 1.2, 'steht', { links: i === 3, bau: 'mann' }) : figur(s, x, 140, c, 1.2, { bau: 'frau' }); L.push(tx(s, x, 24, n, 'sm')); });
          A.forEach(([x, c, n], i) => { const r = sv('rect', { x: x - 46, y: 8, width: 92, height: 134, fill: 'transparent' }); s.append(r); tap(r, () => { L.forEach(l => l.style.fill = ''); L[i].style.fill = '#ffc52e'; ctx.cap(T[i]); }, n); });
          return s;
        },
        ui: Task.match({ pairs: [['Status', 'Im Dorf kennt jeder die Ärztin und schätzt sie.'], ['Selbstwert', '„Ich kann etwas, und andere brauchen das.“'], ['Persönliche Entwicklung', 'Mit jedem Jahr wird der Schreiner geschickter.'], ['Sinn', 'Die Pflegerin weiß, wofür sie morgens aufsteht.']],
          ok: 'Geld sichert das Leben. Status, Selbstwert, Entwicklung und Sinn machen Arbeit zu einem wichtigen Teil der Persönlichkeit.' })
      },
      { id: 'p4a2', pts: 2,
        q: '1931 untersuchten Forscher das österreichische Dorf Marienthal, in dem fast alle ihre Arbeit verloren hatten. Sie beobachteten: Männer gingen auf der Straße langsamer, viele trugen keine Uhr mehr. Was zeigt das?',
        how: 'Schau auf die Uhr.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Dorfstraße mit einer geschlossenen Fabrik; Menschen gehen langsam, eine Uhr bleibt stehen');
          s.append(sv('rect', { x: 260, y: 40, width: 140, height: 100, fill: '#4a4a52' }), sv('path', { d: 'M280 40V10H300V40', fill: '#3a3a42' }), sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#5a5a62' })); tx(s, 330, 96, 'geschlossen', 'dim sm');
          const uhr = sv('g', { transform: 'translate(70 60)' }); uhr.append(sv('circle', { r: 24, fill: '#eef2fb', stroke: '#5b6788', 'stroke-width': 3 })); const z = sv('path', { d: 'M0 0V-18', stroke: '#1a2448', 'stroke-width': 2.5 }); uhr.append(z, sv('path', { d: 'M0 0H12', stroke: '#1a2448', 'stroke-width': 3 })); s.append(uhr);
          figurSeite(s, 150, 141, '#8f9cc0', 1.2, 'steht', { bau: 'mann', pose: { sp: [2, 6, 14], head: 10 } }); figurSeite(s, 210, 140, '#9aa6c4', 1.1, 'geht', { links: 1, bau: 'mann', pose: { head: 8 } });
          let t = 0, lauf = true; ctx.add({ tick(dt) { if (lauf && !REDUCED) { t += dt; z.setAttribute('transform', `rotate(${(t * 60).toFixed(0)})`); } } });
          sbtn(ctx, 'Arbeit verlieren', b => { b.disabled = true; lauf = false; ctx.cap('Ohne Arbeit zerfällt der Tag. Die Zeit verliert ihre Ordnung.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Arbeit gibt dem Tag Struktur und dem Leben Ziele.', ok: 1 }, { t: 'Arbeitslose sind faul.', fb: 'Die Studie zeigte das Gegenteil: Die Menschen litten unter der Untätigkeit.' }, { t: 'Uhren waren damals für die meisten viel zu teuer.', fb: 'Es geht nicht um den Preis der Uhr. Wofür braucht man sie nicht mehr?' }],
          ok: 'Die Marienthal-Studie (1933) gilt als Klassiker der Sozialforschung. Sie zeigt, wie eng Arbeit mit Würde, Zeitgefühl und Gemeinschaft verbunden ist.' })
      }
    ]
  },
  {
    block: 3, title: 'Leistung und Gleichgewicht', sub: 'E9 4',
    steps: [
      { id: 'p4b1e', pts: 1, ein: 1,
        q: 'Zwei Mannschaften laufen um die Wette. Die eine läuft auf ebener Bahn, die andere bergauf. Wer zuerst ankommt, gewinnt. Ist das gerecht?',
        how: 'Starte das Rennen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Laufbahnen: oben eben, unten bergauf; zwei Punkte laufen um die Wette');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('path', { d: 'M20 60H400', stroke: '#9aa6c4', 'stroke-width': 3 }), sv('path', { d: 'M20 150L400 100', stroke: '#9aa6c4', 'stroke-width': 3 }), sv('path', { d: 'M400 30V160', stroke: '#eef2fb', 'stroke-width': 2, 'stroke-dasharray': '4 4' }));
          const a = sv('circle', { cx: 20, cy: 50, r: 9, fill: '#5aa2ff' }), b = sv('circle', { cx: 20, cy: 140, r: 9, fill: '#ff8a4c' }); s.append(a, b);
          tx(s, 70, 40, 'eben', 'dim sm'); tx(s, 70, 132, 'bergauf', 'dim sm');
          let t = 0, an = false; ctx.add({ tick(dt) { if (!an) return; t = Math.min(1, t + dt * 0.3); a.setAttribute('cx', lerp(20, 400, t).toFixed(1)); const u = t * 0.6; b.setAttribute('cx', lerp(20, 400, u).toFixed(1)); b.setAttribute('cy', (140 - 50 * u).toFixed(1)); if (t >= 1) ctx.cap('Blau gewinnt. Lag es an der Leistung?'); } });
          sbtn(ctx, 'Start', () => { t = 0; an = true; });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nur bedingt: Für einen fairen Vergleich müssen die Bedingungen gleich sein.', ok: 1 }, { t: 'Ja, wer zuerst ankommt, hat eben mehr geleistet und verdient den Sieg.', fb: 'Schau auf die Bahnen: Beide strengen sich an, nur eine hat es schwerer.' }, { t: 'Rennen sind nie gerecht.', fb: 'Auf gleichen Bahnen sind sie es durchaus.' }],
          ok: 'Das Leistungsprinzip sagt: Wer mehr leistet, soll mehr bekommen. Gerecht ist es nur, wenn die Chancen am Start nicht zu ungleich sind.' })
      },
      { id: 'p4b1', pts: 2,
        q: 'Das Leistungsprinzip sagt: Wer mehr leistet, soll mehr bekommen. Was spricht dafür, wo liegen Grenzen?',
        how: 'Lauf das Rennen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Laufbahn mit drei Läufern; einer startet weiter hinten');
          s.append(sv('rect', { x: 0, y: 70, width: 420, height: 80, fill: '#b8584a' })); [92, 116, 140].forEach(y => s.append(sv('path', { d: `M0 ${y}H420`, stroke: '#eef2fb', 'stroke-width': 1.5 }))); s.append(sv('path', { d: 'M380 70V150', stroke: '#eef2fb', 'stroke-width': 4, 'stroke-dasharray': '6 4' }));
          const L = [[40, 90, '#5aa2ff'], [40, 114, '#ff8a4c'], [0, 138, '#5fd17a']].map(([x, y, c], i) => [figurSeite(s, x, y, c, [1.15, 1.22, 1.3][i], 'geht'), x, y]);
          const set = k => L.forEach(([f, x, y], i) => f.setAttribute('transform', `translate(${(x + (300 - i * 20) * k).toFixed(1)} ${y}) scale(${[1.15, 1.22, 1.3][i]})`)); set(0);
          sbtn(ctx, 'Start', b => { b.disabled = true; play(ctx, 2, set, () => ctx.cap('Wer weiter hinten startet, braucht mehr Leistung für dasselbe Ziel.')); });
          return s;
        },
        ui: Task.classify({ cats: ['Wert des Leistungsprinzips', 'Grenze des Leistungsprinzips'],
          items: [{ t: 'Anstrengung lohnt sich und wird anerkannt.', a: 0 }, { t: 'Herkunft allein soll nicht über den Lohn entscheiden.', a: 0 }, { t: 'Es spornt an, Neues zu entwickeln.', a: 0 }, { t: 'Nicht alle starten mit gleichen Chancen.', a: 1 }, { t: 'Kranke und Behinderte können nicht alles leisten und haben dieselbe Würde.', a: 1 }, { t: 'Pflege oder Ehrenamt sind wertvoll, auch ohne hohen Lohn.', a: 1 }],
          ok: 'Eine gerechte Gesellschaft belohnt Leistung und sorgt zugleich dafür, dass niemand nur nach seiner Leistung bewertet wird.' })
      },
      { id: 'p4b2', pts: 2,
        q: 'Eine Woche hat 168 Stunden. Frau Berger schläft 56 Stunden und arbeitet mit Fahrtzeit 45 Stunden. Wie viele Stunden bleiben ihr für alles andere?',
        how: 'Tippe auf die Teile des Balkens.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Ein langer Balken für die Woche, aufgeteilt in Schlaf, Arbeit und Rest');
          fachMarke(s, 6, 6, 'Mathematik 5 · Größen');
          const W = 380, x0 = 20, B = [[56, '#8fa0e0', 'Schlaf'], [45, '#ff8a4c', 'Arbeit'], [67, '#5fd17a', '?']];
          let x = x0; B.forEach(([h, c, n], i) => { const w = W * h / 168, r = sv('rect', { x, y: 56, width: w, height: 40, fill: c, stroke: c, 'stroke-width': 3 }); s.append(r); const l = tx(s, x + w / 2, 82, n, 'ink sm'); l.style.pointerEvents = 'none'; tap(r, () => { if (i < 2) { l.textContent = n + ': ' + h + ' h'; ctx.cap(n + ': ' + h + ' Stunden in der Woche.'); } else ctx.cap('Dieser Teil bleibt für alles andere. Wie viele Stunden sind das?'); }, n === '?' ? 'Rest' : n); x += w; });
          tx(s, 210, 120, '168 Stunden', 'dim sm');
          return s;
        },
        ui: Task.num({ sym: 'Rest', post: 'h', v: 67, tol: 0, nopm: true, diag: v => v === 112 ? 'Hier wurde nur der Schlaf abgezogen.' : v === 123 ? 'Hier wurde nur die Arbeit abgezogen.' : v === 269 ? 'Hier wurde addiert statt abgezogen.' : null,
          ok: `${Z('168 − 56 − 45 = 67')} Stunden für Essen, Haushalt, Familie, Freunde, Sport und Ruhe. Work-Life-Balance heißt: Arbeit und Leben so verteilen, dass beides gelingt.` })
      },
      { id: 'p4b3', pts: 2,
        q: 'Viele erwarten etwas von deiner Leistung. Welche Erwartung kommt typischerweise von wem?',
        how: 'Hör die Stimmen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Person in der Mitte; ringsum Sprechblasen von Eltern, Schule, Freunden und Vorbildern');
          figur(s, 210, 160, '#5aa2ff', 1.4, { kind: 1 });
          const B = [blase(s, 20, 40, 'Gute Noten!', '#5a3a5a'), blase(s, 400, 40, 'Komm mit, chill doch mal!', '#2a4a8a', true), blase(s, 20, 110, 'Pünktlich und vorbereitet!', '#3a5a3a'), blase(s, 400, 110, '10 000 Schritte am Tag!', '#6a4a2a', true)];
          B.forEach(b => b.setAttribute('opacity', 0.25));
          let n = 0; sbtn(ctx, 'Nächste Stimme', b => { B[n++].setAttribute('opacity', 1); if (n === 4) { b.disabled = true; ctx.cap('Und was erwarte ich selbst von mir?'); } });
          return s;
        },
        ui: Task.match({ pairs: [['Eltern', 'Gute Noten, damit dir später alles offensteht.'], ['Freunde', 'Komm mit, chill doch mal!'], ['Schule', 'Pünktlich und vorbereitet sein.'], ['Vorbilder im Netz', 'Immer fit, immer erfolgreich, immer gut drauf.']],
          ok: 'Erwartungen können anspornen oder erdrücken. Prüft: Passt das zu meinem Bild vom guten Leben? Wer alle Erwartungen erfüllen will, verliert sich leicht.' })
      }
    ]
  },
  {
    block: 3, title: 'Gerechte Arbeitsbedingungen', sub: 'E9 4',
    steps: [
      { id: 'p4c1e', pts: 1, ein: 1,
        q: 'Ein Paketbote soll in 8 Stunden 200 Pakete ausliefern. Wie viele Pakete sind das pro Stunde?',
        how: 'Lass den Arbeitstag laufen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Lieferwagen, ein Zähler für Stunden und ausgelieferte Pakete');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('rect', { x: 0, y: 130, width: 420, height: 30, fill: '#1b2a52' }), sv('rect', { x: 30, y: 70, width: 120, height: 58, rx: 6, fill: '#eef2fb' }), sv('path', { d: 'M150 88H186L200 108V128H150Z', fill: '#c8d4ee' }), sv('circle', { cx: 60, cy: 130, r: 12, fill: '#1a1f30' }), sv('circle', { cx: 176, cy: 130, r: 12, fill: '#1a1f30' }));
          const P = sv('g', {}); s.append(P); const anz = tx(s, 340, 40, '0 Pakete', 'y'); const st = tx(s, 340, 64, '0 Stunden', 'b sm');
          slider(ctx, { label: 'Stunde', min: 0, max: 8, step: 1, value: 0, fmt: v => v + ' h', on: v => { anz.textContent = v * 25 + ' Pakete'; st.textContent = v + (v === 1 ? ' Stunde' : ' Stunden'); P.innerHTML = ''; for (let i = 0; i < v; i++) P.append(sv('rect', { x: 226 + (i % 4) * 22, y: 104 - Math.floor(i / 4) * 20, width: 18, height: 16, fill: '#c8955a', stroke: '#6b4422' })); ctx.cap(v === 8 ? 'Ein ganzer Tag im Laufschritt.' : 'Jede Stunde gleich viele.'); } });
          return s;
        },
        ui: Task.num({ sym: 'pro Stunde', post: 'Pakete', v: 25, tol: 0, nopm: true, diag: v => v === 1600 ? 'Hier wurde malgenommen. Verteile 200 auf 8 Stunden.' : v === 192 ? 'Hier wurde abgezogen. Verteile 200 auf 8 Stunden.' : null, ok: `${Z(F('200', '8') + ' = 25')}. Etwa alle zweieinhalb Minuten ein Paket, ohne Pause gerechnet. Ob das gesund ist, fragt diese Station.` })
      },
      { id: 'p4c1', pts: 2,
        q: 'Arbeit soll nicht krank machen. Was schützt die Gesundheit, was gefährdet sie?',
        how: 'Richte den Arbeitsplatz ein.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Schreibtisch mit Bildschirm und Stuhl; Pausen und Licht verändern sich');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#3a3a4a' }), sv('rect', { x: 200, y: 96, width: 140, height: 8, fill: '#8a5a2c' }), sv('path', { d: 'M210 104V140M330 104V140', stroke: '#6b4422', 'stroke-width': 4 }));
          bildschirm(s, 250, 50, 60, 40, '#1a2a5a');
          s.append(sv('path', { d: 'M150 128H190M156 128V140M184 128V140M150 128V92', stroke: '#5b6788', 'stroke-width': 4 }));
          figurSeite(s, 172, 140, '#a58bff', 1.25, 'bank', { pose: { ankleF: 22, ankleB: 18, wristF: [38, -48], wristB: [36, -47], hip: [0, -29] } });
          const fenster = sv('rect', { x: 30, y: 20, width: 80, height: 60, fill: '#2a3a6a', stroke: '#8f9cc0', 'stroke-width': 3 }); s.append(fenster);
          sbtn(ctx, 'Fenster auf', b => { fenster.setAttribute('fill', '#9fc4ff'); ctx.cap('Licht, frische Luft und Pausen helfen mehr als jede Extrastunde.'); });
          return s;
        },
        ui: Task.classify({ cats: ['schützt', 'gefährdet'],
          items: [{ t: 'regelmäßige Pausen', a: 0 }, { t: 'Schutzkleidung auf der Baustelle', a: 0 }, { t: 'ein Chef, der Fehler offen bespricht', a: 0 }, { t: 'ständige Erreichbarkeit am Abend', a: 1 }, { t: 'Lärm ohne Gehörschutz', a: 1 }, { t: 'dauernder Zeitdruck ohne Ende', a: 1 }],
          ok: 'Das Arbeitsschutzgesetz verpflichtet Arbeitgeber, Gefahren für Körper und Psyche zu vermeiden. Dauerstress kann zu Erschöpfung führen, man spricht dann oft von Burnout.' })
      },
      { id: 'p4c2', pts: 2,
        q: 'Seit 1. Januar 2026 beträgt der gesetzliche Mindestlohn 13,90 € pro Stunde. Wie viel verdient man damit brutto in einer 40-Stunden-Woche?',
        how: 'Füll die Woche mit Stunden.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vierzig Münzen in fünf Reihen, jede steht für eine Arbeitsstunde');
          fachMarke(s, 6, 6, 'Mathematik 5 · Multiplizieren');
          const M = []; for (let i = 0; i < 40; i++) { const m = muenze(s, 50 + (i % 8) * 40, 46 + Math.floor(i / 8) * 20, 8); m.setAttribute('opacity', 0.2); M.push(m); }
          const set = v => { M.forEach((m, i) => m.setAttribute('opacity', i < v ? 1 : 0.2)); ctx.cap(v === 40 ? '40 Stunden zu je 13,90 €' : ''); };
          slider(ctx, { label: 'Stunden', min: 0, max: 40, step: 8, value: 0, fmt: v => v + ' h', on: set }); set(0);
          return s;
        },
        ui: Task.num({ sym: 'Wochenlohn', post: '€', v: 556, tol: 0, nopm: true, diag: v => v === 53.9 ? 'Hier wurde addiert. Es sind 40 Stunden zu je 13,90 €.' : v === 5560 ? 'Komma prüfen: 13,90 · 40.' : null,
          ok: `${Z('13,90 € · 40 = 556 €')} brutto. Ab 2027 steigt der Mindestlohn auf 14,60 €. Ob ein Lohn gerecht ist, fragt auch: Kann man davon leben? Und wird gleiche Arbeit gleich bezahlt?` })
      },
      { id: 'p4c3', pts: 2,
        q: 'Laut Statistischem Bundesamt verdienten Frauen 2025 pro Stunde im Schnitt 16 % weniger als Männer. Bei gleichem Beruf, gleicher Qualifikation und Erfahrung bleiben 6 %. Was bedeutet der Unterschied zwischen 16 % und 6 %?',
        how: 'Rechne die Gründe heraus.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Balken für Stundenlohn von Männern und Frauen; ein Teil der Lücke lässt sich durch Berufe und Teilzeit erklären');
          s.append(sv('rect', { x: 60, y: 40, width: 300, height: 30, fill: '#5aa2ff' })); tx(s, 50, 60, 'Männer', 'sm', 'end');
          const fr = sv('rect', { x: 60, y: 90, width: 252, height: 30, fill: '#ff6f9f' }); s.append(fr); tx(s, 50, 110, 'Frauen', 'sm', 'end');
          const luecke = sv('rect', { x: 312, y: 90, width: 48, height: 30, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2, 'stroke-dasharray': '5 4' }); s.append(luecke); const lt = tx(s, 336, 142, '16 %', 'y sm');
          const set = v => { const w = v ? 18 : 48; luecke.setAttribute('x', 360 - w); luecke.setAttribute('width', w); fr.setAttribute('width', 300 - w); lt.setAttribute('x', 360 - w / 2); lt.textContent = v ? '6 %' : '16 %'; ctx.cap(v ? 'Was übrig bleibt, lässt sich nicht durch Beruf oder Arbeitszeit erklären.' : 'Die ganze Lücke.'); };
          slider(ctx, { label: 'Vergleich', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? 'bereinigt' : 'unbereinigt', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ein Teil der Lücke entsteht durch andere Berufe und Teilzeit, 6 % bleiben bei gleicher Arbeit.', ok: 1 }, { t: 'Frauen arbeiten 16 % weniger Stunden als Männer, in gleichen Berufen sind es nur 6 % weniger.', fb: 'Es geht um den Lohn pro Stunde, nicht um die Zahl der Stunden.' }, { t: 'Es gibt in Wahrheit gar keinen Unterschied.', fb: 'Auch bereinigt bleiben 6 %. Das Grundgesetz verlangt Gleichberechtigung (Art. 3).' }],
          ok: 'Warum Frauen öfter in Teilzeit oder in Pflegeberufen arbeiten, hat auch mit der Verteilung von Familienarbeit zu tun. Gerechtigkeit fragt deshalb nicht nur nach dem Lohn, sondern auch nach den Bedingungen.' })
      }
    ]
  },
  {
    block: 3, title: 'Feedback und Berufswahl', sub: 'E9 4',
    steps: [
      { id: 'p4d1e', pts: 1, ein: 1,
        q: 'Nach deinem Referat sagt jemand nur: „War gut.“ Warum hilft dir das wenig?',
        how: 'Frag nach.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine knappe Rückmeldung; nach dem Nachfragen eine genaue');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          zettel(s, 30, 24, 120, 34, ['„War gut.“'], { cls: 'b' });
          const g = zettel(s, 160, 70, 250, 62, ['„Deine Bilder waren klar.', 'Am Schluss warst du zu schnell.“'], { cls: 'sm', stroke: '#5fd17a' }); g.setAttribute('opacity', 0);
          sbtn(ctx, 'Nachfragen', () => { g.setAttribute('opacity', 1); ctx.cap('Jetzt weißt du, was du beibehalten und was du ändern kannst.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich erfahre nicht, was genau gut war und was noch fehlt.', ok: 1 }, { t: 'Es hilft sehr, denn ein Lob sagt mir immer schon genug.', fb: 'Lob freut. Aber frag nach: Was erfährst du dann zusätzlich?' }, { t: 'Weil Rückmeldungen nie helfen.', fb: 'Genaue Rückmeldungen helfen sehr. Frag nach.' }],
          ok: 'Gutes Feedback ist konkret: Es nennt, was gelungen ist, und was man verbessern kann. Das hilft auch bei der Frage, welcher Beruf zu einem passt.' })
      },
      { id: 'p4d1', pts: 2,
        q: 'Feedback hilft nur, wenn es gut gegeben wird. Welche Rückmeldung hält sich an die Feedbackregeln?',
        how: 'Gib Rückmeldung.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Personen nach einem Referat; zwischen ihnen Sprechblasen mit Rückmeldungen');
          figurSeite(s, 110, 150, '#ffc52e', 1.4, 'steht', { kind: 1 }); figurSeite(s, 310, 151, '#5aa2ff', 1.4, 'steht', { links: 1, kind: 1 });
          const b = blase(s, 40, 36, 'Mir hat die klare Gliederung geholfen.', '#2f6a3f'); b.setAttribute('opacity', 0);
          sbtn(ctx, 'Rückmelden', bt => { bt.disabled = true; b.setAttribute('opacity', 1); ctx.cap('Konkret, freundlich, als Ich-Botschaft.'); });
          return s;
        },
        ui: Task.classify({ cats: ['hält die Regeln ein', 'verletzt die Regeln'],
          items: [{ t: '„Ich konnte dir gut folgen, weil du Beispiele gebracht hast.“', a: 0 }, { t: '„Am Schluss warst du etwas schnell. Vielleicht eine Pause mehr?“', a: 0 }, { t: '„Mir hat die Folie mit der Karte besonders gefallen.“', a: 0 }, { t: '„Das war langweilig.“', a: 1 }, { t: '„Du bist halt kein Redner.“', a: 1 }, { t: '„Alle fanden es schlecht.“', a: 1 }],
          ok: 'Gutes Feedback ist konkret, beschreibt Verhalten statt die Person, spricht in Ich-Botschaften und nennt auch Gelungenes. Wer Feedback bekommt, hört zu und prüft es, ohne sich gleich zu verteidigen.' })
      },
      { id: 'p4d2', pts: 2,
        q: 'Das Johari-Fenster vergleicht Selbstbild und Fremdbild in vier Feldern. Ordne zu.',
        how: 'Öffne die Fensterflügel.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Fenster mit vier Flügeln; die Spalten heißen „mir bekannt“ und „mir unbekannt“, die Zeilen „anderen bekannt“ und „anderen unbekannt“');
          s.append(sv('rect', { x: 120, y: 30, width: 200, height: 130, fill: '#1b1070', stroke: '#8f9cc0', 'stroke-width': 4 }), sv('path', { d: 'M220 30V160M120 95H320', stroke: '#8f9cc0', 'stroke-width': 4 }));
          tx(s, 170, 22, 'mir bekannt', 'dim sm'); tx(s, 270, 22, 'mir unbekannt', 'dim sm'); tx(s, 112, 66, 'andere: ja', 'dim sm', 'end'); tx(s, 112, 132, 'andere: nein', 'dim sm', 'end');
          const N = [[170, 66, 'öffentlich'], [270, 66, 'blinder Fleck'], [170, 132, 'geheim'], [270, 132, 'unbekannt']];
          const F = N.map(([x, y, n]) => { const t = tx(s, x, y, n, 'y sm'); t.setAttribute('opacity', 0); return t; });
          let i = 0; sbtn(ctx, 'Flügel öffnen', b => { F[i++].setAttribute('opacity', 1); if (i === 4) { b.disabled = true; ctx.cap('Feedback verkleinert den blinden Fleck.'); } });
          return s;
        },
        ui: Task.match({ pairs: [['öffentlich', 'Ich weiß, dass ich gut zeichne, und andere sehen es auch.'], ['blinder Fleck', 'Andere merken, dass ich oft unterbreche, ich selbst nicht.'], ['geheim', 'Ich habe Angst vor Referaten, zeige es aber nicht.'], ['unbekannt', 'Ein Talent, das noch niemand entdeckt hat.']],
          ok: 'Das Modell stammt von Joseph Luft und Harry Ingham (1955). Wer Feedback einholt und annimmt, lernt sich besser kennen, auch für die Berufswahl.' })
      },
      { id: 'p4d3', pts: 2,
        q: 'Mia hält sich für unkreativ. Im Praktikum in einer Gärtnerei loben sie alle für ihre Ideen beim Gestalten der Beete. Ihre Mathelehrerin sagt, sie denke sehr ordentlich. Was folgt daraus für ihre Berufswahl?',
        how: 'Leg Selbstbild und Fremdbild übereinander.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Kreise, Selbstbild und Fremdbild, die sich langsam überlagern');
          const a = sv('circle', { cx: 150, cy: 80, r: 56, fill: '#5aa2ff', opacity: 0.5 }), b = sv('circle', { cx: 270, cy: 80, r: 56, fill: '#ff8a4c', opacity: 0.5 }); s.append(a, b);
          tx(s, 120, 84, 'ich', 'ink'); tx(s, 300, 84, 'andere', 'ink');
          const set = v => { a.setAttribute('cx', 150 + v * 4); b.setAttribute('cx', 270 - v * 4); ctx.cap(v === 10 ? 'Wo sich beide decken, liegt oft eine Stärke.' : ''); };
          slider(ctx, { label: 'Vergleich', min: 0, max: 10, step: 1, value: 0, fmt: v => v + ' von 10', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie sollte das Feedback mit ihrem Selbstbild vergleichen und Berufe mit Gestaltung prüfen.', ok: 1 }, { t: 'Sie sollte nur auf ihr eigenes Urteil hören, denn sie kennt sich selbst am besten.', fb: 'Das Selbstbild hat blinde Flecken. Mehrere Rückmeldungen sagen dasselbe.' }, { t: 'Sie sollte den Beruf wählen, den die meisten Freundinnen wählen, dann ist sie nicht allein.', fb: 'Das passt vielleicht zu den Freundinnen, aber nicht unbedingt zu Mia.' }],
          ok: 'Gute Berufswahl verbindet drei Fragen: Was kann ich? Was will ich? Was brauchen andere? Praktika und ehrliches Feedback helfen bei allen drei.' })
      }
    ]
  }
);