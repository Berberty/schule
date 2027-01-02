'use strict';/*teil*/

function HERO(host) { const M = {1: [8, 1], 2: [8, 2], 3: [8, 3], 4: [8, 4], 5: [9, 2], 6: [9, 3]}; const [k, b] = M[LB] || [8, 0]; return ({ 8: HERO8, 9: HERO9 })[k](host, b); }
const ALLCOURSE = [
  {
    block: 0, title: 'Sicher im Labor', sub: 'C9 SG 1',
    steps: [
      /*@ein*/
      { id: 'a1e1', pts: 1, ein: 1, erst: 2,
        q: 'Ein Rest Abflussreiniger soll in eine leere Saftflasche umgefüllt werden. Warum ist das gefährlich?',
        how: 'Fülle um und tippe danach auf die Flaschen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Zwei gleiche Saftflaschen, in eine wird eine farblose Flüssigkeit gefüllt');
          const bottle = (x, fill, lv) => { const g = sv('g', {}), cid = 'clip-' + ctx.step.id + x, cp = sv('clipPath', { id: cid }), d = `M${x - 14} 30h28v20q20 10 20 34v114a8 8 0 0 1 -8 8h-52a8 8 0 0 1 -8 -8v-114q0 -24 20 -34z`;
            cp.append(sv('path', { d })); g.append(cp); const liq = sv('rect', { x: x - 40, y: 206 - lv, width: 80, height: lv, fill, opacity: 0.8, 'clip-path': `url(#${cid})`, style: 'transition:y 1.6s,height 1.6s' }); g.append(liq, sv('path', { d, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }), sv('rect', { x: x - 15, y: 20, width: 30, height: 12, rx: 3, fill: '#ff9a3c' }), sv('rect', { x: x - 30, y: 110, width: 60, height: 40, rx: 5, fill: '#ff9a3c', opacity: 0.9 })); tx(g, x, 136, 'SAFT', 'sm').setAttribute('style', 'fill:#1b1070;font-weight:700'); s.append(g); return [g, liq]; };
          const [g1] = bottle(120, '#ff9a3c', 140), [g2, l2] = bottle(300, '#eef6ff', 0);
          tap(g1, () => ctx.cap('Orangensaft'), 'linke Flasche'); let full = false; tap(g2, () => ctx.cap(full ? 'Abflussreiniger! Ätzend – aber die Flasche sagt „Saft“.' : 'Noch leer.'), 'rechte Flasche');
          sbtn(ctx, 'Umfüllen', b => { b.disabled = true; full = true; l2.setAttribute('y', 106); l2.setAttribute('height', 100); ctx.cap('Auf beiden Flaschen steht „Saft“, egal, was darin ist.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Jemand hält ihn für ein Getränk.', ok: 1 }, { t: 'Die Flasche könnte platzen.', fb: 'Tippe nach dem Umfüllen auf die rechte Flasche: Was steht darauf?' }, { t: 'Saftflaschen sind zu klein.', fb: 'Platz ist genug. Es geht um etwas anderes.' }],
          ok: 'Gefahrstoffe bleiben in der Originalflasche mit Gefahrenzeichen und kindersicherem Verschluss. Viele Vergiftungen bei Kindern passieren mit Haushaltschemikalien.' })
      },
      /*@/ein*/
      {
        id: 'a1', pts: 2, erst: 3,
        q: 'Gefahrstoffe tragen rot umrandete Zeichen. Was bedeutet welches?',
        scene: ctx => { const s = board(ctx, 420, 240, 'Flasche mit Etikett und Gefahrenzeichen; drei Haushaltsprodukte zur Wahl'); s.setAttribute('viewBox', '0 12 420 218'); s.append(sv('path', { d: 'M182 22h56v26c0 6 24 14 24 34v130a10 10 0 0 1 -10 10h-84a10 10 0 0 1 -10 -10v-130c0-20 24-28 24-34z', fill: '#1b1070', stroke: '#d4dcf0', 'stroke-width': 2 }), sv('rect', { x: 160, y: 104, width: 100, height: 100, rx: 6, fill: '#eef2fb' }));
          const lab = tx(s, 210, 124, '', 'ink sm'), g = sv('g', {}); s.append(g); tx(s, 210, 197, 'GEFAHR', 'ink sm');
          const P = { Brennspiritus: ['flamme', 'ausruf'], Abflussreiniger: ['aetzend'], Insektenspray: ['flamme', 'umwelt'] };
          const show = k => { lab.textContent = k; g.innerHTML = ''; P[k].forEach((p, i) => ghsIn(g, p, 210 + (i - (P[k].length - 1) / 2) * 44, 160, 46)); };
          Object.keys(P).forEach(k => sbtn(ctx, k, () => show(k))); show('Brennspiritus'); return s; },
        ui: Task.match({
          pairs: [[ghs('flamme'), 'entzündbar'], [ghs('gift'), 'giftig'], [ghs('aetzend'), 'ätzend'], [ghs('umwelt'), 'umweltgefährlich']],
          ok: 'Die Zeichen gelten weltweit gleich. Spiritus trägt die Flamme und das Ausrufezeichen: entzündbar und reizend.' })
      },
      {
        id: 'a2', pts: 2, erst: 5,
        q: 'Welche Laborregel stimmt?',
        how: 'Tippe auf die fünf umrahmten Gegenstände: Worauf muss man dort achten?',
        scene: ctx => {
          const s = XBILD(ctx, 'Laborplatz: Reagenzglas über der Brennerflamme, Schutzbrille, Haargummi, Glas mit Dämpfen, Sammelbehälter und Pausenbrot', 110, 330);
          xg(s, `<g transform="translate(-24 0)">${XBRENNER(150, 'r')}<g transform="rotate(-38 150 262)">${XRG(150, 150, 112, 22, 0.28, '#ff7a7a')}<rect x="139" y="196" width="22" height="9" rx="2" fill="#c49a6c" stroke="#7a5a3a"/><path d="M161 200h84" stroke="#c49a6c" stroke-width="7" stroke-linecap="round"/></g></g>`
            + '<rect x="262" y="236" width="246" height="9" rx="2" fill="#7a5a3a"/><path d="M276 245v10M494 245v10" stroke="#7a5a3a" stroke-width="5"/>');
          const O = [
            [268, 184, 84, 52, 'Schutzbrille', '<g transform="translate(-4 70)"><path d="M276 146h72" stroke="#4fd494" stroke-width="4"/><rect x="278" y="134" width="30" height="28" rx="10" fill="#4fd494" fill-opacity=".4" stroke="#4fd494" stroke-width="3"/><rect x="318" y="134" width="30" height="28" rx="10" fill="#4fd494" fill-opacity=".4" stroke="#4fd494" stroke-width="3"/></g>', 'Beim Erhitzen spritzt es manchmal aus dem Glas. Augen sind besonders empfindlich.'],
            [360, 184, 60, 52, 'Haargummi', '<ellipse cx="390" cy="222" rx="18" ry="9" fill="none" stroke="#c39bff" stroke-width="7"/>', 'Neben dem Brenner können offene Haare Feuer fangen.'],
            [428, 184, 76, 52, 'Pausenbrot', '<path d="M440 226q-2 -20 26 -20t26 20z" fill="#d9a860" stroke="#8a5a2a"/><path d="M438 226h56v6h-56z" fill="#f2e2b8" stroke="#8a5a2a"/>', 'Auf dem Labortisch können unsichtbare Spuren von Chemikalien liegen.'],
            [268, 284, 92, 114, 'Glas mit Dämpfen', XBECHER(284, 336, 56, 58, 0.5, '#ffd27a') + '<path d="M300 330q-8 -10 0 -18t0 -18M314 330q-8 -10 0 -18t0 -18M328 330q-8 -10 0 -18t0 -18" fill="none" stroke="#eef4ff" stroke-opacity=".7" stroke-width="2.4"/>', 'Die Dämpfe steigen senkrecht nach oben. Manche reizen die Atemwege.'],
            [394, 284, 100, 114, 'Sammelbehälter', '<rect x="408" y="318" width="72" height="76" rx="7" fill="#3f6fc0" stroke="#a9c4ee"/><rect x="428" y="306" width="32" height="14" rx="3" fill="#a9c4ee"/><rect x="416" y="340" width="56" height="28" rx="3" fill="#eef2fb"/><text x="444" y="359" font-size="14" fill="#1b2540" text-anchor="middle">Reste</text>', 'Viele Stoffe schaden Flüssen und Kläranlagen. Hier werden sie sicher gesammelt.']];
          const m = XMARK(s), D = [], r = RND(4); let an = 0;
          ctx.add({ tick(dt) { an = Math.max(0, an - dt); if (an > 0 && r() < dt * 16) { const d = sv('circle', { cx: 58, cy: 173, r: 2.8, fill: '#ff7a7a' }); s.append(d); D.push({ d, x: 58, y: 173, vx: -20 - r() * 30, vy: -60 - r() * 50 }); }
            for (let i = D.length - 1; i >= 0; i--) { const p = D[i]; p.vy += 260 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.d.setAttribute('cx', p.x.toFixed(1)); p.d.setAttribute('cy', p.y.toFixed(1)); if (p.y > 394 || p.x < -4) { p.d.remove(); D.splice(i, 1); } } } });
          O.forEach(([x, y, w, h, n, z, c], i) => { const g = xg(s, z + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="transparent" stroke="#ffc52e" stroke-opacity=".45" stroke-dasharray="4 4"/>`); tap(g, () => { m(x, y, w, h); if (!i) an = 2.5; ctx.cap(`<b>${n}:</b> ${c}`); }, n); });
          return s; },
        ui: Task.classify({ cats: ['richtig', 'falsch'],
          items: [{ t: 'Bei Versuchen die Schutzbrille tragen.', a: 0 }, { t: 'Direkt über dem Glas riechen.', a: 1, fb: 'Dämpfe nur zufächeln.' }, { t: 'Lange Haare zusammenbinden.', a: 0 }, { t: 'Reste in den Ausguss kippen.', a: 1, fb: 'Reste kommen in den passenden Sammelbehälter.' }, { t: 'Im Labor essen und trinken.', a: 1, fb: 'Spuren von Chemikalien gelangen so in den Mund.' }],
          ok: 'Die Regeln schützen Augen, Haut und Atemwege und halten das Abwasser sauber.' })
      },
      {
        id: 'a3', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Am Gasbrenner regelt man die Luftzufuhr. Welche Flamme nimmt man zum Erhitzen?',
        how: 'Öffne die Luftzufuhr und halte die Porzellanschale in die Flamme.',
        scene: ctx => {
          const s = XBILD(ctx, 'Gasbrenner mit verstellbarer Luftzufuhr; eine Porzellanschale in der Tiegelzange wird in die Flamme gehalten', 90, 350), x = 200;
          xg(s, XBRENNER(x, '') + XL(60, 330, 'Gasschlauch', 150, 384, 'Gaszufuhr', 1) + XL(300, 362, 'Luftregulierung', 211, 356, 'Ring drehen') + XL(300, 300, 'Brennerrohr', 208, 320));
          const fl = xg(s, ''), hole = sv('rect', { x: x - 4, y: 353, width: 8, height: 7, rx: 1.5, fill: '#141c38' }); s.append(hole);
          const dish = sv('g', { style: 'transition:transform .8s' }); s.append(dish); const dd = xg(dish, ''), lab = tx(s, 506, 120, '', 'y', 'end');
          let air = 0, inF = false, russ = false; const sagt = () => ctx.cap(!inF ? '' : !russ ? 'Die Schale bleibt sauber.' : air < 50 ? 'Die Schale wird schwarz: Ruß.' : 'Der Ruß stammt noch aus der leuchtenden Flamme.');
          const zD = () => { dd.innerHTML = XSCHALE(380, 170, 34) + (russ ? `<ellipse cx="380" cy="178" rx="20" ry="6" fill="#1a1a1a"/>` : '') + `<path d="M414 168l70 -20M414 174l70 -14" stroke="#9aa2b4" stroke-width="3"/>` + XL(330, 140, 'Porzellanschale', 356, 166, 'in der Tiegelzange'); };
          const set = a => { air = a; const k = a / 100; fl.innerHTML = XBFLAMME(x, k); hole.setAttribute('width', (8 * k).toFixed(1)); hole.setAttribute('x', (x - 4 * k).toFixed(1));
            lab.textContent = k < 0.4 ? 'leuchtende Flamme' : k > 0.7 ? 'rauschende Flamme' : ''; if (inF && k < 0.5 && !russ) { russ = true; zD(); } if (inF) sagt(); };
          zD(); slider(ctx, { label: 'Luftzufuhr', min: 0, max: 100, step: 10, value: 0, fmt: v => v ? v + ' %' : 'zu', on: set }); set(0);
          sbtn(ctx, 'Schale in die Flamme', b => { inF = !inF; if (inF) { russ = air < 50; zD(); } dish.style.transform = inF ? 'translate(-180px,40px)' : ''; b.textContent = inF ? 'Schale herausnehmen' : russ ? 'Saubere Schale in die Flamme' : 'Schale in die Flamme'; sagt(); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'die rauschende, blaue: Sie ist heißer und rußt nicht.', ok: 1 }, { t: 'die leuchtende, gelbe, weil man sie besser sieht', fb: 'Halte die Schale in die gelbe Flamme: Was bleibt zurück?' }, { t: 'Das ist gleich, Flamme ist Flamme.', fb: 'Vergleiche, was mit der Schale geschieht.' }],
          ok: 'In der leuchtenden Flamme verbrennt das Gas unvollständig, glühender Ruß leuchtet gelb. Mit genug Luft verbrennt es vollständig und heißer. Angezündet wird aber bei geschlossener Luftzufuhr: Die leuchtende Flamme sieht man gut.' })
      },
      {
        id: 'a5', pts: 2, erst: 4,
        q: 'Aus dem Gefahrenzeichen folgt die Schutzmaßnahme. Was passt?',
        how: 'Tippe auf ein Zeichen: Wovor warnt es?',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vier Gefahrenzeichen');
          [['flamme', 'Entzündet sich leicht an Flammen und Funken.'], ['aetzend', 'Zerstört Haut und Augen.'], ['gift', 'Schon kleine Mengen sind lebensgefährlich, auch als Dampf.'], ['umwelt', 'Schädigt Fische und Wasserpflanzen.']].forEach(([k, h], i) => { const g = sv('g', {}); g.append(sv('rect', { x: 14 + i * 102, y: 14, width: 90, height: 110, rx: 10, fill: '#1b1070', stroke: '#5058b0' })); ghsIn(g, k, 59 + i * 102, 66, 80); s.append(g); tap(g, () => ctx.cap(h), k); });
          return s;
        },
        ui: Task.match({
          pairs: [[ghs('flamme'), 'von Flammen und Funken fernhalten'], [ghs('aetzend'), 'Schutzbrille und Handschuhe tragen'], [ghs('gift'), 'nicht einatmen, unter dem Abzug arbeiten'], [ghs('umwelt'), 'nicht in den Ausguss, sammeln']],
          ok: 'Wer das Zeichen kennt, weiß, wie er sich schützt. Im Zweifel fragt man vorher die Lehrkraft.' })
      },
      {
        id: 'a4', pts: 2, erst: 3,
        q: 'Wohin mit den Resten nach dem Versuch?',
        how: 'Tippe auf einen Sammelbehälter.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Drei Sammelbehälter: für Lösemittel, für Schwermetallsalze und für Restmüll');
          [['Lösemittel', '#ff9a3c', 'Für brennbare Flüssigkeiten wie Spiritus oder Benzin. Dicht verschlossen.'], ['Schwermetallsalze', '#7fb0ff', 'Für Lösungen mit Kupfer, Blei und anderen Schwermetallen.'], ['Restmüll', '#8f9cc0', 'Für Feststoffe ohne Gefahrstoffe, etwa Filterpapier mit Sand.']].forEach(([n, c, h], i) => {
            const x = 70 + i * 140, g = sv('g', {}); g.append(sv('path', { d: `M${x - 40} 50h80l-8 130h-64z`, fill: c, opacity: 0.85, stroke: '#0d1630', 'stroke-width': 1.6 }), sv('rect', { x: x - 46, y: 38, width: 92, height: 14, rx: 4, fill: c, stroke: '#0d1630' }), sv('rect', { x: x - 30, y: 90, width: 60, height: 40, rx: 4, fill: '#eef2fb' }));
            if (i < 2) ghsIn(g, i ? 'umwelt' : 'flamme', x, 110, 36); s.append(g); tx(s, x, 200, n, 'sm'); tap(g, () => ctx.cap(h), n); });
          return s;
        },
        ui: Task.classify({ cats: ['Lösemittel', 'Schwermetallsalze', 'Restmüll'],
          items: [{ t: 'Rest Brennspiritus', a: 0 }, { t: 'Kupfersulfatlösung', a: 1 }, { t: 'Filterpapier mit Sand', a: 2 }, { t: 'Lösung mit Bleisalz', a: 1 }, { t: 'Benzinreste', a: 0 }],
          ok: 'Getrennt gesammelt lassen sich die Reste sicher entsorgen oder aufarbeiten. In den Ausguss kommen nur ungefährliche Lösungen, mit viel Wasser.' })
      },
      {
        id: 'a6', pts: 2, erst: 5,
        q: 'Wie heißen die Laborgeräte?',
        how: 'Tippe auf ein Gerät: Wofür nimmt man es?',
        scene: ctx => {
          const s = XBILD(ctx, 'Fünf Laborgeräte auf dem Labortisch mit den Buchstaben A bis E', 170, 270);
          const mz = x => { let g = `<rect x="${x - 26}" y="386" width="52" height="8" rx="2" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".7"/><rect x="${x - 11}" y="318" width="22" height="68" fill="#7fb0ff" opacity=".5"/><path d="M${x - 12} 200V386H${x + 12}V200" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="1.6"/><path d="M${x - 15} 198q3 0 3 3M${x + 12} 200l5 -4" stroke="#d6e6ff" stroke-opacity=".8" fill="none" stroke-width="1.6"/>`;
            for (let k = 0; k < 13; k++) g += `<path d="M${x - 12} ${376 - k * 13}h${k % 5 ? 6 : 11}" stroke="#eef3ff" stroke-opacity=".7"/>`; return g; };
          const D = [['A', 'Zum Aufbewahren, Mischen und Erwärmen größerer Mengen.', 58, XBECHER(30, 300, 60, 94, 0.5, '#7fb0ff')],
            ['B', 'Man kann darin schwenken, ohne zu verschütten.', 160, XERLEN(160, 278, 116, 80, 0.3, '#7fb0ff')],
            ['C', 'Damit misst man ein Volumen genau ab.', 258, mz(258)],
            ['D', 'Für kleine Mengen, auch zum Erhitzen über der Flamme.', 350, XRGST(350, 1, 0) + XRG(350, 270, 120, 20, 0.35, '#7fb0ff', 0.5)],
            ['E', 'Darin lässt man Flüssigkeit verdampfen.', 452, XSCHALE(452, 372, 44)]];
          const mk = XMARK(s); D.forEach(([L, h, x, m]) => { const g = sv('g', {}); g.append(sv('rect', { x: x - 48, y: 190, width: 96, height: 206, fill: 'transparent' })); xg(g, m + `<text x="${x}" y="426" font-size="22" font-weight="700" fill="#ffc52e" text-anchor="middle">${L}</text>`); s.append(g); tap(g, () => { mk(x - 50, 188, 100, 250); ctx.cap(`${L}: ${h}`); }, 'Gerät ' + L); });
          return s;
        },
        ui: Task.match({
          pairs: [['A', 'Becherglas'], ['B', 'Erlenmeyerkolben'], ['C', 'Messzylinder'], ['D', 'Reagenzglas'], ['E', 'Abdampfschale']],
          ok: 'Wer die Geräte kennt, kann Versuchsanleitungen lesen und Versuche selbst aufbauen.' })
      }
    ]
  },
  {
    block: 0, title: 'Der Weg zur Erkenntnis', sub: 'C9 SG 1',
    steps: [
      /*@ein*/
      { id: 'b1e1', pts: 1, ein: 1, erst: { max: 1 },
        q: 'Ein aufgeschnittener Apfel wird an der Luft braun. Welche Frage lässt sich mit einem Versuch beantworten?',
        how: 'Lass die Zeit laufen und vergleiche die beiden Hälften.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Zwei quer aufgeschnittene Apfelhälften mit sternförmigem Kernhaus, eine davon mit Zitronensaft beträufelt');
          /* Querschnitt: Schale, Fruchtfleisch, Kernhauslinie mit zehn Leitbündeln, fünf Fächer in Sternform mit je einem Kern (Spitze zur Mitte) */
          const Y = 98, half = (x, dreh) => { const g = sv('g', { transform: `translate(${x} ${Y}) rotate(${dreh})` });
            const rund = (r, w, n, o) => { let d = ''; for (let k = 0; k <= 120; k++) { const a = k * Math.PI / 60, q = r + w * Math.cos(n * a + o); d += `${k ? 'L' : 'M'}${(q * Math.sin(a)).toFixed(1)} ${(-q * Math.cos(a)).toFixed(1)}`; } return d + 'Z'; };
            g.append(sv('path', { d: rund(76, 0.35, 5, 0), fill: '#b3202c' }), sv('path', { d: rund(73, 0.35, 5, 0), fill: '#e8c9a0' }));
            const flesh = sv('path', { d: rund(71.5, 0.35, 5, 0), fill: '#f6efc8' }); g.append(flesh, sv('path', { d: rund(39, 1.9, 5, 0), fill: '#8a9a3a', 'fill-opacity': 0.1, stroke: '#7d8a3a', 'stroke-opacity': 0.5, 'stroke-width': 1 }));
            for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, q = k % 2 ? 37.1 : 40.9; g.append(sv('circle', { cx: (q * Math.sin(a)).toFixed(1), cy: (-q * Math.cos(a)).toFixed(1), r: 1.5, fill: '#7d8a3a', opacity: 0.75 })); }
            for (let k = 0; k < 5; k++) { const f = sv('g', { transform: `rotate(${k * 72})` });
              f.append(sv('path', { d: 'M0 -4C11 -10 11 -22 0 -34C-11 -22 -11 -10 0 -4Z', fill: '#d9c27c', stroke: '#a8823e', 'stroke-width': 1.3, 'stroke-linejoin': 'round' }), sv('path', { d: 'M0 -7C8 -12 8 -21 0 -30C-8 -21 -8 -12 0 -7Z', fill: '#8a6a34', 'fill-opacity': 0.45 }),
                sv('path', { d: 'M0 -8.5C5 -13 6 -22 0 -25C-6 -22 -5 -13 0 -8.5Z', fill: '#4e2912' }), sv('path', { d: 'M-1.8 -14C-2.6 -17 -2.6 -20 -1.4 -22', fill: 'none', stroke: '#a8714a', 'stroke-width': 1.1, 'stroke-linecap': 'round' })); g.append(f); }
            g.append(sv('circle', { r: 2, fill: '#a8823e', opacity: 0.7 })); s.append(g); return flesh; };
          const f1 = half(110, 0), f2 = half(310, 14); tx(s, 110, 200, 'ohne', 'sm'); tx(s, 310, 200, 'mit Zitronensaft', 'sm');
          [[-34, -46, 4.5], [50, -22, 5.5], [44, 34, 4], [-52, 18, 5], [-8, 56, 4.5], [20, -56, 3.5]].forEach(([dx, dy, r]) => s.append(sv('circle', { cx: 310 + dx, cy: Y + dy, r, fill: '#fff6a0', 'fill-opacity': 0.55, stroke: '#d8c84a', 'stroke-opacity': 0.8, 'stroke-width': 0.8 }), sv('circle', { cx: 310 + dx - r * 0.3, cy: Y + dy - r * 0.35, r: r * 0.28, fill: '#fff' })));
          const mix = (a, b, k) => '#' + [0, 2, 4].map(i => Math.round(parseInt(a.substr(i + 1, 2), 16) * (1 - k) + parseInt(b.substr(i + 1, 2), 16) * k).toString(16).padStart(2, '0')).join('');
          const set = t => { f1.setAttribute('fill', mix('#f6efc8', '#b08040', t / 60)); f2.setAttribute('fill', mix('#f6efc8', '#d8c890', t / 60)); };
          slider(ctx, { label: 'Zeit', min: 0, max: 60, step: 10, value: 0, fmt: v => v + ' min', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Bleibt er mit Zitronensaft länger hell?', ok: 1 }, { t: 'Sieht ein brauner Apfel wirklich hässlich aus?', fb: 'Das ist Geschmackssache. Kein Versuch kann das entscheiden.' }, { t: 'Soll man braune Äpfel wegwerfen?', fb: 'Das ist eine Entscheidung. Ein Versuch liefert dafür höchstens Hinweise.' }],
          ok: 'Eine gute Forscherfrage lässt sich durch Beobachten oder Messen beantworten. Daraus wird eine Hypothese, die man mit einem Versuch prüft.' })
      },
      /*@/ein*/
      {
        id: 'b1', pts: 2, erst: 1,
        q: 'Ordne den Forschungsweg.',
        scene: ctx => {
          const s = XBILD(ctx, 'Brennende Kerze auf dem Labortisch, ein Einmachglas wird umgedreht dicht darübergestülpt', 150, 290);
          xg(s, XKERZE(260, 70, false) + XMATTE(260, 210) + XL(60, 340, 'Kerze', 248, 350) + XL(386, 356, 'Gummimatte', 352, 391, 'dichtet unten ab'));
          const f = XFLAMME(s, 260, 310);
          const glass = sv('g', { style: 'transition:transform .8s', transform: 'translate(0 -260)' }); xg(glass, XEINMACH(260, 136, 186)); s.append(glass);
          const gl = xg(s, '');
          sbtn(ctx, 'Glas darüberstülpen', b => { b.disabled = true; glass.setAttribute('transform', 'translate(0 0)'); gl.innerHTML = XL(350, 226, 'Einmachglas', 324, 244, 'umgedreht');
            let k = 1; const o = ctx.add({ tick(dt) { k = Math.max(0, k - dt / 5); f.style.transform = `scale(${(0.35 + 0.65 * k).toFixed(2)},${k.toFixed(2)})`; if (k === 0) { TICK.delete(o); ctx.cap('Nach wenigen Sekunden ist die Kerze aus.'); } } }); if (REDUCED) { f.style.transform = 'scale(0)'; ctx.cap('Nach wenigen Sekunden ist die Kerze aus.'); } });
          return s;
        },
        ui: Task.slots({ keep: true, sym: false,
          html: '[[0]] Warum erlischt die Kerze unter dem Glas?<br>[[1]] Vielleicht geht ihr die Luft aus.<br>[[2]] Ein kleines und ein großes Glas darüberstülpen und die Zeit messen.<br>[[3]] Unter dem großen Glas brannte sie länger. Das stützt die Vermutung.',
          chips: [C('Frage', 'Frage'), C('Hypothese', 'Hypothese'), C('Versuch', 'Versuch'), C('Auswertung', 'Auswertung')], want: ['Frage', 'Hypothese', 'Versuch', 'Auswertung'],
          ok: 'Ein Versuch (Experiment) prüft eine Hypothese. Das Ergebnis stützt sie oder widerlegt sie.' })
      },
      {
        id: 'b13', pts: 2, erst: 4,
        q: 'Wie weit hilft die Chemie bei diesen Fragen?',
        how: 'Tippe auf ein Werkzeug: Was kann man damit herausfinden?',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Vier Werkzeuge der Chemie: Waage, Thermometer, Nachweismittel, Indikator');
          const T = [['Waage', 'Wie schwer ist etwas?', (g, x) => { g.append(sv('rect', { x: x - 30, y: 90, width: 60, height: 8, rx: 2, fill: '#8f9cc0' }), sv('rect', { x: x - 34, y: 98, width: 68, height: 30, rx: 5, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x, 118, '0,0 g', 'g sm'); }],
            ['Thermometer', 'Wie warm ist etwas, wann siedet es?', (g, x) => g.append(sv('rect', { x: x - 5, y: 40, width: 10, height: 80, rx: 5, fill: '#0c0640', stroke: '#d4dcf0' }), sv('circle', { cx: x, cy: 124, r: 9, fill: '#ff6b6b' }), sv('rect', { x: x - 2, y: 80, width: 4, height: 40, fill: '#ff6b6b' }))],
            ['Nachweismittel', 'Ist ein bestimmter Stoff enthalten?', (g, x) => { tube(g, x, 50, 80, '#eef6ff', { level: 0.5, op: 0.5 }); for (let i = 0; i < 8; i++) g.append(sv('circle', { cx: x - 6 + (i % 3) * 6, cy: 116 + Math.floor(i / 3) * 5, r: 2, fill: '#f4f6fb' })); }],
            ['Indikator', 'Ist eine Lösung sauer, neutral oder basisch?', (g, x) => { ['#e85050', '#a050c0', '#40b070'].forEach((c, i) => g.append(sv('rect', { x: x - 30 + i * 21, y: 70, width: 18, height: 50, rx: 3, fill: c }))); }]];
          T.forEach(([n, h, draw], i) => { const x = 54 + i * 104, g = sv('g', {}); g.append(sv('rect', { x: x - 48, y: 20, width: 96, height: 130, rx: 10, fill: '#0c0640', stroke: '#5058b0' })); draw(g, x); s.append(g); tx(s, x, 170, n, 'sm'); tap(g, () => ctx.cap(h), n); });
          return s;
        },
        ui: Task.classify({ cats: ['beantwortet sie', 'liefert Hinweise', 'hilft nicht'],
          items: [{ t: 'Enthält dieses Mineralwasser Kochsalz?', a: 0 }, { t: 'Welches Flaschenetikett ist am schönsten?', a: 2, fb: 'Schönheit lässt sich weder messen noch nachweisen.' }, { t: 'Bei welcher Temperatur siedet Ethanol?', a: 0 }, { t: 'Ist es richtig, Plastikflaschen zu verbieten?', a: 1, fb: 'Die Chemie misst zum Beispiel, wie langsam Plastik zerfällt. Die Entscheidung hängt aber auch von Kosten und Werten ab.' }, { t: 'Ist der Saft sauer?', a: 0 }, { t: 'Soll die Gemeinde im Winter Salz streuen?', a: 1, fb: 'Die Chemie misst, wie viel Salz im Boden ankommt. Abwägen muss die Gemeinde.' }],
          ok: 'Was sich messen oder nachweisen lässt, beantwortet die Chemie. Bei Entscheidungen liefert ihre Analyse wichtige Hinweise, abwägen müssen die Menschen selbst.' })
      },
      {
        id: 'b2', pts: 2, erst: 2,
        q: 'Beobachtung oder Deutung?',
        how: 'Tippe auf das Auge und auf die Glühbirne.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Auge für die Beobachtung, Glühbirne für die Deutung');
          const eye = sv('g', { style: 'transition:transform .12s;transform-box:fill-box;transform-origin:center' }); eye.append(sv('path', { d: 'M40 100q60 -56 120 0q-60 56 -120 0z', fill: '#0c0640', stroke: '#7fb0ff', 'stroke-width': 3 }), sv('circle', { cx: 100, cy: 100, r: 17, fill: '#7fb0ff' }), sv('circle', { cx: 100, cy: 100, r: 7, fill: '#0d1630' })); s.append(eye); tx(s, 100, 170, 'sehen, messen', 'b');
          const glow = sv('circle', { cx: 320, cy: 86, r: 56, fill: '#ffc52e', opacity: 0, style: 'transition:opacity .4s' }), bulb = sv('circle', { cx: 320, cy: 86, r: 34, fill: '#5b6788', style: 'transition:fill .4s' }), bg = sv('g', {}); bg.append(glow, bulb, sv('rect', { x: 304, y: 118, width: 32, height: 22, rx: 4, fill: '#8f9cc0' })); s.append(bg); tx(s, 320, 170, 'erklären', 'y');
          tap(eye, () => { eye.style.transform = 'scaleY(.12)'; ctx.later(() => { eye.style.transform = ''; }, 160); ctx.cap('Beobachten: Was sehe, höre, rieche oder messe ich?'); }, 'Auge');
          let an = false; tap(bg, () => { an = !an; bulb.setAttribute('fill', an ? '#ffc52e' : '#5b6788'); glow.setAttribute('opacity', an ? 0.22 : 0); ctx.cap(an ? 'Deuten: Wie lässt sich das erklären?' : ''); }, 'Glühbirne'); return s; },
        ui: Task.classify({ cats: ['Beobachtung', 'Deutung'],
          items: [{ t: 'Die Kerze erlischt nach 8 Sekunden.', a: 0 }, { t: 'Grund für das Erlöschen: Der Kerze fehlt Sauerstoff.', a: 1, fb: 'Ein Grund erklärt, was man gesehen hat. Das ist eine Deutung.' }, { t: 'Das Kalkwasser wird trüb.', a: 0, fb: 'Die Trübung sieht man mit bloßem Auge.' }, { t: 'Das trübe Kalkwasser zeigt: Es ist Kohlenstoffdioxid entstanden.', a: 1, fb: 'Sehen kann man nur die Trübung. Auf Kohlenstoffdioxid schließt man daraus.' }],
          ok: 'Was man sieht oder misst, ist Beobachtung. Die Erklärung dazu ist Deutung, und die kann sich als falsch herausstellen. Ein Nachweis braucht beides: Man beobachtet die Trübung und schließt auf Kohlenstoffdioxid.' })
      },
      {
        id: 'b3', pts: 2, erst: 1,
        q: 'Brennt eine Kerze unter einem größeren Glas länger? Was tun mit den Größen?',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei gleiche Kerzen unter einem kleinen und einem großen umgedrehten Einmachglas auf Gummimatten, darüber je eine Stoppuhr', 40, 400);
          xg(s, XKERZE(170, 60, false) + XKERZE(390, 60, false) + XMATTE(170, 130) + XMATTE(390, 184) + XEINMACH(170, 92, 138) + XEINMACH(390, 146, 219)
            + `<text x="170" y="424" font-size="14" fill="#dfe6f5" text-anchor="middle">Einmachglas 250 mL</text><text x="390" y="424" font-size="14" fill="#dfe6f5" text-anchor="middle">Einmachglas 1000 mL</text>` + XL(241, 336, 'Gummimatte', 231, 391, 'dichtet ab'));
          const f1 = XFLAMME(s, 170, 320), f2 = XFLAMME(s, 390, 320), uh = xg(s, '');
          const uhr = (a, b2) => { uh.innerHTML = XLCD(120, 170, 100, a + ' s', '', 'STOPPUHR') + XLCD(340, 88, 100, b2 + ' s', '', 'STOPPUHR'); }; uhr(0, 0);
          const k = (f, v) => { f.style.transform = `scale(${(0.35 + 0.65 * v).toFixed(2)},${v.toFixed(2)})`; };
          sbtn(ctx, 'Uhr starten', b => { b.disabled = true; if (REDUCED) { k(f1, 0); k(f2, 0); uhr(8, 20); return; } let t = 0; const o = ctx.add({ tick(dt) { t = Math.min(20, t + dt * 4); k(f1, Math.max(0, 1 - t / 8)); k(f2, Math.max(0, 1 - t / 20)); uhr(Math.floor(Math.min(t, 8)), Math.floor(t)); if (t >= 20) { TICK.delete(o); ctx.cap('Im Zeitraffer, viermal so schnell.'); } } }); }); return s; },
        ui: Task.classify({ cats: ['ändern', 'messen', 'gleich lassen'],
          items: [{ t: 'Größe des Glases', a: 0 }, { t: 'Brenndauer der Kerze', a: 1 }, { t: 'Art der Kerze', a: 2 }, { t: 'Länge des Dochts', a: 2 }],
          ok: 'Nur eine Größe wird verändert, alles andere bleibt gleich. Nur so lässt sich der Unterschied auf das Glas zurückführen.' })
      },
      {
        id: 'zp1', pts: 2, erst: 3,
        q: 'Ordne die Teile des Versuchsprotokolls.',
        how: 'Miss die Brenndauer unter allen drei Gläsern.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei gleiche Kerzen auf Gummimatten unter umgedrehten Einmachgläsern mit 250, 500 und 1000 Millilitern, darüber je eine Stoppuhr', 40, 400), P = PROT(ctx, 'Brenndauer');
          const V = [[250, 8, 84, 92, 138], [500, 12, 236, 116, 174], [1000, 20, 420, 146, 219]];
          xg(s, V.map(([v, , x, w, h]) => XKERZE(x, 50, false) + XMATTE(x, w + 36) + XEINMACH(x, w, h) + `<text x="${x}" y="424" font-size="14" fill="#dfe6f5" text-anchor="middle">${v} mL</text>`).join(''));
          const F = V.map(v => XFLAMME(s, v[2], 330)), uh = xg(s, ''), Z0 = [0, 0, 0];
          const uhr = () => { uh.innerHTML = V.map((v, i) => XLCD(v[2] - 50, 394 - v[4] - 78, 100, Math.floor(Z0[i]) + ' s', '', 'STOPPUHR')).join(''); }; uhr();
          const k = (i, v) => { F[i].style.transform = `scale(${(0.35 + 0.65 * v).toFixed(2)},${v.toFixed(2)})`; };
          V.forEach((v, i) => sbtn(ctx, `Glas mit ${v[0]} mL`, () => { const fertig = () => { Z0[i] = v[1]; k(i, 0); uhr(); P(`${v[0]} mL`, `${v[1]} s`); };
            if (REDUCED) { fertig(); return; } Z0[i] = 0; k(i, 1); const o = ctx.add({ tick(dt) { Z0[i] += dt * 10; if (Z0[i] >= v[1]) { TICK.delete(o); fertig(); } else { k(i, 1 - Z0[i] / v[1]); uhr(); } } }); }));
          ctx.cap('Der glatte Rand sitzt auf der Gummimatte: Es strömt keine Luft nach. Im Zeitraffer, zehnmal so schnell.'); return s; },
        ui: Task.order({ items: ['Brennt eine Kerze unter einem größeren Glas länger?', 'drei gleiche Kerzen, drei Einmachgläser, Gummimatte als Dichtung, Stoppuhr', 'Glas dicht über die Kerze stülpen und die Zeit bis zum Erlöschen messen', '250 mL: 8 s, 500 mL: 12 s, 1000 mL: 20 s', 'Je größer das Glas, desto länger brennt die Kerze.'],
          labels: ['Ziel', 'Aufbau', 'Beschreibung', 'Messwerte', 'Auswertung'],
          no: 'Dieser Teil kommt erst später. Die Formel hilft: ZABMA.',
          ok: 'ZABMA: <b>Z</b>iel, <b>A</b>ufbau, <b>B</b>eschreibung, <b>M</b>esswerte, <b>A</b>uswertung. Messwerte stehen immer mit Einheit da.' })
      },
      {
        id: 'b5', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Wie viel Wasser ist im Messzylinder?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Abgelesen wird am tiefsten Punkt der gewölbten Oberfläche, auf ganze mL.</span>',
        how: 'Stelle die Augenhöhe ein: Wo trifft der Blick die Skala?',
        scene: ctx => {
          /* tiefster Punkt der Wölbung genau auf dem Teilstrich 36 (Norbert, 24.12.2026: „Der Wert ist nicht eindeutig.“); Skala auf der Augenseite: von oben liest man zu viel ab, von unten zu wenig */
          const s = board(ctx, 420, 230, 'Vergrößerter Messzylinder mit gewölbter Wasseroberfläche, links ein Auge'), x0 = 200, w = 130, xm = x0 + w / 2, Y = v => 190 - (v - 32) * 22, y0 = Y(36);
          s.append(sv('path', { d: `M${x0 + 1} ${y0 - 12}Q${xm} ${y0 + 12} ${x0 + w - 1} ${y0 - 12}V214H${x0 + 1}z`, fill: '#7fb0ff', opacity: 0.5 }), sv('path', { d: `M${x0 + 1} ${y0 - 12}Q${xm} ${y0 + 12} ${x0 + w - 1} ${y0 - 12}`, fill: 'none', stroke: '#cfe3ff', 'stroke-width': 1.6 }));
          s.append(sv('path', { d: `M${x0} 4V214M${x0 + w} 4V214`, stroke: '#d4dcf0', 'stroke-width': 2.4 }));
          for (let v = 32; v <= 40; v++) { s.append(sv('line', { x1: x0, y1: Y(v), x2: x0 + (v % 5 ? 12 : 22), y2: Y(v), stroke: '#fff', 'stroke-width': v % 5 ? 1.6 : 2.2 })); if (!(v % 5)) tx(s, x0 + 28, Y(v) + 5, v, 'sm', 'start'); }
          tx(s, x0 + 48, Y(40) + 5, 'mL', 'sm', 'start');
          const ray = sv('line', { stroke: '#ffc52e', 'stroke-width': 1.8, 'stroke-dasharray': '5 4', x1: 84, x2: xm, y2: y0 }), tief = sv('circle', { cx: xm, cy: y0, r: 3, fill: '#ffc52e' }), treff = sv('circle', { cx: x0, r: 5, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.2 }); s.append(ray, tief, treff);
          const eye = sv('g', {}); eye.append(sv('path', { d: 'M-22 0q22 -16 44 0q-22 16 -44 0z', fill: '#0c0640', stroke: '#7fb0ff', 'stroke-width': 2 }), sv('circle', { r: 6, fill: '#7fb0ff' })); s.append(eye);
          const set = h => { const d = h * 11 * (xm - 84) / (xm - x0); eye.setAttribute('transform', `translate(60 ${(y0 - d).toFixed(1)})`); ray.setAttribute('y1', (y0 - d).toFixed(1)); treff.setAttribute('cy', (y0 - h * 11).toFixed(1));
            ctx.cap(h === 0 ? 'Das Auge ist auf gleicher Höhe mit dem tiefsten Punkt. Lies am gelben Kreis ab.' : h > 0 ? 'Schräg von oben: Der gelbe Kreis auf der Skala sitzt zu weit oben.' : 'Schräg von unten: Der gelbe Kreis auf der Skala sitzt zu weit unten.'); };
          slider(ctx, { label: 'Augenhöhe', min: -2, max: 2, step: 1, value: 2, fmt: v => v > 0 ? 'zu hoch' : v < 0 ? 'zu tief' : 'richtig', on: set }); set(2);
          ctx.hint('Stelle den Regler auf „richtig“. Suche den Strich mit der 35 und zähle nach oben bis zum gelben Kreis: Jeder kleine Strich steht für 1 mL.');
          return s;
        },
        ui: Task.num({ sym: '<i>V</i>', post: 'mL', v: 36, tol: 0, nopm: true, diag: v => v >= 36.4 && v <= 37 ? 'So viel liest man schräg von oben ab. Stelle den Regler auf „richtig“.' : v >= 35 && v < 35.9 ? 'Stelle den Regler auf „richtig“ und zähle vom Strich 35 aus nach oben.' : 'Der Strich mit der Zahl zeigt 35 mL. Zähle von dort: Jeder kleine Strich steht für 1 mL.',
          ok: 'Man liest auf Augenhöhe am tiefsten Punkt der gewölbten Oberfläche ab, dem Meniskus. Ein Strich über 35 mL sind 36 mL. Schräger Blick verfälscht das Ergebnis.' })
      },
      {
        id: 'b6', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Wozu drückt man an der Waage die Taste „Tara“, bevor man das Salz einfüllt?',
        how: 'Stelle das Becherglas auf, drücke Tara und fülle Salz ein.',
        scene: ctx => {
          const s = XBILD(ctx, 'Digitale Waage mit Tara-Taste, ein Becherglas und Salz', 150, 290);
          xg(s, `<rect x="120" y="334" width="280" height="60" rx="8" fill="url(#x-ru)" stroke="#8a93a6"/><rect x="140" y="320" width="200" height="14" rx="3" fill="#c8ccd6" stroke="#8a93a6"/><rect x="190" y="314" width="100" height="8" rx="2" fill="#d8dde6"/><rect x="150" y="346" width="130" height="34" rx="3" fill="#1b2414"/>`
            + XL(70, 230, 'Wägeplatte', 170, 318, '', 1) + XL(412, 280, 'Digitalwaage', 396, 340, 'bis 600 g'));
          const disp = tx(s, 272, 372, '0,0 g', 'g', 'end'); disp.style.fontFamily = 'ui-monospace,Menlo,Consolas,monospace'; disp.style.fontSize = '20px';
          const tb = sv('g', {}); xg(tb, `<rect x="300" y="348" width="80" height="30" rx="6" fill="#5058b0" stroke="#8a93a6"/><text x="340" y="368" font-size="14" fill="#eef2fb" text-anchor="middle">Tara</text>`); s.append(tb);
          const gl = sv('g', { opacity: 0, style: 'transition:opacity .5s' }); xg(gl, XBECHER(200, 222, 80, 92, 0, 'none') + XL(70, 260, 'Becherglas', 200, 270, '', 1)); s.append(gl);
          const salt = sv('g', { opacity: 0, style: 'transition:opacity .8s' }); xg(salt, `<path d="M208 312q32 -24 64 0z" fill="#eef2fb"/>`); s.append(salt);
          let m = 0, t0 = 0; const show = () => { disp.textContent = dn(m - t0, 1) + ' g'; };
          sbtn(ctx, 'Becherglas daraufstellen', b => { b.disabled = true; gl.setAttribute('opacity', 1); m += 50; show(); });
          tap(tb, () => { t0 = m; show(); ctx.cap('Die Anzeige springt auf null.'); }, 'Tara');
          sbtn(ctx, 'Salz einfüllen', b => { b.disabled = true; salt.setAttribute('opacity', 1); m += 8; show(); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Waage zeigt dann nur die Masse des Salzes.', ok: 1 }, { t: 'Die Waage misst danach auf mehr Stellen genau.', fb: 'Die Genauigkeit bleibt gleich. Beobachte, was die Anzeige zeigt.' }, { t: 'Die Waage wird ausgeschaltet.', fb: 'Drücke Tara und schau auf die Anzeige.' }],
          ok: 'Tara heißt Verpackungsgewicht. Ohne Tara müsste man die Masse des Glases abziehen: 58 g − 50 g = 8 g.' })
      },
      {
        id: 'b7', pts: 2, erst: { max: 1 },
        q: 'Wasser wird erhitzt, alle 30 Sekunden wird die Temperatur gemessen. Nach wie vielen Minuten bleibt sie gleich?',
        how: 'Nimm die Messpunkte nacheinander auf.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Diagramm Temperatur gegen Zeit'), D = [20, 33, 46, 60, 73, 86, 100, 100, 100, 100], X = t => 60 + t * 72, Y = T => 210 - T * 1.8;
          s.append(sv('path', { d: 'M60 20V210H400', fill: 'none', stroke: '#8f9cc0', 'stroke-width': 1.6 })); tx(s, 400, 228, 't in min', 'dim sm', 'end'); tx(s, 68, 18, 'T in °C', 'dim sm', 'start');
          for (let t = 0; t <= 4; t++) { s.append(sv('line', { x1: X(t), y1: 210, x2: X(t), y2: 214, stroke: '#8f9cc0' })); tx(s, X(t), 228, t, 'dim sm'); }
          [0, 50, 100].forEach(T => { s.append(sv('line', { x1: 56, y1: Y(T), x2: 400, y2: Y(T), stroke: '#5058b0', 'stroke-dasharray': '2 5' })); tx(s, 52, Y(T) + 4, T, 'dim sm', 'end'); });
          const g = sv('g', {}); s.append(g);
          const set = n => { g.innerHTML = ''; let d = ''; D.slice(0, n).forEach((T, i) => { d += (i ? 'L' : 'M') + X(i / 2) + ' ' + Y(T); g.append(sv('circle', { cx: X(i / 2), cy: Y(T), r: 4, fill: '#ffc52e' })); }); if (n > 1) g.prepend(sv('path', { d, fill: 'none', stroke: '#ffc52e', 'stroke-width': 1.6, opacity: 0.6 })); ctx.cap(n ? `Letzte Messung: ${dn((n - 1) / 2, 1)} min, ${D[n - 1]} °C` : ''); };
          slider(ctx, { label: 'Messpunkte', min: 0, max: 10, step: 1, value: 0, fmt: v => v, on: set }); set(0);
          return s;
        },
        ui: Task.num({ sym: '<i>t</i>', post: 'min', v: 3, tol: 0.1, nopm: true, diag: v => v === 100 ? 'Das ist die Temperatur. Gefragt ist die Zeit.' : v > 3 && v <= 4.5 ? 'Da bleibt sie schon gleich. Suche die Stelle, an der die Kurve abknickt.' : v === 7 || v === 6 ? 'Das ist die Nummer des Messpunkts. Jeder Punkt steht für 30 s.' : null,
          ok: 'Ab 3 min bleibt die Temperatur bei 100 °C: Das Wasser siedet. Im Diagramm erkennt man das sofort am Knick.' })
      },
      {
        id: 'b8', pts: 2, erst: 3,
        q: 'Drei Gruppen messen die Siedetemperatur von Wasser: 97 °C, 97 °C und 98 °C statt 100 °C. Was kann die Abweichung erklären?',
        how: 'Prüfe jede Vermutung mit einem eigenen Versuch.',
        scene: ctx => {
          const s = XBILD(ctx, 'Siedendes Wasser im Becherglas auf einer Heizplatte mit digitalem Thermometer', 90, 350);
          const V = [['Am Meer, Stufe 2, ohne Salz', 100, 2, 0], ['900 m über dem Meer', 97, 2, 0], ['Stufe 3, am Meer', 100, 3, 0], ['3 Löffel Salz, am Meer', 101, 2, 1]];
          const bl = [...Array(26)].map((_, i) => ({ x: 128 + (i * 47) % 134, y: (i * 31) % 80, r: 2 + i % 3 }));
          const base = xg(s, ''), dyn = xg(s, ''), top = xg(s, ''); let k = 0, off = 0;
          const paint = () => { const n = V[k][2] === 3 ? 26 : 12; dyn.innerHTML = bl.slice(0, n).map(b => `<circle cx="${b.x}" cy="${(332 - (b.y + off * (0.8 + b.r / 5)) % 80).toFixed(1)}" r="${b.r}" fill="none" stroke="#eef4ff" stroke-opacity=".85"/>`).join(''); };
          const set = i => { k = i; const [n, T, st, sa] = V[i];
            base.innerHTML = XHEIZ(100, 338, 190, true) + XBECHER(116, 220, 158, 118, 0.74, sa ? '#a9c4ee' : '#7fb0ff');
            top.innerHTML = `<path d="M200 312V150Q200 132 218 132H330" fill="none" stroke="#c8ccd6" stroke-width="4"/>` + XLCD(330, 108, 120, T, '°C', 'Thermometer') + XL(330, 250, 'Becherglas', 276, 250, sa ? 'Salzwasser siedet' : 'Wasser siedet') + XL(330, 340, 'Heizplatte', 292, 356, `Stufe ${st} von 3`);
            paint(); ctx.cap(`${n}: Das Wasser siedet bei ${T} °C.`); };
          set(0); if (!REDUCED) ctx.add({ tick(dt) { off += dt * (V[k][2] === 3 ? 70 : 34); paint(); } });
          sbtn(ctx, 'Auf 900 m Höhe messen', () => set(1)); sbtn(ctx, 'Stärker heizen', () => set(2)); sbtn(ctx, 'Salz zugeben', () => set(3));
          return s;
        },
        ui: Task.classify({ cats: ['kann es erklären', 'kann es nicht erklären'],
          items: [{ t: 'Die Schule liegt hoch über dem Meer.', a: 0, fb: 'Miss auf 900 m Höhe und vergleiche mit 100 °C.' }, { t: 'Das Wasser enthält Salz.', a: 1, fb: 'Mit Salz siedet das Wasser erst über 100 °C.' }, { t: 'Es wurde zu kräftig geheizt.', a: 1, fb: 'Stärker heizen: Es sprudelt mehr, die Anzeige bleibt bei 100 °C.' }],
          ok: 'In der Höhe ist der Luftdruck niedriger, dort siedet Wasser schon unter 100 °C. Stärkeres Heizen ändert die Siedetemperatur nicht, Salz erhöht sie.' })
      },
      {
        id: 'b11', pts: 2, erst: { max: 1 },
        q: 'Hypothese: „In heißem Wasser löst sich viel mehr Kochsalz als in kaltem.“ Die Messung ergibt je 100 g Wasser: bei 20 °C 36 g, bei 100 °C 39 g. Was folgt daraus?',
        how: 'Verändere die Temperatur und vergleiche mit Kaliumnitrat.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Balken: höchstens lösliche Masse von Kochsalz und Kaliumnitrat je 100 g Wasser');
          const Ls = [['Kochsalz', T => 36 + 3 * (T - 20) / 80, '#eef2fb'], ['Kaliumnitrat', T => { const W = [13, 32, 64, 110, 169, 246], k = Math.min(4, Math.floor(T / 20)), r = T / 20 - k; return W[k] + (W[k + 1] - W[k]) * r; }, '#c39bff']];
          const B = Ls.map(([n, f, c], i) => { const y = 50 + i * 70; tx(s, 112, y + 22, n, '', 'end'); const b = sv('rect', { x: 120, y, width: 0, height: 34, rx: 5, fill: c }); s.append(b); return [b, tx(s, 0, y + 23, '', 'sm', 'start'), f]; });
          tx(s, 404, 200, 'g je 100 g Wasser', 'dim sm', 'end');
          const set = T => B.forEach(([b, t, f]) => { const m = f(T), w = m * 0.95; b.setAttribute('width', w.toFixed(1)); t.setAttribute('x', (126 + w).toFixed(1)); t.textContent = dn(m, 0) + ' g'; });
          slider(ctx, { label: 'Temperatur', min: 20, max: 100, step: 10, value: 20, fmt: v => v + ' °C', on: set }); set(20);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Hypothese ist widerlegt: Die Löslichkeit steigt nur wenig.', ok: 1 }, { t: 'Die Messung muss falsch sein, denn die Hypothese klingt richtig.', fb: 'Die Daten entscheiden, nicht die Erwartung.' }, { t: 'Die Hypothese ist bestätigt, denn 39 ist mehr als 36.', fb: 'Ein Zuwachs um weniger als ein Zehntel ist nicht „viel mehr“.' }],
          ok: 'Für Kochsalz stimmt die Hypothese nicht, für Kaliumnitrat schon. Eine Hypothese gilt nur für das, was geprüft wurde, und Erwartungen dürfen die Auswertung nicht verbiegen.' })
      },
      {
        id: 'b4', pts: 2, erst: 1,
        q: 'Kalkwasser soll zeigen, dass ausgeatmete Luft Kohlenstoffdioxid enthält. Wozu dient ein zweiter Ansatz, durch den nur Raumluft gepumpt wird?',
        how: 'Leite die Luft durch.',
        scene: ctx => { const s = XBILD(ctx, 'Zwei Reagenzgläser mit Kalkwasser im Ständer: durch das linke wird ausgeatmete Luft geblasen, durch das rechte mit einem Gummiball Raumluft gepumpt', 96, 344);
          const dyn = xg(s, ''); let an = false, tr = 0;
          const zeig = () => { dyn.innerHTML = XRGST(170, 2, 180) + XRG(170, 230, 160, 40, 0.6, XMIX('#eaf2ff', '#f4f4f4', tr), 0.35 + 0.55 * tr) + XRG(350, 230, 160, 40, 0.6, '#eaf2ff', 0.35)
            + `<path d="M170 140V380M350 140V380" stroke="#d6e6ff" stroke-opacity=".85" stroke-width="5"/><path d="M170 140Q170 128 140 128H70" fill="none" stroke="#c9a77a" stroke-width="8" stroke-linecap="round"/><rect x="46" y="120" width="30" height="16" rx="7" fill="#5058b0"/>`
            + `<path d="M350 140Q350 128 380 128H430" fill="none" stroke="#c9a77a" stroke-width="8" stroke-linecap="round"/><ellipse cx="466" cy="128" rx="34" ry="24" fill="#c0302a"/>`
            + (an && !REDUCED ? [0, 1, 2, 3, 4].map(i => `<circle cx="${i % 2 ? 167 : 173}" r="3" fill="none" stroke="#fff"><animate attributeName="cy" values="378;300" dur="${0.7 + i * 0.13}s" begin="${-i * 0.2}s" repeatCount="indefinite"/></circle><circle cx="${i % 2 ? 347 : 353}" r="3" fill="none" stroke="#fff"><animate attributeName="cy" values="378;300" dur="${0.7 + i * 0.13}s" begin="${-i * 0.15}s" repeatCount="indefinite"/></circle>`).join('') : '')
            + XL(20, 176, 'Mundstück', 56, 136, 'ausgeatmete Luft', 1) + XL(460, 186, 'Gummiball', 480, 150, 'pumpt Raumluft') + XL(214, 300, 'Kalkwasser', 186, 330) + XL(250, 216, 'Glasrohr', 345, 250, '', 1); };
          zeig();
          sbtn(ctx, 'Luft durchleiten', b => { b.disabled = true; an = true; zeig(); let t = 0; const o = ctx.add({ tick(dt) { t += dt; tr = Math.min(1, t / 2.5); zeig(); if (tr >= 1) { TICK.delete(o); an = false; zeig(); ctx.cap('Links wird das Kalkwasser trüb, rechts bleibt es klar.'); } } }); if (REDUCED) { tr = 1; an = false; zeig(); ctx.cap('Links wird das Kalkwasser trüb, rechts bleibt es klar.'); } }); return s; },
        ui: Task.mc({ opts: [{ t: 'Er zeigt, dass Raumluft allein keine Trübung ergibt.', ok: 1 }, { t: 'Er spart Kalkwasser.', fb: 'Er braucht sogar zusätzliches.' }, { t: 'Er misst, wie viel Sauerstoff in der Raumluft ist.', fb: 'Kalkwasser zeigt Kohlenstoffdioxid an, keinen Sauerstoff.' }],
          ok: 'Das ist eine negative Blindprobe. Eine positive Blindprobe prüft mit reinem Kohlenstoffdioxid, ob der Nachweis überhaupt anspricht. Erst beide zusammen machen das Ergebnis sicher.' })
      },
      {
        id: 'b9', pts: 2, erst: 1,
        q: 'Eine Werbung zeigt: „Unser Wasser B enthält viel weniger Natrium!“ Wie viel weniger ist es wirklich?',
        how: 'Lass die Achse bei null beginnen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Balkendiagramm Natrium in zwei Mineralwässern'), V = [['Wasser A', 20], ['Wasser B', 18]];
          const ax = sv('g', {}), bars = V.map(([n, v], i) => { const b = sv('rect', { x: 130 + i * 140, width: 80, fill: i ? '#4fd494' : '#7fb0ff', style: 'transition:y .8s,height .8s' }); s.append(b); tx(s, 170 + i * 140, 222, n, 'sm'); return [b, v]; }); s.append(ax);
          let zero = false; const draw = () => { const lo = zero ? 0 : 17, Y = v => 200 - (v - lo) / (21 - lo) * 170; ax.innerHTML = ''; ax.append(sv('line', { x1: 100, y1: 200, x2: 400, y2: 200, stroke: '#8f9cc0' }), sv('line', { x1: 100, y1: 200, x2: 100, y2: 20, stroke: '#8f9cc0' }));
            (zero ? [0, 5, 10, 15, 20] : [17, 18, 19, 20, 21]).forEach(v => { ax.append(sv('line', { x1: 96, y1: Y(v), x2: 100, y2: Y(v), stroke: '#8f9cc0' })); tx(ax, 92, Y(v) + 4, v, 'dim sm', 'end'); }); tx(ax, 104, 16, 'mg/L', 'dim sm', 'start');
            bars.forEach(([b, v]) => { b.setAttribute('y', Y(v).toFixed(1)); b.setAttribute('height', (200 - Y(v)).toFixed(1)); }); };
          sbtn(ctx, 'Achse ab null', b => { zero = !zero; b.textContent = zero ? 'Achse wie in der Werbung' : 'Achse ab null'; draw(); ctx.cap(zero ? '20 mg/L und 18 mg/L' : 'Die Achse beginnt bei 17.'); }); draw();
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'um ein Zehntel', ok: 1 }, { t: 'um zwei Drittel', fb: 'So wirkt es nur, weil die Achse bei 17 beginnt.' }, { t: 'um die Hälfte', fb: 'Lies die Werte ab: 20 mg/L und 18 mg/L.' }],
          ok: `${Z('2 mg/L von 20 mg/L = ein Zehntel')}. Eine abgeschnittene Achse lässt kleine Unterschiede riesig aussehen. Prüfe bei jedem Diagramm, wo die Achse beginnt.` })
      },
      {
        id: 'b10', pts: 2, erst: 1,
        q: 'Eine Gemeinde überlegt, im Winter statt Streusalz Splitt zu streuen. Welchen Bereich der Nachhaltigkeit betrifft jedes Argument?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Ökologisch heißt: die Umwelt betreffend, ökonomisch: die Kosten, sozial: die Menschen.</span>',
        how: 'Wechsle zwischen Streusalz und Splitt.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Winterstraße mit Baum am Rand, gestreut mit Salz oder Splitt'), r = RND(3);
          { const w = sv('g', {}); w.innerHTML = '<path d="M0 108q60 -34 130 -14q70 -36 150 -6q70 -26 140 6v30H0z" fill="#8fa3cc" opacity=".55"/><path d="M0 116q110 -14 220 -4t200 -4v26H0z" fill="#eef2fb"/><rect x="0" y="130" width="420" height="50" fill="#3a4a60"/><path d="M0 131h420M0 179h420" stroke="#d4dcf0" stroke-width="1.5" opacity=".6"/><path d="M8 155h420" stroke="#d4dcf0" stroke-width="2.6" stroke-dasharray="26 22" opacity=".75"/><path d="M0 182q50 -8 100 0t110 -1t100 0t110 0v29H0z" fill="#eef2fb"/>'
            + '<path d="M180 112V84l24 -18l24 18v28z" fill="#8a5a3a"/><path d="M174 87l30 -23l30 23l-5 3l-25 -18l-25 18z" fill="#eef2fb"/><rect x="190" y="90" width="11" height="11" fill="#ffd34d"/><rect x="207" y="90" width="11" height="11" fill="#ffd34d"/>'
            + '<path d="M69 114V60M69 84l-20 -18M69 76l20 -18" stroke="#6a4a2a" stroke-width="5" stroke-linecap="round"/>' + [...Array(34)].map((_, i) => `<circle cx="${(i * 73) % 420}" cy="${(i * 41) % 108}" r="${1 + i % 2 * 0.7}" fill="#fff" opacity=".7"/>`).join(''); s.append(w); }
          const tree = sv('g', {}); const crown = sv('path', { d: 'M69 14q-20 0 -22 16q-16 4 -12 20q4 14 20 12q14 10 28 0q18 2 20 -13q2 -15 -13 -19q-3 -16 -21 -16z', fill: '#4f9a5a', stroke: '#2f5a3a', 'stroke-width': 1.2, style: 'transition:fill 1s' }); tree.append(crown, sv('path', { d: 'M47 30q3 -16 22 -16t21 16q-10 -7 -20 -3q-12 -5 -23 3z', fill: '#eef2fb' })); s.append(tree);
          const dots = sv('g', {}); s.append(dots); const lab = tx(s, 300, 40, '', 'y');
          const set = salt => { dots.innerHTML = ''; for (let i = 0; i < 60; i++) dots.append(sv(salt ? 'circle' : 'rect', salt ? { cx: r() * 420, cy: 134 + r() * 42, r: 1.6, fill: '#eef2fb' } : { x: r() * 420, y: 134 + r() * 42, width: 4, height: 3, fill: '#a08060' })); crown.setAttribute('fill', salt ? '#9aa060' : '#4f9a5a'); lab.textContent = salt ? 'Streusalz' : 'Splitt'; ctx.cap(salt ? 'Salzwasser läuft in den Boden am Straßenrand.' : 'Der Splitt bleibt liegen, bis er weggekehrt wird.'); };
          let salt = true; sbtn(ctx, 'Wechseln', () => { salt = !salt; set(salt); }); set(true);
          return s;
        },
        ui: Task.classify({ cats: ['ökologisch', 'ökonomisch', 'sozial'],
          items: [{ t: 'Salz schädigt Straßenbäume und Böden.', a: 0 }, { t: 'Splitt muss im Frühjahr teuer zusammengekehrt werden.', a: 1 }, { t: 'Gehwege müssen für ältere Menschen sicher bleiben.', a: 2 }, { t: 'Durch Salz rosten Brücken, die Reparatur ist teuer.', a: 1 }, { t: 'Salz gelangt ins Grundwasser.', a: 0 }],
          ok: 'Nachhaltig ist eine Lösung, die Umwelt, Kosten und Menschen zugleich im Blick hat. Die Chemie liefert die Fakten, abwägen muss man selbst.' })
      }
    ]
  },
  {
    block: 0, title: 'Modelle', sub: 'C9 SG 1',
    steps: [
      /*@ein*/
      { id: 'c1e1', pts: 1, ein: 1, erst: 1,
        q: 'Autobauer testen kleine Modellautos im Windkanal. Wozu taugt so ein Modell?',
        how: 'Schalte den Wind ein.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Modellauto im Windkanal mit Luftströmung');
          s.append(sv('rect', { x: 10, y: 20, width: 400, height: 160, rx: 8, fill: '#0c0640', stroke: '#5058b0' }), sv('rect', { x: 11, y: 152, width: 398, height: 27, fill: '#2a3560' }));
          { const c = sv('g', {}); c.innerHTML = '<ellipse cx="216" cy="155" rx="92" ry="5" fill="#070b1a" opacity=".6"/><path d="M126 146q-6 -2 -6 -14q0 -16 22 -20l28 -5q22 -23 50 -23q38 0 58 23q26 2 34 11q6 9 2 24q-2 4 -8 4z" fill="#e8504a" stroke="#7a1f1c" stroke-width="1.4"/><path d="M176 107q18 -17 38 -17v17z" fill="#a8d8f0"/><path d="M220 90q30 0 46 17h-46z" fill="#a8d8f0"/><path d="M184 106l14 -13M230 106l12 -14" stroke="#fff" stroke-opacity=".7" stroke-width="3"/><path d="M217 108v34M122 128q80 -8 188 0" fill="none" stroke="#7a1f1c" stroke-opacity=".7"/><path d="M226 115h12" stroke="#ffd9d6" stroke-width="2.4" stroke-linecap="round"/><path d="M124 118q10 -4 12 0q-2 8 -14 8z" fill="#fff3c0"/><path d="M308 116l5 3v9h-6z" fill="#ff8a80"/>'
            + [158, 274].map(x => `<circle cx="${x}" cy="142" r="15" fill="#1b2030" stroke="#05070f" stroke-width="2"/><circle cx="${x}" cy="142" r="8.5" fill="#c8ccd6"/><path d="M${x} 134v16M${x - 8} 142h16M${x - 6} 136l12 12M${x + 6} 136l-12 12" stroke="#5a6278" stroke-width="1.6"/>`).join(''); s.append(c); }
          const L = [50, 72, 94, 116].map((y, i) => { const p = sv('path', { d: `M20 ${y}C100 ${y} 140 ${24 + i * 19} 214 ${24 + i * 19}S330 ${y} 400 ${y}`, fill: 'none', stroke: '#7fb0ff', 'stroke-width': 1.6, 'stroke-dasharray': '10 8', opacity: 0 }); s.append(p); return p; });
          let t = 0, on = false; ctx.add({ tick(dt) { if (!on) return; t += dt; L.forEach(p => p.setAttribute('stroke-dashoffset', (REDUCED ? 0 : -t * 60).toFixed(1))); } });
          sbtn(ctx, 'Wind an', b => { on = !on; L.forEach(p => p.setAttribute('opacity', on ? 0.9 : 0)); b.textContent = on ? 'Wind aus' : 'Wind an'; ctx.cap(on ? 'Die Luft strömt um die Form des Autos.' : ''); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Man kann daran die Form prüfen, nicht aber Motor oder Sitze.', ok: 1 }, { t: 'Es ist ein echtes Auto, nur kleiner, mit allen Teilen.', fb: 'Im Modell fehlen Motor, Sitze, Elektrik. Es zeigt nur die Form.' }, { t: 'Es nützt nichts, weil es nicht fährt.', fb: 'Für die Frage nach dem Luftwiderstand reicht die Form.' }],
          ok: 'Ein Modell vereinfacht: Es zeigt, worauf es bei einer Frage ankommt, und lässt anderes weg. Genauso arbeiten Teilchen- und Atommodelle.' })
      },
      /*@/ein*/
      {
        id: 'mo1', pts: 2, erst: { max: 1 },
        q: 'Vergrößert man einen Wassertropfen immer weiter, stößt man nach dem Teilchenmodell irgendwann auf einzelne Teilchen. Was sagt dieses Modell über Stoffe aus?',
        how: 'Vergrößere den Tropfen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Wassertropfen wird immer stärker vergrößert'), G = sv('g', {}); s.append(G); const lab = tx(s, 210, 192, '', 'sm');
          const set = k => { G.innerHTML = ''; if (k < 3) { const r = 30 + k * 30; G.append(sv('circle', { cx: 210, cy: 95, r, fill: '#7fb0ff', opacity: 0.5, stroke: '#cfe2ff' })); lab.textContent = ['Tropfen', '10-fach', '1000-fach'][k] + ': überall gleichmäßig'; }
            else { const r = RND(5); for (let i = 0; i < 26; i++) G.append(sv('circle', { cx: 80 + (i % 7) * 44 + r() * 8, cy: 40 + Math.floor(i / 7) * 40 + r() * 8, r: 13, fill: '#7fb0ff', stroke: '#cfe2ff' })); lab.textContent = 'stark vergrößert gedacht: einzelne Teilchen, dazwischen leerer Raum'; } };
          slider(ctx, { label: 'Vergrößerung', min: 0, max: 3, step: 1, value: 0, fmt: v => ['1-fach', '10-fach', '1000-fach', 'Teilchenebene'][v], on: v => { set(v); ctx.cap(v === 3 ? 'Kein Mikroskop zeigt das so: Es ist ein Modell.' : ''); } }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Stoffe bestehen aus Teilchen, dazwischen ist leerer Raum.', ok: 1 }, { t: 'Wasser ist durch und durch lückenlos.', fb: 'Schiebe den Regler ganz nach rechts.' }, { t: 'Die Teilchen sind winzige Wassertropfen und deshalb nass.', fb: 'Ein Teilchen hat nicht die Eigenschaften des Stoffes: Ein einzelnes Teilchen ist nicht nass.' }],
          ok: 'Das ist das Teilchenmodell. Es erklärt zum Beispiel, warum sich Stoffe mischen. Später kommen Modelle dazu, die zeigen, wie die Teilchen selbst gebaut sind.' })
      },
      {
        id: 'c1', pts: 2, erst: 1,
        q: 'Drei Modelle der Materie. Was sagt welches?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Schau genau hin: links gleiche Kügelchen, in der Mitte verschiedene Atomsorten, die zu Molekülen verbunden sind, rechts ein Kern mit umlaufenden Elektronen.</span>',
        scene: ctx => { const s = board(ctx, 420, 190, 'Teilchenmodell, Daltonsches Atommodell und Kern-Hülle-Modell, jeweils in Bewegung'); [[70, 'Teilchenmodell'], [210, 'Dalton'], [350, 'Kern-Hülle']].forEach(([x, n]) => { s.append(sv('rect', { x: x - 62, y: 14, width: 124, height: 124, rx: 10, fill: '#0c0640', stroke: '#5058b0' })); tx(s, x, 164, n, 'y'); });
          const P = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const e = sv('circle', { cx: 44 + c * 26, cy: 50 + r * 26, r: 11, fill: '#7fb0ff', stroke: '#0d1630' }); s.append(e); P.push([e, 44 + c * 26, 50 + r * 26, Math.random() * 6.3]); }
          const m1 = mol(s, 190, 52, 'H2O', 13), m2 = mol(s, 232, 100, 'CO2', 10);
          s.append(sv('circle', { cx: 350, cy: 76, r: 46, fill: 'none', stroke: '#8f9cc0', 'stroke-dasharray': '4 5' }), sv('circle', { cx: 350, cy: 76, r: 4, fill: '#ff8a80' })); const E = [0, 2.4].map(a => { const e = sv('circle', { r: 5, fill: '#7fb0ff' }); s.append(e); return [e, a]; });
          let t = 0; const draw = () => { P.forEach(([e, x, y, p]) => { e.setAttribute('cx', (x + 2.2 * Math.sin(t * 9 + p)).toFixed(1)); e.setAttribute('cy', (y + 2.2 * Math.cos(t * 7 + p)).toFixed(1)); });
            m1.setAttribute('transform', `rotate(${(t * 20).toFixed(1)} 190 52)`); m2.setAttribute('transform', `rotate(${(-t * 14).toFixed(1)} 232 100)`);
            E.forEach(([e, a]) => { e.setAttribute('cx', (350 + 46 * Math.cos(a + t * 1.6)).toFixed(1)); e.setAttribute('cy', (76 + 46 * Math.sin(a + t * 1.6)).toFixed(1)); }); };
          draw(); let run = !REDUCED; if (!REDUCED) ctx.add({ tick(dt) { if (run) { t += dt; draw(); } } });
          sbtn(ctx, 'Anhalten', b => { run = !run; b.textContent = run ? 'Anhalten' : 'Weiterlaufen'; }); return s; },
        ui: Task.match({
          pairs: [['Teilchenmodell', 'Stoffe bestehen aus kleinsten Teilchen, die sich ständig bewegen.'], ['Dalton', 'Jedes Element hat eigene Atome. Reaktionen verbinden sie neu.'], ['Kern-Hülle', 'Ein Atom hat einen winzigen Kern und eine Hülle aus Elektronen.']],
          ok: 'Jedes Modell erklärt manches und anderes nicht. Reicht es nicht mehr aus, wird es erweitert.' })
      },
      {
        id: 'c3', pts: 2, erst: 4,
        q: 'Empedokles und später Aristoteles lehrten: Alles besteht aus vier Elementen, Feuer, Wasser, Erde und Luft. Was sind die vier aus heutiger Sicht?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Heute heißt Element ein Stoff, der sich chemisch nicht weiter zerlegen lässt. Eine Verbindung lässt sich chemisch in Elemente zerlegen, ein Gemisch besteht aus mehreren Stoffen.</span>',
        how: 'Tippe auf ein Element: So beschrieb man es in der Antike.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Die vier Elemente der Antike als Quadrat: Feuer, Luft, Wasser, Erde'), C = [210, 115];
          s.append(sv('path', { d: 'M210 25L320 115L210 205L100 115z', fill: 'none', stroke: '#5058b0', 'stroke-width': 2 }));
          [['warm', 265, 60], ['feucht', 265, 170], ['kalt', 155, 170], ['trocken', 155, 60]].forEach(([n, x, y]) => tx(s, x, y, n, 'dim sm'));
          const E = [['Feuer', 210, 25, 'warm und trocken', g => g.append(sv('path', { d: flamePath(210, 40, 16, 34), fill: '#ffc52e' }))], ['Luft', 320, 115, 'warm und feucht', g => [0, 1, 2].forEach(i => g.append(sv('path', { d: `M300 ${106 + i * 9}q10 -6 20 0t20 0`, fill: 'none', stroke: '#cfe6ff', 'stroke-width': 2.4 })))],
            ['Wasser', 210, 205, 'kalt und feucht', g => g.append(sv('path', { d: 'M210 186q-14 18 -14 26a14 14 0 0 0 28 0q0 -8 -14 -26z', fill: '#7fb0ff' }))], ['Erde', 100, 115, 'kalt und trocken', g => g.append(sv('path', { d: 'M80 124q6 -20 20 -18q16 -6 22 18z', fill: '#8a6a40' }))]];
          E.forEach(([n, x, y, h, draw]) => { const g = sv('g', {}); g.append(sv('circle', { cx: x, cy: y, r: 30, fill: '#1b1070', stroke: '#8f9cc0' })); draw(g); s.append(g); const [lx, an] = x > 300 ? [x + 36, 'start'] : x < 120 ? [x - 36, 'end'] : [x + 36, 'start']; tx(s, lx, y + 5, n, 'y sm', an); tap(g, () => ctx.cap(`${n}: nach Aristoteles ${h}.`), n); });
          return s;
        },
        ui: Task.classify({ cats: ['Verbindung', 'Gemisch', 'kein Stoff'],
          items: [{ t: 'Wasser', a: 0, fb: 'Wasser lässt sich mit Strom in Wasserstoff und Sauerstoff zerlegen.' }, { t: 'Luft', a: 1, fb: 'Luft ist ein Gemisch aus Stickstoff, Sauerstoff und weiteren Gasen.' }, { t: 'Erde', a: 1 }, { t: 'Feuer', a: 2, fb: 'Feuer ist eine Erscheinung bei der Verbrennung: Licht und Wärme, kein eigener Stoff.' }],
          ok: 'Keines der vier ist ein Element im heutigen Sinn. Die Vier-Elemente-Lehre galt fast 2000 Jahre. Erst Versuche wie die Zerlegung von Wasser zeigten ihre Grenzen.' })
      },
      {
        id: 'c2', pts: 2, erst: { max: 1 },
        q: 'Stoffebene oder Teilchenebene?',
        scene: ctx => { const s = board(ctx, 420, 210, 'Links ein Glas Wasser, rechts die Wassermoleküle unter der Lupe; Temperatur einstellbar'); s.setAttribute('viewBox', '0 6 420 188'); beaker(s, 50, 50, 100, 120, '#7fb0ff', 0.7); tx(s, 100, 190, 'Stoff: Wasser', 'b');
          s.append(sv('circle', { cx: 300, cy: 104, r: 78, fill: '#0c0640', stroke: '#d4dcf0', 'stroke-width': 4 }), sv('line', { x1: 356, y1: 160, x2: 384, y2: 186, stroke: '#d4dcf0', 'stroke-width': 9, 'stroke-linecap': 'round' }));
          const M = [[272, 76], [326, 82], [290, 128], [344, 134], [250, 120]].map(([x, y], i) => [mol(s, x, y, 'H2O', 12), x, y, i * 1.7]); tx(s, 300, 22, 'Teilchen des Wassers', 'y sm');
          const B = sv('g', {}); s.append(B); let T = 20, t = 0;
          const draw = () => { const a = 1 + T / 12, w = 2 + T / 10; M.forEach(([g, x, y, p]) => g.setAttribute('transform', `translate(${(a * Math.sin(t * w + p)).toFixed(1)} ${(a * Math.cos(t * w * 0.8 + p)).toFixed(1)}) rotate(${(a * 6 * Math.sin(t * w * 0.6 + p)).toFixed(1)} ${x} ${y})`)); };
          ctx.add({ tick(dt) { t += dt; if (!REDUCED) draw(); if (T >= 100 && Math.random() < dt * 10) { const b = sv('circle', { cx: 62 + Math.random() * 76, cy: 166, r: 3, fill: 'none', stroke: '#eef2fb' }); B.append(b); } [...B.children].forEach(b => { const y = +b.getAttribute('cy') - 40 * dt; if (y < 90) b.remove(); else b.setAttribute('cy', y.toFixed(1)); }); } });
          slider(ctx, { label: 'Temperatur', min: 0, max: 100, step: 10, value: 20, fmt: v => v + ' °C', on: v => { T = v; ctx.cap(v >= 100 ? 'Das Wasser siedet.' : ''); } }); draw(); return s; },
        ui: Task.classify({ cats: ['Stoffebene', 'Teilchenebene'],
          items: [{ t: 'Wasser siedet bei 100 °C.', a: 0 }, { t: 'Je wärmer, desto schneller bewegen sich die Moleküle.', a: 1 }, { t: 'Eis ist hart und durchsichtig.', a: 0 }, { t: 'Ein Wasserteilchen ist aus drei kleineren Bausteinen zusammengesetzt.', a: 1 }],
          ok: 'Ein einzelnes Molekül hat keine Farbe, keine Härte und keinen Siedepunkt. Solche Eigenschaften hat nur der Stoff.' })
      },
      {
        id: 'c4', pts: 2, erst: 5,
        q: 'Was kann das Teilchenmodell erklären, was nicht?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Das Modell sagt nur: Teilchen sind kleine Kugeln, zwischen ihnen ist nichts, und sie bewegen sich.</span>',
        how: 'Prüfe jede Aussage am Modell.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Teilchenmodell in einem Zylinder'), x0 = 110, w = 200, r = RND(9), G = sv('g', {}), H = sv('g', {}); let P = [], top = 0, ziel = 0, M = '', zeit = 0;
          s.append(G, sv('path', { d: `M${x0} 14V200H${x0 + w}V14`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), H);
          const T = (x, y, c, v = 1) => { const e = sv('circle', { r: 7, fill: c, stroke: '#0d1630', cx: x, cy: y }); G.append(e); const a = r() * 6.28; P.push({ e, x, y, hx: x, hy: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v }); };
          const gitter = c => { for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) T(x0 + 38 + i * 16 + (j % 2) * 8, 192 - j * 14, c); };
          const neu = m => { M = m; zeit = 0; P = []; G.innerHTML = H.innerHTML = ''; top = ziel = 20;
            if (m === 'tinte') { for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) T(x0 + 22 + i * 31, 100 + j * 27, '#7fb0ff'); for (let i = 0; i < 10; i++) T(x0 + 64 + (i % 5) * 18, 64 + (i > 4 ? 17 : 0), '#ff7ad9'); }
            else if (m === 'gas' || m === 'start') { for (let i = 0; i < 14; i++) T(x0 + 20 + r() * (w - 40), 50 + r() * 130, '#7fb0ff'); if (m === 'gas') { H.append(sv('rect', { x: x0 + 2, width: w - 4, height: 12, fill: '#8f9cc0', y: 20 })); ziel = 116; } }
            else if (m === 'eis') gitter('#7fb0ff');
            else if (m === 'kupfer') gitter('#9aa6c4');
            else { for (let i = 0; i < 16; i++) T(x0 + 30 + (i * 53) % 140, 60 + (i * 37) % 125, '#7fb0ff'); [[x0 + 8, '−', '#7fb0ff'], [x0 + w - 18, '+', '#ff8a80']].forEach(([x, z, c]) => { H.append(sv('rect', { x, y: 4, width: 10, height: 176, fill: '#8a93a6' })); tx(H, x + (z === '+' ? 26 : -14), 20, z, 'big').style.fill = c; }); } };
          const step = dt => { zeit += dt; if (M === 'gas') { top += (ziel - top) * Math.min(1, dt * 2.4); H.firstChild.setAttribute('y', top); }
            const fest = M === 'kupfer' || (M === 'eis' && zeit < 1.2), v = M === 'tinte' ? 75 : M === 'eis' ? 60 : 55, o = M === 'gas' ? top + 20 : M === 'eis' ? 120 : M === 'tinte' ? 60 : 30, l = x0 + (M === 'strom' ? 26 : 9), re = x0 + w - (M === 'strom' ? 26 : 9);
            P.forEach(p => { if (fest) { p.e.setAttribute('cx', (p.hx + Math.sin(zeit * 22 + p.hy) * 1.2).toFixed(1)); p.e.setAttribute('cy', (p.hy + Math.cos(zeit * 19 + p.hx) * 1.2).toFixed(1)); return; }
              p.x += p.vx * v * dt; p.y += p.vy * v * dt; if (p.x < l || p.x > re) { p.vx *= -1; p.x = clamp(p.x, l, re); } if (p.y < o) { p.vy = Math.abs(p.vy); p.y = o; } if (p.y > 191) { p.vy = -Math.abs(p.vy); p.y = 191; } p.e.setAttribute('cx', p.x.toFixed(1)); p.e.setAttribute('cy', p.y.toFixed(1)); }); };
          const los = (n, m, c) => sbtn(ctx, n, () => { neu(m); ctx.cap(c); if (REDUCED) for (let i = 0; i < 120; i++) step(0.03); });
          neu('start'); step(0); if (!REDUCED) ctx.add({ tick: step });
          los('Tinte in Wasser geben', 'tinte', 'Die Teilchen bewegen sich ständig und mischen sich dabei von selbst.');
          los('Gas zusammendrücken', 'gas', 'Zwischen den Teilchen ist Platz, sie rücken zusammen.');
          los('Eis erwärmen', 'eis', 'Die Teilchen schwingen stärker, verlassen ihre Plätze und gleiten aneinander vorbei.');
          los('Kupfer betrachten', 'kupfer', 'Feste Plätze, dicht gepackt. Ob der Stoff rötlich, silbern oder gelb aussieht, sagt das Modell nicht.');
          los('Strom anlegen', 'strom', 'Kein Teilchen wird von einem Pol angezogen: Von Ladungen sagt das Modell nichts.');
          return s;
        },
        ui: Task.classify({ cats: ['erklärt das Teilchenmodell', 'erklärt es nicht'],
          items: [{ t: 'Tinte verteilt sich von selbst im Wasser.', a: 0 }, { t: 'Gase lassen sich zusammendrücken.', a: 0 }, { t: 'Eis schmilzt beim Erwärmen.', a: 0 }, { t: 'Kupfer ist rötlich.', a: 1, fb: 'Die Teilchen im Modell haben keine Farbe. Farbe ist eine Eigenschaft des Stoffs.' }, { t: 'Salzlösung leitet den Strom.', a: 1, fb: 'Dazu braucht es geladene Teilchen, also Ionen. Davon weiß das einfache Teilchenmodell nichts.' }],
          ok: 'Jedes Modell hat Grenzen. Wo das Teilchenmodell nicht weiterkommt, helfen Daltons Atommodell und das Kern-Hülle-Modell.' })
      },
      {
        id: 'c5', pts: 2, erst: 4,
        q: 'Was im Alltag einen Namen hat, heißt in der Chemie oft anders. Wie lautet der Fachname?',
        how: 'Tippe auf einen Gegenstand.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Salzstreuer, Sprudelflasche, rostiger Nagel, Spiritusflasche und Wasserkocher mit Kalkrand');
          const I = [['Salz', 'Salz aus dem Streuer: Es enthält die Elemente Natrium und Chlor.', (g, x) => g.append(sv('path', { d: `M${x - 16} 60h32l-4 70h-24z`, fill: '#eef2fb', stroke: '#8f9cc0' }), sv('rect', { x: x - 14, y: 50, width: 28, height: 12, rx: 4, fill: '#8f9cc0' }))],
            ['Kohlensäure', 'Die Bläschen im Sprudel: ein Gas aus Kohlenstoff und Sauerstoff.', (g, x) => { g.append(sv('path', { d: `M${x - 8} 40h16v16q12 8 12 24v50h-40v-50q0 -16 12 -24z`, fill: '#7fb0ff', opacity: 0.5, stroke: '#d4dcf0' })); for (let i = 0; i < 6; i++) g.append(sv('circle', { cx: x - 8 + (i * 7) % 18, cy: 120 - i * 9, r: 2, fill: 'none', stroke: '#eef2fb' })); }],
            ['Rost', 'Rost am alten Nagel: Eisen hat sich mit Sauerstoff verbunden.', (g, x) => g.append(sv('rect', { x: x - 4, y: 50, width: 8, height: 80, fill: '#a0522d' }), sv('rect', { x: x - 12, y: 46, width: 24, height: 6, rx: 2, fill: '#a0522d' }))],
            ['Spiritus', 'Brennspiritus: Er besteht vor allem aus einem Alkohol, dem Ethanol.', (g, x) => { g.append(sv('path', { d: `M${x - 8} 40h16v14q14 6 14 22v54h-44v-54q0 -16 14 -22z`, fill: '#cfe6ff', opacity: 0.4, stroke: '#d4dcf0' })); ghsIn(g, 'flamme', x, 100, 30); }],
            ['Kalk', 'Weißer Belag im Wasserkocher: Er enthält das Element Calcium, lateinisch calx heißt Kalk.', (g, x) => g.append(sv('path', { d: `M${x - 22} 60h44v70h-44z`, fill: '#5b6788', stroke: '#d4dcf0' }), sv('rect', { x: x - 20, y: 116, width: 40, height: 12, fill: '#eef2fb' }), sv('path', { d: `M${x + 22} 74q14 0 14 18t-14 18`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 3 }))]];
          I.forEach(([n, h, draw], i) => { const x = 46 + i * 82, g = sv('g', {}); g.append(sv('rect', { x: x - 38, y: 30, width: 76, height: 110, rx: 8, fill: 'transparent' })); draw(g, x); s.append(g); tx(s, x, 162, n, 'sm'); tap(g, () => ctx.cap(h), n); });
          return s;
        },
        ui: Task.match({
          pairs: [['Salz', 'Natriumchlorid'], ['Kohlensäure im Sprudel', 'Kohlenstoffdioxid'], ['Rost', 'Eisenoxid'], ['Spiritus', 'Ethanol'], ['Kalk', 'Calciumcarbonat']],
          ok: 'Der Fachname sagt genau, welcher Stoff gemeint ist. „Kohlensäure“ im Sprudel ist vor allem gelöstes Kohlenstoffdioxid.' })
      },
      {
        id: 'c6', pts: 2, erst: 1,
        q: 'Kohlenstoff verbrennt: Kohlenstoff + Sauerstoff → Kohlenstoffdioxid. Wie lautet die Gleichung in Formeln?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Kohlenstoff hat das Zeichen C, Sauerstoff das Zeichen O. Sauerstoff kommt als Molekül aus zwei O-Atomen vor; man schreibt O₂, die tiefgestellte Zahl zählt die Atome.</span>',
        how: 'Lass die Reaktion auf der Teilchenebene ablaufen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Kohlenstoffatom und ein Sauerstoffmolekül werden zu einem Kohlenstoffdioxidmolekül'), u = 15;
          const A = [['C', [70, 90], [210, 90]], ['O', [150, 90], [184, 90]], ['O', [176, 90], [236, 90]]].map(([e, a, b]) => ({ a, b, g: atom(s, 0, 0, u, e) }));
          const put = k => A.forEach(o => o.g.setAttribute('transform', `translate(${(o.a[0] + (o.b[0] - o.a[0]) * k).toFixed(1)} ${(o.a[1] + (o.b[1] - o.a[1]) * k).toFixed(1)})`)); put(0);
          tx(s, 70, 140, 'Kohlenstoff', 'dim sm'); tx(s, 163, 140, 'Sauerstoff', 'dim sm'); const res = tx(s, 330, 96, '', 'y');
          sbtn(ctx, 'Reaktion', b => { b.disabled = true; A.forEach((o, i) => { if (i) o.a = [o.a[0] + 100, o.a[1]]; }); const fin = () => { res.textContent = 'Kohlenstoffdioxid'; }; if (REDUCED) { put(1); fin(); return; } let k = 0; const o = ctx.add({ tick(dt) { k = Math.min(1, k + dt / 1.5); put((1 - Math.cos(Math.PI * k)) / 2); if (k === 1) { TICK.delete(o); fin(); } } }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: `C + ${CF('O2')} → ${CF('CO2')}`, ok: 1 }, { t: `C + O → ${CF('CO2')}`, fb: 'Sauerstoff kommt als Molekül aus zwei Atomen vor: O₂.' }, { t: `C + ${CF('O2')} → CO`, fb: 'Zähle die O-Atome links und rechts.' }],
          ok: 'Die Formelgleichung zeigt, was auf der Teilchenebene geschieht: Ein C-Atom und ein O₂-Molekül werden zu einem CO₂-Molekül.' })
      },
      {
        id: 'c7', pts: 2, erst: 3,
        q: 'Eis wird gleichmäßig erwärmt. Welches Diagramm passt zur Messtabelle?',
        how: 'Tippe auf ein Diagramm und lies die Beschreibung.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Messtabelle und drei Diagramme A, B und C'), T = [-10, 0, 0, 0, 10, 20];
          s.append(sv('rect', { x: 8, y: 10, width: 110, height: 196, rx: 8, fill: '#1b1070', stroke: '#5058b0' })); tx(s, 38, 30, 't/min', 'dim sm'); tx(s, 88, 30, 'T/°C', 'dim sm');
          T.forEach((v, i) => { tx(s, 38, 56 + i * 25, i, 'sm'); tx(s, 88, 56 + i * 25, MI(v), 'sm'); });
          const D = { A: [-10, -4, 2, 8, 14, 20], B: T, C: [-10, 10, 10, 10, 15, 20] };
          const big = sv('g', {}); s.append(big);
          Object.entries(D).forEach(([L, v], i) => { const g = sv('g', {}), x0 = 136 + i * 94, y0 = 30, w = 84, h = 80, Y = t => y0 + h - (t + 10) / 30 * h; g.append(sv('rect', { x: x0 - 4, y: y0 - 8, width: w + 8, height: h + 30, rx: 6, fill: '#0c0640', stroke: '#5058b0' }), sv('path', { d: `M${x0} ${y0}V${y0 + h}H${x0 + w}`, fill: 'none', stroke: '#8f9cc0' }), sv('line', { x1: x0, x2: x0 + w, y1: Y(0), y2: Y(0), stroke: '#5058b0', 'stroke-dasharray': '2 3' }), sv('path', { d: v.map((t, k) => (k ? 'L' : 'M') + (x0 + k * w / 5).toFixed(1) + ' ' + Y(t).toFixed(1)).join(''), fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4 })); tx(g, x0 + w / 2, y0 + h + 18, L, 'y'); s.append(g);
            tap(g, () => { s.querySelectorAll('rect[height="110"]').forEach(r0 => r0.setAttribute('stroke', '#5058b0')); g.firstChild.setAttribute('stroke', '#ffc52e'); ctx.cap(`Diagramm ${L}: bei 0 °C ${L === 'B' ? 'bleibt die Kurve 2 Minuten waagrecht' : L === 'C' ? 'steigt sie weiter, waagrecht wird sie erst bei 10 °C' : 'steigt sie gleichmäßig weiter'}.`); }, 'Diagramm ' + L); });
          tx(s, 280, 160, 'waagrechte Linie: 0 °C', 'dim sm');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'B', ok: 1 }, { t: 'A', fb: 'In der Tabelle bleibt die Temperatur drei Messungen lang bei 0 °C.' }, { t: 'C', fb: 'Prüfe, bei welcher Temperatur die Kurve waagrecht ist.' }],
          ok: 'Während das Eis schmilzt, bleibt die Temperatur bei 0 °C. Im Diagramm sieht man das als waagrechtes Stück, in der Tabelle als gleiche Zahlen.' })
      }
    ]
  },
  {
    block: 1, title: 'Stoffe erkennen', sub: 'C9 SG 2',
    steps: [
      /*@ein*/
      { id: 'd1e1', pts: 1, ein: 1, erst: 1,
        q: 'Ein Stein wird in den Messzylinder getaucht. Wie groß ist sein Volumen? 1 mL entspricht 1 cm³.',
        how: 'Tauche den Stein ein und lies den Wasserstand vorher und nachher ab.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Messzylinder mit 40 Milliliter Wasser, ein Stein wird eingetaucht'), x = 200, top = 30, h = 190, ml = v => top + h - 10 - v * 2;
          const water = sv('rect', { x: x + 2, y: ml(40), width: 76, height: top + h - ml(40) - 2, fill: '#7fb0ff', opacity: 0.55, style: 'transition:y .9s,height .9s' }); s.append(water);
          for (let v = 0; v <= 80; v += 5) { s.append(sv('line', { x1: x + 80, y1: ml(v), x2: x + (v % 10 ? 87 : 92), y2: ml(v), stroke: '#8f9cc0', 'stroke-width': 1.4 })); if (!(v % 10)) tx(s, x + 98, ml(v) + 4, v, 'dim sm', 'start'); }
          tx(s, x + 124, ml(80) + 4, 'mL', 'dim sm', 'start');
          s.append(sv('path', { d: `M${x} ${top}V${top + h}H${x + 80}V${top}`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.2 }));
          const stone = sv('path', { d: `M${x + 24} ${top - 4}l10 -8 14 1 9 9 -3 13 -14 6 -13 -4z`, fill: '#9aa6c4', stroke: '#0d1630', 'stroke-width': 1.4, style: 'transition:transform 1s' }); s.append(stone);
          const mark = sv('path', { d: `M${x - 14} ${ml(40)}l-8 -5v10z`, fill: '#ffc52e', style: 'transition:transform .9s' }); s.append(mark);
          qbox(ctx, s, 16, 96, 150, 'Volumen des Steins', 'V = ?', 'V = 15 cm³');
          sbtn(ctx, 'Stein eintauchen', b => { b.disabled = true; stone.style.transform = `translateY(${top + h - 34 - top}px)`; water.setAttribute('y', ml(55)); water.setAttribute('height', top + h - ml(55) - 2); mark.style.transform = `translateY(${ml(55) - ml(40)}px)`; ctx.cap('Lies den neuen Wasserstand an der Skala ab.'); });
          return s;
        },
        done: REV,
        ui: Task.num({ sym: '<i>V</i>', post: 'cm³', v: 15, tol: 0.1, nopm: true, diag: v => v === 55 ? '55 mL ist der Wasserstand mit Stein. Der Stein allein verdrängt nur den Zuwachs.' : v === 40 ? 'Das ist das Wasser ohne Stein.' : v === 95 ? 'Die beiden Wasserstände werden voneinander abgezogen.' : null,
          ok: `Der Stein verdrängt so viel Wasser, wie er Platz braucht: ${Z('55 mL − 40 mL = 15 mL = 15 cm³')}.` })
      },
      { id: 'd1e2', pts: 1, ein: 1, erst: 2,
        q: 'Ein Holzklotz hat 40 cm³ und wiegt 24 g. Wie viel wiegt 1 cm³ davon?',
        how: 'Zersäge den Klotz in Würfel und lege einen davon auf die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Holzklotz aus 40 kleinen Würfeln, einer wird auf eine Waage gelegt'), c = 17, x0 = 30, y0 = 64, cells = [];
          tx(s, x0 + 4 * c, y0 - 14, '40 cm³ · 24 g', 'y');
          for (let r = 0; r < 5; r++) for (let k = 0; k < 8; k++) { const e = sv('rect', { x: x0 + k * c, y: y0 + r * c, width: c, height: c, fill: '#d9a86c', stroke: '#8a5a2c', 'stroke-width': 0.8, style: 'transition:transform .7s' }); s.append(e); cells.push([e, k, r]); }
          s.append(sv('rect', { x: 300, y: 150, width: 92, height: 14, rx: 3, fill: '#8f9cc0' }), sv('rect', { x: 296, y: 164, width: 100, height: 40, rx: 6, fill: '#1b1070', stroke: '#5058b0' }), sv('line', { x1: 346, y1: 146, x2: 346, y2: 150, stroke: '#8f9cc0', 'stroke-width': 3 }));
          const disp = tx(s, 346, 190, '0 g', 'g'); tx(s, 346, 222, 'Waage', 'dim sm');
          let b2 = null;
          sbtn(ctx, 'Zersägen', b => { b.disabled = true; b2.disabled = false; cells.forEach(([e, k, r]) => { e.style.transform = `translate(${k * 4}px,${r * 4}px)`; }); ctx.cap('Aus dem Klotz werden 40 gleiche Würfel.'); });
          b2 = sbtn(ctx, 'Einen Würfel wiegen', b => { b.disabled = true; const [e] = cells[7]; e.style.transform = `translate(${346 - c / 2 - (x0 + 7 * c)}px,${150 - c - y0}px)`; ctx.later(() => { disp.textContent = '? g'; disp.setAttribute('class', 't y'); }, 750); ctx.cap('Ein Würfel hat 1 cm³.'); });
          b2.disabled = true;
          ctx.reveal = () => { disp.textContent = '0,6 g'; disp.setAttribute('class', 't y'); };
          return s;
        },
        done: REV,
        ui: Task.num({ sym: '<i>m</i>', post: 'g', v: 0.6, tol: 0.01, nopm: true, diag: v => Math.abs(v - 40 / 24) < 0.02 ? 'Die Masse wird auf die Würfel verteilt: 24 g geteilt durch 40.' : v === 6 ? 'Prüfe das Komma: 40 Würfel zu je 6 g wären 240 g.' : null,
          ok: `${Z(`${FR('24 g', '40')} = 0,6 g`)}. Die Masse je Kubikzentimeter heißt Dichte, hier 0,6 g/cm³.` })
      },
      /*@/ein*/
      {
        id: 'd1', pts: 2, erst: 1,
        q: `Der Metallwürfel wiegt 54 g. Tauche ihn ein und bestimme seine Dichte ρ (rho): ${FR('Masse', 'Volumen')}, kurz ρ = ${FR('<i>m</i>', '<i>V</i>')}.`,
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Messzylinder mit Wasser, ein Metallwürfel wird eingetaucht'), x = 170, top = 30, h = 190, ml = v => top + h - 10 - (v - 0) * 2;
          const water = sv('rect', { x: x + 2, y: ml(50), width: 76, height: top + h - ml(50) - 2, fill: '#7fb0ff', opacity: 0.55, style: 'transition:y .9s,height .9s' }); s.append(water);
          for (let v = 0; v <= 80; v += 10) { s.append(sv('line', { x1: x + 80, y1: ml(v), x2: x + 92, y2: ml(v), stroke: '#8f9cc0', 'stroke-width': 1.4 })); tx(s, x + 98, ml(v) + 4, v, 'dim sm', 'start'); }
          tx(s, x + 124, ml(80) + 4, 'mL', 'dim sm', 'start');
          s.append(sv('path', { d: `M${x} ${top}V${top + h}H${x + 80}V${top}`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.2 }));
          const cube = sv('rect', { x: x + 26, y: top - 6, width: 28, height: 28, rx: 3, fill: '#b8c4da', stroke: '#0d1630', style: 'transition:transform .9s' }); s.append(cube); tx(s, 90, 60, 'Masse: 54 g', 'y');
          sbtn(ctx, 'Würfel eintauchen', b => { b.disabled = true; cube.style.transform = `translateY(${top + h - 40 - top}px)`; water.setAttribute('y', ml(70)); water.setAttribute('height', top + h - ml(70) - 2); ctx.cap('Der Wasserstand steigt von 50 mL auf 70 mL.'); });
          return s;
        },
        ui: Task.num({ sym: 'ρ', post: 'g/cm³', v: 2.7, tol: 0.02, diag: v => Math.abs(v - 54 / 70) < 0.02 ? 'Gesucht ist nur das Volumen des Würfels: 70 mL − 50 mL.' : Math.abs(v - 54 / 50) < 0.02 ? '50 mL ist das Wasser, nicht der Würfel.' : Math.abs(v - 20 / 54) < 0.02 ? 'Dichte ist Masse durch Volumen, nicht umgekehrt.' : null,
          ok: `Der Würfel verdrängt 20 mL, und 1 mL ist 1 cm³: ${Z(`ρ = ${FR('54 g', '20 cm³')} = 2,7 g/cm³`)}.` })
      },
      {
        id: 'd2', pts: 2, erst: 4,
        q: 'Die Dichte ist eine Kenneigenschaft. Aus welchem Metall ist der Würfel?',
        how: 'Tippe auf einen Balken: Wie schwer wäre ein Würfel mit 20 cm³ aus diesem Metall?',
        scene: ctx => { const s = board(ctx, 420, 210, 'Dichten von Aluminium, Eisen, Kupfer und Gold als Balken'), bars = [];
          [['Aluminium', 2.7], ['Eisen', 7.9], ['Kupfer', 8.9], ['Gold', 19.3]].forEach(([n, d], i) => { const y = 22 + i * 44; tx(s, 92, y + 20, n, '', 'end'); const r = sv('rect', { x: 102, y, width: d * 11, height: 28, rx: 5, fill: ['#b8c4da', '#9aa6c4', '#dc8f50', '#ffc52e'][i], style: 'transition:opacity .3s' }); s.append(r); bars.push(r); tx(s, 108 + d * 11, y + 20, dn(d, 1) + ' g/cm³', 'dim sm', 'start');
            tap(r, () => { bars.forEach(b => b.setAttribute('opacity', b === r ? 1 : 0.35)); ctx.cap(`20 cm³ ${n} wiegen ${dn(d * 20, 0)} g.`); }, n); });
          return s; },
        ui: Task.mc({ opts: [{ t: 'Aluminium', ok: 1 }, { t: 'Eisen', fb: 'Eisen ist fast dreimal so dicht.' }, { t: 'Gold', fb: 'Ein Goldwürfel dieser Größe wöge 386 g.' }],
          ok: 'Aluminium hat 2,7 g/cm³. Ob ein Stoff groß oder klein ist, ändert seine Dichte nicht.' })
      },
      {
        id: 'd5', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Eisen hat die Dichte 7,9 g/cm³. Wie schwer ist ein Eisenklotz mit 10 cm³?',
        how: 'Lege Würfel mit je 1 cm³ auf die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Eisenwürfel mit je einem Kubikzentimeter, daneben eine Waage'), c = 22;
          s.append(sv('rect', { x: 170, y: 150, width: 200, height: 12, rx: 3, fill: '#8f9cc0' }), sv('rect', { x: 160, y: 162, width: 220, height: 42, rx: 6, fill: '#1b1070', stroke: '#5058b0' }));
          const disp = tx(s, 270, 190, '0 g', 'g'); tx(s, 74, 140, 'je 1 cm³ Eisen', 'dim sm');
          const cs = [...Array(5)].map(() => { const e = sv('rect', { x: 0, y: 0, width: c, height: c, rx: 2, fill: '#9aa6c4', stroke: '#0d1630', 'stroke-width': 1.2, style: 'transition:transform .5s' }); s.append(e); return e; });
          const put = n => { cs.forEach((e, i) => { const on = i < n; e.style.transform = `translate(${on ? 200 + i * 28 : 14 + i * 24}px,${on ? 128 : 100}px)`; }); disp.textContent = dn(7.9 * n, 1) + ' g'; };
          slider(ctx, { label: 'Würfel auf der Waage', min: 0, max: 5, step: 1, value: 0, fmt: v => v + ' cm³', on: put }); put(0);
          return s;
        },
        ui: Task.num({ sym: '<i>m</i>', post: 'g', v: 79, tol: 0.5, nopm: true, diag: v => Math.abs(v - 39.5) < 0.1 ? 'Das sind erst 5 cm³. Der Klotz hat doppelt so viel.' : Math.abs(v - 7.9) < 0.05 ? 'Das ist ein einziger Würfel.' : Math.abs(v - 10 / 7.9) < 0.05 ? 'Jeder Kubikzentimeter wiegt 7,9 g. Die Masse wächst mit dem Volumen.' : null,
          ok: `${Z('m = ρ · V = 7,9 g/cm³ · 10 cm³ = 79 g')}.` })
      },
      {
        id: 'd6', pts: 2, erst: 5,
        q: 'Wasser hat die Dichte 1,0 g/cm³. Was schwimmt, was sinkt?',
        how: 'Tippe auf einen Stoff: Seine Dichte erscheint auf der Skala neben der von Wasser.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Dichteskala von 0 bis 3 Gramm pro Kubikzentimeter mit der Marke für Wasser'), X = d => 40 + d * 113.3, yR = 140;
          s.append(sv('line', { x1: X(0), y1: yR, x2: X(3), y2: yR, stroke: '#8f9cc0', 'stroke-width': 2 }));
          for (let d = 0; d <= 3; d += 0.5) { s.append(sv('line', { x1: X(d), y1: yR - (d % 1 ? 4 : 7), x2: X(d), y2: yR + (d % 1 ? 4 : 7), stroke: '#8f9cc0', 'stroke-width': 1.4 })); if (!(d % 1)) tx(s, X(d), yR - 12, dn(d, 1), 'dim sm'); }
          tx(s, X(3) + 4, yR - 26, 'g/cm³', 'dim sm', 'end');
          s.append(sv('rect', { x: X(1) - 2, y: yR - 34, width: 4, height: 42, rx: 2, fill: '#7fb0ff' })); tx(s, X(1), yR - 40, 'Wasser 1,0', 'b sm');
          [['Kork', 0.2], ['Holz', 0.6], ['Eis', 0.9], ['Glas', 2.5], ['Aluminium', 2.7]].forEach(([n, d], i) => {
            const g = sv('g', {}); g.append(sv('rect', { x: 8 + i * 82, y: 16, width: 76, height: 30, rx: 7, fill: '#1b1070', stroke: '#5058b0' })); tx(g, 46 + i * 82, 36, n, 'sm'); s.append(g);
            const m = sv('g', { opacity: 0, style: 'transition:opacity .4s' }), row = i % 2;
            m.append(sv('path', { d: `M${X(d)} ${yR + 4}l-6 10h12z`, fill: '#ffc52e' })); tx(m, X(d), yR + 30 + row * 18, `${n} ${dn(d, 1)}`, 'y sm'); s.append(m);
            tap(g, () => { m.setAttribute('opacity', 1); g.firstChild.setAttribute('stroke', '#ffc52e'); }, n);
          });
          return s;
        },
        ui: Task.classify({ cats: ['schwimmt', 'sinkt'],
          items: [{ t: 'Kork', a: 0 }, { t: 'Holz', a: 0 }, { t: 'Eis', a: 0, fb: 'Eis hat 0,9 g/cm³, etwas weniger als Wasser.' }, { t: 'Glas', a: 1 }, { t: 'Aluminium', a: 1 }],
          ok: 'Was eine kleinere Dichte hat als Wasser, schwimmt. Deshalb treibt Eis auf dem See, und ein Eisberg ragt nur ein kleines Stück heraus.' })
      },
      {
        id: 'd7', pts: 2, erst: 1,
        q: 'Archimedes soll für König Hieron geprüft haben, ob eine Krone aus reinem Gold ist. Die Krone wiegt 965 g, Gold hat 19,3 g/cm³. Wie viel Wasser müsste reines Gold verdrängen?',
        how: 'Tauche die Krone ein und vergleiche danach mit deiner Rechnung.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Messzylinder mit 100 Milliliter Wasser, eine Krone wird eingetaucht'), x = 200, w = 110, top = 24, h = 200, ml = v => top + h - 10 - v * 0.85;
          const water = sv('rect', { x: x + 2, y: ml(100), width: w - 4, height: top + h - ml(100) - 2, fill: '#7fb0ff', opacity: 0.55, style: 'transition:y .9s,height .9s' }); s.append(water);
          for (let v = 0; v <= 200; v += 20) { s.append(sv('line', { x1: x + w, y1: ml(v), x2: x + w + (v % 40 ? 7 : 12), y2: ml(v), stroke: '#8f9cc0', 'stroke-width': 1.4 })); if (!(v % 40)) tx(s, x + w + 16, ml(v) + 4, v, 'dim sm', 'start'); }
          tx(s, x + w + 50, ml(200) + 4, 'mL', 'dim sm', 'start');
          s.append(sv('path', { d: `M${x} ${top}V${top + h}H${x + w}V${top}`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.2 }));
          const crown = sv('g', { style: 'transition:transform 1s' }), cx = x + w / 2, cy = 10;
          crown.append(sv('path', { d: `M${cx - 32} ${cy + 30}h64v-28l-12 14-10-20-10 20-10-20-10 20-12-14z`, fill: '#ffc52e', stroke: '#8a6a1c', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }));
          [-20, 0, 20].forEach(d => crown.append(sv('circle', { cx: cx + d, cy: cy + 22, r: 3, fill: d ? '#ff7a7a' : '#7fb0ff' })));
          s.append(crown);
          const mark = sv('path', { d: `M${x - 14} ${ml(100)}l-8 -5v10z`, fill: '#ffc52e', style: 'transition:transform .9s' }); s.append(mark);
          tx(s, 90, 40, 'Krone: 965 g', 'y');
          qbox(ctx, s, 16, 96, 150, 'reines Gold', 'V = ?', 'V = 50 cm³');
          sbtn(ctx, 'Krone eintauchen', b => { b.disabled = true; crown.style.transform = `translateY(${top + h - 46 - cy}px)`; water.setAttribute('y', ml(160)); water.setAttribute('height', top + h - ml(160) - 2); mark.style.transform = `translateY(${ml(160) - ml(100)}px)`; ctx.cap('Der Wasserstand steigt von 100 mL auf 160 mL.'); });
          return s;
        },
        done: REV,
        ui: Task.num({ sym: '<i>V</i>', post: 'cm³', v: 50, tol: 0.5, nopm: true, diag: v => v === 60 ? 'So viel verdrängt die Krone wirklich. Gefragt ist, wie viel reines Gold verdrängen würde.' : v === 160 ? 'Das ist der Wasserstand mit Krone.' : Math.abs(v - 19.3 / 965) < 0.01 || Math.abs(v - 965 * 19.3) < 1 ? 'Volumen ist Masse geteilt durch Dichte.' : null,
          ok: `${Z(`V = ${FR('m', 'ρ')} = ${FR('965 g', '19,3 g/cm³')} = 50 cm³`)}. Die Krone verdrängt aber 60 cm³. Sie enthält also ein Metall mit kleinerer Dichte, etwa Silber.` })
      },
      {
        id: 'd4', pts: 2, erst: 3,
        q: 'Was beschreibt den Stoff Eisen, was nur die Stoffportion?',
        how: 'Tippe auf die drei Eisenstücke und vergleiche.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Ein Eisennagel, ein Eisenwürfel und ein Haufen Eisenpulver');
          const nail = sv('g', {}); nail.append(sv('rect', { x: 24, y: 76, width: 100, height: 8, rx: 2, fill: '#9aa6c4', stroke: '#0d1630' }), sv('rect', { x: 18, y: 68, width: 8, height: 24, rx: 2, fill: '#9aa6c4', stroke: '#0d1630' }), sv('path', { d: 'M124 76l14 4-14 4z', fill: '#9aa6c4', stroke: '#0d1630' }));
          const cube = sv('g', {}); cube.append(sv('rect', { x: 180, y: 46, width: 56, height: 56, rx: 3, fill: '#9aa6c4', stroke: '#0d1630', 'stroke-width': 1.4 }));
          const pile = sv('g', {}); pile.append(sv('path', { d: 'M290 104q50 -70 100 0z', fill: '#5b6788', stroke: '#0d1630' }));
          const r = RND(5); for (let i = 0; i < 40; i++) pile.append(sv('circle', { cx: 302 + r() * 76, cy: 100 - r() * 26 * (1 - Math.abs(r() - 0.5)), r: 1.2, fill: '#b8c4da' }));
          [[nail, 74, 'Nagel', '7,9 g', '1 cm³'], [cube, 208, 'Würfel', '79 g', '10 cm³'], [pile, 340, 'Pulver', '158 g', '20 cm³']].forEach(([g, x, n, m, V]) => {
            s.append(g); tx(s, x, 128, n, 'dim sm'); const lines = [`m = ${m}`, `V = ${V}`, 'ρ = 7,9 g/cm³', 'schmilzt bei 1538 °C'].map((t, i) => { const e = tx(s, x, 156 + i * 18, t, i > 1 ? 'y sm' : 'sm'); e.setAttribute('opacity', 0); return e; });
            tap(g, () => { lines.forEach(e => e.setAttribute('opacity', 1)); ctx.cap(`${n} aus Eisen`); }, n);
          });
          return s;
        },
        ui: Task.classify({ cats: ['beschreibt den Stoff', 'beschreibt die Stoffportion'],
          items: [{ t: 'Dichte 7,9 g/cm³', a: 0 }, { t: 'Masse 158 g', a: 1 }, { t: 'Schmelztemperatur 1538 °C', a: 0 }, { t: 'Volumen 20 cm³', a: 1 }, { t: 'wird vom Magneten angezogen', a: 0 }],
          ok: 'Masse und Volumen hängen davon ab, wie viel man nimmt: Sie beschreiben die Stoffportion. Dichte und Schmelztemperatur sind Kenneigenschaften. An ihren Messwerten erkennt man einen Reinstoff.' })
      },
      /*@ein*/
      { id: 'd3e1', pts: 1, ein: 1, erst: { max: 1 },
        q: 'Wasser wird erhitzt, bis es kräftig siedet. Was zeigt das Thermometer, solange es siedet?',
        how: 'Heize mit dem Regler und beobachte das Thermometer.',
        scene: ctx => {
          const s = XBILD(ctx, 'Becherglas mit Wasser auf einer Heizplatte, ein Thermometer am Stativ taucht ins Wasser', 90, 350);
          const dyn = xg(s, ''), bub = [...Array(9)].map((_, i) => { const e = sv('circle', { cx: 96 + (i * 37) % 120, cy: 326, r: 3 + (i % 3), fill: 'none', stroke: '#eef2fb', 'stroke-width': 1.4, opacity: 0 }); s.append(e); return e; });
          const steam = [0, 1, 2].map(i => { const e = sv('path', { d: `M${110 + i * 40} 196c-8 -10 8 -18 0 -28c-8 -10 8 -18 0 -28`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0 }); s.append(e); return e; });
          xg(s, XL(330, 400 - 8, 'Heizplatte', 250, 372) + XL(330, 250, 'Becherglas 250 mL', 226, 280, '200 mL Wasser') + XL(330, 160, 'Thermometer', 178, 170, 'Messbereich 0 bis 110 °C'));
          const rd = tx(s, 470, 120, '20 °C', 'y big', 'end');
          let t = 0, ph = 0;
          const set = v => { t = v; const T = Math.min(100, 20 + 16 * t); dyn.innerHTML = XSTATIV(40, 110) + XMUFFE(40, 140, 160) + XKLEMME(170, 140, 10) + XHEIZ(60, 330, 200, t > 0) + XBECHER(84, 214, 152, 116, 0.72, '#7fb0ff') + XTHERMO(170, 120, 318, 0, 110, T);
            rd.textContent = dn(T, 0) + ' °C'; steam.forEach(e => e.setAttribute('opacity', T >= 100 ? 0.7 : T > 70 ? 0.25 : 0)); if (REDUCED) bub.forEach(e => e.setAttribute('opacity', T >= 100 ? 1 : 0)); };
          ctx.add({ tick(dt) { if (REDUCED) return; ph += dt; const boil = 20 + 16 * t >= 100; bub.forEach((e, i) => { const k = (ph * 0.9 + i * 0.37) % 1; e.setAttribute('cy', (326 - k * 70).toFixed(1)); e.setAttribute('opacity', boil ? (1 - k).toFixed(2) : 0); }); } });
          slider(ctx, { label: 'Heizdauer', min: 0, max: 10, step: 0.25, value: 0, fmt: v => dn(v, 2) + ' min', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es bleibt bei 100 °C stehen.', ok: 1 }, { t: 'Es steigt weiter, solange geheizt wird.', fb: 'Schiebe den Regler bis zum Ende und beobachte das Thermometer, während das Wasser siedet.' }, { t: 'Es fällt, weil Dampf entweicht.', fb: 'Beobachte das Thermometer noch einmal, während das Wasser siedet.' }],
          ok: 'Solange Wasser siedet, steigt die Temperatur nicht: Die Wärme wird zum Verdampfen gebraucht. Jeder Reinstoff hat seine eigene Siedetemperatur.' })
      },
      /*@/ein*/
      {
        id: 'd3', pts: 2, erst: { max: 1 },
        q: 'Eine farblose Flüssigkeit wird erhitzt. Welcher Stoff ist es?',
        how: 'Schiebe den Regler und beobachte die Temperatur.',
        scene: ctx => { const s = board(ctx, 420, 230, 'Temperaturverlauf beim Erhitzen: die Kurve bleibt bei 78 Grad waagrecht'), X = t => 50 + t * 26, Y = T => 196 - T * 1.6;
          s.append(sv('path', { class: 'ax', d: `M50 196V30M50 196H300` })); tx(s, 58, 30, '°C', 'dim sm', 'start'); tx(s, 300, 214, 'Zeit', 'dim sm', 'end');
          [20, 50, 78, 100].forEach(T => { s.append(sv('line', { x1: 46, y1: Y(T), x2: 54, y2: Y(T), stroke: '#8f9cc0' })); tx(s, 42, Y(T) + 4, T, T === 78 ? 'y sm' : 'dim sm', 'end'); });
          const T = t => t <= 3 ? 20 + t * 58 / 3 : t <= 7 ? 78 : 78 + (t - 7) * 7, P = t => `M${X(0)} ${Y(20)}` + [3, 7, 9].filter(k => k < t).map(k => `L${X(k)} ${Y(T(k))}`).join('') + `L${X(t)} ${Y(T(t))}`;
          const cv = sv('path', { class: 'cv', d: P(0) }), dot = sv('circle', { r: 6, fill: '#ffc52e' }), rd = tx(s, 0, 0, '', 'y sm', 'start');
          s.append(sv('line', { x1: 50, y1: Y(78), x2: X(3), y2: Y(78), stroke: '#ffc52e', 'stroke-dasharray': '4 4', opacity: 0.6 }), cv, dot);
          const bub = [0, 1, 2].map(i => { const c = sv('circle', { cx: 0, cy: 0, r: 3, fill: 'none', stroke: '#c39bff', 'stroke-width': 1.4, opacity: 0 }); s.append(c); return c; });
          const set = t => { cv.setAttribute('d', P(t)); dot.setAttribute('cx', X(t)); dot.setAttribute('cy', Y(T(t))); rd.setAttribute('x', X(t) + (t > 6 ? -10 : 10)); rd.setAttribute('text-anchor', t > 6 ? 'end' : 'start'); rd.setAttribute('y', Y(T(t)) - 12); rd.textContent = dn(T(t), 0) + ' °C'; const sied = t > 3 && t <= 7; bub.forEach((c, i) => { c.setAttribute('cx', X(t) - 8 + i * 8); c.setAttribute('cy', Y(T(t)) - 22 - i * 7); c.setAttribute('opacity', sied ? 0.9 : 0); }); ctx.cap(sied ? 'Die Flüssigkeit siedet. Die Temperatur bleibt stehen.' : t > 7 ? 'Alles ist verdampft. Jetzt wird der Dampf heißer.' : ''); };
          slider(ctx, { label: 'Heizdauer', min: 0, max: 9, step: 0.25, value: 0, fmt: v => dn(v, 2) + ' min', on: set }); set(0);
          [['Wasser', '100 °C'], ['Ethanol', '78 °C'], ['Aceton', '56 °C']].forEach(([n, t], i) => { tx(s, 318, 70 + i * 34, n, '', 'start'); tx(s, 408, 70 + i * 34, t, 'dim', 'end'); }); tx(s, 362, 40, 'Siedetemperatur', 'dim sm'); return s; },
        ui: Task.mc({ opts: [{ t: 'Ethanol', ok: 1 }, { t: 'Wasser', fb: 'Wasser siedet erst bei 100 °C.' }, { t: 'Das lässt sich nur am Geruch erkennen.', fb: 'Die Siedetemperatur verrät den Stoff, ohne zu riechen.' }],
          ok: 'Beim Sieden bleibt die Temperatur stehen, bis alles verdampft ist. Dieser Wert ist eine Kenneigenschaft.' })
      },
      {
        id: 'd8', pts: 2, erst: { n: 4, oft: 1 },
        q: 'Welchen Aggregatzustand hat jeder Stoff bei Raumtemperatur, also 20 °C?',
        how: 'Stelle die Temperatur ein und lies an den Balken ab.',
        scene: ctx => {
          const s = board(ctx, 420, 250, 'Balken für fünf Stoffe: fest bis zur Schmelztemperatur, flüssig bis zur Siedetemperatur, darüber gasförmig'), X = T => 112 + (T + 250) * 0.43, COL = ['#9aa6c4', '#7fb0ff', '#5058b0'];
          const D = [['Sauerstoff', -218, -183], ['Butan', -138, -1], ['Ethanol', -114, 78], ['Quecksilber', -39, 357], ['Schwefel', 119, 445]];
          D.forEach(([n, a, b], i) => { const y = 18 + i * 34; tx(s, 104, y + 15, n, 'sm', 'end');
            [[-250, a], [a, b], [b, 450]].forEach(([u, v], k) => s.append(sv('rect', { x: X(u), y, width: X(v) - X(u), height: 20, fill: COL[k], opacity: k === 2 ? 0.7 : 0.85 }))); });
          s.append(sv('line', { x1: X(-250), y1: 192, x2: X(450), y2: 192, stroke: '#8f9cc0', 'stroke-width': 1.4 }));
          [-200, 0, 200, 400].forEach(T => { s.append(sv('line', { x1: X(T), y1: 188, x2: X(T), y2: 196, stroke: '#8f9cc0' })); tx(s, X(T), 210, MI(T) + (T === 400 ? ' °C' : ''), 'dim sm'); });
          [['fest', 0, 120], ['flüssig', 1, 220], ['gasförmig', 2, 320]].forEach(([n, k, x]) => { s.append(sv('rect', { x: x - 34, y: 226, width: 14, height: 14, rx: 3, fill: COL[k] })); tx(s, x - 14, 238, n, 'dim sm', 'start'); });
          const ln = sv('line', { y1: 10, y2: 196, stroke: '#ffc52e', 'stroke-width': 2.4 }); s.append(ln);
          const set = T => { ln.setAttribute('x1', X(T)); ln.setAttribute('x2', X(T)); };
          slider(ctx, { label: 'Temperatur', min: -200, max: 400, step: 10, value: 300, fmt: v => MI(v) + ' °C', on: set }); set(300);
          return s;
        },
        ui: Task.classify({ cats: ['fest', 'flüssig', 'gasförmig'],
          items: [{ t: 'Sauerstoff', a: 2 }, { t: 'Butan', a: 2, fb: 'Butan siedet schon bei −1 °C. Im Feuerzeug ist es nur flüssig, weil es unter Druck steht.' }, { t: 'Ethanol', a: 1 }, { t: 'Quecksilber', a: 1 }, { t: 'Schwefel', a: 0 }],
          ok: 'Unter der Schmelztemperatur ist ein Stoff fest, zwischen Schmelz- und Siedetemperatur flüssig, darüber gasförmig.' })
      }
    ]
  },
  {
    block: 1, title: 'Teilchen in Bewegung', sub: 'C9 SG 2',
    steps: [
      {
        id: 'e1', pts: 2, erst: { max: 1 },
        q: 'Was ändert sich beim Erwärmen auf der Teilchenebene?',
        how: 'Schiebe den Regler und beobachte die Teilchen.',
        scene: ctx => { const p = partBox(ctx, { T: -20 }); slider(ctx, { label: 'Temperatur', min: -40, max: 140, step: 5, value: -20, fmt: v => MI(v) + ' °C', on: v => p.set(v) }); p.set(-20); return p; },
        ui: Task.mc({ opts: [{ t: 'Die Teilchen bewegen sich schneller.', ok: 1 }, { t: 'Die Teilchen werden größer und schwerer.', fb: 'Die Teilchen bleiben gleich groß. Nur ihre Bewegung und ihr Abstand ändern sich.' }, { t: 'Es entstehen neue Teilchen.', fb: 'Es bleiben dieselben Wasserteilchen.' }],
          ok: 'Fest: Die Teilchen schwingen auf ihren Plätzen. Flüssig: Sie gleiten aneinander vorbei. Gasförmig: Sie fliegen frei durch den Raum.' })
      },
      {
        id: 'e3', pts: 2, erst: 1, vor: { q: 'Ein Tropfen Tinte fällt in kaltes und in heißes Wasser. Wo verteilt er sich schneller?', o: ['im kalten', 'im heißen', 'gleich schnell'] },
        q: 'Ein Tropfen Tinte fällt in kaltes und in heißes Wasser. Wo verteilt sich die Farbe schneller?',
        how: 'Gib die Tropfen hinein und beobachte eine Weile.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Bechergläser mit kaltem und heißem Wasser, je mit Thermometer; aus einer Tropfpipette fällt ein Tropfen Tinte', 120, 320), P = [];
          const B = [[40, 10, 9, 'b'], [280, 70, 30, 'r']];
          B.forEach(([x, T, D, c]) => { xg(s, XBECHER(x, 224, 160, 170, 0.85, T > 40 ? '#9ab8f0' : '#7fb0ff') + XTHERMO(x + 140, 180, 380, 0, 100, T) + `<text x="${x + 70}" y="428" font-size="14" text-anchor="middle" fill="${c === 'b' ? '#7fb0ff' : '#ff8a80'}">${T < 40 ? 'kalt' : 'heiß'}: ${T} °C</text>`);
            for (let i = 0; i < 46; i++) { const e = sv('circle', { r: 2.4, fill: '#7a3cc8', opacity: 0 }); s.append(e); P.push({ e, x: x + 70, y: 260, x0: x + 10, x1: x + 128, D }); } });
          const pip = xg(s, XPIPETTE(110, 236, '#7a3cc8') + XPIPETTE(350, 236, '#7a3cc8') + XL(200, 150, 'Tropfpipette', 116, 170, 'mit Tinte'));
          xg(s, XL(260, 216, 'Thermometer', 186, 236));
          const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.4;
          let on = false;
          const show = () => P.forEach(p => { p.e.setAttribute('cx', p.x.toFixed(1)); p.e.setAttribute('cy', p.y.toFixed(1)); p.e.setAttribute('opacity', on ? 0.85 : 0); });
          ctx.add({ tick(dt) { if (!on || REDUCED) return; P.forEach(p => { const k = p.D * Math.sqrt(dt); p.x = clamp(p.x + gauss() * k, p.x0, p.x1); p.y = clamp(p.y + gauss() * k + (p.y < 270 ? 6 * dt : 0), 256, 388); }); show(); } });
          sbtn(ctx, 'Tropfen hineingeben', b => { b.textContent = 'Noch einmal'; on = true; const r = RND(11); P.forEach(p => { p.x = (p.x0 + p.x1) / 2 + (r() - 0.5) * 6; p.y = 260 + r() * 6; if (REDUCED) { const w = p.D * 2.2; p.x = clamp((p.x0 + p.x1) / 2 + (r() - 0.5) * w * 2, p.x0, p.x1); p.y = clamp(300 + (r() - 0.5) * w * 2, 256, 388); } }); show(); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'im heißen, weil sich die Teilchen dort schneller bewegen', ok: 1 }, { t: 'im kalten, weil kaltes Wasser die Tinte besser festhält', fb: 'Beobachte beide Gläser eine Weile nebeneinander.' }, { t: 'gleich schnell, weil es dieselbe Tinte ist', fb: 'Vergleiche die Farbwolken nach einigen Sekunden.' }],
          ok: 'Die Farbe verteilt sich von selbst, ohne Rühren. Diese Durchmischung heißt Diffusion. Sie zeigt, dass sich die Teilchen ständig bewegen, und zwar umso schneller, je wärmer es ist.' })
      },
      {
        id: 'e4', pts: 2, erst: { max: 1 }, vor: { q: 'Ein Luftballon verschließt einen Kolben. Der Kolben wird erwärmt. Was macht der Ballon?', o: ['Er bläht sich auf.', 'Er bleibt gleich.', 'Er wird eingesaugt.'] },
        q: 'Ein Kolben ist mit einem Luftballon verschlossen und steht in einem Wasserbad. Warum bläht sich der Ballon beim Erwärmen auf?',
        how: 'Stelle die Temperatur des Wasserbads ein.',
        scene: ctx => {
          const s = XBILD(ctx, 'Rundkolben mit aufgesetztem Luftballon im Wasserbad auf einer Heizplatte, darin bewegte Luftteilchen', 60, 380), cx = 250, cy = 294, R = 46;
          const bad = xg(s, ''), fix = xg(s, XRUND(cx, cy, R, 196, 0, 'none') + XSTATIV(50, 120) + XMUFFE(50, 214, 236) + XKLEMME(cx, 214, 16));
          const ball = sv('path', { fill: '#ff7a7a', stroke: '#c04a4a', 'stroke-width': 1.6, 'stroke-linejoin': 'round', opacity: 0.9 }); s.append(ball);
          const P = [...Array(12)].map((_, i) => { const a = i * 2.1, e = sv('circle', { r: 4.5, fill: '#c39bff' }); s.append(e); return { e, x: cx + Math.cos(a) * 26, y: cy + Math.sin(a) * 26, vx: Math.cos(a * 1.7), vy: Math.sin(a * 1.7) }; });
          xg(s, XL(400, 150, 'Luftballon', 258, 172) + XL(400, 196, 'Rundkolben', 290, 270, 'mit Luft gefüllt') + XL(62, 290, 'Wasserbad', 164, 316, '', 1) + XL(420, 426, 'Heizplatte', 386, 372));
          const th = tx(s, 500, 108, '', 'y big', 'end'); let T = 20;
          const set = v => { T = v; const k = (T - 10) / 70, w = 14 + 14 * k, h = 12 + 24 * k, y = 174 - 24 * k; ball.setAttribute('d', `M${cx - 10} 202V194C${cx - 10} 187 ${cx - w} ${y + 0.6 * h} ${cx - w} ${y}A${w} ${h} 0 0 1 ${cx + w} ${y}C${cx + w} ${y + 0.6 * h} ${cx + 10} 187 ${cx + 10} 194V202Z`); /* Öffnung über den Kolbenhals gestülpt */
            bad.innerHTML = XHEIZ(130, 352, 260, T > 25) + XBECHER(140, 230, 240, 122, 0.8, T > 50 ? '#ff9b8a' : T > 30 ? '#c7a8e0' : '#7fb0ff', 0.5) + XTHERMO(350, 190, 346, 0, 100, T); th.textContent = T + ' °C'; };
          const step = dt => { const v = 30 + 3 * T; P.forEach(p => { p.x += p.vx * v * dt; p.y += p.vy * v * dt; const dx = p.x - cx, dy = p.y - cy, d = Math.hypot(dx, dy); if (d > R - 6) { const nx = dx / d, ny = dy / d, dot = p.vx * nx + p.vy * ny; p.vx -= 2 * dot * nx; p.vy -= 2 * dot * ny; p.x = cx + nx * (R - 6); p.y = cy + ny * (R - 6); } p.e.setAttribute('cx', p.x.toFixed(1)); p.e.setAttribute('cy', p.y.toFixed(1)); }); };
          step(0); if (!REDUCED) ctx.add({ tick: step });
          slider(ctx, { label: 'Wasserbad', min: 10, max: 80, step: 5, value: 20, fmt: v => v + ' °C', on: set }); set(20);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Luftteilchen prallen stärker gegen die Ballonhaut.', ok: 1 }, { t: 'Die Luftteilchen werden größer.', fb: 'Die Teilchen bleiben gleich groß. Schau auf ihr Tempo.' }, { t: 'Aus dem warmen Wasser kommen ständig neue Teilchen hinein.', fb: 'Der Kolben ist dicht verschlossen. Es bleiben dieselben Teilchen.' }],
          ok: 'Je wärmer, desto schneller die Teilchen. Sie stoßen öfter und heftiger gegen Wand und Ballonhaut, und die Luft dehnt sich aus. Kühlt sie ab, schrumpft der Ballon wieder.' })
      },
      /*@ein*/
      { id: 'e2e1', pts: 1, ein: 1, erst: { max: 1 },
        q: 'Trockeneis ist festes Kohlenstoffdioxid. Es liegt neben einem Eiswürfel auf einem Teller. Was bleibt vom Trockeneis übrig?',
        how: 'Lass die Zeit laufen und schau auf den Teller.',
        scene: ctx => {
          const s = board(ctx, 420, 196, 'Ein Eiswürfel und ein Stück Trockeneis auf einem Teller'), yP = 150;
          s.append(sv('ellipse', { cx: 210, cy: yP + 6, rx: 190, ry: 20, fill: '#2a3760', stroke: '#8f9cc0', 'stroke-width': 1.6 }));
          const pud = sv('ellipse', { cx: 120, cy: yP + 4, rx: 0, ry: 0, fill: '#7fb0ff', opacity: 0.6 }); s.append(pud);
          const ice = sv('rect', { fill: '#cfe6ff', stroke: '#eef2fb', 'stroke-width': 1.4, rx: 4, opacity: 0.9 }), dry = sv('rect', { fill: '#eef2fb', stroke: '#8f9cc0', 'stroke-width': 1.4, rx: 3 }); s.append(ice, dry);
          const fog = [0, 1, 2, 3].map(i => { const e = sv('path', { d: 'M0 0c-10 -6 -6 -16 4 -18c10 -2 16 6 10 14', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0 }); s.append(e); return e; });
          tx(s, 120, 190, 'Eiswürfel', 'dim sm'); tx(s, 300, 190, 'Trockeneis', 'dim sm'); const clk = tx(s, 404, 30, '0 min', 'y', 'end'); tx(s, 404, 48, 'Zeitraffer', 'dim sm', 'end');
          let t = 0, ph = 0;
          const set = v => { t = v; const a = 84 * (1 - 0.8 * t / 30), b = 96 * Math.max(0, 1 - t / 30), hb = b * 0.7;
            ice.setAttribute('x', 120 - a / 2); ice.setAttribute('y', yP - a); ice.setAttribute('width', a); ice.setAttribute('height', a);
            dry.setAttribute('x', 300 - b / 2); dry.setAttribute('y', yP - hb); dry.setAttribute('width', b); dry.setAttribute('height', hb); dry.setAttribute('opacity', b > 1 ? 1 : 0);
            pud.setAttribute('rx', (80 * t / 30).toFixed(1)); pud.setAttribute('ry', (13 * t / 30).toFixed(1)); clk.textContent = dn(t, 0) + ' min'; };
          ctx.add({ tick(dt) { ph += dt; const on = t > 0 && t < 30; fog.forEach((e, i) => { const k = REDUCED ? 0.4 : (ph * 0.5 + i * 0.25) % 1; e.setAttribute('transform', `translate(${284 + i * 9} ${yP - 40 - k * 80})`); e.setAttribute('opacity', on ? (0.8 * (1 - k)).toFixed(2) : 0); }); } });
          slider(ctx, { label: 'Zeit', min: 0, max: 30, step: 1, value: 0, fmt: v => v + ' min', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nichts: Es wird direkt gasförmig.', ok: 1 }, { t: 'Eine Pfütze wie beim Eiswürfel', fb: 'Schau genau hin: Unter dem Trockeneis bleibt der Teller trocken.' }, { t: 'Ein kleiner Rest, der nie verschwindet', fb: 'Lass die Zeit bis zum Ende laufen.' }],
          ok: 'Trockeneis überspringt den flüssigen Zustand und wird gleich zu Gas. Auch dieser Übergang hat einen eigenen Namen.' })
      },
      /*@/ein*/
      {
        id: 'e2', pts: 2, erst: 3,
        q: 'Wie heißen die Übergänge?',
        how: 'Tippe auf einen Kasten: So bewegen sich die Teilchen.',
        scene: ctx => {
          const s = board(ctx, 420, 262, 'Dreieck der Aggregatzustände fest, flüssig, gasförmig mit Pfeilen'), N = { f: [80, 206], l: [340, 206], g: [210, 66] }, labs = [];
          const MOV = { f: [1.6, 22, 'Fest: Die Teilchen schwingen auf ihren Plätzen.'], l: [5, 5, 'Flüssig: Die Teilchen gleiten aneinander vorbei.'], g: [11, 7, 'Gasförmig: Die Teilchen fliegen frei umher.'] }, mov = {};
          const node = (k, name, pts) => { const [x, y] = N[k], g = sv('g', {}), cs = []; g.append(sv('rect', { x: x - 44, y: y - 34, width: 88, height: 68, rx: 10, fill: '#0c0640', stroke: '#5058b0' })); pts.forEach(([a, b]) => { const c = sv('circle', { cx: x + a, cy: y + b, r: 6.5, fill: '#7fb0ff' }); g.append(c); cs.push(c); }); s.append(g); tx(s, x, k === 'g' ? y - 42 : y + 52, name, 'y');
            tap(g, () => { ctx.cap(MOV[k][2]); if (REDUCED || mov[k]) return; const [A, w] = MOV[k], ph = cs.map((_, i) => [i * 1.7, i * 2.3]); let t = 0; mov[k] = ctx.add({ tick(dt) { t += dt; cs.forEach((c, i) => mv(c, A * Math.sin(w * t + ph[i][0]), A * 0.8 * Math.cos(w * 0.83 * t + ph[i][1]))); } }); }, name); };
          const grid = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) grid.push([-24 + c * 16, -16 + r * 16]);
          node('f', 'fest', grid);
          node('l', 'flüssig', [[-26, 14], [-10, 16], [6, 12], [22, 16], [-18, 0], [0, -2], [16, 2], [30, 0], [-30, -4]]);
          node('g', 'gasförmig', [[-28, -18], [20, -20], [-4, 4], [28, 16], [-26, 20]]);
          const ar = (a, b, off, no) => { const [x1, y1] = N[a], [x2, y2] = N[b], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy * off, ny = ux * off; arrowL(s, x1 + ux * 58 + nx, y1 + uy * 50 + ny, x2 - ux * 58 + nx, y2 - uy * 50 + ny, '#ffc52e'); const t = tx(s, (x1 + x2) / 2 + nx * 2.6, (y1 + y2) / 2 + ny * 2.6 + 4, no, 'y sm'); labs.push(t); };
          ar('f', 'l', -8, '1'); ar('l', 'f', -8, '4'); ar('l', 'g', -8, '2'); ar('g', 'l', -8, '3'); ar('f', 'g', 8, '5'); ar('g', 'f', 8, '6');
          return { s, labs };
        },
        ui: Task.match({
          pairs: [['1 fest → flüssig', 'Schmelzen'], ['2 flüssig → gasförmig', 'Verdampfen'], ['3 gasförmig → flüssig', 'Kondensieren'], ['4 flüssig → fest', 'Erstarren'], ['5 fest → gasförmig', 'Sublimieren'], ['6 gasförmig → fest', 'Resublimieren']],
          ok: 'Beim Schmelzen, Verdampfen und Sublimieren muss Energie zugeführt werden, bei den Gegenrichtungen wird sie frei.' }),
      },
      {
        id: 'e6', pts: 2, erst: { n: 4, oft: 1 },
        q: 'Der griechische Gelehrte Demokrit soll um 400 v. Chr. vermutet haben: Teilt man einen Stoff immer weiter, stößt man auf kleinste Teilchen, die sich nicht mehr teilen lassen. Er nannte sie „atomos“, unteilbar. Was gehört zum heutigen Teilchenmodell?',
        how: 'Teile das Goldstück immer weiter.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Ein Goldstück wird immer wieder halbiert, am Ende zeigt eine Lupe kleinste Teilchen');
          const bar = sv('g', {}), gold = w => { const q = Math.min(18, w / 2), z = Math.min(16, 4 + w / 8); bar.innerHTML = `<ellipse cx="${30 + w / 2 + q / 2}" cy="103" rx="${w / 2 + q / 2}" ry="4" fill="#070b1a" opacity=".6"/><rect x="30" y="60" width="${w}" height="42" fill="#f0b429"/><path d="M30 60l${q} -${z}h${w}l${-q} ${z}z" fill="#ffe08a"/><path d="M${30 + w} 60l${q} -${z}v42l${-q} ${z}z" fill="#b07d14"/>` + (w > 100 ? `<rect x="${30 + w / 2 - 34}" y="70" width="68" height="22" rx="3" fill="none" stroke="#a87a18" stroke-width="1.6"/><text x="${30 + w / 2}" y="86" font-size="13" font-weight="700" fill="#8a6212" text-anchor="middle">GOLD</text>` : ''); }; s.append(bar); gold(240);
          const cnt = tx(s, 30, 130, 'noch ungeteilt', 'dim sm', 'start');
          const lens = sv('g', { opacity: 0, style: 'transition:opacity .8s' }); lens.append(sv('circle', { cx: 340, cy: 110, r: 64, fill: '#0c0640', stroke: '#d4dcf0', 'stroke-width': 3 }));
          for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) lens.append(sv('circle', { cx: 302 + c * 19 + (r % 2) * 9.5, cy: 74 + r * 18, r: 8, fill: '#ffc52e', stroke: '#8a6a1c' }));
          s.append(lens);
          let n = 0;
          sbtn(ctx, 'Teilen', b => { n++; gold(Math.max(1.2, 240 / 2 ** n)); cnt.textContent = n + '-mal geteilt'; if (n >= 7) { b.disabled = true; lens.setAttribute('opacity', 1); ctx.cap('Mit bloßem Auge geht es nicht weiter. Im Modell besteht das Gold aus kleinsten Teilchen.'); } });
          return s;
        },
        ui: Task.classify({ cats: ['gehört dazu', 'gehört nicht dazu'],
          items: [{ t: 'Alle Stoffe bestehen aus kleinsten Teilchen.', a: 0 }, { t: 'Zwischen den Teilchen ist leerer Raum.', a: 0 }, { t: 'Die Teilchen sind ständig in Bewegung.', a: 0 }, { t: 'Ein Goldteilchen glänzt golden.', a: 1, fb: 'Ein einzelnes Teilchen hat keine Farbe und keinen Glanz. Das sind Eigenschaften des Stoffs.' }, { t: 'Beim Schmelzen werden die Teilchen weich.', a: 1, fb: 'Die Teilchen bleiben, wie sie sind. Beim Schmelzen ändern sich nur ihre Anordnung und Bewegung.' }],
          ok: 'Demokrit lag erstaunlich nah am heutigen Modell, auch mit dem leeren Raum und der Bewegung. Beweisen konnte er es nicht: Belege fand man erst über 2000 Jahre später.' })
      }
    ]
  },
  {
    block: 1, title: 'Reinstoffe und Gemische', sub: 'C9 SG 2',
    steps: [
      /*@ein*/
      { id: 'f1e1', pts: 1, ein: 1, erst: 1,
        q: 'In einem Glas wird Salz in Wasser gerührt, im anderen Sand. In welchem Glas sieht man danach noch Körner?',
        how: 'Rühre um und lass die Gläser stehen.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Bechergläser mit Wasser und Glasstab: in einem Salz, im anderen Sand', 170, 270), G = [[60, 'Salz', '#eef2fb'], [300, 'Sand', '#d9a86c']], gr = [];
          G.forEach(([x, n, f], j) => { xg(s, XBECHER(x, 214, 160, 180, 0.72, '#7fb0ff') + `<path d="M${x + 112} 196L${x + 70} 386" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="5" stroke-linecap="round"/><text x="${x + 80}" y="428" font-size="14" fill="#aeb8d0" text-anchor="middle">${n}</text>`);
            for (let i = 0; i < 26; i++) { const hx = x + 30 + (i * 29) % 100 + (i % 2) * 3, hy = 386 - (i % 4) * 5 - (i % 7 === 0 ? 3 : 0); const e = j ? sv('circle', { cx: 0, cy: 0, r: 3, fill: f }) : sv('rect', { x: -2.6, y: -2.6, width: 5.2, height: 5.2, fill: f }); s.append(e); gr.push({ e, j, hx, hy, a: i * 0.7, r: 14 + (i % 5) * 8, cx: x + 80 }); } });
          xg(s, XL(260, 190, 'Glasstab', 164, 230));
          let gone = false;
          const put = k => gr.forEach(g => { const sw = k < 0.35 ? k / 0.35 : g.j ? Math.max(0, 1 - (k - 0.35) / 0.5) : 1, w = g.a + k * 14,
              x = g.hx + (g.cx + g.r * Math.cos(w) - g.hx) * sw, y = g.hy + (320 + g.r * 0.5 * Math.sin(w) - g.hy) * sw, sc = g.j ? 1 : gone ? 0 : 1 - clamp((k - 0.2) / 0.4, 0, 1);
            g.e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc.toFixed(2)})`); });
          put(0);
          const go = () => { if (REDUCED) { put(1); gone = true; return; } const o = ctx.add({ t: 0, tick(dt) { this.t += dt; const k = Math.min(1, this.t / 4); put(k); if (k >= 1) { gone = true; TICK.delete(o); } } }); };
          sbtn(ctx, 'Umrühren', b => { go(); b.textContent = 'Noch einmal umrühren'; ctx.cap('Das Salz verschwindet beim Rühren, der Sand sinkt wieder nach unten.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'nur im Glas mit Sand', ok: 1 }, { t: 'nur im Glas mit Salz', fb: 'Rühre noch einmal um und schau auf das Salz.' }, { t: 'in beiden Gläsern', fb: 'Schau nach dem Rühren auf das Glas mit Salz.' }],
          ok: 'Das Salz verteilt sich so fein, dass man es nicht mehr sieht. Der Sand bleibt sichtbar und setzt sich ab. Für diesen Unterschied gibt es zwei Fachwörter.' })
      },
      /*@/ein*/
      {
        id: 'rg1', pts: 2, erst: 2,
        q: 'Ein Gemisch, das überall gleich aussieht, auch unter der Lupe, heißt homogen (griechisch homos: gleich). Sieht man verschiedene Bestandteile, heißt es heterogen (heteros: verschieden). Was ist Sand in Wasser?',
        how: 'Halte die Lupe über die Gläser.',
        scene: ctx => {
          const s = XBILD(ctx, 'Becherglas mit Salzwasser und Becherglas mit Sand in Wasser, davor je eine Lupe', 170, 270);
          xg(s, XBECHER(60, 214, 160, 180, 0.75, '#7fb0ff', 0.45) + XBECHER(300, 214, 160, 180, 0.75, '#7fb0ff', 0.45) + `<text x="140" y="428" font-size="14" fill="#aeb8d0" text-anchor="middle">Salzwasser</text><text x="380" y="428" font-size="14" fill="#aeb8d0" text-anchor="middle">Sand in Wasser</text>`);
          const r = RND(2); let k = ''; for (let i = 0; i < 34; i++) k += `<circle cx="${(316 + r() * 128).toFixed(1)}" cy="${(368 + r() * 20).toFixed(1)}" r="3.2" fill="#d9b27a"/>`; xg(s, k);
          const zoom = sv('g', { opacity: 0, style: 'transition:opacity .4s' }); s.append(zoom);
          const lupe = (x, sand) => { let m = `<circle cx="260" cy="236" r="62" fill="#46639b" stroke="#c8ccd6" stroke-width="5"/><text x="260" y="316" font-size="12" fill="#aeb8d0" text-anchor="middle">stark vergrößert</text>`; if (sand) m += `<circle cx="236" cy="258" r="22" fill="#d9b27a" stroke="#a07a48"/><circle cx="284" cy="262" r="18" fill="#cfa26a" stroke="#a07a48"/>`; zoom.innerHTML = m + `<path d="M${x} 290L${sand ? 306 : 214} ${sand ? 282 : 282}" stroke="#c8ccd6" stroke-dasharray="4 4"/>`; zoom.setAttribute('opacity', 1); };
          [[140, 'Überall klar und gleich: Die Salzteilchen sind zu klein, um sie zu sehen.', 0], [380, 'Unter der Lupe: Sandkörner und Wasser sind getrennt sichtbar.', 1]].forEach(([x, h, sd]) => { const g = sv('g', {}); xg(g, `<circle cx="${x}" cy="300" r="36" fill="rgba(255,255,255,.07)" stroke="#c8ccd6" stroke-width="5"/><path d="M${x + 25} ${325}l26 26" stroke="#2b2f3a" stroke-width="10" stroke-linecap="round"/>`); s.append(g); tap(g, () => { lupe(x, sd); ctx.cap(h); }, 'Lupe'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'heterogen', ok: 1 }, { t: 'homogen', fb: 'Man sieht die Sandkörner: Das Gemisch ist nicht überall gleich.' }, { t: 'ein Reinstoff', fb: 'Sand und Wasser sind zwei Stoffe.' }],
          ok: 'Sand in Wasser ist heterogen, Salzwasser homogen. Eine homogene Mischung aus einem festen Stoff und einer Flüssigkeit heißt Lösung.' })
      },
      {
        id: 'f1', pts: 2, erst: 1,
        q: 'Homogen oder heterogen?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Homogen heißt: auch unter dem Mikroskop überall gleich. Milch sieht einheitlich aus, unter dem Mikroskop schwimmen darin aber Fetttröpfchen. Messing ist aus Kupfer und Zink zusammengeschmolzen und durch und durch gleich.</span>',
        how: 'Lass beide Gläser eine Weile stehen und rühre dann wieder um.',
        scene: ctx => { const s = XBILD(ctx, 'Becherglas mit Salzwasser sieht überall gleich aus, Becherglas mit Schlammwasser nicht', 170, 270);
          xg(s, XBECHER(60, 214, 160, 180, 0.7, '#7fb0ff') + XBECHER(300, 214, 160, 180, 0.7, '#7fb0ff', 0.35) + `<text x="140" y="428" font-size="14" fill="#7fb0ff" text-anchor="middle">Salzwasser: überall gleich</text><text x="380" y="428" font-size="14" fill="#ffc52e" text-anchor="middle">Schlammwasser</text>`);
          const mud = sv('rect', { x: 302, y: 268, width: 156, height: 120, fill: '#8a6a3c', opacity: 0.7 }); s.append(mud);
          const r = RND(3), P = []; for (let i = 0; i < 44; i++) { const y0 = 280 + r() * 100, c = sv('circle', { cx: 310 + r() * 140, cy: y0, r: 1.5 + r() * 2.5, fill: '#d9b98a' }); s.append(c); P.push([c, y0, 382 + r() * 6]); }
          let k = 0, dir = 0; const set = () => { P.forEach(([c, y0, y1]) => c.setAttribute('cy', (y0 + (y1 - y0) * k).toFixed(1))); mud.setAttribute('opacity', (0.7 - 0.55 * k).toFixed(2)); };
          const go = d => { dir = d; if (REDUCED) { k = d > 0 ? 1 : 0; set(); } };
          ctx.add({ tick(dt) { if (!dir) return; k = Math.min(1, Math.max(0, k + dir * dt / 2.5)); set(); if (k === 0 || k === 1) dir = 0; } });
          sbtn(ctx, 'Stehen lassen', () => { go(1); ctx.cap('Der Schlamm setzt sich unten ab. Im Salzwasser ändert sich nichts.'); });
          sbtn(ctx, 'Umrühren', () => { go(-1); ctx.cap(''); });
          return s; },
        ui: Task.classify({ cats: ['homogen', 'heterogen'],
          items: [{ t: 'Salzwasser', a: 0 }, { t: 'Schlammwasser', a: 1 }, { t: 'Milch', a: 1, fb: 'Unter dem Mikroskop sieht man Fetttröpfchen.' }, { t: 'Messing', a: 0 }],
          ok: 'Salzwasser ist eine Lösung, Messing eine Legierung: homogen. Schlammwasser (Suspension) und Milch (Emulsion) sind heterogen.' })
      },
      {
        id: 'rg2', pts: 2, erst: { max: 1 },
        q: 'Reines Wasser und Salzwasser werden erhitzt. Woran erkennt man den Reinstoff?',
        how: 'Erhitze beide und beobachte die Thermometer.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Temperaturverlauf beim Erhitzen von Wasser und Salzwasser'), X = t => 60 + t * 30, Y = T => 170 - (T - 20) * 1.4;
          s.append(sv('path', { d: 'M60 170H390M60 170V20', stroke: '#8f9cc0', 'stroke-width': 1.5 })); tx(s, 390, 190, 'Zeit', 'dim sm', 'end'); tx(s, 64, 16, 'Temperatur', 'dim sm', 'start'); tx(s, 54, Y(100) + 4, '100 °C', 'dim sm', 'end');
          const w = sv('path', { fill: 'none', stroke: '#7fb0ff', 'stroke-width': 2.5 }), z = sv('path', { fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.5 }); s.append(w, z);
          const tw = t => t < 4 ? 20 + 20 * t : 100, tz = t => t < 4.1 ? 20 + 20 * t : 102 + 0.8 * (t - 4.1);
          slider(ctx, { label: 'Zeit', min: 0, max: 10, step: 1, value: 0, fmt: v => v + ' min', on: v => { const P = f => [...Array(v * 5 + 1).keys()].map(i => { const t = i / 5; return (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(f(t)).toFixed(1); }).join(''); w.setAttribute('d', P(tw)); z.setAttribute('d', P(tz)); ctx.cap(v >= 6 ? 'Blau: reines Wasser. Gelb: Salzwasser. Vergleiche, was die Kurven beim Sieden tun.' : ''); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er siedet bei einer festen Temperatur.', ok: 1 }, { t: 'Er wird von Anfang an schneller heiß.', fb: 'Am Anfang steigen beide Kurven gleich.' }, { t: 'Er ist durchsichtig.', fb: 'Salzwasser ist auch durchsichtig.' }],
          ok: 'Reinstoffe haben feste Schmelz- und Siedetemperaturen. Bei Gemischen ändern sie sich, je nachdem, wie viel von jedem Stoff darin ist.' })
      },
      {
        id: 'f4', pts: 2, erst: 3,
        q: 'Reinstoff oder Stoffgemisch?',
        how: 'Tippe auf ein Gefäß: Die Lupe zeigt die Teilchen.',
        scene: ctx => {
          const s = XBILD(ctx, 'Becherglas mit destilliertem Wasser, Becherglas mit Meerwasser und ein Standzylinder mit Luft, daneben der Blick durch eine starke Lupe', 150, 290), r = RND(4);
          const K = { W: '#7fb0ff', S: '#eef2fb', N: '#c39bff', O: '#ff7a7a' };
          const pos = []; while (pos.length < 18) { const a = r() * 6.283, d = Math.sqrt(r()) * 62, p = [420 + Math.cos(a) * d, 270 + Math.sin(a) * d]; if (pos.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 18)) pos.push(p); }
          xg(s, `<circle cx="420" cy="270" r="80" fill="#0c0640" stroke="#c8ccd6" stroke-width="6"/><path d="M364 326l-30 30" stroke="#2b2f3a" stroke-width="12" stroke-linecap="round"/><text x="420" y="176" font-size="12" fill="#aeb8d0" text-anchor="middle">Teilchenmodell</text>`);
          const view = sv('g', {}); s.append(view); const leg = tx(s, 420, 380, '', 'sm');
          const fill = (kinds, txt) => { view.innerHTML = ''; pos.forEach((p, i) => view.append(sv('circle', { cx: p[0], cy: p[1], r: 7.5, fill: K[kinds[i % kinds.length]], stroke: '#0d1630', 'stroke-width': 1.2 }))); leg.textContent = txt; };
          [[28, 'dest. Wasser', 'W', 'nur Wasserteilchen', '#7fb0ff'], [126, 'Meerwasser', 'WWWWS', 'Wasser- und Salzteilchen', '#5fa0d8'], [228, 'Luft', 'NNNNO', 'Stickstoff- und Sauerstoffteilchen', null]].forEach(([x, n, k, t, f]) => {
            const g = sv('g', {}); g.append(sv('rect', { x: x - 10, y: 220, width: 90, height: 180, fill: 'transparent' }));
            xg(g, (f ? XBECHER(x, 274, 70, 120, 0.75, f) : XZYL(x + 8, 234, 54, 154, 0, 'none', true)) + `<text x="${x + 35}" y="424" font-size="13" fill="#aeb8d0" text-anchor="middle">${n}</text>`); s.append(g); tap(g, () => fill(k, t), n);
          });
          return s;
        },
        ui: Task.classify({ cats: ['Reinstoff', 'Stoffgemisch'],
          items: [{ t: 'destilliertes Wasser', a: 0 }, { t: 'Meerwasser', a: 1 }, { t: 'Luft', a: 1 }, { t: 'Kupfer', a: 0 }, { t: 'Zucker', a: 0 }, { t: 'Granit', a: 1, fb: 'Im Granit sieht man helle, dunkle und glitzernde Körner: Quarz, Feldspat und Glimmer.' }],
          ok: 'Ein Reinstoff besteht aus einer einzigen Teilchenart und hat feste Kenneigenschaften. Ein Stoffgemisch enthält mehrere Teilchenarten.' })
      },
      /*@ein*/
      { id: 'f2e1', pts: 1, ein: 1, erst: 1,
        q: 'Nudeln werden abgegossen: Das Wasser läuft durchs Sieb, die Nudeln bleiben darin. Wonach trennt das Sieb?',
        how: 'Tippe auf „Abgießen“.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Ein Topf mit Nudeln wird über einem Sieb abgegossen'), cx = 250;
          const cid = 'clip-' + ctx.step.id, cp = sv('clipPath', { id: cid }); cp.append(sv('path', { d: `M${cx - 70} 176a70 46 0 0 0 140 0z` })); s.append(cp);
          const bw = sv('rect', { x: cx - 70, y: 222, width: 140, height: 0, fill: '#7fb0ff', opacity: 0.6, 'clip-path': `url(#${cid})` }), bowl = sv('path', { d: `M${cx - 70} 176a70 46 0 0 0 140 0z`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.2 }); s.append(bw, bowl);
          const sieve = sv('g', {}); sieve.append(sv('path', { d: `M${cx - 56} 120a56 40 0 0 0 112 0z`, fill: '#1b1070', stroke: '#b8c4da', 'stroke-width': 2 }), sv('line', { x1: cx + 56, y1: 120, x2: cx + 96, y2: 112, stroke: '#b8c4da', 'stroke-width': 4, 'stroke-linecap': 'round' }));
          for (let i = 0; i < 18; i++) sieve.append(sv('circle', { cx: cx - 42 + (i % 6) * 17, cy: 128 + Math.floor(i / 6) * 9, r: 1.4, fill: '#08042e' })); s.append(sieve);
          const pot = sv('g', { style: 'transition:transform 1.2s' }); pot.append(sv('path', { d: 'M40 40h96v58a8 8 0 0 1 -8 8h-80a8 8 0 0 1 -8 -8z', fill: '#5b6788', stroke: '#d4dcf0', 'stroke-width': 2 }), sv('rect', { x: 44, y: 46, width: 88, height: 30, fill: '#7fb0ff', opacity: 0.6, class: 'potw' }), sv('line', { x1: 32, y1: 50, x2: 40, y2: 50, stroke: '#d4dcf0', 'stroke-width': 4 }), sv('line', { x1: 136, y1: 50, x2: 144, y2: 50, stroke: '#d4dcf0', 'stroke-width': 4 }));
          pot.style.transformOrigin = '136px 40px'; s.append(pot);
          const nd = [...Array(8)].map((_, i) => { const e = sv('rect', { x: -9, y: -3, width: 18, height: 6, rx: 3, fill: '#f0c84a', transform: `translate(${60 + i * 9} ${56 + (i % 3) * 6})` }); s.append(e); return { e, x0: 60 + i * 9, y0: 56 + (i % 3) * 6, x1: cx - 34 + (i % 4) * 22, y1: 136 - Math.floor(i / 4) * 8 }; });
          const drops = [...Array(10)].map(() => { const e = sv('circle', { r: 2.6, fill: '#7fb0ff', opacity: 0 }); s.append(e); return e; });
          const put = k => { const a = Math.min(1, k * 3); pot.querySelector('.potw').setAttribute('opacity', k > 0.45 ? 0 : 0.6); pot.style.transform = `rotate(${(65 * a).toFixed(1)}deg)`;
            nd.forEach((n, i) => { const q = clamp((k - 0.12 - i * 0.03) / 0.35, 0, 1), x = n.x0 + (n.x1 - n.x0) * q, y = n.y0 + (n.y1 - n.y0) * q - Math.sin(Math.PI * q) * 30; n.e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(q * 160 + i * 20).toFixed(0)})`); });
            drops.forEach((d, i) => { const q = (k * 6 + i / 10) % 1, on = k > 0.3 && k < 0.95; d.setAttribute('cx', cx - 30 + (i * 13) % 60); d.setAttribute('cy', (130 + q * 60).toFixed(1)); d.setAttribute('opacity', on ? 0.9 : 0); });
            const lv = 30 * clamp((k - 0.3) / 0.6, 0, 1); bw.setAttribute('y', (222 - lv).toFixed(1)); bw.setAttribute('height', lv.toFixed(1)); };
          put(0);
          sbtn(ctx, 'Abgießen', b => { b.disabled = true; if (REDUCED) { put(1); return; } const o = ctx.add({ t: 0, tick(dt) { this.t += dt; const k = Math.min(1, this.t / 3.2); put(k); if (k >= 1) { TICK.delete(o); pot.style.transform = 'rotate(0deg)'; } } }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'nach der Größe der Teile', ok: 1 }, { t: 'nach der Farbe', fb: 'Die Löcher im Sieb erkennen keine Farben.' }, { t: 'nach der Temperatur', fb: 'Nudeln und Wasser sind gleich heiß.' }],
          ok: 'Was größer ist als die Löcher, bleibt hängen. Andere Trennverfahren nutzen andere Unterschiede der Stoffe.' })
      },
      /*@/ein*/
      {
        id: 'f2', pts: 2, erst: 1,
        q: 'Welches Trennverfahren passt?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Filtrieren hält Feststoffe zurück, Eindampfen lässt gelöste Feststoffe zurück, Destillieren trennt Flüssigkeiten nach der Siedetemperatur, Chromatographie trennt Farbstoffe, Extrahieren löst einen Stoff mit einem Lösungsmittel heraus.</span>',
                scene: ctx => {
          const s = XBILD(ctx, 'Papierchromatographie: Papierstreifen hängt in einem Becherglas mit Wasser, ein schwarzer Filzstiftfleck trennt sich in Farben', 100, 340);
          xg(s, XBECHER(170, 264, 150, 130, 0.22, '#7fb0ff') + `<rect x="150" y="150" width="190" height="7" rx="3" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8"/><rect x="226" y="146" width="38" height="16" rx="3" fill="#6a7896"/>`);
          xg(s, `<rect x="221" y="156" width="48" height="232" fill="#f4f6fb"/>`);
          const front = sv('rect', { x: 221, y: 360, width: 48, height: 28, fill: '#a8e6ff', opacity: 0.5 }); s.append(front);
          const sp = ['#3a3a3a', '#ffc52e', '#2fb5ff', '#ff4fa3'].map(c => { const e = sv('ellipse', { cx: 245, cy: 350, rx: 7, ry: 5, fill: c, opacity: c === '#3a3a3a' ? 1 : 0 }); s.append(e); return e; });
          xg(s, `<path d="M221 350H269" stroke="#5a6278" stroke-dasharray="3 3"/>` + XL(360, 200, 'Chromatographiepapier', 270, 220) + XL(360, 250, 'Glasstab mit Klammer', 300, 154) + XL(110, 300, 'Startlinie', 222, 350, 'mit Bleistift', 1) + XL(360, 340, 'Becherglas', 318, 330) + XL(360, 380, 'Laufmittel Wasser', 300, 380));
          sbtn(ctx, 'Laufmittel aufsteigen lassen', b => { b.disabled = true; let k = 0; const fin = () => ctx.cap('Ein schwarzer Filzstift enthält mehrere Farbstoffe.'); const step = kk => { const yf = 360 - 190 * kk; front.setAttribute('y', yf); front.setAttribute('height', 388 - yf); sp[0].setAttribute('opacity', (1 - kk).toFixed(2)); [[1, 165], [2, 110], [3, 55]].forEach(([i, d]) => { sp[i].setAttribute('opacity', Math.min(1, kk * 2).toFixed(2)); sp[i].setAttribute('cy', (350 - d * kk).toFixed(1)); }); }; if (REDUCED) { step(1); fin(); return; } const o = ctx.add({ tick(dt) { k = Math.min(1, k + dt / 3); step(k); if (k === 1) { TICK.delete(o); fin(); } } }); });
          return s;
        },
        ui: Task.match({
          pairs: [['Sand aus Wasser', 'Filtrieren'], ['Salz aus Salzwasser', 'Eindampfen'], ['Alkohol aus Wein', 'Destillieren'], ['Farbstoffe eines Filzstifts', 'Chromatographie'], ['Aromastoffe aus Teeblättern', 'Extrahieren']],
          ok: 'Filtrieren trennt nach Teilchengröße, Destillieren nach Siedetemperatur, Chromatographie danach, wie stark ein Stoff am Papier haftet.' })
      },
      /*@ein*/
      { id: 'f5e1', pts: 1, ein: 1, erst: 1,
        q: 'Im Märchen muss Aschenputtel Linsen aus der Asche lesen, und Tauben helfen ihr: die guten ins Töpfchen, die schlechten ins Kröpfchen. Es geht auch mit Wasser. Wonach trennt das Wasser?',
        how: 'Gieß Wasser in die Schüssel und warte.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Eine Schüssel mit Asche und Linsen, Wasser wird dazugegossen'), cx = 210, r = RND(9);
          const cid = 'clip-' + ctx.step.id, cp = sv('clipPath', { id: cid }); cp.append(sv('path', { d: `M${cx - 150} 80a150 120 0 0 0 300 0z` })); s.append(cp);
          const wat = sv('rect', { x: cx - 150, y: 200, width: 300, height: 0, fill: '#7fb0ff', opacity: 0.45, 'clip-path': `url(#${cid})` }); s.append(wat);
          s.append(sv('path', { d: `M${cx - 150} 80a150 120 0 0 0 300 0`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('line', { x1: cx - 156, y1: 80, x2: cx + 156, y2: 80, stroke: '#d4dcf0', 'stroke-width': 2.4, 'stroke-linecap': 'round' }));
          const It = [], add = (e, kind, i, n) => { s.append(e); const hx = cx + (r() - 0.5) * 130, hy = 186 - r() * 12; let tx_, ty_;
            if (kind === 'good') { tx_ = cx + (r() - 0.5) * 110; ty_ = 190 - r() * 6; } else { tx_ = cx + (i / n - 0.5) * 240 + (r() - 0.5) * 8; ty_ = 88 + r() * 4; }
            It.push({ e, kind, hx, hy, tx: tx_, ty: ty_, rot: r() * 180, d: r() * 0.25 }); };
          const pot = sv('g', {}); pot.append(sv('path', { d: 'M352 170h52l-6 40h-40z', fill: '#2a3760', stroke: '#d4dcf0', 'stroke-width': 1.6 })); s.append(pot); tx(s, 378, 226, 'Töpfchen', 'dim sm');
          for (let i = 0; i < 90; i++) add(sv('circle', { cx: 0, cy: 0, r: 1.5 + r() * 1.6, fill: i % 3 ? '#8a8a8a' : '#a8a8a8' }), 'ash', i, 90);
          for (let i = 0; i < 16; i++) add(sv('ellipse', { cx: 0, cy: 0, rx: 6, ry: 3.6, fill: '#a8733a', stroke: '#5c3a16', 'stroke-width': 0.8 }), 'good', i, 16);
          for (let i = 0; i < 5; i++) add(sv('ellipse', { cx: 0, cy: 0, rx: 6, ry: 3.6, fill: '#e2cfa0', stroke: '#8a7a50', 'stroke-width': 0.8 }), 'bad', i * 18 + 8, 90);
          let K = 0, gone = false;
          const put = k => { K = k; wat.setAttribute('y', (200 - 116 * clamp(k / 0.4, 0, 1)).toFixed(1)); wat.setAttribute('height', (116 * clamp(k / 0.4, 0, 1)).toFixed(1));
            It.forEach(o => { const q = clamp((k - 0.3 - o.d) / 0.45, 0, 1), e = q * q * (3 - 2 * q), x = o.hx + (o.tx - o.hx) * e, y = o.hy + (o.ty - o.hy) * e; o.e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(o.rot + e * 40).toFixed(0)})`); if (gone && o.kind !== 'good') o.e.setAttribute('opacity', 0); }); };
          put(0);
          let b2 = null;
          sbtn(ctx, 'Wasser dazugießen', b => { b.disabled = true; const fin = () => { b2.disabled = false; ctx.cap('Was leichter ist als Wasser, schwimmt oben.'); }; if (REDUCED) { put(1); fin(); return; } const o = ctx.add({ t: 0, tick(dt) { this.t += dt; const k = Math.min(1, this.t / 4); put(k); if (k >= 1) { TICK.delete(o); fin(); } } }); });
          let b3 = null;
          b2 = sbtn(ctx, 'Oben abschöpfen', b => { b.disabled = true; gone = true; put(K); b3.disabled = false; ctx.cap('Übrig bleiben die guten Linsen.'); });
          b3 = sbtn(ctx, 'Ins Töpfchen', b => { b.disabled = true; const G = It.filter(o => o.kind === 'good'), Z0 = G.map(o => [o.tx, o.ty]), Z1 = G.map((o, i) => [364 + (i % 4) * 9, 202 - Math.floor(i / 4) * 6]);
            const mv2 = k => G.forEach((o, i) => { const e = k * k * (3 - 2 * k), x = Z0[i][0] + (Z1[i][0] - Z0[i][0]) * e, y = Z0[i][1] + (Z1[i][1] - Z0[i][1]) * e - Math.sin(Math.PI * e) * 60; o.e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(o.rot + 40 + e * 90).toFixed(0)})`); });
            if (REDUCED) mv2(1); else { const o = ctx.add({ t: 0, tick(dt) { this.t += dt; const k = Math.min(1, this.t / 1.6); mv2(k); if (k >= 1) TICK.delete(o); } }); } ctx.cap('Die guten ins Töpfchen.'); });
          b2.disabled = true; b3.disabled = true;
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'nach der Dichte: Leichtes schwimmt oben', ok: 1 }, { t: 'nach der Farbe: dunkle Asche, helle Linsen', fb: 'Wasser erkennt keine Farben. Schau, was oben schwimmt und was sinkt.' }, { t: 'nach der Größe: kleine Asche, große Linsen', fb: 'Nach der Größe trennt ein Sieb. Hier entscheidet, was schwimmt und was sinkt.' }],
          ok: 'Ascheflocken und hohle, schlechte Linsen schwimmen oben, gute Linsen sinken. So verliest man Linsen und Bohnen noch heute. Jedes Trennverfahren nutzt einen solchen Unterschied der Stoffe.' })
      },
      /*@/ein*/
      {
        id: 'f5', pts: 2, erst: { max: 1 },
        q: 'Jedes Trennverfahren nutzt einen Unterschied der Stoffe. Welchen?',
        how: 'Fahre mit dem Magneten über das Gemisch.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Eine Schale mit Sand und Eisenspänen, darüber ein Magnet'), r = RND(13);
          s.append(sv('path', { d: 'M40 170h340l-16 30h-308z', fill: '#2a3760', stroke: '#8f9cc0', 'stroke-width': 1.6 }));
          for (let i = 0; i < 90; i++) s.append(sv('circle', { cx: 60 + r() * 300, cy: 158 + r() * 12, r: 1.8, fill: '#d9a86c' }));
          const F = [...Array(26)].map(() => { const hx = 60 + r() * 300, hy = 156 + r() * 13, e = sv('rect', { x: -4, y: -1, width: 8, height: 2, rx: 1, fill: '#5b6788', transform: `translate(${hx} ${hy}) rotate(${r() * 180})`, style: 'transition:transform .35s' }); s.append(e); return { e, hx, hy, rot: r() * 180, on: false, off: [(r() - 0.5) * 30, r() * 6] }; });
          const mag = sv('g', {}); mag.append(sv('path', { d: 'M-24 0v-30a24 24 0 0 1 48 0v30h-14v-30a10 10 0 0 0 -20 0v30z', fill: '#e8504a', stroke: '#0d1630', 'stroke-width': 1.4 }), sv('rect', { x: -24, y: -4, width: 14, height: 10, fill: '#d4dcf0' }), sv('rect', { x: 10, y: -4, width: 14, height: 10, fill: '#d4dcf0' })); s.append(mag);
          const set = mx => { mag.setAttribute('transform', `translate(${mx} 110)`); F.forEach(f => { if (!f.on && Math.abs(f.hx - mx) < 34) f.on = true; const x = f.on ? mx + f.off[0] : f.hx, y = f.on ? 112 + f.off[1] : f.hy; f.e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${f.on ? 90 : f.rot})`); }); };
          slider(ctx, { label: 'Magnet', min: 20, max: 400, step: 5, value: 20, fmt: v => v < 30 ? 'links' : v > 390 ? 'rechts' : 'unterwegs', on: set }); set(20);
          return s;
        },
        ui: Task.match({
          pairs: [['Eisenspäne aus Sand', 'Magnetismus'], ['Salz aus Sand', 'Löslichkeit in Wasser'], ['Öl von Wasser', 'Dichte'], ['Trinkwasser aus Meerwasser', 'Siedetemperatur']],
          ok: 'Wer die Eigenschaften der Stoffe im Gemisch kennt, findet das passende Trennverfahren: Magnetscheiden, Lösen und Filtrieren, Abgießen oder Abschöpfen, Destillieren.' })
      },
      /*@ein*/
      { id: 'f3e1', pts: 1, ein: 1, erst: { max: 1 },
        q: 'Über einen Topf mit siedendem Wasser kommt ein kalter Deckel. Was bildet sich an seiner Unterseite?',
        how: 'Schiebe den Deckel über den Topf.',
        scene: ctx => {
          const s = XBILD(ctx, 'Becherglas mit siedendem Wasser auf der Heizplatte, eine kalte Glasplatte wird darübergeschoben', 120, 320);
          xg(s, XHEIZ(60, 330, 200, true) + XBECHER(70, 214, 180, 116, 0.6, '#7fb0ff') + XL(330, 420, 'Heizplatte', 250, 372) + XL(330, 300, 'Becherglas', 252, 300, 'siedendes Wasser'));
          const steam = [0, 1, 2].map(i => { const e = sv('path', { d: 'M0 0c-8 -10 8 -18 0 -28c-8 -10 8 -18 0 -28', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2, 'stroke-linecap': 'round' }); s.append(e); return e; });
          const lid = sv('g', {}); xg(lid, `<rect x="-100" y="-5" width="200" height="7" rx="2" fill="#cfe2ff" opacity=".55" stroke="#d6e6ff"/><text x="0" y="-12" font-size="12" fill="#aeb8d0" text-anchor="middle">kalte Glasplatte</text>`); s.append(lid);
          const dr = [...Array(11)].map((_, i) => { const e = sv('circle', { r: 0, fill: '#cfe6ff', stroke: '#7fb0ff', 'stroke-width': 1 }); lid.append(e); return { e, x: -80 + i * 16, g: 0, f: 0 }; });
          let p = 0, ph = 0;
          const set = v => { p = v; lid.setAttribute('transform', `translate(${(410 - 250 * p).toFixed(1)} 210)`); };
          ctx.add({ tick(dt) { ph += dt; const over = p > 0.85;
            steam.forEach((e, i) => { const k = REDUCED ? 0.3 : (ph * 0.45 + i / 3) % 1, top = over ? 216 : 140; const y = 216 - k * (216 - top); e.setAttribute('transform', `translate(${120 + i * 40} ${(y + 28).toFixed(1)}) scale(1 ${over ? 0.4 : 1})`); e.setAttribute('opacity', over ? 0.35 : (0.8 * (1 - k)).toFixed(2)); });
            dr.forEach((d, i) => { if (over) d.g = Math.min(1, d.g + dt * (0.25 + (i % 3) * 0.1)); else d.g = Math.max(0, d.g - dt * 0.5); if (d.g >= 1 && !REDUCED) { d.f += dt * 120; if (d.f > 80) { d.f = 0; d.g = 0.2; } } else d.f = 0; d.e.setAttribute('cx', d.x); d.e.setAttribute('cy', (4 + 4 * d.g + d.f).toFixed(1)); d.e.setAttribute('r', (5 * d.g).toFixed(2)); }); } });
          slider(ctx, { label: 'Glasplatte', min: 0, max: 1, step: 0.05, value: 0, fmt: v => v >= 0.85 ? 'über dem Glas' : v > 0 ? 'unterwegs' : 'daneben', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wassertropfen', ok: 1 }, { t: 'Eiskristalle', fb: 'Dafür ist der Deckel nicht kalt genug. Schau, was herabtropft.' }, { t: 'nichts, der Dampf zieht einfach ab', fb: 'Schiebe den Deckel ganz über den Topf und warte einen Moment.' }],
          ok: 'Am kalten Deckel wird der Wasserdampf wieder flüssig: Er kondensiert. Diesen Schritt braucht gleich auch die Destillation.' })
      },
      /*@/ein*/
      {
        id: 'f3', pts: 2, erst: { max: 1 },
        q: 'Welche Eigenschaft nutzt die Destillation?',
        how: 'Heize den Kolben langsam auf.',
        scene: ctx => {
          const s = XBILD(ctx, 'Destillationsapparatur: Rundkolben mit Ethanol-Wasser-Gemisch im Heizpilz, Thermometer, Liebigkühler, Vorlage', 30, 410);
          const KX = 120, KY = 290, KR = 44, ang = 20, c0 = Math.cos(ang * Math.PI / 180), s0 = Math.sin(ang * Math.PI / 180), RT = (x, y) => [128 + (x - 128) * c0 - (y - 172) * s0, 172 + (x - 128) * s0 + (y - 172) * c0].map(v => +v.toFixed(1));
          const [ix, iy] = RT(350, 198), [ox, oy] = RT(180, 146), ex = 128 + 260 * c0, ey = 172 + 260 * s0, vx = ex + 10, vl = xg(s, '');
          xg(s, XSTATIV(30) + XMUFFE(30, 220, 108) + XKLEMME(KX, 220, 16) + XSTATIV(494) + XLINKS(494, 246, 338) + XKLEMME(330, 246, 24)
            + `<path d="M64 394V318q0 -28 56 -30q56 2 56 30V394Z" fill="#5a3a2e" stroke="#2a1a14"/><path d="M72 320q48 -22 96 0" fill="none" stroke="#ff7a3c" stroke-width="3"/>`
            + XRUND(KX, KY, KR, 150, 0.45, '#d4e4ff', 0.4, 'f3k') + `<rect x="${KX - 10}" y="142" width="20" height="10" rx="2" fill="#6a3a2e"/>`
            + `<g transform="rotate(${ang} 128 172)"><path d="M128 168h260v8h-260z" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".7"/><rect x="170" y="160" width="190" height="24" rx="4" fill="#7fb0ff" opacity=".18" stroke="#d6e6ff" stroke-opacity=".7"/><path d="M180 160v-14M350 184v14" stroke="#d6e6ff" stroke-opacity=".7" stroke-width="5"/></g>`
            + `<path d="M${ix} ${iy}q-4 40 -30 70" stroke="#4a6aa8" stroke-width="5" fill="none"/><path d="M${ox} ${oy}q-6 -30 30 -46" stroke="#4a6aa8" stroke-width="5" fill="none"/><path d="M${ex - 4} ${ey - 2}l14 10v26" fill="none" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="5"/>`
            + XL(150, 52, 'Thermometer', 124, 63) + XL(250, 112, 'Liebigkühler', 232, 210, 'Kühlwasser im Gegenstrom') + XL(186, 330, 'Rundkolben', 160, 300, 'Ethanol und Wasser') + XL(300, 372, 'Vorlage', vx - 20, 376, '', 1) + XL(12, 424, 'Heizpilz', 70, 382, '', 1)
            + `<text x="480" y="56" font-size="13" fill="#dfe6f5" text-anchor="end">Ethanol 78 °C</text><text x="480" y="74" font-size="13" fill="#aeb8d0" text-anchor="end">Wasser 100 °C</text>`);
          const th = xg(s, ''), dz = xg(s, ''); let T = 60, menge = 0;
          const drop = sv('circle', { cx: vx, cy: ey + 26, r: 3, fill: '#d4e4ff' }); s.append(drop);
          let t = 0; ctx.add({ tick(dt) { t = (t + dt) % 1.2; drop.setAttribute('cy', (ey + 26 + (REDUCED ? 0.5 : t) * 30).toFixed(1)); drop.setAttribute('opacity', T >= 78 && t < 1 ? 1 : 0); } });
          const set = v => { T = v; menge = v < 78 ? 0 : Math.max(menge, 0.08 + (v - 78) * 0.008); vl.innerHTML = XERLEN(vx, 316, 78, 70, menge, '#d4e4ff', 0.5); th.innerHTML = XTHERMO(KX, 60, 186, 0, 100, v) + `<text x="${KX + 34}" y="${130}" font-size="15" font-weight="700" fill="#ff8a80">${v} °C</text>`; dz.innerHTML = v >= 78 && !REDUCED ? `<path d="M${KX} 248V178l26 10" stroke="#fff" stroke-opacity=".12" stroke-width="10" fill="none"/>` : ''; ctx.cap(v < 78 ? 'Noch tropft nichts.' : v < 100 ? 'Vor allem Ethanol verdampft und tropft.' : 'Jetzt verdampft auch das Wasser.'); };
          slider(ctx, { label: 'Temperatur im Kolben', min: 40, max: 100, step: 2, value: 60, fmt: v => v + ' °C', on: set }); set(60); ctx.cap('');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die unterschiedlichen Siedetemperaturen', ok: 1 }, { t: 'Die unterschiedliche Teilchengröße', fb: 'Danach trennt ein Filter.' }, { t: 'Die unterschiedliche Farbe', fb: 'Beide Flüssigkeiten sind farblos.' }],
          ok: 'Bei 78 °C verdampft vor allem das Ethanol. Im Kühler kondensiert es und tropft ins Auffanggefäß.' })
      },
      {
        id: 'f6', pts: 2, erst: 4,
        q: 'Steinsalz ist Kochsalz, vermischt mit Gestein. In welcher Reihenfolge gewinnt man daraus reines Salz?',
        how: 'Tippe auf die Geräte: Was leisten sie?',
        scene: ctx => {
          const s = XBILD(ctx, 'Vier Laborgeräte: Abdampfschale über dem Brenner, Waage, Becherglas mit Glasstab, Trichter mit Filter', 160, 280);
          const mk = XMARK(s); const dev = (x, n, cap, m) => { const g = sv('g', {}); g.append(sv('rect', { x: x - 62, y: 168, width: 124, height: 228, rx: 10, fill: 'transparent', stroke: '#5058b0', 'stroke-dasharray': '4 4' })); xg(g, m + `<text x="${x}" y="424" font-size="13" fill="#aeb8d0" text-anchor="middle">${n}</text>`); s.append(g); tap(g, () => { mk(x - 62, 168, 124, 228); ctx.cap(cap); }, n); };
          dev(66, 'Abdampfschale', 'Das Wasser verdampft. Was darin gelöst war, bleibt in der Schale zurück.', XBRENNER(66, 'r') + XDREIFUSS(66, 232, 76) + XSCHALE(66, 226, 40, '#dfe8f5'));
          dev(196, 'Waage', 'Die Waage zeigt die Masse.', XWAAGE(196, '0,0'));
          dev(326, 'Becherglas', 'Im Wasser löst sich das Salz, das Gestein nicht.', XBECHER(286, 280, 80, 114, 0.6, '#7fb0ff') + `<path d="M350 262L316 388" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="5" stroke-linecap="round"/>` + [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${304 + i * 9}" cy="${386 - (i % 2) * 3}" r="3.4" fill="#8a8a8a"/>`).join(''));
          dev(456, 'Trichter mit Filter', 'Der Filter hält Ungelöstes zurück. Durch läuft nur die Lösung.', XERLEN(456, 314, 80, 74, 0.25, '#7fb0ff') + `<path d="M418 236h76l-30 42v44h-16v-44z" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".85" stroke-width="1.6"/><path d="M424 240h64l-32 36z" fill="#f4f6fb" opacity=".9"/>`);
          return s;
        },
        ui: Task.slots({ sym: false, html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]',
          chips: [C('lösen', 'in Wasser rühren'), C('filtrieren', 'filtrieren'), C('eindampfen', 'Filtrat eindampfen'), C('wiegen', 'Salz wiegen')], want: ['lösen', 'filtrieren', 'eindampfen', 'wiegen'],
          ok: 'Das Salz löst sich, der Filter hält das Gestein zurück, und beim Eindampfen bleibt das Salz übrig. Zum Schluss wird es gewogen.' })
      },
      {
        id: 'f7', pts: 2, erst: 2,
        q: 'Aus 50 g Steinsalz gewinnt die Klasse 40 g reines Salz. Wie groß ist der Massenanteil an Salz?',
        how: 'Wiege vorher und nachher.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Eine Waage mit Steinsalz, danach mit dem gewonnenen reinen Salz'), r = RND(21);
          s.append(sv('rect', { x: 70, y: 150, width: 160, height: 12, rx: 3, fill: '#8f9cc0' }), sv('rect', { x: 60, y: 162, width: 180, height: 42, rx: 6, fill: '#1b1070', stroke: '#5058b0' }));
          const disp = tx(s, 150, 190, '0 g', 'g'), heap = sv('g', {}); s.append(heap);
          const pile = (n, grey) => { heap.innerHTML = ''; heap.append(sv('path', { d: `M${150 - n} 150q${n} ${-n * 1.1} ${2 * n} 0z`, fill: '#eef2fb', stroke: '#8f9cc0' })); if (grey) for (let i = 0; i < 26; i++) heap.append(sv('circle', { cx: 150 + (r() - 0.5) * n * 1.4, cy: 146 - r() * n * 0.4, r: 2 + r() * 2, fill: '#8a8a8a' })); };
          qbox(ctx, s, 262, 100, 140, 'Massenanteil', '? %', '80 %');
          sbtn(ctx, 'Steinsalz wiegen', () => { pile(46, true); disp.textContent = '50 g'; ctx.cap('Vorher: 50 g Steinsalz'); });
          sbtn(ctx, 'reines Salz wiegen', () => { pile(42, false); disp.textContent = '40 g'; ctx.cap('Nachher: 40 g reines Salz'); });
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Anteil', post: '%', v: 80, tol: 0.5, nopm: true, diag: v => v === 40 ? 'Das ist die Masse des Salzes. Gefragt ist ihr Anteil an 50 g.' : v === 20 ? 'Das ist der Anteil des Gesteins.' : v === 125 || v === 1.25 ? 'Teile die Salzmasse durch die Gesamtmasse.' : v === 0.8 ? 'Als Prozentzahl: 0,8 = 80 %.' : null,
          ok: `${Z(`${FR('40 g', '50 g')} = 0,8 = 80 %`)}. Der Massenanteil gibt an, wie viel von einem Reinstoff im Gemisch steckt.` })
      },
      {
        id: 'f8', pts: 2, erst: { max: 1 },
        q: 'Eine Gruppe wiegt ihr Salz, solange es noch feucht ist. Was passiert mit dem berechneten Salzgehalt?',
        how: 'Trockne das Salz weiter und beobachte die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Abdampfschale mit feuchtem Salz auf einer Waage, daneben der berechnete Gehalt');
          s.append(sv('rect', { x: 60, y: 150, width: 160, height: 12, rx: 3, fill: '#8f9cc0' }), sv('rect', { x: 50, y: 162, width: 180, height: 42, rx: 6, fill: '#1b1070', stroke: '#5058b0' }), sv('path', { d: 'M90 120a50 26 0 0 0 100 0z', fill: '#d4dcf0' }));
          const salt = sv('path', { d: 'M104 124q36 -22 72 0z', fill: '#eef2fb' }), wet = sv('path', { d: 'M100 124a40 12 0 0 0 80 0z', fill: '#7fb0ff' }); s.append(salt, wet);
          const steam = [0, 1, 2].map(i => { const e = sv('path', { d: `M${118 + i * 22} 104c-6 -8 6 -14 0 -22`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2, 'stroke-linecap': 'round' }); s.append(e); return e; });
          const disp = tx(s, 140, 190, '', 'g'), pct = tx(s, 330, 120, '', 'y big'); tx(s, 330, 86, 'berechneter Gehalt', 'dim sm'); tx(s, 330, 152, 'Masse', 'dim sm'); s.append(sv('line', { x1: 306, y1: 158, x2: 354, y2: 158, stroke: '#9aa6c4', 'stroke-width': 1.5 })); tx(s, 330, 174, '50 g', 'dim sm');
          const set = t => { const m = 40 + 6 * Math.max(0, 1 - t / 6) ** 2, w = (m - 40) / 6; disp.textContent = dn(m, 1) + ' g'; pct.textContent = dn(m / 50 * 100, 0) + ' %'; wet.setAttribute('opacity', (0.7 * w).toFixed(2)); steam.forEach(e => e.setAttribute('opacity', (0.8 * w).toFixed(2))); };
          slider(ctx, { label: 'weiter trocknen', min: 0, max: 10, step: 1, value: 0, fmt: v => v + ' min', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er wird zu groß.', ok: 1 }, { t: 'Er wird zu klein.', fb: 'Das Wasser wird mitgewogen. Schau, wie sich der Gehalt beim Trocknen ändert.' }, { t: 'Er bleibt gleich.', fb: 'Trockne weiter und beobachte die Prozentzahl.' }],
          ok: 'Mitgewogenes Wasser täuscht mehr Salz vor. Zuverlässig wird das Ergebnis, wenn man trocknet, bis sich die Masse nicht mehr ändert, und den Versuch wiederholt.' })
      }
    ]
  },
  {
    block: 1, title: 'Gase und Indikatoren', sub: 'C9 SG 2',
    steps: [
      {
        id: 'gn1', pts: 2, erst: 4,
        q: 'In einem der vier Zylinder ist ein unbekanntes Gas X. Welches ist es?',
        how: 'Halte einen glimmenden Holzspan in jeden Zylinder.',
        scene: ctx => GASREIHE(ctx, 0),
        ui: Task.mc({ opts: [{ t: 'Sauerstoff', ok: 1 }, { t: 'Kohlenstoffdioxid', fb: 'In Kohlenstoffdioxid erlosch der Span.' }, { t: 'Stickstoff', fb: 'In Stickstoff erlosch der Span.' }],
          ok: 'Das ist die Glimmspanprobe: Sauerstoff fördert die Verbrennung, ein glimmender Span flammt auf.' })
      },
      {
        id: 'gn2', pts: 2, erst: 4,
        q: 'Klares Kalkwasser wird mit verschiedenen Gasen durchperlt. Welches Gas in der ausgeatmeten Luft trübt das Kalkwasser?',
        how: 'Leite jedes Gas in sein Glas und vergleiche.',
        scene: ctx => GASREIHE(ctx, 1),
        ui: Task.mc({ opts: [{ t: 'Kohlenstoffdioxid', ok: 1 }, { t: 'Sauerstoff', fb: 'Mit Sauerstoff blieb das Kalkwasser klar.' }, { t: 'Stickstoff', fb: 'Mit Stickstoff blieb das Kalkwasser klar.' }],
          ok: 'Das ist die Kalkwasserprobe: Kohlenstoffdioxid bildet mit Kalkwasser weißen, unlöslichen Kalk.' })
      },
      {
        id: 'gn3', pts: 2, erst: 4,
        q: 'Vier Reagenzgläser mit farblosen Gasen, eines davon ist unbekannt. Welches Gas ist X?',
        how: 'Halte jedes Glas mit der Öffnung an die Flamme.',
        scene: ctx => GASREIHE(ctx, 2),
        ui: Task.mc({ opts: [{ t: 'Wasserstoff', ok: 1 }, { t: 'Sauerstoff', fb: 'Bei Sauerstoff wurde die Flamme nur heller, es knallte nicht.' }, { t: 'Kohlenstoffdioxid', fb: 'Kohlenstoffdioxid löschte die Flamme.' }],
          ok: 'Das ist die Knallgasprobe: Wasserstoff verbrennt mit Luftsauerstoff zu Wasser, mit einem kleinen Knall.' })
      },
      {
        id: 'g1', pts: 2, erst: 3,
        q: 'Drei Nachweise für drei Gase. Was zeigt welches Ergebnis an?',
        how: 'Führe die Proben mit den Knöpfen durch.',
        scene: ctx => {
          const s = XBILD(ctx, 'Glimmspanprobe, Kalkwasserprobe und Knallgasprobe nebeneinander', 120, 320);
          const fl = sv('g', { opacity: 0, style: 'transition:opacity .4s' }), lw = xg(s, ''), pf = xg(s, '');
          xg(s, XRGST(90, 1, 0) + XRG(90, 230, 160, 34, 0, 'none') + `<path d="M90 300L130 150" stroke="#c8a060" stroke-width="5" stroke-linecap="round"/>` + XRGST(260, 1, 0) + `<path d="M268 170V378" stroke="#d6e6ff" stroke-opacity=".85" stroke-width="4"/>`
            + `<g transform="rotate(180 430 230)">${XRG(430, 160, 130, 34, 0, 'none')}</g>` + `<text x="90" y="428" font-size="13" fill="#ffc52e" text-anchor="middle">Glimmspanprobe</text><text x="260" y="428" font-size="13" fill="#ffc52e" text-anchor="middle">Kalkwasserprobe</text><text x="430" y="428" font-size="13" fill="#ffc52e" text-anchor="middle">Knallgasprobe</text>`);
          const glow = sv('circle', { cx: 90, cy: 300, r: 5, fill: '#ff6a3d' }); s.append(glow); xg(fl, `<path d="${flamePath(90, 300, 14, 30)}" fill="#ffc52e"/>`); s.append(fl);
          let trueb = 0; const zl = () => { lw.innerHTML = XRG(260, 230, 160, 34, 0.5, XMIX('#a8d8ff', '#f4f4f4', trueb), 0.35 + 0.55 * trueb); }; zl();
          let gelb = false; const zp = () => { pf.innerHTML = XBRENNER(430, '') + `<path d="${flamePath(430, 297, 12, 40)}" fill="${gelb ? '#ffc52e' : '#7fb0ff'}" opacity=".85"/>`; }; zp();
          const pop = tx(s, 430, 150, '', 'y big');
          sbtn(ctx, 'Glimmspan hinein', b => { b.disabled = true; fl.setAttribute('opacity', 1); glow.setAttribute('fill', '#ffc52e'); });
          sbtn(ctx, 'Gas einleiten', b => { b.disabled = true; trueb = 1; zl(); });
          sbtn(ctx, 'an die Flamme', b => { b.disabled = true; pop.textContent = 'plopp!'; gelb = true; zp(); ctx.later(() => { gelb = false; zp(); }, 500); });
          return s;
        },
        ui: Task.match({
          pairs: [['Glimmspan flammt auf', 'Sauerstoff'], ['Kalkwasser wird trüb', 'Kohlenstoffdioxid'], ['Pfeifendes Ploppen', 'Wasserstoff']],
          ok: 'Sauerstoff fördert die Verbrennung, Kohlenstoffdioxid trübt Kalkwasser, Wasserstoff verbrennt mit Knall.' })
      },
      {
        id: 'g5', pts: 2, erst: 3,
        q: 'Ein unbekanntes Gas wird mit drei Proben untersucht. Welches Gas ist es?',
        how: 'Führe alle drei Proben durch.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei Reagenzgläser mit einem unbekannten Gas für Glimmspanprobe, Kalkwasserprobe und Knallgasprobe', 120, 320);
          const lw = xg(s, '');
          xg(s, XRGST(90, 1, 0) + XRG(90, 230, 160, 34, 0, 'none') + `<path d="M90 300L130 150" stroke="#c8a060" stroke-width="5" stroke-linecap="round"/>` + XRGST(260, 1, 0) + `<path d="M268 170V378" stroke="#d6e6ff" stroke-opacity=".85" stroke-width="4"/>`
            + `<g transform="rotate(180 430 230)">${XRG(430, 160, 130, 34, 0, 'none')}</g>` + XBRENNER(430, '') + `<path d="${flamePath(430, 297, 12, 40)}" fill="#7fb0ff" opacity=".85"/>` + `<text x="90" y="428" font-size="13" fill="#ffc52e" text-anchor="middle">Glimmspanprobe</text><text x="260" y="428" font-size="13" fill="#ffc52e" text-anchor="middle">Kalkwasserprobe</text><text x="430" y="428" font-size="13" fill="#ffc52e" text-anchor="middle">Knallgasprobe</text>`);
          const glow = sv('circle', { cx: 90, cy: 300, r: 5, fill: '#ff6a3d', style: 'transition:fill 1.2s' }); s.append(glow);
          let trueb = 0; const zl = () => { lw.innerHTML = XRG(260, 230, 160, 34, 0.5, XMIX('#a8d8ff', '#f4f4f4', trueb), 0.35 + 0.55 * trueb); }; zl();
          const res = tx(s, 430, 150, '', 'dim');
          sbtn(ctx, 'Glimmspan hinein', b => { b.disabled = true; glow.setAttribute('fill', '#3a3a3a'); ctx.cap('Der Glimmspan erlischt.'); });
          sbtn(ctx, 'Gas einleiten', b => { b.disabled = true; trueb = 1; zl(); ctx.cap('Das Kalkwasser wird trüb.'); });
          sbtn(ctx, 'an die Flamme', b => { b.disabled = true; res.textContent = 'kein Ploppen'; ctx.cap('Nichts geschieht.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Kohlenstoffdioxid', ok: 1 }, { t: 'Sauerstoff', fb: 'Mit Sauerstoff wäre der Glimmspan aufgeflammt.' }, { t: 'Wasserstoff', fb: 'Wasserstoff hätte an der Flamme geploppt.' }],
          ok: 'Nur die Kalkwasserprobe fällt positiv aus: Es ist Kohlenstoffdioxid. Dass der Glimmspan erlischt, zeigt allein nur, dass kaum Sauerstoff da ist.' })
      },
      /*@ein*/
      { id: 'g2e1', pts: 1, ein: 1, erst: 3,
        q: 'In der Flasche sind 10 L Luft. Ein Fünftel davon ist Sauerstoff. Wie viele Liter Sauerstoff sind das?',
        how: 'Tippe auf die Teilchen: Welche sind Sauerstoff?',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Flasche mit Luftteilchen: Stickstoff- und Sauerstoffmoleküle');
          s.append(sv('path', { d: 'M110 14h44v22c0 10 64 14 64 46v124a10 10 0 0 1 -10 10h-152a10 10 0 0 1 -10 -10v-124c0-32 64-36 64-46z', fill: '#0c0640', stroke: '#d4dcf0', 'stroke-width': 2 }));
          const O = [3, 8, 12, 17], PL = [[131, 35], [69, 76], [147, 73], [107, 65], [191, 77], [93, 101], [125, 96], [154, 115], [187, 113], [65, 126], [116, 125], [194, 148], [66, 164], [97, 151], [134, 153], [168, 170], [75, 193], [140, 192], [107, 190], [192, 192]], ms = [], seen = new Set(), rd = tx(s, 330, 150, 'Sauerstoff gefunden: 0', 'dim sm');
          for (let i = 0; i < 20; i++) { const k = O.includes(i) ? 'O2' : 'N2', [x, y] = PL[i]; const g = mol(s, x, y, k, 7, { lab: false }); g.setAttribute('transform', `rotate(${(i * 47) % 180} ${x} ${y})`); const w = sv('g', {}); w.append(g); s.append(w); ms.push(w);
            tap(w, () => { ctx.cap(k === 'O2' ? 'Sauerstoff O₂' : 'Stickstoff N₂'); if (k === 'O2' && !seen.has(i)) { seen.add(i); w.firstChild.querySelectorAll('circle').forEach(c => c.setAttribute('stroke', '#ffc52e')); rd.textContent = `Sauerstoff gefunden: ${seen.size}`; } }, k === 'O2' ? 'Sauerstoffmolekül' : 'Stickstoffmolekül'); }
          wob(ctx, ms, 2.2, 1.6);
          mol(s, 300, 40, 'N2', 7, { lab: false }); tx(s, 322, 44, 'Stickstoff N₂', 'sm', 'start'); mol(s, 300, 66, 'O2', 7, { lab: false }); tx(s, 322, 70, 'Sauerstoff O₂', 'sm', 'start');
          tx(s, 330, 168, 'von 20 Teilchen', 'dim sm');
          qbox(ctx, s, 258, 178, 144, '10 L Luft', 'Sauerstoff: ? L', 'Sauerstoff: 2 L');
          return s;
        },
        done: REV,
        ui: Task.num({ sym: '<i>V</i>(Sauerstoff)', post: 'L', v: 2, tol: 0.05, nopm: true, diag: v => v === 8 ? 'Das wären vier Fünftel, also der Stickstoff.' : v === 5 ? `Ein Fünftel von 10 L ist ${FR('10 L', '5')}.` : v === 4 ? 'Vier von 20 Teilchen sind ein Fünftel. Gefragt sind aber Liter von 10 L.' : null,
          ok: `${Z(`${FR('10 L', '5')} = 2 L`)}. Auch von den 20 Teilchen ist ein Fünftel Sauerstoff: 4 Stück.` })
      },
      /*@/ein*/
      {
        id: 'g2', pts: 2, erst: 3,
        q: 'Ein Klassenzimmer enthält 200 m³ Luft. Wie viel davon ist Sauerstoff? Faustformel: ein Fünftel.',
        how: 'Tippe auf ein Gas in der Legende.',
        scene: ctx => { const s = board(ctx, 420, 230, 'Hundert Kästchen: 78 Stickstoff, 21 Sauerstoff, 1 andere Gase'), B = [], grp = i => i < 78 ? 0 : i < 99 ? 1 : 2;
          for (let i = 0; i < 100; i++) { const c = i % 10, r = Math.floor(i / 10), b = sv('rect', { x: 20 + c * 19, y: 16 + r * 19, width: 16, height: 16, rx: 3, fill: ['#7fb0ff', '#ff7a7a', '#ffc52e'][grp(i)], style: 'transition:opacity .3s' }); s.append(b); B.push(b); }
          [['#7fb0ff', 'Stickstoff 78 %', 'Fast vier Fünftel der Luft sind Stickstoff.'], ['#ff7a7a', 'Sauerstoff 21 %', '21 von 100 Kästchen: gut ein Fünftel.'], ['#ffc52e', 'andere Gase 1 %', 'Vor allem Argon, dazu wenig Kohlenstoffdioxid.']].forEach(([c, t, cap], i) => { const g = sv('g', {}); g.append(sv('rect', { x: 226, y: 32 + i * 40, width: 186, height: 32, rx: 6, fill: 'transparent' }), sv('rect', { x: 232, y: 40 + i * 40, width: 18, height: 18, rx: 3, fill: c })); tx(g, 258, 54 + i * 40, t, '', 'start'); s.append(g);
            tap(g, () => { B.forEach((b, j) => b.setAttribute('opacity', grp(j) === i ? 1 : 0.2)); ctx.cap(cap); }, t); });
          tx(s, 316, 190, 'gut 1/5 Sauerstoff', 'y'); return s; },
        ui: Task.num({ sym: '<i>V</i>(Sauerstoff)', post: 'm³', v: 40, tol: 2, nopm: true, diag: v => v === 160 ? 'Das wären vier Fünftel. Gefragt ist ein Fünftel.' : v === 20 ? `Ein Fünftel von 200 m³ ist ${FR('200 m³', '5')}.` : null,
          ok: `${Z(`${FR('200 m³', '5')} = 40 m³`)}. Genau gerechnet mit 21 % sind es 42 m³.` })
      },
      {
        id: 'g4', pts: 2, erst: { max: 1 },
        q: 'Beim Lindeverfahren wird Luft so stark gekühlt, dass sie flüssig wird. Dann wird sie langsam erwärmt. Welcher Stoff bleibt am längsten flüssig?',
        how: 'Erwärme die flüssige Luft mit dem Regler.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Isoliergefäß mit flüssiger Luft, aus der nacheinander Gase heraussieden'), x = 70, w = 140, top = 40, h = 170;
          s.append(sv('path', { d: `M${x - 10} ${top}V${top + h}H${x + w + 10}V${top}`, fill: 'none', stroke: '#8f9cc0', 'stroke-width': 3 }), sv('path', { d: `M${x} ${top}V${top + h - 10}H${x + w}V${top}`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }));
          const liq = sv('rect', { x: x + 2, width: w - 4, fill: '#cfe6ff', opacity: 0.75, style: 'transition:y .6s,height .6s,fill .6s' }); s.append(liq);
          const G = [['Stickstoff', -196, '#c39bff'], ['Argon', -186, '#ffc52e'], ['Sauerstoff', -183, '#ff7a7a']];
          G.forEach(([n, T, c], i) => { s.append(sv('circle', { cx: 268, cy: 76 + i * 30, r: 7, fill: c })); tx(s, 282, 81 + i * 30, n, 'sm', 'start'); tx(s, 410, 81 + i * 30, MI(T) + ' °C', 'dim sm', 'end'); }); tx(s, 336, 50, 'Siedetemperatur', 'dim sm');
          const B = [...Array(9)].map((_, i) => { const e = sv('circle', { r: 4, fill: 'none', 'stroke-width': 2 }); s.append(e); return { e, g: i % 3, ph: i * 0.37 }; });
          const th = tx(s, 336, 190, '', 'y big'); let T = -200, lv = 0.8, t = 0;
          const act = () => T >= -183 ? 2 : T >= -186 ? 1 : T >= -196 ? 0 : -1;
          const set = v => { T = v; const a = act(); lv = a < 0 ? 0.8 : a === 0 ? 0.42 : a === 1 ? 0.28 : 0.22; const y = top + h - 10 - (h - 10) * lv; liq.setAttribute('y', y.toFixed(1)); liq.setAttribute('height', ((h - 10) * lv).toFixed(1)); liq.setAttribute('fill', a === 2 ? '#7fa8ff' : '#cfe6ff'); th.textContent = MI(T) + ' °C'; ctx.cap(a < 0 ? 'Noch siedet nichts.' : `Jetzt siedet ${G[a][0]} heraus.`); };
          const draw = () => { const a = act(), surf = top + h - 10 - (h - 10) * lv; B.forEach(b => { const k = REDUCED ? 0.5 : (t * 0.8 + b.ph) % 1, on = b.g === a; b.e.setAttribute('stroke', G[b.g][2]); b.e.setAttribute('cx', x + 24 + ((b.ph * 311) % (w - 48))); b.e.setAttribute('cy', (top + h - 16 - k * (top + h - 16 - surf)).toFixed(1)); b.e.setAttribute('opacity', on ? (1 - k * 0.6).toFixed(2) : 0); }); };
          ctx.add({ tick(dt) { t += dt; draw(); } });
          slider(ctx, { label: 'Temperatur', min: -200, max: -180, step: 1, value: -200, fmt: v => MI(v) + ' °C', on: set }); set(-200); draw();
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sauerstoff', ok: 1 }, { t: 'Stickstoff', fb: 'Stickstoff hat die niedrigste Siedetemperatur. Er entweicht zuerst.' }, { t: 'Argon', fb: 'Argon siedet vor dem Sauerstoff heraus.' }],
          ok: 'Die Bestandteile der Luft trennen sich nach ihrer Siedetemperatur: Stickstoff entweicht zuerst, zurück bleibt vor allem Sauerstoff. Flüssiger Sauerstoff ist hellblau.' })
      },
      /*@ein*/
      { id: 'g3e1', pts: 1, ein: 1, erst: 2,
        q: 'Rotkohlsaft wird in Zitronensaft rot und bleibt in Wasser violett. Essig ist sauer wie Zitronensaft. Welche Farbe erwartest du in Essig?',
        how: 'Gib Rotkohlsaft in die beiden linken Gläser.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei Bechergläser mit Zitronensaft, Wasser und Essig; Rotkohlsaft wird zugegeben', 150, 290);
          const G = [[40, 'Zitronensaft', '#f3eaa0', '#e8204a'], [200, 'Wasser', '#eef2fb', '#8a5cd6'], [360, 'Essig', '#eef2fb', '#e8204a']].map(([x, n, f0, f1]) => { xg(s, XBECHER(x, 250, 120, 144, 0, 'none')); const l = sv('rect', { x: x + 4, y: 300, width: 112, height: 91, rx: 6, fill: f0, opacity: 0.45, style: 'transition:fill 1.2s,opacity 1.2s' }); s.append(l); xg(s, `<text x="${x + 60}" y="426" font-size="13" fill="#aeb8d0" text-anchor="middle">${n}</text>`); return { l, f1, x }; });
          const q = tx(s, 420, 350, '?', 'y big');
          const pour = g => { const st = sv('rect', { x: g.x + 56, y: 200, width: 8, height: 0, rx: 3, fill: '#8a5cd6', style: 'transition:height .5s' }); s.append(st); requestAnimationFrame(() => st.setAttribute('height', 100)); ctx.later(() => { st.remove(); g.l.setAttribute('fill', g.f1); g.l.setAttribute('opacity', 0.9); }, REDUCED ? 0 : 550); };
          sbtn(ctx, 'In Zitronensaft', b => { b.disabled = true; pour(G[0]); }); sbtn(ctx, 'In Wasser', b => { b.disabled = true; pour(G[1]); });
          ctx.reveal = () => { q.remove(); pour(G[2]); };
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'rot', ok: 1 }, { t: 'violett', fb: 'Violett bleibt er in Wasser. Essig ist aber sauer.' }, { t: 'grün', fb: 'Essig ist sauer wie Zitronensaft. Was zeigt der Saft dort?' }],
          ok: 'Rot zeigt eine saure Lösung an. Welche Farbe andere Lösungen ergeben, ordnest du gleich ein.' })
      },
      /*@/ein*/
      {
        id: 'g3', pts: 2, erst: 1,
        q: 'Rotkohlsaft als Indikator: sauer, neutral oder basisch?',
                scene: ctx => {
          const s = XBILD(ctx, 'Drei Reagenzgläser im Ständer und die Farbskala des Rotkohlsafts', 130, 310), T = [];
          xg(s, XRGST(110, 3, 150));
          [['Zitronensaft', '#ff3d6e'], ['Wasser', '#8a5cd6'], ['Seifenlauge', '#38c47a']].forEach(([n, c], i) => { const x = 110 + i * 150, l = sv('path', { d: `M${x - 15} 316V372a15 15 0 0 0 30 0V316Z`, fill: '#eef2fb', opacity: 0.25, style: 'transition:fill 1.2s, opacity 1.2s' }); s.append(l); T.push([l, c]); xg(s, XRG(x, 230, 160, 34, 0, 'none') + `<text x="${x}" y="426" font-size="13" fill="#dfe6f5" text-anchor="middle">${n}</text>`); });
          const sc = ['#ff3d6e', '#c04aa8', '#8a5cd6', '#4a7fe0', '#38c47a', '#e0d24a']; let m = ''; sc.forEach((c, i) => { m += `<rect x="${80 + i * 60}" y="148" width="60" height="18" fill="${c}"/>`; });
          [[110, 'sauer'], [230, 'neutral'], [320, 'basisch'], [440, 'stark basisch']].forEach(([x, n]) => { m += `<text x="${x}" y="184" font-size="12" fill="#aeb8d0" text-anchor="middle">${n}</text>`; }); xg(s, m + `<text x="76" y="162" font-size="12" fill="#dfe6f5" text-anchor="end">Farbskala</text>`);
          sbtn(ctx, 'Rotkohlsaft zugeben', b => { b.disabled = true; T.forEach(([l, c]) => { l.setAttribute('fill', c); l.setAttribute('opacity', 0.9); }); });
          return s;
        },
        ui: Task.classify({ cats: ['sauer', 'neutral', 'basisch'],
          items: [{ t: 'Zitrone', a: 0 }, { t: 'Wasser', a: 1 }, { t: 'Seifenlauge', a: 2 }, { t: 'Rohrreiniger (gelb)', a: 2 }],
          ok: 'Ein Indikator ist ein Farbstoff, dessen Farbe von der Lösung abhängt. Gelb steht für stark basisch.' })
      }
    ]
  },
  {
    block: 2, title: 'Merkmale einer Reaktion', sub: 'C9 SG 3',
    steps: [
      /*@ein*/
      { id: 'h1e1', pts: 1, ein: 1, erst: { max: 1 },
        q: 'Zucker wird in der Pfanne erhitzt. Er schmilzt, wird braun, riecht nach Karamell und am Ende schwarz. Wird er beim Abkühlen wieder zu weißem Zucker?',
        how: 'Erhitze den Zucker mit dem Regler und kühle ihn danach wieder ab.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zucker in einer Pfanne über einer Herdplatte'), r = RND(17);
          const plate = sv('rect', { x: 100, y: 176, width: 220, height: 12, rx: 4, fill: '#5b6788' }); s.append(plate);
          s.append(sv('path', { d: 'M96 140h228l-14 32h-200z', fill: '#2a3760', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('rect', { x: 324, y: 142, width: 84, height: 10, rx: 4, fill: '#5b6788' }));
          const pud = sv('ellipse', { cx: 210, cy: 140, rx: 90, ry: 7, fill: '#f3eaa0', opacity: 0 }); s.append(pud);
          const cr = [...Array(30)].map(() => { const e = sv('rect', { x: 150 + r() * 120, y: 128 + r() * 8, width: 5, height: 5, fill: '#eef2fb', transform: `rotate(${r() * 90})`, style: 'transform-box:fill-box;transform-origin:center' }); s.append(e); return e; });
          const smoke = [0, 1, 2].map(i => { const e = sv('path', { d: `M${180 + i * 30} 120c-8 -10 8 -18 0 -28c-8 -10 8 -18 0 -28`, fill: 'none', stroke: '#8f9cc0', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0 }); s.append(e); return e; });
          const th = tx(s, 404, 40, '', 'y', 'end'); let mx = 20;
          const col = T => T < 160 ? null : T < 180 ? '#f3eaa0' : T < 200 ? '#e0a040' : T < 220 ? '#a0582a' : T < 240 ? '#5c2e14' : '#1e1410';
          const set = T => { mx = Math.max(mx, T); th.textContent = T + ' °C'; plate.setAttribute('fill', T > 40 ? '#ff8a4c' : '#5b6788');
            cr.forEach(e => e.setAttribute('opacity', mx >= 160 ? 0 : 1)); pud.setAttribute('opacity', mx >= 160 ? 1 : 0); if (col(mx)) pud.setAttribute('fill', col(mx));
            smoke.forEach(e => e.setAttribute('opacity', T >= 200 ? (T >= 240 ? 0.9 : 0.5) : 0));
            ctx.cap(mx >= 180 && T < 100 ? 'Abgekühlt bleibt die Masse braun und hart.' : T >= 240 ? 'Schwarz und rauchig: Es riecht verbrannt.' : T >= 180 ? 'Er wird braun und riecht nach Karamell.' : T >= 160 ? 'Der Zucker schmilzt.' : ''); };
          slider(ctx, { label: 'Temperatur', min: 20, max: 250, step: 10, value: 20, fmt: v => v + ' °C', on: set }); set(20);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein: Es sind neue Stoffe entstanden.', ok: 1 }, { t: 'Ja, wie Eis wieder zu Eis wird.', fb: 'Erhitze bis zum Braunwerden und kühle dann ab. Was bleibt in der Pfanne?' }, { t: 'Ja, wenn man Wasser dazugibt.', fb: 'Wasser löst die braune Masse, aber weißer Zucker kommt nicht zurück.' }],
          ok: 'Braune Farbe, neuer Geruch, schwarze Kohle: Es sind neue Stoffe mit neuen Eigenschaften entstanden. Das ist das Kennzeichen einer chemischen Reaktion.' })
      },
      /*@/ein*/
      {
        id: 'h1', pts: 2, erst: 2,
        q: 'Chemische Reaktion oder nur ein physikalischer Vorgang?',
        how: 'Erwärme das Eis und kühle es wieder ab. Dann zünde das Holz an.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Eis schmilzt zu Wasser, Holz verbrennt zu Asche und Gasen');
          const ice = sv('g', { opacity: 0.92, style: 'transition:transform 1.2s,opacity 1.2s;transform-box:fill-box;transform-origin:center bottom' }); ice.innerHTML = '<path d="M34 66l26 -10l30 8l-26 11z" fill="#e6f8ff"/><path d="M34 66l30 9v37l-28 -10z" fill="#a8dcf4"/><path d="M90 64l-26 11v37l24 -12z" fill="#7fbfe0"/><path d="M42 74l10 3v14l-9 -3z" fill="#fff" opacity=".55"/><path d="M70 82l12 -6M60 62l12 3" stroke="#fff" stroke-opacity=".7" stroke-width="1.6"/>'; s.append(ice); arrowR(s, 98, 128, 85);
          const liq = beaker(s, 136, 70, 50, 50, '#7fb0ff', 0.6); liq.style.transition = 'y 1.2s,height 1.2s'; tx(s, 112, 160, 'Wasser bleibt Wasser', 'b sm');
          const wood = sv('g', { style: 'transition:transform 2s;transform-box:fill-box;transform-origin:center' }); wood.innerHTML = '<rect x="234" y="84" width="62" height="25" rx="8" fill="#8a5a2a"/><path d="M248 90h28M256 97h34M246 103h22" stroke="#5a3818" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="239" cy="96.5" rx="7" ry="12.5" fill="#d9b070" stroke="#8a5a2a"/><ellipse cx="239" cy="96.5" rx="4" ry="7.5" fill="none" stroke="#a8783c"/><ellipse cx="239" cy="96.5" rx="1.5" ry="3" fill="none" stroke="#a8783c"/>'; const wz = 0, fl = sv('path', { d: flamePath(266, 92, 26, 40), fill: '#ffc52e', opacity: 0, style: 'transition:opacity .4s' }); s.append(wood, fl); arrowR(s, 304, 334, 85);
          const ash = sv('path', { d: 'M338 109q6 -8 12 -8q6 -9 14 -4q8 -2 11 5q6 1 9 7z', fill: '#8f9cc0', opacity: 0, style: 'transition:opacity 1s' }); s.append(ash);
          const sm = [[352, 70], [368, 54], [360, 36]].map(([x, y]) => { const c = sv('circle', { cx: x, cy: y, r: 6, fill: 'none', stroke: '#8f9cc0', opacity: 0, style: 'transition:opacity 1s' }); s.append(c); return c; }); tx(s, 310, 160, 'neue Stoffe entstehen', 'y sm');
          let warm = false; sbtn(ctx, 'Eis erwärmen', b => { warm = !warm; ice.style.transform = warm ? 'scale(1,0)' : ''; ice.style.opacity = warm ? 0 : ''; liq.setAttribute('y', warm ? 82 : 90); liq.setAttribute('height', warm ? 36 : 28); b.textContent = warm ? 'Wieder abkühlen' : 'Eis erwärmen'; ctx.cap(warm ? 'Aus Eis wird flüssiges Wasser.' : 'Das Wasser gefriert wieder zu Eis. Der Vorgang lässt sich umkehren.'); });
          sbtn(ctx, 'Holz anzünden', b => { b.disabled = true; fl.setAttribute('opacity', 1); wood.style.transform = 'scale(.15,.6)'; ctx.later(() => { fl.setAttribute('opacity', 0); ash.setAttribute('opacity', 1); sm.forEach(c => c.setAttribute('opacity', 1)); ctx.cap('Asche, Kohlenstoffdioxid und Wasserdampf. Zu Holz werden sie nicht wieder.'); }, REDUCED ? 0 : 2000); });
          return s; },
        ui: Task.classify({ cats: ['Reaktion', 'keine'],
          items: [{ t: 'Wasser verdampft', a: 1 }, { t: 'Eisen rostet', a: 0 }, { t: 'Zucker löst sich', a: 1, fb: 'Beim Eindampfen ist der Zucker wieder da.' }, { t: 'Holz verbrennt', a: 0 }],
          ok: 'Eine chemische Reaktion erkennt man an neuen Stoffen mit neuen Eigenschaften. Dabei wird immer auch Energie umgesetzt.' })
      },
      {
        id: 'h2', pts: 2, erst: 4,
        q: 'Wird Energie frei (exotherm) oder muss sie zugeführt werden (endotherm)?',
        how: 'Lass die vier Vorgänge ablaufen und vergleiche die Energie vorher und nachher.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Links ein Vorgang, rechts die Energie der Stoffe vorher und nachher'), L = xg(s, ''), R = xg(s, '');
          const heiz = (x, y, c) => `<path d="M${x} ${y}q-6 -8 0 -15t0 -15M${x + 18} ${y}q-6 -8 0 -15t0 -15M${x + 36} ${y}q-6 -8 0 -15t0 -15" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
          const V = [
            ['Holz anzünden', 1, '<rect x="50" y="160" width="100" height="16" rx="8" fill="#8a5a2a"/><rect x="62" y="146" width="80" height="15" rx="7" fill="#a67038"/>', '<path d="M100 148c-34 -18 -18 -54 0 -84c18 30 34 66 0 84z" fill="#ff9a2a"/><path d="M100 148c-16 -10 -9 -28 0 -44c9 16 16 34 0 44z" fill="#ffd34d"/>', 'Das Holz brennt weiter und heizt die Umgebung.'],
            ['Wasser zerlegen', 0, '<path d="M50 80V178H150V80" fill="none" stroke="#d6e6ff" stroke-width="2"/><rect x="52" y="104" width="96" height="73" fill="#7fb0ff" opacity=".5"/><path d="M76 60V160M124 60V160" stroke="#8a93a6" stroke-width="6"/><path d="M76 60V44H90M124 60V44H110" fill="none" stroke="#d4dcf0" stroke-width="2"/><rect x="88" y="34" width="24" height="20" rx="3" fill="#ffc52e"/>', [...Array(12)].map((_, i) => `<circle cx="${(i % 3 ? 76 : 124) + (i % 2 ? 9 : -9)}" cy="${112 + (i * 17) % 52}" r="${2 + i % 2}" fill="none" stroke="#fff"/>`).join(''), 'Nur solange die Batterie Strom liefert, steigen Gasblasen auf.'],
            ['Pflanze beleuchten', 0, '<path d="M76 150h48l-7 30h-34z" fill="#b8572e"/><path d="M100 150V88" stroke="#4f9a4a" stroke-width="4"/><path d="M100 122q-34 -4 -38 -30q32 0 38 30zM100 108q34 -4 38 -30q-32 0 -38 30z" fill="#5fb85a"/>', '<circle cx="34" cy="40" r="16" fill="#ffd34d"/><path d="M52 50L74 76M56 40L96 70M46 58L58 86" stroke="#ffd34d" stroke-width="3" stroke-dasharray="6 5"/>', 'Nur im Licht entsteht in den Blättern Zucker.'],
            ['Wärmepad öffnen', 1, '<rect x="50" y="116" width="100" height="60" rx="10" fill="#d4dcf0"/><text x="100" y="151" font-size="14" fill="#1b2540" text-anchor="middle">Eisenpulver</text>', heiz(82, 106, '#ff8a80'), 'Luft kommt an das Eisenpulver, es rostet. Das Pad bleibt stundenlang warm.']];
          const Y = [84, 150]; let k = -1, t = 0;
          const zeig = () => { const ex = k < 0 ? 0 : V[k][1], a = ex ? Y[0] : Y[1], z = ex ? Y[1] : Y[0], q = Math.min(1, t), y = a + (z - a) * q;
            R.innerHTML = '<path d="M206 200V28M206 200H404" stroke="#8f9cc0" stroke-width="1.6" fill="none"/><path d="M206 20l-5 9h10z" fill="#8f9cc0"/><text x="216" y="30" class="t dim sm" text-anchor="start">Energie der Stoffe</text>'
              + (k < 0 ? '' : `<path d="M220 ${a}H280" stroke="#7fb0ff" stroke-width="5"/><text x="250" y="216" class="t dim sm" text-anchor="middle">vorher</text>` + (q > 0.02 ? `<path d="M326 ${y.toFixed(1)}H386" stroke="#ffc52e" stroke-width="5"/><text x="356" y="216" class="t dim sm" text-anchor="middle">nachher</text><path d="M280 ${a}H386" stroke="#7fb0ff" stroke-dasharray="3 5"/>` : '')
              + (q >= 1 ? `<path d="M356 ${a}V${z + (ex ? -12 : 12)}" stroke="#eef2fb" stroke-width="2.4"/><path d="M356 ${z + (ex ? -4 : 4)}l-6 ${ex ? -9 : 9}h12z" fill="#eef2fb"/>` : '')); };
          const los = i => { k = i; t = 0; L.innerHTML = V[i][2] + V[i][3]; ctx.cap(V[i][4]); if (REDUCED) t = 1; zeig(); };
          L.innerHTML = V[0][2]; zeig(); if (!REDUCED) ctx.add({ tick(dt) { if (k >= 0 && t < 1) { t += dt * 0.9; zeig(); } } });
          V.forEach((v, i) => sbtn(ctx, v[0], () => los(i)));
          return s; },
        ui: Task.classify({ cats: ['exotherm', 'endotherm'],
          items: [{ t: 'Holz verbrennt.', a: 0 }, { t: 'Wasser wird mit Strom zerlegt.', a: 1, fb: 'Ohne Batterie hört es auf. Die Energie muss zugeführt werden.' }, { t: 'Pflanzen bauen mit Licht Zucker auf.', a: 1, fb: 'Die Energie kommt aus dem Licht.' }, { t: 'Im Wärmepad rostet Eisenpulver.', a: 0 }],
          ok: 'Bei exothermen Reaktionen haben die Produkte weniger Energie als die Ausgangsstoffe, bei endothermen mehr.' })
      },
      /*@ein*/
      { id: 'h3e1', pts: 1, ein: 1, erst: 2,
        q: 'Die griechische Sage erzählt: Prometheus brachte den Menschen das Feuer, als Glut versteckt in einem hohlen Fenchelstängel. Holz liegt an der Luft und brennt trotzdem nicht von selbst. Wozu braucht es die Glut?',
        how: 'Leg die Glut an das Holz. Zieh den Stängel danach wieder weg.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Ein Holzscheit, daneben ein hohler Pflanzenstängel mit Glut an der Spitze');
          s.append(sv('rect', { x: 20, y: 186, width: 380, height: 10, rx: 4, fill: '#5058b0' }));
          s.append(sv('rect', { x: 210, y: 150, width: 150, height: 36, rx: 16, fill: '#a0703c', stroke: '#5c3a16', 'stroke-width': 1.6 }), sv('ellipse', { cx: 216, cy: 168, rx: 8, ry: 17, fill: '#d9a86c', stroke: '#5c3a16', 'stroke-width': 1.4 }), sv('path', { d: 'M240 160h90M250 174h80', stroke: '#5c3a16', 'stroke-width': 1.2, opacity: 0.6 }));
          const st = sv('g', { style: 'transition:transform 1.2s' }); st.append(sv('rect', { x: -170, y: -6, width: 170, height: 12, rx: 6, fill: '#b8c870', stroke: '#6a7a30', 'stroke-width': 1.2 }), sv('path', { d: 'M-140 -6v12M-90 -6v12M-40 -6v12', stroke: '#6a7a30', 'stroke-width': 1.2 }));
          const ember = sv('circle', { cx: 0, cy: 0, r: 5, fill: '#ff6a3d' }); st.append(ember); st.setAttribute('transform', 'translate(150 120) rotate(14)'); s.append(st);
          const fl = [0, 1, 2].map(i => { const e = sv('path', { d: flamePath(250 + i * 40, 150, 26 - (i % 2) * 6, 50 - (i % 2) * 12), fill: i % 2 ? '#ff8a4c' : '#ffc52e', opacity: 0, style: `transform-box:fill-box;transform-origin:center bottom` }); s.append(e); return e; });
          const rd = tx(s, 404, 34, 'Holz: 20 °C', 'y', 'end'); tx(s, 404, 54, 'Zündtemperatur: etwa 300 °C', 'dim sm', 'end');
          let T = 20, mode = 0, t = 0, b2 = null;
          const show = () => { rd.textContent = mode === 2 ? 'Holz brennt' : `Holz: ${dn(T, 0)} °C`; fl.forEach(e => e.setAttribute('opacity', mode === 2 ? 0.95 : 0)); };
          ctx.add({ tick(dt) { t += dt; ember.setAttribute('r', (5 + Math.sin(t * 6)).toFixed(1));
            if (mode === 1) { T = Math.min(300, T + dt * 160); if (T >= 300) { mode = 2; b2.disabled = false; ctx.cap('Das Holz brennt.'); } show(); }
            if (mode === 2 && !REDUCED) fl.forEach((e, i) => e.style.transform = `scale(${(1 + 0.08 * Math.sin(t * 9 + i * 2)).toFixed(3)},${(1 + 0.12 * Math.sin(t * 7 + i)).toFixed(3)})`); } });
          sbtn(ctx, 'Glut anlegen', b => { b.disabled = true; st.setAttribute('transform', 'translate(214 156) rotate(14)'); ctx.cap('Die Glut erhitzt das Holz.'); if (REDUCED) { T = 300; mode = 2; b2.disabled = false; show(); } else ctx.later(() => { mode = 1; }, 1200); });
          b2 = sbtn(ctx, 'Stängel wegziehen', b => { b.disabled = true; st.setAttribute('transform', 'translate(60 110) rotate(14)'); ctx.cap('Ohne Glut brennt das Feuer weiter.'); }); b2.disabled = true;
          show(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie bringt das Holz auf die nötige Zündtemperatur.', ok: 1 }, { t: 'Sie liefert die Energie, solange das Feuer brennt.', fb: 'Zieh den Stängel weg: Brennt das Feuer weiter?' }, { t: 'Ohne Glut fehlt dem Holz der Sauerstoff.', fb: 'Luft ist rings um das Holz, auch ohne Glut.' }],
          ok: 'Viele Reaktionen brauchen einen Anstoß, obwohl sie danach Energie abgeben. Diesen Anstoß nennt man Aktivierung.' })
      },
      /*@/ein*/
      {
        id: 'h3', pts: 2, erst: 1,
        q: 'Auch Holz muss erst angezündet werden. Was bewirkt ein Katalysator?',
        how: 'Vergleiche die Kurven mit und ohne Katalysator.',
        scene: ctx => { const s = board(ctx, 420, 236, 'Energiediagramm mit Aktivierungsenergie, mit Katalysator niedriger'); eaxes(s, 50, 34, 330, 190);
          s.append(sv('path', { class: 'cv', d: ecurve(50, 330, 140, 196, 60) })); tx(s, 60, 160, 'vorher', 'dim sm', 'start'); tx(s, 376, 186, 'nachher', 'dim sm', 'end');
          s.append(sv('line', { x1: 112, y1: 140, x2: 232, y2: 140, stroke: '#8f9cc0', 'stroke-dasharray': '4 4' }), sv('line', { x1: 120, y1: 60, x2: 215, y2: 60, stroke: '#ffc52e', 'stroke-dasharray': '3 4', opacity: 0.6 })); arrowL(s, 120, 140, 120, 62, '#ffc52e'); tx(s, 126, 50, 'Aktivierungsenergie', 'y sm', 'start');
          const kat = sv('path', { class: 'cv g', d: ecurve(50, 330, 140, 196, 112), opacity: 0, style: 'transition:opacity .6s' }); s.append(kat); const kt = tx(s, 215, 178, '', 'g sm');
          sbtn(ctx, 'mit Katalysator', b => { b.disabled = true; kat.setAttribute('opacity', 1); kt.textContent = 'grün: mit Katalysator'; }); return s; },
        ui: Task.mc({ opts: [{ t: 'Er senkt die Aktivierungsenergie der Reaktion.', ok: 1 }, { t: 'Er liefert der Reaktion die zusätzlich nötige Energie.', fb: 'Vorher und nachher liegen auf derselben Höhe wie ohne Katalysator.' }, { t: 'Er wird bei der Reaktion verbraucht.', fb: 'Ein Katalysator liegt nach der Reaktion unverändert vor.' }],
          ok: 'Der Katalysator öffnet einen leichteren Weg. Die Reaktion springt schneller an, das Ergebnis ist dasselbe.' })
      },
      {
        id: 'h4', pts: 2, erst: 3,
        q: 'Ein Feuer braucht Brennstoff, Sauerstoff und die Zündtemperatur. Was wird bei jeder Löschart entzogen?',
        how: 'Tippe auf eine Ecke des Dreiecks, um sie wegzunehmen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Branddreieck mit den Ecken Brennstoff, Sauerstoff und Zündtemperatur, in der Mitte eine Flamme');
          const P = [[210, 34, 'Zündtemperatur', '#ff8a80'], [80, 196, 'Brennstoff', '#d9a86c'], [340, 196, 'Sauerstoff', '#7fb0ff']], on = [1, 1, 1];
          const sides = [[0, 1], [1, 2], [2, 0]].map(([a, b]) => { const l = sv('line', { x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1], stroke: '#ffc52e', 'stroke-width': 4, 'stroke-linecap': 'round', style: 'transition:opacity .4s' }); s.append(l); return [l, a, b]; });
          const fl = sv('path', { d: flamePath(210, 160, 40, 76), fill: '#ffc52e', style: 'transition:opacity .5s' }), fl2 = sv('path', { d: flamePath(210, 160, 22, 44), fill: '#ff8a4c', style: 'transition:opacity .5s' }); s.append(fl, fl2);
          const upd = () => { const ok = on.every(Boolean); [fl, fl2].forEach(e => e.setAttribute('opacity', ok ? 1 : 0)); sides.forEach(([l, a, b]) => l.setAttribute('opacity', on[a] && on[b] ? 1 : 0.15)); };
          P.forEach(([x, y, n, c], i) => { const g = sv('g', { style: 'transition:opacity .4s' }); g.append(sv('rect', { x: x - 66, y: y - 18, width: 132, height: 34, rx: 9, fill: '#1b1070', stroke: c, 'stroke-width': 2 })); tx(g, x, y + 5, n, 'sm'); s.append(g);
            tap(g, () => { on[i] = 1 - on[i]; g.setAttribute('opacity', on[i] ? 1 : 0.35); upd(); ctx.cap(on.every(Boolean) ? 'Alle drei sind da: Es brennt.' : `Ohne ${n.replace('Zündtemperatur', 'genug Wärme')} erlischt das Feuer.`); }, n); });
          upd(); return s;
        },
        ui: Task.match({
          pairs: [['Deckel auf den brennenden Topf', 'Sauerstoff'], ['Lagerfeuer mit Wasser löschen', 'Zündtemperatur'], ['Gashahn zudrehen', 'Brennstoff']],
          ok: 'Fehlt eine Ecke, erlischt das Feuer. Brennendes Fett aber nie mit Wasser löschen: Das Wasser verdampft schlagartig und schleudert das Fett heraus. Dort hilft der Deckel.' })
      },
      {
        id: 'h5', pts: 2, erst: 2,
        q: 'Wasserstoff verbrennt zu Wasser. Dabei werden Bindungen gespalten und neue gebildet. Wo wird Energie gebraucht, wo wird sie frei?',
        how: 'Spalte zuerst die Bindungen, dann bilde die neuen. Beobachte die Energie rechts.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Zwei Wasserstoffmoleküle und ein Sauerstoffmolekül, rechts ein Energiediagramm'), u = 13;
          const A = [['H', [40, 50], [30, 30], [190, 82]], ['H', [62, 50], [96, 40], [226, 82]], ['H', [40, 170], [30, 196], [190, 162]], ['H', [62, 170], [96, 190], [226, 162]], ['O', [96, 110], [130, 80], [208, 70]], ['O', [120, 110], [150, 150], [208, 150]]].map(([e, a, b, c]) => ({ a, b, c, g: atom(s, 0, 0, u * (ELR[e] || 1), e) }));
          const X0 = 290, Y = [150, 76, 200]; eaxes(s, X0, 26, 116, 190);
          const lv = sv('line', { x1: X0 + 10, x2: X0 + 40, y1: Y[0], y2: Y[0], stroke: '#d4dcf0', 'stroke-width': 3 }); s.append(lv);
          const l1 = sv('line', { x1: X0 + 44, x2: X0 + 74, y1: Y[1], y2: Y[1], stroke: '#ff8a80', 'stroke-width': 3, opacity: 0 }), l2 = sv('line', { x1: X0 + 78, x2: X0 + 108, y1: Y[2], y2: Y[2], stroke: '#4fd494', 'stroke-width': 3, opacity: 0 }); s.append(l1, l2);
          const t1 = tx(s, X0 + 59, Y[1] - 8, 'Atome einzeln', 'r sm'), t2 = tx(s, X0 + 93, Y[2] - 8, 'Wasser', 'g sm'); t1.setAttribute('opacity', 0); t2.setAttribute('opacity', 0); tx(s, X0 + 25, Y[0] - 8, 'vorher', 'dim sm');
          const go = (from, to, fin) => { const P = a => [a[from], a[to]]; const put = k => A.forEach(o => { const [p, q] = P(o); o.g.setAttribute('transform', `translate(${(p[0] + (q[0] - p[0]) * k).toFixed(1)} ${(p[1] + (q[1] - p[1]) * k).toFixed(1)})`); });
            if (REDUCED) { put(1); fin(); return; } let k = 0; const o = ctx.add({ tick(dt) { k = Math.min(1, k + dt / 1.4); put((1 - Math.cos(Math.PI * k)) / 2); if (k === 1) { TICK.delete(o); fin(); } } }); };
          A.forEach(o => o.g.setAttribute('transform', `translate(${o.a[0]} ${o.a[1]})`));
          let b2 = null;
          sbtn(ctx, 'Bindungen spalten', b => { b.disabled = true; go('a', 'b', () => { l1.setAttribute('opacity', 1); t1.setAttribute('opacity', 1); b2.disabled = false; ctx.cap('Lies am Diagramm ab: Steigt die Energie oder sinkt sie?'); }); });
          b2 = sbtn(ctx, 'Neue Bindungen bilden', b => { b.disabled = true; go('b', 'c', () => { l2.setAttribute('opacity', 1); t2.setAttribute('opacity', 1); ctx.cap('Vergleiche den Anfang mit dem Ende.'); }); }); b2.disabled = true;
          return s;
        },
        ui: Task.classify({ cats: ['braucht Energie', 'setzt Energie frei'],
          items: [{ t: 'Bindungen zwischen den H-Atomen spalten', a: 0 }, { t: 'Bindung zwischen den O-Atomen spalten', a: 0 }, { t: 'Bindungen zwischen O- und H-Atomen bilden', a: 1 }, { t: 'die Reaktion insgesamt', a: 1, fb: 'Vergleiche „vorher“ und „Wasser“ im Diagramm.' }],
          ok: 'Spalten kostet Energie, Bilden setzt sie frei. Wird beim Bilden mehr frei, als das Spalten gekostet hat, ist die Reaktion exotherm.' })
      },
      {
        id: 'h6', pts: 2, erst: { max: 1 },
        q: 'Ein Teelicht erwärmt 100 g Wasser um 10 °C. Um 1 g Wasser um 1 °C zu erwärmen, braucht man 4,2 J. Wie viel Wärme hat das Wasser aufgenommen?',
        how: 'Lass das Teelicht brennen und lies das Thermometer ab.',
        scene: ctx => {
          const s = XBILD(ctx, 'Eine Blechdose mit 100 g Wasser auf einem Dreifuß über einem Teelicht, darin ein Thermometer', 110, 330);
          xg(s, `<rect x="124" y="376" width="52" height="18" rx="4" fill="#d4dcf0" stroke="#9aa2b4"/><rect x="128" y="372" width="44" height="6" rx="2" fill="#efe6cf"/><path d="M150 372v-7" stroke="#2b2b2b" stroke-width="1.6"/>` + XDREIFUSS(150, 300, 120)
            + `<rect x="104" y="214" width="92" height="84" rx="4" fill="#b8c0cc" stroke="#6b7590"/><rect x="104" y="214" width="92" height="8" fill="#d8dde6"/><rect x="108" y="226" width="84" height="68" fill="#7fb0ff" opacity=".5"/>`
            + XSTATIV(40, 120) + XMUFFE(40, 150, 166) + XKLEMME(174, 150, 10) + XL(250, 236, 'Blechdose', 196, 256, '100 g Wasser') + XL(250, 300, 'Dreifuß', 206, 304) + XL(250, 360, 'Teelicht', 178, 380) + XL(250, 176, 'Thermometer', 180, 190));
          const fl = XFLAMME(s, 150, 365), th = xg(s, '');
          const rd = tx(s, 480, 150, '', 'y big', 'end');
          qbox(ctx, s, 352, 190, 150, 'Wärme im Wasser', 'Q = ?', 'Q = 4,2 kJ');
          const set = t => { const T = 20 + 2 * t; th.innerHTML = XTHERMO(174, 120, 292, 10, 40, T); rd.textContent = dn(T, 0) + ' °C'; fl.style.opacity = t > 0 && t < 5 ? 1 : 0; ctx.cap(t >= 5 ? 'Von 20 °C auf 30 °C: 10 °C wärmer.' : ''); };
          slider(ctx, { label: 'Brenndauer', min: 0, max: 5, step: 0.5, value: 0, fmt: v => dn(v, 1) + ' min', on: set }); set(0);
          return s;
        },
        ui: Task.num({ sym: '<i>Q</i>', post: 'kJ', v: 4.2, tol: 0.05, nopm: true, diag: v => v === 4200 ? 'Das sind Joule. Gefragt ist in Kilojoule: 1000 J = 1 kJ.' : Math.abs(v - 0.42) < 0.01 || v === 420 ? 'Es sind 100 g Wasser, nicht 10 g.' : v === 42 ? 'Prüfe die Einheit: 4,2 J · 100 · 10 = 4200 J.' : null,
          ok: `${Z('Q = 4,2 J · 100 · 10 = 4200 J = 4,2 kJ')}. Ein Teil der Wärme geht an Luft und Dose verloren. Das Teelicht hat also mehr abgegeben, als das Wasser aufgenommen hat.` })
      }
    ]
  },
  {
    block: 2, title: 'Atome ordnen sich neu', sub: 'C9 SG 3',
    steps: [
      /*@ein*/
      { id: 'i1e1', pts: 1, ein: 1, erst: 1,
        q: 'Ein Blatt Papier verbrennt auf einer Waage. Danach zeigt sie viel weniger an. Wo ist die fehlende Masse?',
        how: 'Zünde das Papier an und beobachte Waage und Luft darüber.',
        scene: ctx => {
          const s = XBILD(ctx, 'Ein Blatt Papier in einer Porzellanschale auf einer Digitalwaage', 110, 330);
          xg(s, `<rect x="120" y="334" width="280" height="60" rx="8" fill="url(#x-ru)" stroke="#8a93a6"/><rect x="140" y="320" width="240" height="14" rx="3" fill="#c8ccd6" stroke="#8a93a6"/><rect x="190" y="346" width="140" height="34" rx="3" fill="#1b2414"/>` + XSCHALE(260, 300, 70)
            + XL(100, 240, 'Porzellanschale', 200, 300, '', 1) + XL(420, 300, 'Digitalwaage', 400, 350));
          const disp = tx(s, 318, 372, '5,0 g', 'g', 'end'); disp.style.fontFamily = 'ui-monospace,Menlo,Consolas,monospace'; disp.style.fontSize = '20px';
          const paper = sv('rect', { x: 210, y: 290, width: 100, height: 10, rx: 1, fill: '#eef2fb', style: 'transform-box:fill-box;transform-origin:center bottom' }), ash = sv('path', { d: 'M244 300q16 -10 32 0z', fill: '#5b6788', opacity: 0 }); s.append(paper, ash);
          const fl = sv('path', { d: flamePath(260, 292, 54, 70), fill: '#ffc52e', opacity: 0 }); s.append(fl);
          const sm = [...Array(6)].map((_, i) => { const e = sv('circle', { r: 8, fill: 'none', stroke: '#8f9cc0', 'stroke-width': 2, opacity: 0 }); s.append(e); return { e, x: 228 + i * 13, ph: i / 6 }; });
          let k = -1, t = 0;
          const put = () => { const q = clamp(k, 0, 1); paper.style.transform = `scale(${(1 - 0.85 * q).toFixed(2)},1)`; fl.setAttribute('opacity', k >= 0 && k < 1 ? 0.9 : 0); ash.setAttribute('opacity', q > 0.8 ? 1 : 0); disp.textContent = (5 - 4.7 * q).toFixed(1).replace('.', ',') + ' g'; };
          ctx.add({ tick(dt) { t += dt; if (k >= 0 && k < 1) { k = Math.min(1, k + dt / 3.5); put(); } sm.forEach(o => { const p = REDUCED ? 0.5 : (t * 0.4 + o.ph) % 1; o.e.setAttribute('cx', (o.x + Math.sin(p * 6 + o.ph * 9) * 8).toFixed(1)); o.e.setAttribute('cy', (270 - p * 140).toFixed(1)); o.e.setAttribute('opacity', k >= 0 && k < 1.01 && (k < 1 || p < 0.5) ? (0.8 * (1 - p)).toFixed(2) : 0); }); } });
          sbtn(ctx, 'Anzünden', b => { b.disabled = true; k = REDUCED ? 1 : 0; put(); ctx.cap('Rauch und Gase steigen auf.'); });
          put(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie ist als Gas in die Luft entwichen.', ok: 1 }, { t: 'Sie ist beim Verbrennen vernichtet worden.', fb: 'Schau auf die Luft über der Waage, während es brennt.' }, { t: 'Die Flamme hat die Waage leichter gemacht.', fb: 'Die Waage wiegt nur, was auf ihr liegt.' }],
          ok: 'Kohlenstoffdioxid und Wasserdampf ziehen ab. Fängt man sie auf, ändert sich die Masse nicht. Das zeigt der nächste Versuch.' })
      },
      /*@/ein*/
      {
        id: 'i1', pts: 2, erst: 1,
        q: 'Streichhölzer werden im geschlossenen Glas gezündet. Was zeigt die Waage danach?',
        how: 'Zünde und überlege, bevor du antwortest.',
        scene: ctx => { const s = XBILD(ctx, 'Geschlossenes Reagenzglas mit Streichholzköpfen, mit Luftballon verschlossen, im Ständer auf einer Digitalwaage', 90, 350);
          xg(s, `<rect x="100" y="334" width="320" height="60" rx="8" fill="url(#x-ru)" stroke="#8a93a6"/><rect x="120" y="320" width="280" height="14" rx="3" fill="#c8ccd6" stroke="#8a93a6"/><rect x="170" y="346" width="180" height="34" rx="3" fill="#1b2414"/>`
            + `<rect x="226" y="312" width="68" height="8" rx="2" fill="#a67c52"/><rect x="226" y="270" width="68" height="6" rx="2" fill="#c49a6c"/><rect x="226" y="270" width="5" height="44" fill="#a67c52"/><rect x="289" y="270" width="5" height="44" fill="#a67c52"/>`
            + XRG(260, 170, 140, 30, 0, 'none') + `<rect x="250" y="286" width="5" height="18" fill="#c8a060"/><rect x="262" y="282" width="5" height="22" fill="#c8a060"/><circle cx="252" cy="284" r="4" fill="#ff6a3d"/><circle cx="264" cy="280" r="4" fill="#ff6a3d"/>`
            + XL(80, 230, 'Reagenzglas', 246, 240, 'Streichholzköpfe', 1) + XL(330, 120, 'Luftballon', 280, 140, 'verschließt das Glas') + XL(428, 300, 'Digitalwaage', 420, 350));
          const disp = tx(s, 340, 372, '52,40 g', 'g', 'end'); disp.setAttribute('style', 'font:700 20px var(--f-mono)');
          const ball = sv('path', { d: 'M247 172c-10-14-14-30 13-32 27 2 23 18 13 32z', fill: '#ff8a80', opacity: 0.85, style: 'transition:transform 1s;transform-origin:260px 172px' }); s.append(ball);
          const fl = sv('circle', { cx: 258, cy: 280, r: 14, fill: '#ffc52e', opacity: 0 }); s.append(fl);
          sbtn(ctx, 'Zünden', b => { b.disabled = true; fl.setAttribute('opacity', 0.9); ball.style.transform = 'scale(1.25)'; disp.textContent = '?'; ctx.later(() => { fl.setAttribute('opacity', 0); ball.style.transform = 'scale(1.08)'; }, 700); });
          return { s, disp };
        },
        ui: Task.mc({ opts: [{ t: 'Genau gleich viel wie vorher', ok: 1 }, { t: 'Weniger, weil Gase entstanden sind', fb: 'Die Gase bleiben im Glas und im Ballon und werden mitgewogen.' }, { t: 'Mehr, weil Asche entstanden ist', fb: 'Es kommt nichts von außen hinzu.' }],
          ok: 'Im geschlossenen System bleibt die Masse erhalten. Im offenen Glas entweichen die Gase, deshalb scheint dort Masse zu fehlen.' }),
        done: ctx => { ctx.scene.disp.textContent = '52,40 g'; }
      },
      {
        id: 'i5', pts: 2, erst: 2,
        q: 'Eisenwolle glüht auf einer offenen Waage durch und wird schwerer. Woher kommt die zusätzliche Masse?',
        how: 'Erhitze die Eisenwolle einmal in Luft, einmal in Stickstoff.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zwei Waagen mit Eisenwolle, eine in Luft, eine in Stickstoff'), P = PROT(ctx, 'Anzeige'), r = RND(23);
          const B = [['Luft', 12], ['Stickstoff', 10]].map(([n, m], i) => { const x = 105 + i * 210; s.append(sv('rect', { x: x - 98, y: 8, width: 196, height: 180, rx: 14, fill: i ? '#c9b8f0' : '#9ac8ff', opacity: 0.08 }), sv('rect', { x: x - 72, y: 130, width: 144, height: 9, rx: 3, fill: '#8f9cc0' }), sv('rect', { x: x - 64, y: 139, width: 128, height: 40, rx: 6, fill: '#1b1070', stroke: '#5058b0' }));
            let d = ''; for (let k = 0; k < 46; k++) { const w = r() * Math.PI, u = x - 46 * Math.cos(w) * Math.sqrt(r()), v = 126 - 34 * Math.sin(w) * r(); d += `M${u.toFixed(1)} ${v.toFixed(1)}q${((r() - 0.5) * 26).toFixed(1)} ${(-r() * 14).toFixed(1)} ${((r() - 0.5) * 30).toFixed(1)} ${(-r() * 6).toFixed(1)}`; }
            const gl = sv('ellipse', { cx: x, cy: 104, rx: 58, ry: 40, fill: '#ff9a3a', opacity: 0, style: 'transition:opacity .4s' }), w = sv('path', { d, fill: 'none', stroke: '#c8d2e4', 'stroke-width': 1.6 }); s.append(gl, w); const t = tx(s, x, 166, '10,0 g', 'g big'); tx(s, x, 210, 'in ' + n, ''); return { gl, w, t, n, m, on: false }; });
          B.forEach(o => sbtn(ctx, 'In ' + o.n + ' erhitzen', () => { if (o.on) return; o.on = true; o.t.textContent = '10,0 g'; o.w.setAttribute('stroke', '#c8d2e4'); o.gl.setAttribute('opacity', o.m > 10 ? 0.7 : 0.3); ctx.later(() => { o.on = false; o.gl.setAttribute('opacity', 0); o.t.textContent = o.m + ',0 g'; if (o.m > 10) o.w.setAttribute('stroke', '#5a6078'); P('in ' + o.n, o.m > 10 ? '10,0 g → 12,0 g, die Wolle wird dunkel' : '10,0 g → 10,0 g, die Wolle bleibt grau'); }, REDUCED ? 60 : 1500); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Eisen bindet einen Teil der Luft, den Sauerstoff.', ok: 1 }, { t: 'Beim Glühen entsteht neue Masse.', fb: 'In Stickstoff wurde es genauso heiß, die Masse blieb gleich.' }, { t: 'Eisen wird beim Erhitzen immer schwerer.', fb: 'In Stickstoff wurde es nicht schwerer.' }],
          ok: 'Eisen und Sauerstoff reagieren zu Eisenoxid, und die Waage wiegt den gebundenen Sauerstoff mit. Im offenen System scheint Masse zu verschwinden (Papier) oder hinzuzukommen (Eisen). Im geschlossenen bleibt sie gleich.' })
      },
      {
        id: 'i2', pts: 2, erst: 1,
        q: 'Wasserstoff reagiert mit Sauerstoff zu Wasser. Wie viele Atome sind es nach der Reaktion?',
        how: 'Lass die Reaktion ablaufen und zähle.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Zwei Wasserstoffmoleküle und ein Sauerstoffmolekül werden zu zwei Wassermolekülen'), u = 15;
          const A = [['H', [50, 60], [292, 70]], ['H', [72, 60], [328, 70]], ['H', [50, 140], [292, 150]], ['H', [72, 140], [328, 150]], ['O', [126, 100], [310, 58]], ['O', [150, 100], [310, 138]]].map(([e, p, q]) => ({ e, p, q, g: atom(s, 0, 0, u * (ELR[e] || 1), e) }));
          arrowR(s, 186, 250, 100, '#8f9cc0'); tx(s, 100, 196, 'vorher', 'dim'); tx(s, 310, 196, 'nachher', 'dim');
          const set = k => A.forEach(a => a.g.setAttribute('transform', `translate(${(a.p[0] + (a.q[0] - a.p[0]) * k).toFixed(1)} ${(a.p[1] + (a.q[1] - a.p[1]) * k).toFixed(1)})`)); set(0);
          sbtn(ctx, 'Reaktion ablaufen lassen', b => { b.disabled = true; if (REDUCED) return set(1); let k = 0; const o = ctx.add({ tick(dt) { k = Math.min(1, k + dt / 1.6); set((1 - Math.cos(Math.PI * k)) / 2); if (k === 1) TICK.delete(o); } }); });
          return s;
        },
        ui: Task.num({ sym: 'Atome', v: 6, tol: 0, nopm: true, diag: v => v === 2 ? 'Das sind die Moleküle. Gefragt sind die einzelnen Atome.' : v === 3 ? 'Jedes Wassermolekül besteht aus drei Atomen, und es sind zwei Moleküle.' : null,
          ok: 'Vorher 6, nachher 6. Atome verschwinden nicht und entstehen nicht neu, sie werden nur anders verbunden. Darum bleibt die Masse erhalten.' })
      },
      {
        id: 'i4', pts: 2, erst: 2,
        q: 'Im Märchen spinnt Rumpelstilzchen Stroh zu Gold. Stroh besteht vor allem aus Kohlenstoff-, Wasserstoff- und Sauerstoffatomen. Warum kann keine chemische Reaktion daraus Gold machen?',
        how: 'Dreh das Spinnrad. Dann verbrenne das Stroh und schau, was aus seinen Atomen wird.',
        scene: ctx => {
          const s = board(ctx, 420, 236, 'Ein Spinnrad mit Stroh, daneben die Atome des Strohs'), r = RND(31), u = 9;
          const straw = sv('g', { style: 'transition:opacity 1s' }); for (let i = 0; i < 26; i++) { const x = 24 + r() * 90, y = 186 - r() * 26; straw.append(sv('line', { x1: x, y1: y, x2: x + 18 + r() * 16, y2: y - 6 + r() * 12, stroke: i % 3 ? '#e2cf8a' : '#c8b060', 'stroke-width': 2.2, 'stroke-linecap': 'round' })); } s.append(straw);
          const W = [178, 96], wheel = sv('g', {}); wheel.append(sv('circle', { cx: 0, cy: 0, r: 46, fill: 'none', stroke: '#a0703c', 'stroke-width': 5 }), sv('circle', { cx: 0, cy: 0, r: 6, fill: '#5c3a16' }));
          for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; wheel.append(sv('line', { x1: 0, y1: 0, x2: 44 * Math.cos(a), y2: 44 * Math.sin(a), stroke: '#a0703c', 'stroke-width': 2.4 })); }
          s.append(sv('path', { d: `M${W[0]} ${W[1]}L150 200M${W[0]} ${W[1]}L206 200M120 200h140M206 200L252 150v-26`, stroke: '#5c3a16', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }), wheel);
          s.append(sv('line', { x1: W[0], y1: W[1] - 46, x2: 252, y2: 120, stroke: '#e2cf8a', 'stroke-width': 1 }), sv('line', { x1: 236, y1: 120, x2: 282, y2: 120, stroke: '#8f9cc0', 'stroke-width': 3 }));
          const spool = sv('ellipse', { cx: 258, cy: 120, rx: 4, ry: 3, fill: '#e2cf8a', stroke: '#c8b060' }); s.append(spool);
          const P = [['C', [60, 160], [326, 52]], ['O', [80, 150], [302, 52]], ['O', [50, 176], [350, 52]], ['O', [96, 172], [310, 132]], ['H', [70, 184], [298, 142]], ['H', [40, 156], [322, 142]], ['O', [104, 156], [374, 132]], ['H', [88, 186], [362, 142]], ['H', [56, 142], [386, 142]]].map(([e, a, b]) => { const g = atom(s, 0, 0, u * (ELR[e] || 1), e, { lab: e !== 'H' }); g.setAttribute('opacity', 0); return { g, a, b }; });
          const lab = [tx(s, 326, 80, 'CO₂', 'sm'), tx(s, 342, 170, '2 H₂O', 'sm')]; lab.forEach(e => e.setAttribute('opacity', 0));
          const au = sv('g', { opacity: 0 }); au.append(sv('circle', { cx: 342, cy: 206, r: 12, fill: 'none', stroke: '#ffc52e', 'stroke-dasharray': '3 3', 'stroke-width': 1.6 })); tx(au, 342, 210, 'Au', 'y sm'); tx(au, 366, 210, 'fehlt', 'dim sm', 'start'); s.append(au);
          let rot = 0, spin = 0;
          ctx.add({ tick(dt) { if (spin > 0) { spin = Math.max(0, spin - dt); rot += dt * 360; spool.setAttribute('rx', Math.min(14, +spool.getAttribute('rx') + dt * 4).toFixed(1)); spool.setAttribute('ry', Math.min(10, +spool.getAttribute('ry') + dt * 3).toFixed(1)); } wheel.setAttribute('transform', `translate(${W[0]} ${W[1]}) rotate(${rot.toFixed(1)})`); } });
          sbtn(ctx, 'Spinnrad drehen', () => { spin = REDUCED ? 0 : 2.5; if (REDUCED) { spool.setAttribute('rx', 14); spool.setAttribute('ry', 10); } ctx.cap('Auf der Spule landet Strohgarn. Es bleibt Stroh.'); });
          sbtn(ctx, 'Stroh verbrennen', b => { b.disabled = true; straw.setAttribute('opacity', 0.15); P.forEach(o => { o.g.setAttribute('opacity', 1); o.g.setAttribute('transform', `translate(${o.a[0]} ${o.a[1]})`); });
            const put = k => P.forEach(o => o.g.setAttribute('transform', `translate(${(o.a[0] + (o.b[0] - o.a[0]) * k).toFixed(1)} ${(o.a[1] + (o.b[1] - o.a[1]) * k).toFixed(1)})`));
            const fin = () => { lab.forEach(e => e.setAttribute('opacity', 1)); au.setAttribute('opacity', 1); ctx.cap('Aus C, H und O entstehen Kohlenstoffdioxid und Wasser. Ein Goldatom ist nicht darunter.'); };
            if (REDUCED) { put(1); fin(); return; } let k = 0; const o = ctx.add({ tick(dt) { k = Math.min(1, k + dt / 2); put((1 - Math.cos(Math.PI * k)) / 2); if (k === 1) { TICK.delete(o); fin(); } } }); });
          wheel.setAttribute('transform', `translate(${W[0]} ${W[1]})`); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Im Stroh sind keine Goldatome, und neue entstehen nicht.', ok: 1 }, { t: 'Man müsste das Stroh nur heiß genug machen.', fb: 'Probier es aus: Was entsteht, wenn Stroh heiß wird?' }, { t: 'Gold ist ein Gemisch, das man nicht nachmischen kann.', fb: 'Gold ist ein Element: Es besteht nur aus Goldatomen.' }],
          ok: 'Jahrhundertelang suchten Alchemisten nach einem Weg, gewöhnliche Stoffe in Gold zu verwandeln. Daltons Atommodell erklärt, warum das mit Chemie nicht gelingen kann.' })
      },
      {
        id: 'i3', pts: 2, erst: 4,
        q: 'Element, Verbindung oder Gemisch?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Element: nur eine Atomsorte. Verbindung: ein Reinstoff aus fest verbundenen Atomen verschiedener Sorten. Gemisch: mehrere Teilchensorten nebeneinander.</span>',
        how: 'Tippe auf einen Kasten.',
        scene: ctx => { const s = board(ctx, 420, 240, 'Vier Kästen mit Teilchen'), on = {};
          [[14, [['O2', .5, .18], ['O2', .5, .43], ['O2', .5, .68], ['O2', .5, .9]], 9, 'A'], [116, [['H2O', .5, .18], ['H2O', .5, .43], ['H2O', .5, .68], ['H2O', .5, .9]], 10, 'B'], [218, [['O2', .5, .18], ['H2', .5, .4], ['O2', .5, .62], ['H2', .5, .86]], 9, 'C'], [320, [['H2O', .5, .18], ['CO2', .5, .42], ['H2O', .5, .66], ['CO2', .5, .9]], 8, 'D']].forEach(([x, it, u, n]) => {
            const M = pbox(s, x, 10, 90, 180, it, u, n), hit = sv('rect', { x, y: 10, width: 90, height: 180, rx: 10, fill: 'transparent' }); s.append(hit);
            const names = it.map(([k]) => k.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])).join(', ');
            tap(hit, () => { ctx.cap(`Kasten ${n}: ${names}`); if (!on[n]) on[n] = wob(ctx, M, 6, 5) || 1; }, 'Kasten ' + n); });
          return s; },
        ui: Task.classify({ cats: ['Element', 'Verbindung', 'Gemisch'],
          items: [{ t: 'Kasten A', a: 0, fb: 'Nur eine Atomsorte: Sauerstoff.' }, { t: 'Kasten B', a: 1, fb: 'Nur eine Teilchensorte, die aus zwei Atomsorten besteht.' }, { t: 'Kasten C', a: 2, fb: 'Zwei Elemente nebeneinander, nicht verbunden.' }, { t: 'Kasten D', a: 2, fb: 'Zwei verschiedene Verbindungen nebeneinander.' }],
          ok: 'Ein Element besteht aus einer Atomsorte, eine Verbindung aus fest verbundenen Atomen verschiedener Sorten. Ein Gemisch enthält mehrere Teilchensorten.' })
      }
    ]
  },
  {
    block: 2, title: 'Periodensystem und Formeln', sub: 'C9 SG 3',
    steps: [
      {
        id: 'pse1', pts: 2, erst: 3,
        q: 'Metalle glänzen und leiten den elektrischen Strom gut. Drei Stoffe werden mit dem Leitfähigkeitsprüfer getestet. Welcher ist ein Metall?',
        how: 'Teste die Stoffe.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Leitfähigkeitsprüfer mit Batterie, Lämpchen, zwei Kontaktspitzen und drei Stoffproben'); const lamp = sv('circle', { cx: 210, cy: 30, r: 16, fill: '#5058b0', stroke: '#d4dcf0', 'stroke-width': 2 }); s.append(lamp, sv('rect', { x: 114, y: 17, width: 50, height: 26, rx: 4, fill: '#5058b0', stroke: '#d4dcf0' }), sv('path', { d: 'M194 30H164M114 30H94V68H170V96M226 30H250V96', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('path', { d: 'M166 96h8l-4 10zM246 96h8l-4 10z', fill: '#d4dcf0' }));
          const probe = sv('rect', { x: 150, y: 106, width: 120, height: 22, rx: 5, fill: 'transparent' }); s.append(probe);
          const P = [['Kupfer', '#dc8f50', 1, 'Kupfer: glänzt rötlich, das Lämpchen leuchtet hell.'], ['Schwefel', '#ffd23f', 0, 'Schwefel: gelb, matt, das Lämpchen bleibt dunkel.'], ['Silicium', '#8f9cc0', 0.25, 'Silicium: glänzt grau, das Lämpchen glimmt nur schwach.']];
          P.forEach(([n, c, h, t], i) => { const g = sv('g', {}), x = 120 + i * 90; g.append(sv('rect', { x: x - 28, y: 150, width: 56, height: 28, rx: 5, fill: c })); tx(g, x, 198, n, 'sm'); s.append(g); tap(g, () => { probe.setAttribute('fill', c); lamp.setAttribute('fill', h === 1 ? '#ffe68a' : h ? '#a8924a' : '#5058b0'); ctx.cap(t); }, n); });
          tx(s, 139, 35, '+  −', 'sm'); tx(s, 282, 122, 'Probe antippen', 'dim sm', 'start');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Kupfer', ok: 1 }, { t: 'Schwefel', fb: 'Schwefel ist matt und leitet nicht: ein Nichtmetall.' }, { t: 'Silicium', fb: 'Silicium leitet nur schwach: ein Halbmetall.' }],
          ok: 'Kupfer ist ein Metall, Schwefel ein Nichtmetall. Silicium liegt dazwischen und heißt Halbmetall. Im Periodensystem stehen die Metalle links, die Nichtmetalle rechts oben.' })
      },
      {
        id: 'j1', pts: 2, erst: 3,
        q: 'Das Periodensystem ordnet die Elemente. Metall, Halbmetall oder Nichtmetall?',
        how: 'Tippe auf ein Element.',
        scene: ctx => pseScene(ctx, ['Na', 'S', 'Si', 'Cl']),
        ui: Task.classify({ cats: ['Metall', 'Halbmetall', 'Nichtmetall'],
          items: [{ t: 'Natrium', a: 0 }, { t: 'Schwefel', a: 2 }, { t: 'Silicium', a: 1 }, { t: 'Chlor', a: 2 }],
          ok: 'Links stehen die Metalle, rechts oben die Nichtmetalle. Dazwischen verläuft eine Treppe aus Halbmetallen.' }),
        done: ctx => { ctx.scene.color(); ctx.cap('Blau: Metalle · Ocker: Halbmetalle · Grün: Nichtmetalle'); }
      },
      {
        id: 'j2', pts: 2, erst: 6,
        q: 'Viele Symbole stammen aus dem Lateinischen. Welches Element verbirgt sich dahinter?',
        how: 'Tippe auf ein Symbol: So hieß das Element auf Lateinisch.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Sechs Elementsymbole'), L = [], LAT = ['ferrum', 'aurum', 'argentum', 'hydrargyrum', 'plumbum', 'natrium'], HW = ['ferrum: vgl. ferromagnetisch, wie Eisen magnetisch', 'aurum: verwandt mit Aurora, der Morgenröte, glänzend wie sie', 'argentum: Argentinien heißt „Silberland“', 'hydrargyrum: „Wassersilber“, ein flüssiges Metall', 'plumbum: daher die Plombe, ein Siegel aus Blei', 'natrium: vgl. Natron'];
          ['Fe', 'Au', 'Ag', 'Hg', 'Pb', 'Na'].forEach((e, i) => { const x = 22 + (i % 3) * 132, y = 14 + Math.floor(i / 3) * 92, g = sv('g', {}); g.append(sv('rect', { x, y, width: 112, height: 78, rx: 10, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x + 56, y + 46, e, 'y big').setAttribute('style', 'font-size:34px'); const l = tx(g, x + 56, y + 68, '', 'dim sm'); L.push(l); s.append(g); tap(g, () => { l.textContent = LAT[i]; ctx.cap(HW[i]); }, e); });
          return { s, L }; },
        ui: Task.match({
          pairs: [['Fe', 'Eisen'], ['Au', 'Gold'], ['Ag', 'Silber'], ['Hg', 'Quecksilber'], ['Pb', 'Blei'], ['Na', 'Natrium']],
          ok: 'Ferrum, aurum, argentum, hydrargyrum, plumbum, natrium: So hießen die Stoffe auf Lateinisch.' }),
        done: ctx => ['ferrum', 'aurum', 'argentum', 'hydrargyrum', 'plumbum', 'natrium'].forEach((n, i) => { ctx.scene.L[i].textContent = n; })
      },
      {
        id: 'j5', pts: 2, erst: 5,
        q: 'Einige Elemente tragen Namen aus der griechischen Sage. Nach wem wurden sie benannt?',
        how: 'Tippe auf ein Element: Was weiß man über den Stoff?',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Fünf Elementkarten: Helium, Selen, Promethium, Tantal, Titan');
          [['He', 'Helium', 2, 'Wurde zuerst im Licht der Sonne entdeckt, noch bevor man es auf der Erde fand.'], ['Se', 'Selen', 34, 'Ähnelt dem Tellur, das nach der Erde (lateinisch tellus) benannt ist.'], ['Pm', 'Promethium', 61, 'Wurde 1945 in den Bruchstücken gespaltener Atomkerne gefunden.'], ['Ta', 'Tantal', 73, 'Nimmt selbst in Säure gebadet fast nichts davon auf.'], ['Ti', 'Titan', 22, 'Sehr fest, leicht und kaum zu zerstören.']].forEach(([e, n, z, h], i) => {
            const x = 8 + i * 82, g = sv('g', {}); g.append(sv('rect', { x, y: 30, width: 76, height: 110, rx: 10, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x + 8, 48, z, 'dim sm', 'start'); tx(g, x + 38, 96, e, 'y big').setAttribute('style', 'font-size:32px'); tx(g, x + 38, 126, n, 'sm'); s.append(g);
            tap(g, () => { s.querySelectorAll('rect').forEach(r0 => r0.getAttribute('height') === '110' && r0.setAttribute('stroke', '#5058b0')); g.firstChild.setAttribute('stroke', '#ffc52e'); ctx.cap(`${n}: ${h}`); }, n); });
          tx(s, 210, 180, 'Die Zahl oben links ist die Ordnungszahl.', 'dim sm');
          return s;
        },
        ui: Task.match({
          pairs: [['Helium', 'Helios, Gott der Sonne'], ['Selen', 'Selene, Göttin des Mondes'], ['Promethium', 'Prometheus, der das Feuer brachte'], ['Tantal', 'Tantalos, der nie trinken konnte'], ['Titan', 'die Titanen, riesenstarke Götter']],
          ok: 'Tantalos stand in der Sage im Wasser und konnte doch nie trinken, so wie Tantal keine Säure aufnimmt. Selen ist der Mond zum Tellur, der Erde.' })
      },
      {
        id: 'fo1', pts: 2, erst: 1,
        q: 'In der Formel H₂O zählt die tiefgestellte Zahl die Atome im Molekül. Was bedeutet die tiefgestellte 2?',
        how: 'Tippe auf die Atome des Moleküls.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Wassermolekül aus einem Sauerstoff-Atom und zwei Wasserstoff-Atomen'); [[106, 122], [214, 122]].forEach(([x, y]) => s.append(sv('line', { x1: 160, y1: 80, x2: x, y2: y, stroke: '#d4dcf0', 'stroke-width': 4 }))); atom(s, 160, 80, 26, 'O'); atom(s, 106, 122, 18, 'H'); atom(s, 214, 122, 18, 'H'); const f = tx(s, 320, 100, 'H₂O', 'big');
          tap(f, () => ctx.cap('H₂O: zwei H-Atome, ein O-Atom. Eine 1 schreibt man nicht.'), 'Formel');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Molekül enthält zwei H-Atome.', ok: 1 }, { t: 'Es sind zwei Wassermoleküle.', fb: 'Die Anzahl der Moleküle steht als große Zahl davor: 2 H₂O.' }, { t: 'Das O-Atom kommt zweimal vor.', fb: 'Die Zahl steht hinter dem H.' }],
          ok: 'Die tiefgestellte Zahl gehört zum Atom davor und zählt es im Molekül. Eine große Zahl vor der Formel zählt die Moleküle.' })
      },
      {
        id: 'j3', pts: 2, erst: 3,
        q: `Die Zahl vor der Formel zählt Moleküle, die tiefgestellte zählt Atome. Wie viele Atome stecken in 3 ${CF('CO2')}?`,
        how: 'Tippe auf ein Molekül.',
        scene: ctx => { const s = board(ctx, 420, 170, 'Drei Kohlenstoffdioxidmoleküle'); [80, 210, 340].forEach(x => { const g = mol(s, x, 74, 'CO2', 17); tap(g, () => ctx.cap(spread(g, 'CO2', 10) ? 'Ein Molekül: ein C-Atom und zwei O-Atome.' : ''), 'Molekül'); }); ftx(s, 210, 146, '3 CO2', 'y big'); return s; },
        ui: Task.num({ sym: 'Atome', v: 9, tol: 0, nopm: true, diag: v => v === 6 ? 'Jedes Molekül hat außer den zwei O-Atomen noch ein C-Atom.' : v === 5 ? 'Die 3 und die 2 werden nicht addiert: Drei Moleküle mit je drei Atomen.' : v === 3 ? 'Das sind die Moleküle.' : null,
          ok: `Jedes ${CF('CO2')} hat ein C-Atom und zwei O-Atome: ${Z('3 · 3 = 9')} Atome.` })
      },
      {
        id: 'j4', pts: 2, erst: 5,
        q: 'Griechische Zahlwörter nennen die Anzahl der Atome. Wie heißen die Verbindungen?',
        how: 'Tippe auf eine Karte.',
        scene: ctx => { const s = board(ctx, 420, 170, 'Griechische Zahlwörter mono, di, tri, tetra, penta'); [['mono', 1], ['di', 2], ['tri', 3], ['tetra', 4], ['penta', 5]].forEach(([w, n], i) => { const x = 12 + i * 81, g = sv('g', {}); g.append(sv('rect', { x, y: 30, width: 72, height: 96, rx: 10, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x + 36, 82, n, 'y big').setAttribute('style', 'font-size:32px'); tx(g, x + 36, 112, w, '');
            const D = []; for (let k = 0; k < n; k++) { const c = sv('circle', { cx: x + 36 + (k - (n - 1) / 2) * 12, cy: 44, r: 4.5, fill: '#ff7a7a', opacity: 0, style: 'transition:opacity .3s' }); g.append(c); D.push(c); } s.append(g);
            tap(g, () => { D.forEach((c, k) => ctx.later(() => c.setAttribute('opacity', 1), REDUCED ? 0 : k * 120)); ctx.cap(`${w} bedeutet ${['eins', 'zwei', 'drei', 'vier', 'fünf'][n - 1]}.`); }, w); }); return s; },
        ui: Task.match({
          pairs: [[CF('CO2'), 'Kohlenstoffdioxid'], [CF('CO'), 'Kohlenstoffmonooxid'], [CF('SO3'), 'Schwefeltrioxid'], [CF('N2O'), 'Distickstoffmonooxid']],
          ok: 'Zuerst nennt man das Element, das im Periodensystem weiter links steht, in derselben Hauptgruppe das untere. Das zweite erhält die Endung -oxid, -sulfid oder -chlorid.' })
      }
    ]
  },
  {
    block: 2, title: 'Gase und Atommassen', sub: 'C9 SG 3',
    steps: [
      {
        id: 'av1', pts: 2, erst: 4,
        q: 'Avogadro vermutete: Gleich große Volumina verschiedener Gase enthalten bei gleicher Temperatur und gleichem Druck gleich viele Teilchen. Im linken Ballon zählst du 4 Teilchen. Wie viele sind im rechten?',
        how: 'Zähle die Teilchen im linken Ballon.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Zwei gleich große Ballons mit Wasserstoff und Sauerstoff');
          [[120, 'H2', '1 L Wasserstoff', 1], [300, 'O2', '1 L Sauerstoff', 0]].forEach(([x, k, n, zeig]) => { s.append(sv('ellipse', { cx: x, cy: 90, rx: 70, ry: 76, fill: 'rgba(127,176,255,.08)', stroke: '#d4dcf0', 'stroke-width': 2 })); tx(s, x, 196, n, 'sm');
            if (zeig) { let z = 0; [[90, 60], [150, 70], [100, 120], [145, 125]].forEach(([a, b]) => { const g = sv('g', {}); g.append(sv('circle', { cx: a, cy: b, r: 22, fill: 'transparent' })); mol(g, a, b, k, 12); s.append(g); let n = 0; tap(g, () => { if (n) return; n = ++z; tx(s, a, b - 18, n, 'y sm'); ctx.cap(`gezählt: ${z} Wasserstoff-Moleküle`); }, 'Molekül'); }); } else tx(s, x, 96, '?', 'y big'); });
          return s;
        },
        ui: Task.num({ sym: 'Teilchen', v: 4, tol: 0, nopm: true, diag: v => v === 2 ? 'Sauerstoff-Teilchen sind schwerer, aber nicht weniger.' : null,
          ok: 'Gleiches Volumen, gleich viele Teilchen, egal welches Gas. Mit dieser Idee lassen sich Moleküle zählen und wiegen.' })
      },
      {
        id: 'p1', pts: 2, erst: 1,
        q: '1 L Wasserstoff und 1 L Chlor reagieren zu 2 L Chlorwasserstoff. Gleiche Gasvolumina enthalten gleich viele Teilchen. Was folgt daraus?',
        how: 'Zeige die Teilchen.',
        scene: ctx => { const s = board(ctx, 420, 190, 'Ein Liter Wasserstoff und ein Liter Chlor ergeben zwei Liter Chlorwasserstoff'), Q = [];
          const box = (x, w, lab) => { s.append(sv('rect', { x, y: 24, width: w, height: 120, rx: 8, fill: '#1b1070', stroke: '#5058b0' })); tx(s, x + w / 2, 168, lab, 'sm'); Q.push(tx(s, x + w / 2, 94, '?', 'dim big')); };
          box(14, 92, '1 L Wasserstoff'); tx(s, 120, 90, '+', 'big'); box(134, 92, '1 L Chlor'); arrowR(s, 234, 262, 84, '#8f9cc0'); box(270, 140, '2 L Chlorwasserstoff');
          const g = sv('g', { opacity: 0, style: 'transition:opacity 1s' }); s.append(g);
          [[40, 54], [80, 54], [40, 114], [80, 114]].forEach(([x, y]) => mol(g, x, y, 'H2', 8));
          [[160, 54], [200, 54], [160, 114], [200, 114]].forEach(([x, y]) => mol(g, x, y, 'Cl2', 8));
          for (let i = 0; i < 8; i++) mol(g, 293 + (i % 4) * 32, 54 + Math.floor(i / 4) * 60, 'HCl', 8);
          sbtn(ctx, 'Teilchen zeigen', b => { b.disabled = true; Q.forEach(t => t.remove()); g.setAttribute('opacity', 1); ctx.cap('Je 4 Teilchen links, 8 Teilchen rechts.'); }); return s; },
        ui: Task.mc({ opts: [{ t: 'Wasserstoff und Chlor bestehen aus zweiatomigen Molekülen.', ok: 1 }, { t: 'Bei der Reaktion entstehen zusätzliche neue Atome.', fb: 'Atome bleiben bei Reaktionen erhalten.' }, { t: 'Das entstandene Gas dehnt sich bei der Reaktion weiter aus.', fb: 'Druck und Temperatur sind vorher und nachher gleich.' }],
          ok: `Aus 4 + 4 Teilchen werden 8. Das geht nur, wenn sich jedes Teilchen teilt: ${CF('H2')} + ${CF('Cl2')} → 2 HCl. So schloss Avogadro auf zweiatomige Moleküle.` })
      },
      {
        id: 'p2', pts: 2, erst: { max: 1 },
        q: 'Gaswägung: 1 L Sauerstoff wiegt 1,33 g, 1 L Wasserstoff 0,083 g. Beide enthalten gleich viele Moleküle. Wie viel mal so schwer ist ein Sauerstoff-Molekül?',
        how: 'Wiege mehr Gas: Ändert sich das Verhältnis?',
        scene: ctx => { const s = board(ctx, 420, 190, 'Zwei gleich große Glaskugeln mit Sauerstoff und Wasserstoff auf Waagen'), V = [];
          [[110, 'Sauerstoff', 1.33, 'O2'], [310, 'Wasserstoff', 0.083, 'H2']].forEach(([x, n, m, k]) => { s.append(sv('circle', { cx: x, cy: 70, r: 46, fill: 'rgba(127,176,255,.12)', stroke: '#d4dcf0', 'stroke-width': 2 }));
            const G = []; for (let i = 0; i < 12; i++) G.push(mol(s, x - 24 + (i % 3) * 24, 44 + Math.floor(i / 3) * 18, k, 5));
            s.append(sv('rect', { x: x - 60, y: 124, width: 120, height: 30, rx: 6, fill: '#1b1070', stroke: '#5058b0' })); const mt = tx(s, x, 145, '', 'g'); mt.setAttribute('style', 'font:700 16px var(--f-mono)'); const lt = tx(s, x, 178, '', 'sm'); V.push([G, mt, lt, m, n]); });
          const set = L => { V.forEach(([G, mt, lt, m, n]) => { G.forEach((g, i) => g.setAttribute('opacity', i < 4 * L ? 1 : 0)); mt.textContent = dn(m * L, 3) + ' g'; lt.textContent = L + ' L ' + n; }); ctx.cap(L > 1 ? 'Doppelt oder dreifach so viel Gas: Beide Massen wachsen im gleichen Verhältnis.' : ''); };
          slider(ctx, { label: 'Gasvolumen', min: 1, max: 3, step: 1, value: 1, fmt: v => v + ' L', on: set }); set(1); return s; },
        ui: Task.num({ sym: 'Faktor', v: 16, tol: 0.4, nopm: true, diag: v => Math.abs(v - 0.0624) < 0.01 ? `Umgekehrt geteilt. Richtig ist ${FR('1,33 g', '0,083 g')}.` : Math.abs(v - 1.25) < 0.1 ? 'Geteilt wird, nicht abgezogen.' : null,
          ok: `${Z(`${FR('1,33 g', '0,083 g')} ≈ 16`)}. Gleich viele Moleküle, 16-fache Masse: ${CF('O2')} ist 16-mal so schwer wie ${CF('H2')}. So fand man die relativen Atommassen H 1 und O 16.` })
      },
      {
        id: 'p3', pts: 2, erst: { max: 1 },
        q: '1 mol jedes Gases nimmt bei 20 °C und normalem Luftdruck rund 24 L ein. Welches Volumen haben 8 g Sauerstoff?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Ein Mol ist ein Paket aus immer gleich vielen Teilchen. 1 mol Sauerstoff-Moleküle wiegt 32 g.</span>',
        how: 'Ändere die Stoffmenge.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Drei gleich große Ballons mit gleicher Stoffmenge Wasserstoff, Sauerstoff und Kohlenstoffdioxid'), B = [];
          [[80, 'H2', 2], [210, 'O2', 32], [340, 'CO2', 44]].forEach(([x, k, M]) => { const g = sv('g', { style: 'transition:transform .5s;transform-origin:' + x + 'px 126px' }); g.append(sv('ellipse', { cx: x, cy: 70, rx: 48, ry: 56, fill: '#7fb0ff', opacity: 0.25, stroke: '#7fb0ff' }), sv('path', { d: `M${x} 126l-5 9h10z`, fill: '#7fb0ff' })); mol(g, x, 70, k, 10); s.append(g); B.push([g, tx(s, x, 156, '', 'sm'), tx(s, x, 178, '', 'y sm'), M]); });
          const set = n => { B.forEach(([g, a, b, M]) => { g.style.transform = `scale(${(0.8 * Math.cbrt(n)).toFixed(3)})`; a.textContent = `${dn(n, 1)} mol · ${dn(24 * n, 0)} L`; b.textContent = dn(M * n, 0) + ' g'; }); };
          slider(ctx, { label: 'Stoffmenge', min: 0.5, max: 2, step: 0.5, value: 1, fmt: v => dn(v, 1) + ' mol', on: set }); set(1); return s; },
        ui: Task.num({ sym: '<i>V</i>', post: 'L', v: 6, tol: 0.05, nopm: true, diag: v => Math.abs(v - 0.25) < 0.01 ? 'Das ist die Stoffmenge. Gefragt ist das Volumen: 0,25 mol · 24 L/mol.' : v === 192 ? `Erst die Masse in Stoffmenge umrechnen: ${FR('8 g', '32 g/mol')}.` : null,
          ok: `${Z(`<i>n</i> = ${FR('8 g', '32 g/mol')} = 0,25 mol`)}, ${Z('<i>V</i> = 0,25 mol · 24 L/mol = 6 L')}. Das molare Volumen hängt nicht von der Gasart ab, die molare Masse schon.` })
      },
      {
        id: 'p4', pts: 2, erst: 1,
        q: 'Im Massenspektrometer fliegen gleich schnelle, gleich geladene Teilchen (Ionen) durch ein Magnetfeld. Ihre Masse ist in u angegeben, der Masseneinheit für Atome. Schwere Ionen lassen sich schwerer ablenken. Welche Bahn gehört zu welchem Ion?',
        how: 'Schicke die Ionen los.',
        scene: ctx => { const s = board(ctx, 420, 210, 'Schema eines Massenspektrometers: drei Ionenbahnen verschieden stark gekrümmt'), P = [];
          s.append(sv('rect', { x: 70, y: 20, width: 340, height: 180, rx: 10, fill: '#2c2080', opacity: 0.5 })); tx(s, 400, 40, 'Magnetfeld', 'dim sm', 'end');
          s.append(sv('rect', { x: 14, y: 30, width: 50, height: 22, rx: 4, fill: '#1b1070', stroke: '#d4dcf0' })); tx(s, 39, 72, 'Ionen-', 'dim sm'); tx(s, 39, 88, 'quelle', 'dim sm');
          [[40, '#ff8a80', 'A'], [100, '#ffc52e', 'B'], [140, '#7fb0ff', 'C']].forEach(([r, c, l]) => { const p = sv('path', { d: `M64 41H70A${r} ${r} 0 0 1 ${70 + r} ${41 + r}`, fill: 'none', stroke: c, 'stroke-width': 2.6, opacity: 0.45 }); s.append(p); tx(s, 70 + r, 60 + r, l, 'y'); const d = sv('circle', { r: 5, fill: c, opacity: 0 }); s.append(d); P.push([p, d]); });
          tx(s, 300, 120, 'schematisch, nicht maßstäblich', 'dim sm');
          sbtn(ctx, 'Ionen losschicken', b => { b.disabled = true; const L = P.map(([p]) => p.getTotalLength()), end = () => P.forEach(([p, d], i) => { const q = p.getPointAtLength(L[i]); d.setAttribute('cx', q.x); d.setAttribute('cy', q.y); d.setAttribute('opacity', 1); p.setAttribute('opacity', 1); });
            if (REDUCED) { end(); return; } let t = 0; ctx.add({ tick(dt) { t += dt * 90; P.forEach(([p, d], i) => { const q = p.getPointAtLength(t % (L[2] + 30)); const on = t % (L[2] + 30) <= L[i]; d.setAttribute('cx', q.x); d.setAttribute('cy', q.y); d.setAttribute('opacity', on ? 1 : 0); p.setAttribute('opacity', 1); }); } }); ctx.cap('Alle Ionen sind gleich schnell. Die Bahnen unterscheiden sich nur durch die Masse.'); });
          return s; },
        ui: Task.match({ pairs: [['Bahn A', 'H⁺ (1 u)'], ['Bahn B', 'C⁺ (12 u)'], ['Bahn C', 'O⁺ (16 u)']],
          ok: 'Je leichter das Ion, desto stärker die Ablenkung. Aus dem Auftreffort ergibt sich die Masse. So werden Atommassen heute genau gemessen.' })
      }
    ]
  },
  {
    block: 2, title: 'Gleichungen und Stoffmenge', sub: 'C9 SG 3',
    steps: [
      {
        id: 'gl1', pts: 2, erst: 1,
        q: 'Wasserstoff und Sauerstoff reagieren zu Wasser. Jemand schreibt H₂ + O₂ → H₂O. Zähle die Atome. Was stimmt nicht?',
        how: 'Zähle die Atome auf beiden Seiten.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Teilchenbild zur unvollständigen Gleichung'); mol(s, 70, 80, 'H2', 22); tx(s, 125, 86, '+', 'big'); mol(s, 180, 80, 'O2', 22); tx(s, 240, 86, '→', 'big'); [[293, 97], [347, 97]].forEach(([x, y]) => s.append(sv('line', { x1: 320, y1: 76, x2: x, y2: y, stroke: '#d4dcf0', 'stroke-width': 3 }))); atom(s, 320, 76, 20, 'O'); atom(s, 293, 97, 13, 'H'); atom(s, 347, 97, 13, 'H');
          const l = tx(s, 125, 160, '', 'sm'), r = tx(s, 320, 160, '', 'sm');
          sbtn(ctx, 'Atome zählen', b => { b.disabled = true; l.textContent = 'links: 2 H, 2 O'; r.textContent = 'rechts: 2 H, 1 O'; r.setAttribute('class', 't sm r'); ctx.cap('Vergleiche jede Atomsorte links und rechts.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Rechts fehlt ein O-Atom.', ok: 1 }, { t: 'Rechts fehlt ein H-Atom.', fb: 'H: links 2, rechts 2. Zähle die O-Atome.' }, { t: 'Alles stimmt.', fb: 'Zähle die O-Atome auf beiden Seiten.' }],
          ok: 'Bei einer Reaktion gehen keine Atome verloren. Darum schreibt man Zahlen vor die Formeln, bis links und rechts gleich viele Atome jeder Sorte stehen.' })
      },
      {
        id: 'k1', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Links und rechts müssen gleich viele Atome jeder Sorte stehen. Ergänze die kleinsten ganzen Zahlen als Faktoren.',
        how: 'Nimm Moleküle dazu, bis links und rechts gleich viele Atome stehen.',
        scene: ctx => { const s = board(ctx, 420, 180, 'Wasserstoff und Sauerstoff reagieren zu Wasser, Atome werden gezählt'), N = [1, 1, 1], K = ['H2', 'O2', 'H2O'], X = [60, 164, 320], G = [sv('g', {}), sv('g', {}), sv('g', {})]; G.forEach(g => s.append(g));
          tx(s, 112, 66, '+', 'big'); arrowR(s, 214, 262, 60, '#8f9cc0'); const tl = tx(s, 112, 140, '', 'dim'), tr = tx(s, 320, 140, '', 'dim'), st = tx(s, 210, 170, '', 'sm');
          const draw = () => { G.forEach((g, i) => { g.innerHTML = ''; for (let k = 0; k < N[i]; k++) mol(g, X[i], 60 + (k - (N[i] - 1) / 2) * (N[i] > 2 ? 25 : 36), K[i], N[i] > 2 ? 7 : 10); });
            const lH = 2 * N[0], lO = 2 * N[1], rH = 2 * N[2], rO = N[2], ok = lH === rH && lO === rO; tl.textContent = `links: ${lH} H und ${lO} O`; tr.textContent = `rechts: ${rH} H und ${rO} O`; st.textContent = ok ? 'Ausgeglichen!' : 'Noch nicht ausgeglichen.'; st.setAttribute('class', 't sm ' + (ok ? 'g' : 'r')); };
          ['H₂', 'O₂', 'H₂O'].forEach((n, i) => sbtn(ctx, '+ ' + n, () => { N[i] = N[i] % 4 + 1; draw(); }));
          draw(); return s; },
        ui: Task.slots({ formula: true, reuse: true,
          html: `[[0]] ${CF('H2')} + [[1]] ${CF('O2')} → [[2]] ${CF('H2O')}`,
          chips: [C(1), C(2), C(3), C(4)], want: ['2', '1', '2'],
          ok: `${Z('2')} ${CF('H2')} + ${CF('O2')} → ${Z('2')} ${CF('H2O')}. Eine 1 als Faktor wird nicht geschrieben. Die tiefgestellten Zahlen darf man nie ändern, sonst wäre es ein anderer Stoff.` })
      },
      /*@ein*/
      { id: 'k2e1', pts: 1, ein: 1, erst: { max: 1 },
        q: 'Eier zählt man oft im Dutzend: 1 Dutzend sind 12 Stück. Wie viele Eier sind 5 Dutzend?',
        how: 'Stelle mit dem Regler die Kartons auf.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Eierkartons mit je zwölf Eiern'), B = [];
          for (let k = 0; k < 5; k++) { const g = sv('g', { style: 'transition:opacity .4s' }), x = 14 + (k % 3) * 136, y = 14 + Math.floor(k / 3) * 92; g.append(sv('rect', { x, y, width: 124, height: 70, rx: 8, fill: '#8a7a5a', stroke: '#5c4a2c' }));
            for (let i = 0; i < 12; i++) g.append(sv('ellipse', { cx: x + 16 + (i % 6) * 18.4, cy: y + 20 + Math.floor(i / 6) * 30, rx: 7.5, ry: 10, fill: '#f0e6c8', stroke: '#c8b890' })); s.append(g); B.push(g); }
          qbox(ctx, s, 286, 120, 124, '5 Dutzend', '? Eier', '60 Eier');
          const set = n => B.forEach((g, i) => g.setAttribute('opacity', i < n ? 1 : 0.08));
          slider(ctx, { label: 'Kartons', min: 1, max: 5, step: 1, value: 1, fmt: v => v + ' Dutzend', on: set }); set(1);
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Eier', v: 60, tol: 0, nopm: true, diag: v => v === 17 ? 'Die Kartons werden nicht addiert: 5 Kartons mit je 12 Eiern.' : v === 12 ? 'Das ist ein Dutzend.' : null,
          ok: `${Z('5 · 12 = 60')}. Chemiker zählen Teilchen genauso in Paketen. Ihr Paket heißt Mol, und es ist riesig.` })
      },
      /*@/ein*/
      {
        id: 'k2', pts: 2, erst: 1,
        q: 'Ein Mol sind 6 · 10²³ Teilchen. Ein Mol Wasser wiegt 18 g. Wie viel Mol sind 90 g Wasser?',
        how: 'Tippe auf das Wassermolekül.',
        scene: ctx => { const s = board(ctx, 420, 216, 'Atommassen von Wasserstoff und Sauerstoff, ein Mol Wasser im Becherglas'); tx(s, 210, 208, 'u: atomare Masseneinheit', 'dim sm'); atom(s, 50, 52, 12, 'H'); tx(s, 76, 58, '1 u', '', 'start'); atom(s, 50, 104, 17, 'O'); tx(s, 76, 110, '16 u', '', 'start'); const g = mol(s, 70, 160, 'H2O', 13); tx(s, 108, 166, '2 · 1 + 16 = 18 u', 'y', 'start');
          tap(g, () => ctx.cap(spread(g, 'H2O', 12) ? 'Zwei H-Atome und ein O-Atom: 1 u + 1 u + 16 u = 18 u.' : ''), 'Wassermolekül');
          beaker(s, 290, 70, 80, 90, '#7fb0ff', 0.25); tx(s, 330, 186, '18 g = 1 mol', 'y'); tx(s, 330, 50, '≈ ein Schluck', 'dim sm'); return s; },
        ui: Task.num({ sym: '<i>n</i>', post: 'mol', v: 5, tol: 0, nopm: true, diag: v => v === 1620 ? 'Hier wurde malgenommen. Wie oft passen 18 g in 90 g?' : v === 0.2 ? 'Masse durch molare Masse: 90 durch 18.' : null,
          ok: `${Z(`<i>n</i> = ${FR('<i>m</i>', '<i>M</i>')} = ${FR('90 g', '18 g/mol')} = 5 mol`)}. Die molare Masse liest man aus den Atommassen ab.` })
      },
      {
        id: 'k3', pts: 2, erst: 4,
        q: `Methan verbrennt: ${CF('CH4')} + 2 ${CF('O2')} → ${CF('CO2')} + 2 ${CF('H2O')}. Wie viel Gramm ${CF('CO2')} entstehen aus 16 g Methan?`,
        how: 'Tippe auf die Moleküle: Wie viel wiegt ein Mol?',
        scene: ctx => { const s = board(ctx, 420, 200, 'Verbrennung von Methan mit Stoffmengen und Massen');
          const X = [52, 152, 262, 362]; mol(s, X[0], 60, 'CH4', 13); tx(s, 102, 66, '+', 'big'); mol(s, X[1], 44, 'O2', 11); mol(s, X[1], 80, 'O2', 11); arrowR(s, 186, 214, 62, '#8f9cc0'); mol(s, X[2], 62, 'CO2', 11); tx(s, 312, 66, '+', 'big'); mol(s, X[3], 44, 'H2O', 11); mol(s, X[3], 84, 'H2O', 11);
          ['1 mol', '2 mol', '1 mol', '2 mol'].forEach((t, i) => tx(s, X[i], 136, t, 'dim')); ['16 g', '64 g', '? g', '36 g'].forEach((t, i) => tx(s, X[i], 168, t, i === 2 ? 'y big' : 'b')); tx(s, 210, 194, 'Atommassen: C 12 u · O 16 u · H 1 u', 'dim sm');
          const CAP = ['CH₄: 12 + 4 · 1 = 16 g/mol', 'O₂: 2 · 16 = 32 g/mol, zwei Mol sind 64 g', 'CO₂: ein C-Atom und zwei O-Atome. Rechne selbst.', 'H₂O: 2 · 1 + 16 = 18 g/mol, zwei Mol sind 36 g'];
          X.forEach((x, i) => { const h = sv('rect', { x: x - 44, y: 18, width: 88, height: 90, rx: 8, fill: 'transparent' }); s.append(h); tap(h, () => ctx.cap(CAP[i]), CAP[i].split(':')[0]); }); return s; },
        ui: Task.num({ sym: '<i>m</i>', post: 'g', v: 44, tol: 0, nopm: true, diag: v => v === 28 ? 'Ein CO₂ hat zwei O-Atome: 12 + 2 · 16.' : v === 16 ? 'Methan und Kohlenstoffdioxid haben verschiedene molare Massen.' : null,
          ok: `${Z('<i>M</i>(CO₂) = 12 + 2 · 16 = 44 g/mol')}, also 44 g. Probe: ${Z('16 g + 64 g = 44 g + 36 g = 80 g')}. Die Masse bleibt erhalten.` })
      },
      {
        id: 'k4', pts: 2,
        q: `Wasserstoff verbrennt: 2 ${CF('H2')} + ${CF('O2')} → 2 ${CF('H2O')}. Wie viel Gramm Wasser entstehen aus 4 g Wasserstoff? <i>M</i>(${CF('H2')}) = 2 g/mol, <i>M</i>(${CF('H2O')}) = 18 g/mol.`,
        how: 'Stelle die Masse des Wasserstoffs ein und vergleiche die Stoffmengen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Wasserstoff- und Wassermoleküle, je ein Molekül steht für ein Mol');
          ftx(s, 210, 28, '2 H2 + O2 → 2 H2O', 'y');
          tx(s, 90, 58, 'Wasserstoff', 'dim sm'); tx(s, 300, 58, 'Wasser', 'dim sm'); arrowR(s, 170, 220, 120, '#8f9cc0');
          const H = [0, 1].map(i => { const g = mol(s, 90, 96 + i * 50, 'H2', 13); return g; }), Wm = [0, 1].map(i => mol(s, 300, 96 + i * 50, 'H2O', 13));
          const nH = tx(s, 90, 208, '', 'sm'), nW = tx(s, 300, 208, '', 'sm'); tx(s, 404, 226, 'je Molekül: 1 mol', 'dim sm', 'end');
          qbox(ctx, s, 136, 150, 148, 'Wasser aus 4 g H₂', 'm = ?', 'm = 36 g');
          const set = m => { const n = m / 2; [...H, ...Wm].forEach((g, i) => g.setAttribute('opacity', (i % 2) < n ? 1 : 0.1)); nH.textContent = `${m} g = ${dn(n, 1)} mol`; nW.textContent = `${dn(n, 1)} mol`; };
          slider(ctx, { label: 'Masse Wasserstoff', min: 0, max: 4, step: 2, value: 0, fmt: v => v + ' g', on: set }); set(0);
          return s;
        },
        done: REV,
        ui: Task.num({ sym: '<i>m</i>', post: 'g', v: 36, tol: 0.5, nopm: true, diag: v => v === 18 ? 'Aus 2 mol Wasserstoff entstehen 2 mol Wasser, nicht 1 mol.' : v === 72 ? `Teile zuerst: ${FR('4 g', '2 g/mol')} = 2 mol, nicht 4 mol.` : v === 4 ? 'Es kommt Sauerstoff hinzu. Die Wassermasse ist größer als die des Wasserstoffs.' : null,
          ok: `${Z(`n(H₂) = ${FR('4 g', '2 g/mol')} = 2 mol`)}. 2 mol Wasserstoff ergeben 2 mol Wasser: ${Z('m = 2 mol · 18 g/mol = 36 g')}. Die übrigen 32 g stammen vom Sauerstoff.` })
      }
    ]
  },
  {
    block: 2, title: 'Brennstoffe und CO₂', sub: 'C9 SG 3',
    steps: [
      {
        id: 'al1', pts: 2, erst: { n: 4, oft: 1 },
        q: 'Ein C-Atom geht immer vier Bindungen ein, ein H-Atom eine. Wie viele H-Atome bindet ein einzelnes C-Atom im einfachsten Brennstoff, dem Methan?',
        how: 'Hänge H-Atome an, bis alle Bindungen besetzt sind.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Kohlenstoff-Atom mit vier freien Bindungen'), G = sv('g', {}); s.append(G); let n = 0;
          const D = [[0, -1], [1, 0], [0, 1], [-1, 0]]; D.forEach(([dx, dy]) => s.append(sv('line', { x1: 210, y1: 95, x2: 210 + dx * 50, y2: 95 + dy * 50, stroke: '#8f9cc0', 'stroke-width': 3, 'stroke-dasharray': '4 4' }))); atom(s, 210, 95, 22, 'C');
          const lab = tx(s, 340, 100, 'C', 'big');
          sbtn(ctx, '+ H-Atom', b => { if (n >= 4) return; const [dx, dy] = D[n]; atom(G, 210 + dx * 60, 95 + dy * 60, 14, 'H'); n++; lab.textContent = 'CH' + ['', '', '₂', '₃', '₄'][n]; if (n === 4) { b.disabled = true; ctx.cap('Alle vier Bindungen sind besetzt.'); } });
          return s;
        },
        ui: Task.num({ sym: 'H-Atome', v: 4, tol: 0, nopm: true, diag: v => v === 2 ? 'Ein C-Atom hat vier Bindungen.' : null,
          ok: 'Methan CH₄. Hängt man C-Atome zu Ketten aneinander und besetzt alle übrigen Bindungen mit H, erhält man die Alkane.' })
      },
      {
        id: 'l1', pts: 2, erst: 4,
        q: 'Die einfachsten Brennstoffe bestehen nur aus C und H. Welche Formel gehört zu welchem Alkan?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Die Vorsilben Meth-, Eth-, Prop-, But- zählen 1, 2, 3, 4 C-Atome.</span>',
        how: 'Tippe auf ein Modell.',
        scene: ctx => { const s = board(ctx, 420, 220, 'Kugelmodelle der Alkane mit einem bis vier Kohlenstoffatomen'), N = []; [1, 2, 3, 4].forEach((n, i) => { const x = i < 2 ? 105 : 315, y = i % 2 ? 160 : 60; const g = alkane(s, x, y, n, 11), t = tx(s, x, y + 46, '', 'y sm'); N.push(t); const h = sv('rect', { x: x - 100, y: y - 36, width: 200, height: 72, fill: 'transparent' }); s.append(h); let on = null; tap(h, () => { if (!t.textContent) t.textContent = n + (n === 1 ? ' C-Atom' : ' C-Atome') + ', ' + (2 * n + 2) + ' H-Atome'; if (!on) on = wob(ctx, [g], 1.5, 18) || 1; }, n + ' C-Atome'); }); return { s, N }; },
        ui: Task.match({
          pairs: [['Methan', CF('CH4')], ['Ethan', CF('C2H6')], ['Propan', CF('C3H8')], ['Butan', CF('C4H10')]],
          ok: 'Die Vorsilben Meth-, Eth-, Prop-, But- zählen die C-Atome, die Endung -an steht für die Alkane. Propan und Butan stecken im Feuerzeuggas.' }),
        done: ctx => ['Methan CH₄', 'Ethan C₂H₆', 'Propan C₃H₈', 'Butan C₄H₁₀'].forEach((t, i) => { ctx.scene.N[i].textContent = t; })
      },
      {
        id: 'l2', pts: 2, erst: 5,
        q: 'Jedes weitere C-Atom bringt zwei H-Atome mit. Wie viele H-Atome hat Octan mit 8 C-Atomen?',
        how: 'Tippe auf eine Spalte.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Tabelle: Anzahl der C-Atome und der H-Atome'), R = []; [[1, 4], [2, 6], [3, 8], [4, 10], [8, '?']].forEach(([c, h], i) => { const x = 30 + i * 76, g = sv('g', {}), a = sv('rect', { x, y: 30, width: 66, height: 46, rx: 8, fill: '#1b1070', stroke: '#5058b0' }), b = sv('rect', { x, y: 94, width: 66, height: 46, rx: 8, fill: '#1b1070', stroke: i === 4 ? '#ffc52e' : '#5058b0' }); g.append(sv('rect', { x, y: 30, width: 66, height: 110, fill: 'transparent' }), a, b); tx(g, x + 33, 60, c, 'big'); tx(g, x + 33, 124, h, i === 4 ? 'y big' : 'big'); s.append(g); R.push([a, b]);
            tap(g, () => { R.forEach(([p, q], j) => [p, q].forEach(r => r.setAttribute('fill', j === i ? '#26365f' : '#1b1070'))); ctx.cap(i < 4 ? `${c} C-Atome: 2 · ${c} + 2 = ${h} H-Atome` : 'Rechne selbst nach dem gleichen Muster.'); }, c + ' C-Atome'); });
          tx(s, 14, 60, 'C', 'dim', 'start'); tx(s, 14, 124, 'H', 'dim', 'start'); ftx(s, 210, 182, 'C_{n}H_{2n+2}', 'y'); return s; },
        ui: Task.num({ sym: 'H-Atome', v: 18, tol: 0, nopm: true, diag: v => v === 16 ? 'An beiden Enden der Kette sitzt noch je ein H-Atom: 2 · 8 + 2.' : v === 12 ? 'Für 8 C-Atome: 2 · 8 + 2.' : null,
          ok: `${Z('2 · 8 + 2 = 18')}: Octan ist ${CF('C8H18')}, ein Hauptbestandteil von Benzin.` })
      },
      {
        id: 'l3', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Warum steigt der CO₂-Anteil der Luft?',
        how: 'Schalte die Verbrennung fossiler Brennstoffe ein und aus.',
        scene: ctx => { const s = board(ctx, 420, 240, 'Kohlenstoffkreislauf mit Pflanzen, Verbrennung und fossilen Lagern');
          s.append(sv('rect', { x: 110, y: 10, width: 200, height: 40, rx: 20, fill: '#1b1070', stroke: '#8f9cc0' })); ftx(s, 210, 32, 'CO2 in der Luft', ''); const bar = sv('rect', { x: 150, y: 39, width: 60, height: 5, rx: 2.5, fill: '#ff8a80' }); s.append(bar);
          s.append(sv('rect', { x: 146, y: 136, width: 8, height: 54, fill: '#8a6a3c' }), sv('circle', { cx: 150, cy: 124, r: 28, fill: '#2f8f5a' }));
          arrowL(s, 184, 56, 184, 110, '#4fd494'); tx(s, 192, 88, 'Fotosynthese', 'g sm', 'start');
          arrowL(s, 116, 110, 116, 56, '#ff8a80'); tx(s, 108, 80, 'Atmung,', 'r sm', 'end'); tx(s, 108, 96, 'Verbrennen', 'r sm', 'end');
          s.append(sv('rect', { x: 0, y: 190, width: 420, height: 50, fill: '#1a1408' }), sv('ellipse', { cx: 350, cy: 214, rx: 62, ry: 14, fill: '#000' })); tx(s, 350, 219, 'Kohle, Erdöl, Erdgas', 'dim sm');
          const fa = sv('g', { opacity: 0.3, style: 'transition:opacity .4s' }); arrowL(fa, 352, 198, 300, 54, '#ff8a80', 3.4); s.append(fa); tx(s, 310, 128, 'Verbrennen', 'r', 'end'); tx(s, 310, 146, 'fossiler Brennstoffe', 'r sm', 'end');
          const S = [[184, 56, 184, 110, true], [116, 110, 116, 56, true], [352, 198, 300, 54, false]].map(([x1, y1, x2, y2, nat]) => ({ x1, y1, x2, y2, nat, D: [0, 1, 2].map(() => { const c = sv('circle', { r: 3.5, fill: '#d4dcf0', opacity: 0 }); s.append(c); return c; }) }));
          let fos = false, w = 60, t = 0;
          const show = () => S.forEach(o => o.D.forEach((c, i) => { const k = (t * 0.5 + i / 3) % 1, on = o.nat || fos; c.setAttribute('cx', o.x1 + (o.x2 - o.x1) * k); c.setAttribute('cy', o.y1 + (o.y2 - o.y1) * k); c.setAttribute('opacity', on && !REDUCED ? 0.9 : 0); }));
          ctx.add({ tick(dt) { t += dt; if (fos) { w = Math.min(196, w + dt * 22); bar.setAttribute('width', w.toFixed(1)); } show(); } });
          sbtn(ctx, 'Fossile Brennstoffe: aus', b => { fos = !fos; fa.setAttribute('opacity', fos ? 1 : 0.3); b.textContent = 'Fossile Brennstoffe: ' + (fos ? 'an' : 'aus'); if (REDUCED && fos) { w = 130; bar.setAttribute('width', w); } ctx.cap(fos ? 'Zusätzlicher Kohlenstoff gelangt in die Luft. Der Anteil steigt.' : 'Aufnahme und Abgabe gleichen sich aus. Der Anteil bleibt, wie er ist.'); });
          return s; },
        ui: Task.mc({ opts: [{ t: 'Fossile Brennstoffe setzen Kohlenstoff frei, der Millionen Jahre im Boden lag.', ok: 1 }, { t: 'Pflanzen geben beim Wachsen CO₂ ab.', fb: 'Pflanzen nehmen beim Wachsen CO₂ auf.' }, { t: 'Holz setzt beim Verbrennen mehr CO₂ frei, als der Baum aufgenommen hat.', fb: 'Holz gibt etwa so viel ab, wie der Baum aufgenommen hat.' }],
          ok: 'Der Kreislauf aus Fotosynthese und Verbrennung ist ausgeglichen. Kohlenstoff aus fossilen Lagern kommt zusätzlich in die Luft.' })
      },
      {
        id: 'l4', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Welcher fossile Brennstoff setzt für dieselbe Wärme am wenigsten Kohlenstoffdioxid frei?',
        how: 'Stelle die benötigte Wärme ein und vergleiche die Balken.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Balken: Kohlenstoffdioxid aus Kohle, Benzin und Erdgas für dieselbe Wärme'), D = [['Kohle', 'C', 110, '#5b6788'], ['Benzin', 'C8H18', 65, '#c8a060'], ['Erdgas', 'CH4', 50, '#7fb0ff']], bars = [];
          D.forEach(([n, f, g], i) => { const y = 30 + i * 56; tx(s, 74, y + 14, n, '', 'end'); ftx(s, 74, y + 32, f, 'dim sm', 'end'); const b = sv('rect', { x: 84, y, width: 0, height: 32, rx: 5, fill: D[i][3] }); s.append(b); bars.push([b, tx(s, 0, y + 22, '', 'sm', 'start'), g]); });
          tx(s, 404, 208, 'Kohlenstoffdioxid in g', 'dim sm', 'end');
          const set = W => bars.forEach(([b, t, g]) => { const m = g * W / 1000, w = m * 0.62; b.setAttribute('width', w.toFixed(1)); t.setAttribute('x', (90 + w).toFixed(1)); t.textContent = W ? dn(m, 0) + ' g' : ''; });
          slider(ctx, { label: 'benötigte Wärme', min: 0, max: 4000, step: 500, value: 1000, fmt: v => dn(v, 0) + ' kJ', on: set }); set(1000);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Erdgas', ok: 1 }, { t: 'Kohle', fb: 'Vergleiche die Balken: Kohle liefert die meiste CO₂-Masse.' }, { t: 'Alle gleich viel, denn alle enthalten Kohlenstoff.', fb: 'Stelle eine Wärme ein und vergleiche die Balken.' }],
          ok: 'Methan hat viele H-Atome. Ein großer Teil seiner Wärme stammt aus der Bildung von Wasser, nicht von CO₂. Klimaneutral ist aber auch Erdgas nicht: Sein Kohlenstoff lag Millionen Jahre im Boden.' })
      }
    ]
  },
  {
    block: 3, title: 'Ladung und Leitfähigkeit', sub: 'C9 SG 4',
    steps: [
      /*@ein*/
      { id: 'm0e1', pts: 1, ein: 1, erst: 1,
        q: 'Zwei Luftballons hängen nebeneinander an Fäden. Beide werden an Wolle gerieben. Was tun sie danach?',
        how: 'Reibe beide Ballons.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Zwei Luftballons hängen an Fäden von einer Stange');
          s.append(sv('rect', { x: 100, y: 8, width: 220, height: 8, rx: 3, fill: '#8f9cc0' }));
          const B = [[180, '#ff7a7a', 1], [240, '#7fb0ff', -1]].map(([x, c, d]) => { const g = sv('g', { style: 'transition:transform 1.2s;transform-origin:' + x + 'px 16px' });
            g.append(sv('line', { x1: x, y1: 16, x2: x, y2: 132, stroke: '#d4dcf0', 'stroke-width': 1.4 }), sv('ellipse', { cx: x, cy: 168, rx: 26, ry: 34, fill: c, stroke: '#0d1630', 'stroke-width': 1.4 }), sv('path', { d: `M${x - 5} 204l5 -4 5 4z`, fill: c }));
            const m = sv('g', { opacity: 0, style: 'transition:opacity .6s' }); [[-10, 156], [8, 166], [-6, 182], [10, 148]].forEach(([dx, y]) => tx(m, x + dx, y, '−', 'big')); g.append(m); s.append(g); return { g, m, d }; });
          sbtn(ctx, 'Beide reiben', b => { b.disabled = true; B.forEach(o => { o.m.setAttribute('opacity', 1); o.g.style.transform = `rotate(${o.d * 14}deg)`; }); ctx.cap('Beide Ballons sind jetzt negativ geladen.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie stoßen sich ab.', ok: 1 }, { t: 'Sie ziehen sich an.', fb: 'Beide haben beim Reiben dieselbe Ladung bekommen.' }, { t: 'Nichts, sie hängen still.', fb: 'Reibe die Ballons und beobachte.' }],
          ok: 'Gleiche Ladungen stoßen sich ab, ungleiche ziehen sich an. Beim Reiben sind Elektronen von der Wolle auf beide Ballons übergegangen.' })
      },
      /*@/ein*/
      {
        id: 'm0', pts: 2, erst: 1,
        q: 'Ein Luftballon wird an Wolle gerieben und zieht danach Papierschnipsel an. Was ist beim Reiben passiert?',
        how: 'Reibe den Ballon.',
        scene: ctx => { const s = board(ctx, 420, 210, 'Luftballon wird an Wolle gerieben und zieht Papierschnipsel an');
          s.append(sv('ellipse', { cx: 150, cy: 80, rx: 54, ry: 64, fill: '#ff8a80', opacity: 0.85 }), sv('path', { d: 'M150 144l-6 10h12z', fill: '#ff8a80' }), sv('rect', { x: 260, y: 40, width: 110, height: 80, rx: 14, fill: '#c8b090' }));
          tx(s, 315, 140, 'Wolle', 'sm'); tx(s, 72, 84, 'Ballon', 'sm', 'end');
          const qb = sv('g', { opacity: 0, style: 'transition:opacity .8s' }), qw = sv('g', { opacity: 0, style: 'transition:opacity .8s' });
          [[130, 52], [170, 62], [125, 98], [168, 106], [148, 80]].forEach(([x, y]) => tx(qb, x, y, '−', 'b big')); [[282, 70], [348, 70], [315, 88], [282, 106], [348, 106]].forEach(([x, y]) => tx(qw, x, y, '+', 'r big')); s.append(qb, qw);
          const bits = [], r = RND(5); for (let i = 0; i < 7; i++) { const x = 104 + r() * 92, p = sv('path', { d: `M${x} 190l8 -2 2 7 -7 3z`, fill: '#d8dde8', style: 'transition:transform 1s' }); s.append(p); bits.push(p); }
          sbtn(ctx, 'Ballon reiben', b => { b.disabled = true; qb.setAttribute('opacity', 1); qw.setAttribute('opacity', 1); ctx.later(() => { bits.forEach((p, i) => { p.style.transform = `translate(0px,${-36 - (i % 3) * 4}px)`; }); ctx.cap('Die Schnipsel springen zum Ballon.'); }, 900); }); return s; },
        ui: Task.mc({ opts: [{ t: 'Negative Ladung ist von der Wolle auf den Ballon gewandert.', ok: 1 }, { t: 'Der Ballon ist magnetisch geworden.', fb: 'Papier ist nicht magnetisch. Es ist eine elektrische Anziehung.' }, { t: 'Beim Reiben ist auf dem Ballon völlig neue Ladung entstanden.', fb: 'Ladung wird nur verschoben: Die Wolle ist danach positiv.' }],
          ok: 'Die übergegangenen Teilchen sind Elektronen. Ungleiche Ladungen ziehen sich an, gleiche stoßen sich ab. Geladene Teilchen erklären auch, warum Metalle und Salzlösungen Strom leiten.' })
      },
      {
        id: 'm1', pts: 2, erst: 1,
        q: 'Warum leitet ein Metall den elektrischen Strom?',
        how: 'Lege eine Spannung an und beobachte.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Elektronengasmodell: positive Atomrümpfe, dazwischen bewegliche Elektronen'), bx = 30, bw = 360, by = 20, bh = 150;
          s.append(sv('rect', { x: bx, y: by, width: bw, height: bh, rx: 12, fill: '#2a1f14', stroke: '#dc8f50', 'stroke-width': 2 }));
          for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { const x = bx + 32 + c * 49, y = by + 28 + r * 47; s.append(sv('circle', { cx: x, cy: y, r: 15, fill: '#dc8f50', stroke: '#0d1630' })); tx(s, x, y + 6, '+', 'ink big').setAttribute('style', 'font-size:20px'); }
          const rnd = RND(11), E = []; for (let i = 0; i < 21; i++) { const e = sv('circle', { r: 4.5, fill: '#a8e6ff' }); s.append(e); const w = rnd() * 6.283; E.push({ e, x: bx + 10 + rnd() * (bw - 20), y: by + 10 + rnd() * (bh - 20), vx: Math.cos(w), vy: Math.sin(w) }); }
          let drift = 0; const cap = tx(s, 210, 196, 'Elektronen schwirren ungeordnet umher.', 'dim sm');
          const step = dt => E.forEach(p => { p.x += (p.vx * 70 + drift) * dt; p.y += p.vy * 70 * dt; if (p.y < by + 6 || p.y > by + bh - 6) p.vy *= -1; if (p.x > bx + bw - 6) p.x = bx + 8; if (p.x < bx + 6) p.x = bx + bw - 8; p.e.setAttribute('cx', p.x.toFixed(1)); p.e.setAttribute('cy', p.y.toFixed(1)); });
          step(0); if (!REDUCED) ctx.add({ tick: step });
          sbtn(ctx, 'Spannung anlegen', b => { drift = drift ? 0 : 60; b.textContent = drift ? 'Spannung abschalten' : 'Spannung anlegen'; cap.textContent = drift ? 'Mit Spannung wandern alle Elektronen in eine Richtung.' : 'Elektronen schwirren ungeordnet umher.'; cap.setAttribute('class', drift ? 't y sm' : 't dim sm'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zwischen den Atomrümpfen bewegen sich Elektronen frei.', ok: 1 }, { t: 'Die Atomrümpfe wandern durch das Metall.', fb: 'Die Atomrümpfe bleiben an ihren Plätzen.' }, { t: 'Im Metall ist Wasser gelöst.', fb: 'Trockenes Metall leitet genauso.' }],
          ok: 'Im Metall geben die Atome Elektronen ab, die als Elektronengas zwischen den positiven Atomrümpfen umherziehen. Daltons Atommodell kann das nicht erklären.' })
      },
      {
        id: 'm5', pts: 2, erst: 6,
        q: 'Mit einem Leitfähigkeitsprüfer werden sechs Stoffe getestet. Welche leiten den Strom?',
        how: 'Tippe auf einen Stoff: Die Elektroden tauchen hinein.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Stromkreis mit Batterie, Lampe und zwei Elektroden, darunter sechs Proben');
          s.append(sv('rect', { x: 60, y: 30, width: 50, height: 26, rx: 4, fill: '#5058b0', stroke: '#d4dcf0' }), sv('path', { d: 'M110 43H190M230 43H300V100M60 43H40V100', fill: 'none', stroke: '#dc8f50', 'stroke-width': 3 }), sv('rect', { x: 34, y: 100, width: 12, height: 36, fill: '#8f9cc0' }), sv('rect', { x: 294, y: 100, width: 12, height: 36, fill: '#8f9cc0' }));
          tx(s, 85, 48, '+  −', 'sm');
          const bulb = sv('circle', { cx: 210, cy: 43, r: 18, fill: '#2c2080', stroke: '#d4dcf0', 'stroke-width': 2, style: 'transition:fill .4s' }); s.append(bulb);
          const probe = sv('rect', { x: 30, y: 120, width: 280, height: 26, rx: 6, fill: 'none' }); s.append(probe); const lab = tx(s, 170, 112, '', 'y sm');
          const P = [['Kupferblech', '#dc8f50', 1], ['Eisennagel', '#9aa6c4', 1], ['Zucker', '#eef2fb', 0], ['dest. Wasser', '#7fb0ff', 0], ['Salzlösung', '#5fa0d8', 1], ['Ethanol', '#cfe6ff', 0]];
          P.forEach(([n, c, on], i) => { const x = 8 + i * 68, g = sv('g', {}); g.append(sv('rect', { x, y: 170, width: 62, height: 40, rx: 8, fill: '#1b1070', stroke: '#5058b0' }), sv('rect', { x: x + 16, y: 178, width: 30, height: 12, rx: 3, fill: c })); tx(g, x + 31, 204, n, 'sm').setAttribute('style', 'font-size:10.5px'); s.append(g);
            tap(g, () => { probe.setAttribute('fill', c); probe.setAttribute('opacity', 0.55); bulb.setAttribute('fill', on ? '#ffc52e' : '#2c2080'); lab.textContent = n; ctx.cap(on ? 'Die Lampe leuchtet.' : 'Die Lampe bleibt aus.'); }, n); });
          return s;
        },
        ui: Task.classify({ cats: ['leitet', 'leitet nicht'],
          items: [{ t: 'Kupferblech', a: 0 }, { t: 'Eisennagel', a: 0 }, { t: 'Zucker', a: 1 }, { t: 'destilliertes Wasser', a: 1 }, { t: 'Salzlösung', a: 0 }, { t: 'Ethanol', a: 1 }],
          ok: 'Metalle leiten durch ihr Elektronengas, Salzlösungen durch wandernde Ionen. Stoffe aus Molekülen wie Zucker, reines Wasser und Ethanol leiten kaum.' })
      },
      {
        id: 'm6', pts: 2, erst: 3,
        q: 'Jeder Reinstoff ist aus Atomen, Molekülen oder Ionen aufgebaut. Woraus besteht welcher Stoff?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Metalle bestehen aus Atomen, Verbindungen aus Nichtmetallen aus Molekülen, Verbindungen aus Metall und Nichtmetall aus Ionen.</span>',
        how: 'Tippe auf ein Bild: Wie sind die Teilchen angeordnet?',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Drei Teilchenbilder: Metallgitter mit Elektronen, einzelne Moleküle, Ionengitter');
          const box = (x, n, cap, draw) => { const g = sv('g', {}); g.append(sv('rect', { x, y: 14, width: 128, height: 150, rx: 10, fill: '#0c0640', stroke: '#5058b0' })); draw(g, x); s.append(g); tx(s, x + 64, 186, n, 'b sm'); tap(g, () => ctx.cap(cap), n); };
          box(8, 'Atome (Metall)', 'Metallatome im Gitter, dazwischen frei bewegliche Elektronen.', (g, x) => { for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { g.append(sv('circle', { cx: x + 24 + c * 27, cy: 40 + r * 32, r: 11, fill: '#9aa6c4', stroke: '#0d1630' })); tx(g, x + 24 + c * 27, 44 + r * 32, '+', 'sm'); } for (let i = 0; i < 9; i++) g.append(sv('circle', { cx: x + 37 + (i % 3) * 27, cy: 56 + Math.floor(i / 3) * 32, r: 3, fill: '#7fb0ff' })); });
          box(146, 'Moleküle', 'Abgeschlossene Teilchen aus fest verbundenen Atomen.', (g, x) => { [[40, 46], [92, 60], [54, 110], [100, 130]].forEach(([dx, y]) => mol(g, x + dx, y, 'H2O', 11)); });
          box(284, 'Ionen', 'Positive und negative Ionen ziehen sich in alle Richtungen an.', (g, x) => { for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const na = (r + c) % 2 === 0; g.append(sv('circle', { cx: x + 24 + c * 27, cy: 40 + r * 32, r: na ? 8 : 12, fill: na ? '#c39bff' : '#4fd494', stroke: '#0d1630' })); tx(g, x + 24 + c * 27, 44 + r * 32, na ? '+' : '−', 'sm'); } });
          return s;
        },
        ui: Task.classify({ cats: ['Atome', 'Moleküle', 'Ionen'],
          items: [{ t: 'Kupfer', a: 0 }, { t: 'Wasser', a: 1 }, { t: 'Kochsalz', a: 2 }, { t: 'Sauerstoff', a: 1, fb: 'Sauerstoff bildet O₂-Moleküle.' }, { t: 'Magnesiumoxid', a: 2, fb: 'Metall und Nichtmetall: ein Salz aus Mg²⁺ und O²⁻.' }, { t: 'Eisen', a: 0 }],
          ok: 'Metalle: Atome im Elektronengas. Nichtmetall mit Nichtmetall: Moleküle. Metall mit Nichtmetall: Ionen im Gitter.' })
      }
    ]
  },
  {
    block: 3, title: 'Metalle und Salze', sub: 'C9 SG 4',
    steps: [
      {
        id: 'ms1', pts: 2, erst: 2,
        q: 'Kochsalz und Zucker lösen sich beide in Wasser. Die Kochsalzlösung leitet den Strom, die Zuckerlösung nicht. Was folgt daraus?',
        how: 'Prüfe beide Lösungen.',
        scene: ctx => {
          const s = XBILD(ctx, 'Leitfähigkeitsprüfer: Flachbatterie, Glühlämpchen und zwei Graphitelektroden an einem Halter; Bechergläser mit Kochsalzlösung und Zuckerlösung', 30, 434);
          xg(s, XBECHER(40, 274, 180, 120, 0.72, '#7fb0ff', 0.45) + XBECHER(300, 274, 180, 120, 0.72, '#7fb0ff', 0.45) + `<text x="130" y="428" font-size="14" fill="#dfe6f5" text-anchor="middle">Kochsalzlösung</text><text x="390" y="428" font-size="14" fill="#dfe6f5" text-anchor="middle">Zuckerlösung</text>`
            + `<rect x="200" y="66" width="120" height="46" rx="5" fill="#2b5fb8" stroke="#0b1022"/><text x="260" y="94" font-size="13" fill="#eef2fb" text-anchor="middle">4,5 V</text><rect x="206" y="58" width="12" height="8" fill="#c0c6d2"/><rect x="302" y="58" width="12" height="8" fill="#c0c6d2"/><text x="212" y="54" font-size="12" fill="#7fb0ff" text-anchor="middle">−</text><text x="308" y="54" font-size="12" fill="#ff8a80" text-anchor="middle">+</text>`
            + XL(194, 134, 'Flachbatterie', 214, 112));
          const R = RND(7), teil = sv('g', {}); s.append(teil);
          const NA = [], CL = [], ZU = [];
          for (let i = 0; i < 9; i++) { const a = sv('circle', { r: 5, fill: '#c39bff', stroke: '#0d1630' }), b = sv('circle', { r: 6.5, fill: '#4fd494', stroke: '#0d1630' }); teil.append(a, b); const p1 = { e: a, x: 56 + R() * 148, y: 300 + R() * 86 }, p2 = { e: b, x: 56 + R() * 148, y: 300 + R() * 86 }; p1.hx = p1.x; p2.hx = p2.x; NA.push(p1); CL.push(p2); }
          for (let i = 0; i < 8; i++) { const z = sv('rect', { width: 11, height: 11, rx: 3, fill: '#eef2fb', stroke: '#0d1630' }); teil.append(z); ZU.push({ e: z, x: 316 + R() * 148, y: 300 + R() * 86 }); }
          xg(s, `<circle cx="150" cy="452" r="5" fill="#c39bff"/><text x="160" y="456" font-size="12" fill="#dfe6f5">Na⁺-Ion</text><circle cx="230" cy="452" r="6" fill="#4fd494"/><text x="240" y="456" font-size="12" fill="#dfe6f5">Cl⁻-Ion</text><rect x="306" y="446" width="11" height="11" rx="3" fill="#eef2fb"/><text x="322" y="456" font-size="12" fill="#dfe6f5">Zuckermolekül</text>`);
          const dyn = xg(s, ''), lampe = xg(s, '');
          let ziel = 0, x = 260, y = 150, an = false, t = 0;
          const zeig = () => { const xl = x - 26, xr = x + 26, yb = y + 150;
            dyn.innerHTML = `<rect x="${x - 44}" y="${y - 12}" width="88" height="12" rx="3" fill="#6a7896" stroke="#3a4560"/>` + XELEK(xl, y, yb) + XELEK(xr, y, yb)
              + XKABEL(`M212 58V40H${xl - 30}Q${xl} 40 ${xl} ${y - 12}`, '#2f6fd6') + XKABEL(`M308 58V40H470V114`, '#e0463b') + XKABEL(`M470 150V170Q470 ${y - 30} ${xr + 30} ${y - 30}Q${xr} ${y - 30} ${xr} ${y - 12}`, '#e0463b')
              + (an && !REDUCED ? XELEKTR(`M212 58V40H${xl - 30}Q${xl} 40 ${xl} ${y - 12}`, 4, 2.4) + XELEKTR(`M${xr} ${y - 12}Q${xr} ${y - 30} ${xr + 30} ${y - 30}Q470 ${y - 30} 470 150V40H308V58`, 5, 3) : '')
              + XL(x < 200 ? 250 : 120, 236, 'Graphitelektroden', xr + 4, y + 60, 'am Halter');
            lampe.innerHTML = `<circle cx="470" cy="132" r="17" fill="${an ? '#ffe68a' : '#2b3142'}" stroke="#d4dcf0" stroke-width="2"/>${an ? '<circle cx="470" cy="132" r="34" fill="url(#x-hell)"/>' : ''}<rect x="462" y="148" width="16" height="12" fill="#8a93a6"/>` + XL(440, 92, 'Glühlämpchen', 456, 122); };
          const go = z => { ziel = z; an = false; ctx.cap(''); };
          ctx.add({ tick(dt) { t += dt;
            const tx2 = ziel === 1 ? 130 : ziel === 2 ? 390 : 260, ty = ziel ? 230 : 150, v = REDUCED ? 1e4 : 220;
            const dx = tx2 - x, dy = ty - y; let bew = false;
            if (Math.abs(dx) > 0.5) { if (y > 150.5) { y = Math.max(150, y - v * dt); } else { x += Math.sign(dx) * Math.min(Math.abs(dx), v * dt); } bew = true; }
            else if (Math.abs(dy) > 0.5) { y += Math.sign(dy) * Math.min(Math.abs(dy), v * dt); bew = true; }
            const war = an; an = !bew && ziel === 1; if (bew || an !== war) zeig();
            if (!bew && !war && ziel) ctx.cap(ziel === 1 ? 'Das Lämpchen leuchtet: In der Lösung wandern Teilchen zu beiden Polen.' : 'Das Lämpchen bleibt dunkel: Kein Teilchen wandert zu einem Pol.');
            const xl = x - 26, xr = x + 26;
            NA.forEach((p, i) => { const zx = an ? Math.max(54, xl - 12 - (204 - p.hx) * 0.22) : p.hx; p.x += (zx - p.x) * dt * 0.6; p.x += Math.sin(t * 2 + i) * 0.25; p.y += Math.cos(t * 1.7 + i * 2) * 0.25; p.e.setAttribute('cx', p.x.toFixed(1)); p.e.setAttribute('cy', clamp(p.y, 298, 388).toFixed(1)); });
            CL.forEach((p, i) => { const zx = an ? Math.min(206, xr + 12 + (p.hx - 56) * 0.3) : p.hx; p.x += (zx - p.x) * dt * 0.6; p.x += Math.cos(t * 2.2 + i) * 0.25; p.y += Math.sin(t * 1.5 + i * 2) * 0.25; p.e.setAttribute('cx', p.x.toFixed(1)); p.e.setAttribute('cy', clamp(p.y, 298, 388).toFixed(1)); });
            ZU.forEach((p, i) => { p.x += Math.sin(t * 1.9 + i * 3) * 0.3; p.y += Math.cos(t * 1.4 + i) * 0.3; p.x = clamp(p.x, 312, 466); p.e.setAttribute('x', (p.x - 5.5).toFixed(1)); p.e.setAttribute('y', (clamp(p.y, 298, 386) - 5.5).toFixed(1)); });
          } });
          zeig();
          sbtn(ctx, 'In die Kochsalzlösung tauchen', () => go(1));
          sbtn(ctx, 'In die Zuckerlösung tauchen', () => go(2));
          [[130, 1, 'Kochsalzlösung'], [390, 2, 'Zuckerlösung']].forEach(([cx, z, n]) => { const g = sv('g', {}); g.append(sv('rect', { x: cx - 90, y: 274, width: 180, height: 122, fill: 'transparent' })); s.append(g); tap(g, () => go(z), n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nur Kochsalz besteht aus geladenen Teilchen.', ok: 1 }, { t: 'Zucker löst sich schlechter.', fb: 'Beide lösen sich vollständig.' }, { t: 'Wasser leitet nur mit Salz, weil Salz ein Metall ist.', fb: 'Kochsalz ist kein Metall, aber es enthält geladene Teilchen.' }],
          ok: 'Geladene Teilchen heißen Ionen. Salze bestehen aus Ionen, meist aus einem Metall und einem Nichtmetall. Stoffe aus Nichtmetallen allein bestehen aus Molekülen.' })
      },
      {
        id: 'm2', pts: 2, erst: 2,
        q: 'Molekül oder Salz?',
        how: 'Tippe auf ein Ion im Gitter.',
        scene: ctx => { const s = board(ctx, 420, 220, 'Links ein Wassermolekül, rechts ein Ionengitter aus Natrium- und Chlorid-Ionen'); const w = mol(s, 100, 90, 'H2O', 24); tx(s, 100, 172, 'Molekül: H₂O', 'b'); tx(s, 100, 194, 'Nichtmetall + Nichtmetall', 'dim sm');
          tap(w, () => ctx.cap(spread(w, 'H2O', 14) ? 'Drei Atome, fest verbunden: ein abgeschlossenes Teilchen.' : ''), 'Wassermolekül');
          const I = [];
          for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const na = (r + c) % 2 === 0, x = 262 + c * 30, y = 46 + r * 30, g = sv('g', {}), k = sv('circle', { cx: x, cy: y, r: na ? 10 : 14, fill: na ? '#c39bff' : '#4fd494', stroke: '#0d1630', 'stroke-width': 1.5 }); g.append(k); tx(g, x, y + 5, na ? '+' : '−', 'ink').setAttribute('style', 'font-weight:700;pointer-events:none'); s.append(g); I.push([r, c, k]);
            tap(g, () => { I.forEach(([a, b, q]) => { const d = Math.abs(a - r) + Math.abs(b - c); q.setAttribute('stroke', d === 1 ? '#ffc52e' : '#0d1630'); q.setAttribute('stroke-width', d === 1 ? 3 : 1.5); q.setAttribute('opacity', d <= 1 ? 1 : 0.45); }); ctx.cap(na ? 'Jedes Na⁺ ist von Cl⁻ umgeben. Ein einzelnes „NaCl-Teilchen“ gibt es nicht.' : 'Jedes Cl⁻ ist von Na⁺ umgeben. Ein einzelnes „NaCl-Teilchen“ gibt es nicht.'); }, na ? 'Natrium-Ion' : 'Chlorid-Ion'); }
          tx(s, 306, 172, 'Ionengitter: NaCl', 'y'); tx(s, 306, 194, 'Metall + Nichtmetall', 'dim sm'); return s; },
        ui: Task.classify({ cats: ['Molekül', 'Salz'],
          items: [{ t: CF('NaCl'), a: 1 }, { t: CF('H2O'), a: 0 }, { t: CF('MgO'), a: 1 }, { t: CF('NH3'), a: 0 }],
          ok: 'Nichtmetall mit Nichtmetall: Moleküle. Metall mit Nichtmetall: Salz. Im Salz ziehen sich die Ionen in alle Richtungen an, deshalb bilden sie ein Gitter.' })
      },
      {
        id: 'm3', pts: 2, erst: 3, vor: { q: 'Leitet ein trockener Salzkristall den elektrischen Strom?', o: ['ja', 'nein'] },
        q: 'Teste Kochsalz: Wann leitet es den Strom?',
        how: 'Probiere alle drei Zustände aus.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Stromkreis mit Batterie, Lampe und zwei Elektroden im Kochsalz'), I = [], rnd = RND(5);
          s.append(sv('rect', { x: 96, y: 27, width: 50, height: 26, rx: 4, fill: '#5058b0', stroke: '#d4dcf0' }), sv('path', { d: 'M150 120V76H74V40H96M146 40H190M230 40H270V120', fill: 'none', stroke: '#dc8f50', 'stroke-width': 3 }), sv('rect', { x: 145, y: 120, width: 10, height: 80, fill: '#8f9cc0' }), sv('rect', { x: 265, y: 120, width: 10, height: 80, fill: '#8f9cc0' }));
          const bulb = sv('circle', { cx: 210, cy: 40, r: 18, fill: '#2c2080', stroke: '#d4dcf0', 'stroke-width': 2, style: 'transition:fill .4s' }); s.append(bulb);
          const bath = sv('rect', { x: 112, y: 140, width: 196, height: 72, rx: 6, fill: '#7fb0ff', opacity: 0 }); s.append(bath, sv('path', { d: 'M108 112V212a8 8 0 0 0 8 8H304a8 8 0 0 0 8 -8V112', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }));
          /* Der Kristall reicht von Elektrode zu Elektrode */ for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const na = (r + c) % 2 === 0, lx = 163 + c * 18.8, ly = 168 + r * 18, e = sv('circle', { cx: lx, cy: ly, r: na ? 6 : 8, fill: na ? '#c39bff' : '#4fd494', stroke: '#0d1630' }); s.append(e); I.push({ e, lx, ly, x: lx, y: ly, vx: rnd() - 0.5, vy: rnd() - 0.5 }); }
          tx(s, 121, 45, '+  −', 'sm'); const lab = tx(s, 210, 92, '', 'y'); let mode = 'fest';
          const show = m => { mode = m; bulb.setAttribute('fill', m === 'fest' ? '#2c2080' : '#ffc52e'); bath.setAttribute('opacity', m === 'gelöst' ? 0.35 : m === 'geschmolzen' ? 0.0 : 0); lab.textContent = m === 'fest' ? 'Lampe bleibt aus' : 'Lampe leuchtet'; if (m === 'fest') I.forEach(p => { p.x = p.lx; p.y = p.ly; p.e.setAttribute('cx', p.x); p.e.setAttribute('cy', p.y); }); };
          if (!REDUCED) ctx.add({ tick(dt) { if (mode === 'fest') return; I.forEach(p => { p.x += p.vx * 120 * dt; p.y += p.vy * 120 * dt; if (p.x < 162 || p.x > 258) p.vx *= -1; if (p.y < 146 || p.y > 206) p.vy *= -1; p.e.setAttribute('cx', p.x.toFixed(1)); p.e.setAttribute('cy', p.y.toFixed(1)); }); } });
          ['fest', 'geschmolzen', 'gelöst'].forEach(m => sbtn(ctx, m, () => show(m))); show('fest'); return s;
        },
        ui: Task.classify({ cats: ['leitet', 'leitet nicht'],
          items: [{ t: 'festes Kochsalz', a: 1 }, { t: 'Kochsalzschmelze', a: 0 }, { t: 'Kochsalzlösung', a: 0 }, { t: 'Zuckerlösung', a: 1, fb: 'Zucker besteht aus Molekülen, nicht aus Ionen.' }, { t: 'Kupferdraht', a: 0 }],
          ok: 'Strom braucht bewegliche Ladungsträger. Im festen Salz sitzen die Ionen fest im Gitter, in der Schmelze und in der Lösung können sie wandern.' })
      }
,
      {
        id: 'm4', pts: 2, erst: 1,
        q: 'Ein Salzkristall zerspringt beim Hammerschlag. Warum?',
        how: 'Verschiebe die obere Schicht.',
        scene: ctx => { const s = board(ctx, 420, 190, 'Zwei Schichten eines Ionengitters, die obere wird um ein Ion verschoben'), top = sv('g', { style: 'transition:transform 1s' }); s.append(top);
          const ion = (g, x, y, na) => { g.append(sv('circle', { cx: x, cy: y, r: na ? 14 : 19, fill: na ? '#c39bff' : '#4fd494', stroke: '#0d1630' })); tx(g, x, y + 6, na ? '+' : '−', 'ink').setAttribute('style', 'font-weight:700;font-size:18px'); };
          for (let i = 0; i < 7; i++) { ion(top, 50 + i * 46, 76, i % 2 === 0); ion(s, 50 + i * 46, 122, i % 2 === 1); }
          const rep = sv('g', { opacity: 0, style: 'transition:opacity .5s' }); for (let i = 1; i < 7; i++) rep.append(sv('path', { d: `M${50 + i * 46 - 8} 99h16`, stroke: '#ff8a80', 'stroke-width': 3, 'stroke-linecap': 'round' })); s.append(rep);
          const lab = tx(s, 210, 176, 'Plus über Minus: Anziehung', 'g');
          sbtn(ctx, 'Schicht verschieben', b => { b.disabled = true; top.style.transform = 'translateX(46px)'; ctx.later(() => { rep.setAttribute('opacity', 1); lab.textContent = 'Gleiche Ladungen übereinander: Abstoßung'; lab.setAttribute('class', 't r'); ctx.later(() => { top.style.transform = 'translate(46px,-34px)'; }, 900); }, 1000); });
          return s; },
        ui: Task.mc({ opts: [{ t: 'Gleich geladene Ionen stoßen sich plötzlich ab.', ok: 1 }, { t: 'Salze sind weich und verbiegen sich, bis sie reißen.', fb: 'Salzkristalle sind hart und spröde.' }, { t: 'Die Ionen werden beim Schlag zu Atomen.', fb: 'Die Ionen bleiben Ionen; nur ihre Lage ändert sich.' }],
          ok: 'Darum sind Salze spröde. Metalle dagegen lassen sich verformen: Das Elektronengas hält die verschobenen Atomrümpfe weiter zusammen.' })
      },
      {
        id: 'm7', pts: 2, erst: 1,
        q: 'Das Elektronengasmodell erklärt die typischen Eigenschaften der Metalle. Was erklärt welche?',
        how: 'Hämmere auf das Metall und beobachte die Schichten.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Metallgitter aus Atomrümpfen und Elektronengas, ein Hammerschlag verschiebt die Schichten');
          const rows = [0, 1, 2, 3].map(r => { const g = sv('g', { style: 'transition:transform .8s' }); for (let c = 0; c < 8; c++) { g.append(sv('circle', { cx: 90 + c * 34, cy: 50 + r * 34, r: 14, fill: '#9aa6c4', stroke: '#0d1630' })); tx(g, 90 + c * 34, 55 + r * 34, '+', 'sm'); } s.append(g); return g; });
          const E = [...Array(32)].map((_, i) => { const e = sv('circle', { r: 3.2, fill: '#7fb0ff' }); s.append(e); return { e, x: 80 + (i * 53) % 260, y: 40 + (i * 29) % 110, vx: Math.cos(i * 2.3), vy: Math.sin(i * 2.3) }; });
          /* Das Elektronengas füllt immer den ganzen Umriss: Über y = 101 wandern seine Grenzen mit den oberen Schichten nach links */
          let weg = 0; const rand = y => y < 101 ? weg : 0;
          ctx.add({ tick(dt) { const d = -new DOMMatrix(getComputedStyle(rows[0]).transform).m41 - weg; weg += d; E.forEach(p => { if (p.y < 101) p.x -= d; if (!REDUCED) { const y = p.y + p.vy * 60 * dt, w = rand(y); if (y < 34 || y > 166 || (w !== rand(p.y) && (p.x < 72 - w || p.x > 346 - w))) p.vy *= -1; else p.y = y; p.x += p.vx * 60 * dt; const l = 72 - rand(p.y), r = l + 274; if (p.x < l) { p.x = l; p.vx = Math.abs(p.vx); } if (p.x > r) { p.x = r; p.vx = -Math.abs(p.vx); } } p.e.setAttribute('cx', p.x.toFixed(1)); p.e.setAttribute('cy', p.y.toFixed(1)); }); } });
          let n = 0; sbtn(ctx, 'Hämmern', () => { n++; rows.forEach((g, r) => g.style.transform = r < 2 ? `translateX(${-34 * n}px)` : ''); ctx.cap('Die Schichten gleiten, das Elektronengas hält sie zusammen. Das Metall verformt sich, statt zu zerspringen.'); if (n >= 2) n = -1; });
          return s;
        },
        ui: Task.match({
          pairs: [['leitet Strom', 'Elektronen bewegen sich frei.'], ['lässt sich hämmern und biegen', 'Schichten gleiten, das Elektronengas hält sie zusammen.'], ['leitet Wärme gut', 'Bewegliche Elektronen geben Energie rasch weiter.'], ['glänzt', 'Freie Elektronen werfen das Licht zurück.']],
          ok: 'Gold lässt sich so dünn hämmern, dass Licht hindurchschimmert: Blattgold. Ein Salzkristall dagegen zerspringt.' })
      },
      {
        id: 'm8', pts: 2, erst: { max: 1 },
        q: 'Ein winziger Kochsalzkristall enthält 500 Natrium-Ionen. Wie viele Chlorid-Ionen enthält er?',
        how: 'Lass den Kristall wachsen und zähle mit.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Ein Kochsalzgitter wächst, daneben die Zahl der Natrium- und Chlorid-Ionen'), g = sv('g', {}); s.append(g);
          const t1 = tx(s, 320, 80, '', 'sm'), t2 = tx(s, 320, 110, '', 'sm'); ftx(s, 320, 160, 'NaCl', 'y big');
          const set = n => { g.innerHTML = ''; const d = 180 / n; let a = 0; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const na = (r + c) % 2 === 0; if (na) a++; g.append(sv('circle', { cx: 30 + (c + 0.5) * d, cy: 20 + (r + 0.5) * d, r: d * (na ? 0.3 : 0.42), fill: na ? '#c39bff' : '#4fd494', stroke: '#0d1630', 'stroke-width': 1 })); }
            t1.textContent = `Natrium-Ionen: ${a}`; t2.textContent = `Chlorid-Ionen: ${n * n - a}`; };
          slider(ctx, { label: 'Kristallgröße', min: 2, max: 10, step: 2, value: 2, fmt: v => v + ' × ' + v, on: set }); set(2);
          return s;
        },
        ui: Task.num({ sym: 'Cl⁻-Ionen', v: 500, tol: 0, nopm: true, diag: v => v === 250 ? 'Na⁺ und Cl⁻ stehen im Verhältnis 1 : 1.' : v === 1000 ? 'Das sind alle Ionen zusammen. Gefragt sind nur die Chlorid-Ionen.' : null,
          ok: `${CF('NaCl')} ist eine Verhältnisformel: Sie nennt kein einzelnes Teilchen, sondern das Zahlenverhältnis der Ionen im Gitter, hier 1 : 1. ${CF('H2O')} dagegen ist eine Molekülformel: ein Teilchen aus drei Atomen.` })
      }
    ]
  },
  {
    block: 3, title: 'Ionen: Formeln', sub: 'C9 SG 4',
    steps: [
      /*@ein*/
      { id: 'n1e1', pts: 1, ein: 1, erst: { max: 1 },
        q: 'Römische Soldaten sollen einen Teil ihres Solds als Salzgeld erhalten haben, lateinisch salarium; daher stammt das Wort Salär. Lässt man Salzwasser verdunsten, wachsen Kristalle. Welche Form haben sie, und warum?',
        how: 'Lass das Wasser verdunsten. Tippe dann auf einen Kristall.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Eine flache Schale mit Salzwasser, beim Verdunsten wachsen Kristalle'), r = RND(41);
          const cid = 'clip-' + ctx.step.id, cp = sv('clipPath', { id: cid }); cp.append(sv('path', { d: 'M40 120Q210 210 380 120Z' })); s.append(cp);
          const wat = sv('rect', { x: 40, width: 340, height: 60, fill: '#7fb0ff', opacity: 0.5, 'clip-path': `url(#${cid})` }); s.append(wat, sv('path', { d: 'M40 120Q210 210 380 120', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }));
          const yb = x => { const u = (x - 40) / 340; return 120 + 180 * u * (1 - u); };
          const K = [...Array(9)].map(() => { const x = 110 + r() * 200, rot = (r() - 0.5) * 24, e = sv('rect', { fill: '#eef2fb', stroke: '#8f9cc0', 'stroke-width': 1, transform: `rotate(${rot.toFixed(0)} ${x.toFixed(0)} ${yb(x).toFixed(0)})` }); s.append(e); return { e, x, k: 0.4 + r() * 0.6 }; });
          const lens = sv('g', { opacity: 0, style: 'transition:opacity .6s' }); lens.append(sv('circle', { cx: 340, cy: 56, r: 50, fill: '#0c0640', stroke: '#d4dcf0', 'stroke-width': 3 }));
          for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const na = (i + j) % 2 === 0; lens.append(sv('circle', { cx: 310 + j * 20, cy: 26 + i * 20, r: na ? 6 : 8.5, fill: na ? '#c39bff' : '#4fd494', stroke: '#0d1630' })); }
          s.append(lens);
          const set = p => { wat.setAttribute('y', (124 + 40 * p / 100).toFixed(1)); wat.setAttribute('opacity', p >= 100 ? 0 : 0.5);
            K.forEach(o => { const a = Math.max(0, (p - 30) / 70) * 22 * o.k; o.e.setAttribute('x', (o.x - a / 2).toFixed(1)); o.e.setAttribute('y', (yb(o.x) - 1 - a).toFixed(1)); o.e.setAttribute('width', a.toFixed(1)); o.e.setAttribute('height', a.toFixed(1)); }); };
          K.forEach(o => tap(o.e, () => { lens.setAttribute('opacity', 1); ctx.cap('Im Teilchenmodell: abwechselnd Natrium- und Chlorid-Ionen.'); }, 'Kristall'));
          slider(ctx, { label: 'Wasser verdunstet', min: 0, max: 100, step: 10, value: 0, fmt: v => v + ' %', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Würfel, weil die Ionen ein regelmäßiges Gitter bilden', ok: 1 }, { t: 'Kugeln, weil die verdunstenden Wassertropfen rund sind', fb: 'Lass das Wasser ganz verdunsten und schau die Kristalle an.' }, { t: 'zufällige Brocken ohne Ordnung', fb: 'Tippe auf einen Kristall und schau ins Innere.' }],
          ok: 'Die würfelige Form im Großen spiegelt das würfelige Ionengitter im Kleinen. Jedes Na⁺ ist von sechs Cl⁻ umgeben und umgekehrt.' })
      },
      /*@/ein*/
      {
        id: 'n1', pts: 2,
        q: 'Aluminium bildet Al³⁺-Ionen, Sauerstoff O²⁻-Ionen. Lege so wenige Ionen wie möglich, dass sich die Ladungen ausgleichen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Ladungskarten für Aluminium- und Oxid-Ionen'), g = sv('g', {}); s.append(g); const sum = tx(s, 210, 214, '', 'y'); ctx.ion = { a: 0, o: 0 };
          const draw = () => { g.innerHTML = ''; for (let i = 0; i < ctx.ion.a; i++) ionTile(g, 20 + i * 76, 30, 'Al', 3, '#b8c4da'); for (let i = 0; i < ctx.ion.o; i++) ionTile(g, 20 + i * 66, 110, 'O', -2, '#ff7a7a'); const q = 3 * ctx.ion.a - 2 * ctx.ion.o; sum.textContent = `Ladung: ${q > 0 ? '+' : ''}${MI(q)}` + (q === 0 && ctx.ion.a ? '  ausgeglichen' : ''); };
          ctx.ionDraw = draw; draw();
          sbtn(ctx, '+ Al³⁺', () => { if (!ctx.over && ctx.ion.a < 5) { ctx.ion.a++; draw(); } }); sbtn(ctx, '+ O²⁻', () => { if (!ctx.over && ctx.ion.o < 6) { ctx.ion.o++; draw(); } }); sbtn(ctx, 'leeren', () => { if (!ctx.over) { ctx.ion = { a: 0, o: 0 }; draw(); } });
          return s;
        },
        ui: Task.goal({ check: ctx => ctx.ion.a === 2 && ctx.ion.o === 3,
          diag: ctx => { const q = 3 * ctx.ion.a - 2 * ctx.ion.o; return !ctx.ion.a ? 'Lege zuerst Ionen.' : q !== 0 ? `Die Ladungen gleichen sich noch nicht aus: ${q > 0 ? '+' : ''}${MI(q)}.` : 'Ausgeglichen, aber es geht mit weniger Ionen.'; },
          solve: ctx => { ctx.ion = { a: 2, o: 3 }; ctx.ionDraw(); },
          ok: `Zwei Al³⁺ bringen +6, drei O²⁻ bringen −6. Die Verhältnisformel ist ${CF('Al2O3')}, der Name Aluminiumoxid.` })
      },
      {
        id: 'n1b', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Die römische Zahl im Namen nennt die Ladung des Metall-Ions. Welche Formel hat Blei(IV)-oxid?',
        how: 'Lege Ionen dazu, bis sich die Ladungen ausgleichen.',
        scene: ctx => { const s = board(ctx, 420, 150, 'Ladungskarten für Blei(IV)-Ionen und Oxid-Ionen'), N = [1, 1], G = [sv('g', {}), sv('g', {})]; G.forEach(g => s.append(g)); const sum = tx(s, 400, 66, '', 'big', 'end'), st = tx(s, 210, 140, '', 'sm');
          const draw = () => { G.forEach(g => { g.innerHTML = ''; }); for (let i = 0; i < N[0]; i++) ionTile(G[0], 20 + i * 90, 14, 'Pb', 4, '#9aa6c4'); for (let i = 0; i < N[1]; i++) ionTile(G[1], 20 + i * 66, 66, 'O', -2, '#ff7a7a');
            const q = 4 * N[0] - 2 * N[1]; sum.textContent = (q > 0 ? '+' : q < 0 ? '−' : '±') + Math.abs(q); sum.setAttribute('class', 't big ' + (q ? 'r' : 'g')); st.textContent = q ? 'Gesamtladung: noch nicht null' : 'Gesamtladung null: Das Salz ist neutral.'; st.setAttribute('class', 't sm ' + (q ? 'dim' : 'g')); };
          sbtn(ctx, '+ Pb⁴⁺', () => { N[0] = N[0] % 3 + 1; draw(); }); sbtn(ctx, '+ O²⁻', () => { N[1] = N[1] % 3 + 1; draw(); });
          draw(); return s; },
        ui: Task.mc({ opts: [{ t: CF('PbO2'), ok: 1 }, { t: CF('PbO'), fb: 'Das wäre Blei(II)-oxid.' }, { t: CF('Pb2O'), fb: 'Zwei Blei-Ionen bringen +8, ein Oxid-Ion nur −2.' }],
          ok: `Ein Pb⁴⁺ braucht zwei O²⁻: ${CF('PbO2')}. Die römische Zahl braucht man bei Metallen, die verschiedene Ionen bilden.` })
      },
      {
        id: 'n5', pts: 2, erst: 3,
        q: 'Salze benennt man nach ihren Ionen. Welcher Name gehört zu welcher Formel?',
        how: 'Tippe auf ein Ion: So heißt es.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ionenkarten mit Ladungen');
          const N = { Na: 'Natrium-Ion', K: 'Kalium-Ion', Mg: 'Magnesium-Ion', Ca: 'Calcium-Ion', Al: 'Aluminium-Ion', Cl: 'Chlorid-Ion', O: 'Oxid-Ion', S: 'Sulfid-Ion' };
          [['Na', 1], ['K', 1], ['Mg', 2], ['Ca', 2], ['Al', 3]].forEach(([e, q], i) => { const g = sv('g', {}); ionTile(g, 8 + i * 82, 20, e, q, ELC[e]); s.append(g); tap(g, () => ctx.cap(N[e]), N[e]); });
          [['Cl', -1], ['O', -2], ['S', -2]].forEach(([e, q], i) => { const g = sv('g', {}); ionTile(g, 60 + i * 110, 100, e, q, ELC[e]); s.append(g); tap(g, () => ctx.cap(N[e]), N[e]); });
          return s;
        },
        ui: Task.match({
          pairs: [[CF('NaCl'), 'Natriumchlorid'], [CF('MgO'), 'Magnesiumoxid'], [CF('CaCl2'), 'Calciumchlorid'], [CF('Al2O3'), 'Aluminiumoxid'], [CF('K2S'), 'Kaliumsulfid']],
          ok: 'Zuerst das Metall, dann das Nichtmetall mit der Endung -id: Chlorid, Oxid, Sulfid. Die kleinen Zahlen ergeben sich aus den Ladungen.' })
      },
      {
        id: 'n6', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Das Sulfat-Ion SO₄²⁻ ist ein Molekül-Ion: fünf fest verbundene Atome mit zusammen zwei negativen Ladungen. Wie viele Natrium-Ionen braucht ein Sulfat-Ion?',
        how: 'Lege Natrium-Ionen dazu, bis die Ladung null ist.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Sulfat-Ion aus einem Schwefel- und vier Sauerstoffatomen, daneben Natrium-Ionen'), cx = 110, cy = 96;
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => s.append(sv('line', { x1: cx, y1: cy, x2: cx + a * 26, y2: cy + b * 26, stroke: '#d4dcf0', 'stroke-width': 3 })));
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => atom(s, cx + a * 26, cy + b * 26, 13, 'O')); atom(s, cx, cy, 15, 'S');
          s.append(sv('circle', { cx, cy, r: 58, fill: 'none', stroke: '#ffc52e', 'stroke-dasharray': '4 4' })); tx(s, cx + 52, cy - 46, '2−', 'y big');
          const g = sv('g', {}); s.append(g); const sum = tx(s, 300, 180, '', 'big'); let n = 0;
          const draw = () => { g.innerHTML = ''; for (let i = 0; i < n; i++) ionTile(g, 210 + (i % 2) * 70, 30 + Math.floor(i / 2) * 52, 'Na', 1, ELC.Na); const q = n - 2; sum.textContent = 'Ladung ' + (q > 0 ? '+' + q : q < 0 ? '−' + -q : '0'); sum.setAttribute('class', 't big ' + (q ? 'r' : 'g')); };
          sbtn(ctx, '+ Na⁺', () => { n = n % 4 + 1; draw(); }); draw();
          return s;
        },
        ui: Task.num({ sym: 'Na⁺-Ionen', v: 2, tol: 0, nopm: true, diag: v => v === 4 ? 'Die 4 zählt die O-Atome. Entscheidend ist die Ladung 2−.' : v === 1 ? 'Ein Na⁺ gleicht nur eine negative Ladung aus.' : v === 5 ? 'Das Molekül-Ion zählt als ein Ion mit der Ladung 2−.' : null,
          ok: `${CF('Na2SO4')} heißt Natriumsulfat. Ein Molekül-Ion bleibt im Salz als Ganzes erhalten. Weitere Molekül-Ionen: Nitrat ${CF('NO3')}⁻ und Carbonat ${CF('CO3')}²⁻.` })
      },
      {
        id: 'n7', pts: 2, erst: { n: 2, oft: 1 },
        q: 'In der Antike kam viel Kupfer von der Insel Zypern. Die Römer nannten es aes Cyprium, „Erz aus Zypern“; daraus wurde cuprum und das Symbol Cu. Im schwarzen Kupfer(II)-oxid trägt jedes Kupfer-Ion zwei positive Ladungen. Welche Formel hat es?',
        how: 'Tippe auf den Kupferbarren. Lege dann Ionen, bis die Ladung null ist.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Die Insel Zypern, ein Kupferbarren in Form einer Tierhaut und Ionenkarten');
          s.append(sv('path', { d: 'M26 70q20 -26 60 -18q30 -4 56 -28q10 6 0 18q-20 14 -14 30q-30 16 -66 10q-30 2 -36 -12z', fill: '#2a3760', stroke: '#8f9cc0', 'stroke-width': 1.4 })); tx(s, 86, 108, 'Zypern', 'dim sm');
          const ing = sv('path', { d: 'M40 140q14 6 28 0l-4 16q24 4 48 0l-4 -16q14 6 28 0l-6 26q6 12 6 26q-14 -6 -28 0l4 -16q-24 -4 -48 0l4 16q-14 -6 -28 0q0 -14 6 -26z', fill: '#c87840', stroke: '#7a4420', 'stroke-width': 1.4 }); s.append(ing);
          tap(ing, () => ctx.cap('Kupferbarren in dieser Form wurden vor über 3000 Jahren im ganzen Mittelmeer gehandelt.'), 'Kupferbarren');
          const G = [sv('g', {}), sv('g', {})]; G.forEach(g => s.append(g)); const sum = tx(s, 400, 186, '', 'big', 'end'); const N = [1, 1];
          const draw = () => { G.forEach(g => { g.innerHTML = ''; }); for (let i = 0; i < N[0]; i++) ionTile(G[0], 200 + i * 70, 30, 'Cu', 2, ELC.Cu); for (let i = 0; i < N[1]; i++) ionTile(G[1], 200 + i * 70, 96, 'O', -2, ELC.O); const q = 2 * N[0] - 2 * N[1]; sum.textContent = 'Ladung ' + (q > 0 ? '+' + q : q < 0 ? '−' + -q : '0'); sum.setAttribute('class', 't big ' + (q ? 'r' : 'g')); };
          sbtn(ctx, '+ Cu²⁺', () => { N[0] = N[0] % 3 + 1; draw(); }); sbtn(ctx, '+ O²⁻', () => { N[1] = N[1] % 3 + 1; draw(); }); draw();
          return s;
        },
        ui: Task.mc({ opts: [{ t: CF('CuO'), ok: 1 }, { t: CF('Cu2O'), fb: 'Das ist Kupfer(I)-oxid: Dort trägt jedes Kupfer-Ion nur eine Ladung.' }, { t: CF('CuO2'), fb: 'Zwei O²⁻ bringen −4, ein Cu²⁺ nur +2.' }],
          ok: `Ein Cu²⁺ und ein O²⁻ gleichen sich aus: ${CF('CuO')}. Auch die grüne Patina alter Kupferdächer besteht aus Kupfersalzen.` })
      }
    ]
  },
  {
    block: 3, title: 'Ionen nachweisen', sub: 'C9 SG 4',
    steps: [
      {
        id: 'n2', pts: 2, erst: 4,
        q: 'Manche Ionen färben die Flamme. Ein unbekanntes Salz färbt sie gelb. Welches Ion enthält es?',
        how: 'Halte die Proben in die Flamme.',
        scene: ctx => { const s = XBILD(ctx, 'Brenner mit rauschender Flamme, ein Magnesiastäbchen mit Salzprobe wird hineingehalten; die Flamme wechselt die Farbe', 70, 370);
          xg(s, XBRENNER(240, '') + XL(380, 380, 'Gasbrenner', 254, 360) + XL(420, 290, 'Magnesiastäbchen', 436, 252, 'mit Salzprobe'));
          const f = sv('path', { d: flamePath(240, 297, 34, 170), fill: FLAME[0][0], opacity: 0.85, style: 'transition:fill .4s' }); s.append(f);
          xg(s, `<path d="M440 250L262 214" stroke="#eef2fb" stroke-width="3" stroke-linecap="round"/><circle cx="262" cy="214" r="4" fill="#f4f6fb"/>`);
          const lab = tx(s, 120, 120, FLAME[0][1], 'dim big');
          ['Na', 'Li', 'K', 'Cu'].forEach(k => sbtn(ctx, { Na: 'Natrium', Li: 'Lithium', K: 'Kalium', Cu: 'Kupfer' }[k], () => { f.setAttribute('fill', FLAME[k][0]); lab.textContent = FLAME[k][1]; lab.setAttribute('class', 't y big'); })); return s; },
        ui: Task.mc({ opts: [{ t: 'Natrium-Ionen', ok: 1 }, { t: 'Kalium-Ionen', fb: 'Kalium färbt die Flamme violett.' }, { t: 'Kupfer-Ionen', fb: 'Kupfer färbt die Flamme grün.' }],
          ok: 'Natrium färbt kräftig gelb, Lithium karminrot, Kalium violett, Kupfer grün. Feuerwerk nutzt genau diese Farben.' })
      },
      /*@ein*/
      { id: 'n3e1', pts: 1, ein: 1, erst: 1,
        q: 'Destilliertes Wasser und Leitungswasser werden in zwei Schalen eingedampft. Wo bleibt ein weißer Rand zurück?',
        how: 'Dampfe beide Schalen ein.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Abdampfschalen auf Dreifüßen über Brennern, links destilliertes Wasser, rechts Leitungswasser', 120, 320), W = [];
          [[130, 'destilliertes Wasser', 0], [390, 'Leitungswasser', 1]].forEach(([x, n, k]) => { xg(s, XBRENNER(x, 'r') + XDREIFUSS(x, 212, 110) + XSCHALE(x, 204, 62) + `<text x="${x}" y="428" font-size="13" fill="#dfe6f5" text-anchor="middle">${n}</text>`);
            const w = sv('path', { fill: '#5a8fe0', opacity: 0.85 }); s.append(w);
            const rest = sv('g', { opacity: 0, style: 'transition:opacity 1.5s' }); if (k) { let m = `<path d="M${x - 40} 218a40 14 0 0 0 80 0" fill="none" stroke="#9a8f74" stroke-width="5" stroke-linecap="round"/>`; for (let i = 0; i < 16; i++) { const a = Math.PI * (0.08 + 0.84 * i / 15); m += `<circle cx="${(x - 40 * Math.cos(a)).toFixed(1)}" cy="${(218 + 14 * Math.sin(a) + (i % 3 - 1) * 2).toFixed(1)}" r="2.2" fill="#c8bea4"/>`; } rest.innerHTML = m; } s.append(rest);
            const dampf = [0, 1, 2].map(i => { const e = sv('path', { d: 'M0 0c-7 -9 7 -17 0 -26c-7 -9 7 -17 0 -26', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0 }); s.append(e); return e; });
            W.push({ x, k, w, rest, dampf }); });
          xg(s, XL(272, 166, 'Abdampfschale', 190, 204) + XL(260, 300, 'Dreifuß', 186, 280, 'mit Drahtnetz') + XL(260, 380, 'Gasbrenner', 146, 360));
          const uhr = tx(s, 260, 138, '', 'y', 'middle');
          let f = 1, on = false, t = 0;
          const zeig = () => W.forEach(o => { const r = 56 * Math.sqrt(f) + 2, y0 = 208 + (1 - f) * 16, d = 22 * f + 1; o.w.setAttribute('d', f > 0.01 ? `M${o.x - r} ${y0.toFixed(1)}a${r.toFixed(1)} ${d.toFixed(1)} 0 0 0 ${(2 * r).toFixed(1)} 0z` : ''); });
          zeig();
          ctx.add({ tick(dt) { t += dt; if (on) { f = Math.max(0, f - dt / 7); zeig(); uhr.textContent = Math.round((1 - f) * 10) + ' min'; if (f === 0) { on = false; W.forEach(o => o.rest.setAttribute('opacity', 1)); uhr.textContent = '10 min'; ctx.cap('Das Wasser ist verdampft. Nur in der rechten Schale bleibt ein weißgrauer Rand: Kalk und andere gelöste Salze.'); } }
            W.forEach(o => o.dampf.forEach((e, i) => { const p = (t * 0.5 + i / 3) % 1; e.setAttribute('transform', `translate(${o.x - 24 + i * 24} ${(198 - p * 70).toFixed(1)})`); e.setAttribute('opacity', on ? (0.7 * (1 - p)).toFixed(2) : 0); })); } });
          sbtn(ctx, 'Eindampfen', b => { b.disabled = true; if (REDUCED) { f = 0; zeig(); W.forEach(o => o.rest.setAttribute('opacity', 1)); ctx.cap('Das Wasser ist verdampft. Nur in der rechten Schale bleibt ein weißgrauer Rand: Kalk und andere gelöste Salze.'); return; } on = true; ctx.cap('Zeitraffer: Das Wasser siedet und verdampft.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'nur beim Leitungswasser', ok: 1 }, { t: 'in beiden Schalen', fb: 'Dampfe ein und schau genau in die linke Schale.' }, { t: 'bei keinem der beiden', fb: 'Dampfe ein und schau in die rechte Schale.' }],
          ok: 'Leitungswasser enthält gelöste Salze, vor allem Calcium- und Hydrogencarbonat-Ionen. Sie bleiben als Kalk zurück, wie im Wasserkocher. Mit Nachweisreaktionen findet man heraus, welche Ionen es sind.' })
      },
      /*@/ein*/
      {
        id: 'n3', pts: 2, erst: 4,
        q: 'Silbernitratlösung wird zu vier Proben getropft. Welche Ionen zeigt der weiße Niederschlag im Mineralwasser an?',
        how: 'Prüfe alle vier Gläser. Welches Ion haben die trüben Lösungen gemeinsam?',
        scene: ctx => {
          const s = XBILD(ctx, 'Vier Reagenzgläser mit Salzlösungen und Mineralwasser, darüber eine Pipette mit Silbernitratlösung', 90, 350), d = xg(s, ''), P = PROT(ctx, 'mit Silbernitrat'), A = [0, 0, 0, 0];
          const V = [['Natriumchlorid', 'Na⁺, Cl⁻', 1], ['Natriumnitrat', 'Na⁺, NO₃⁻', 0], ['Kaliumchlorid', 'K⁺, Cl⁻', 1], ['Mineralwasser', 'viele Ionen', 1]];
          const zeig = () => { d.innerHTML = XRGST(66, 4, 129) + V.map(([n, i, t], k) => { const x = 66 + k * 129, tr = A[k] === 2 && t; return XRG(x, 230, 160, 42, 0.58, tr ? '#f6f6f6' : '#eaf2ff', tr ? 0.9 : 0.35) + XPIPETTE(x, 212, A[k] ? '' : '#eef6ff') + `<text x="${x}" y="412" font-size="13" fill="#dfe6f5" text-anchor="middle">${n}</text><text x="${x}" y="430" font-size="13" fill="#aeb8d0" text-anchor="middle">${i}</text>`; }).join(''); };
          zeig();
          V.forEach(([n, i, t], k) => sbtn(ctx, n, () => { if (A[k] === 1) return; A[k] = 1; zeig(); ctx.later(() => { A[k] = 2; zeig(); P(`${n} (${i})`, t ? 'weißer Niederschlag' : 'bleibt klar'); }, REDUCED ? 60 : 700); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Chlorid-Ionen', ok: 1 }, { t: 'Natrium-Ionen', fb: 'Natriumnitrat enthält auch Natrium-Ionen, blieb aber klar.' }, { t: 'Nitrat-Ionen', fb: 'Die Lösung mit Nitrat-Ionen blieb klar.' }],
          ok: `Silber-Ionen und Chlorid-Ionen bilden schwer lösliches Silberchlorid ${CF('AgCl')}, das als weißer Niederschlag ausfällt.` })
      },
      {
        id: 'n4', pts: 2, erst: 1,
        q: 'Vier Proben, vier Nachweismittel. Was zeigt welches Ion an?',
        how: 'Gib die Nachweismittel zu.',
        scene: ctx => { const s = XBILD(ctx, 'Vier Reagenzgläser im Ständer mit Sulfat-, Kupfer-, Eisen(III)- und Carbonat-Ionen, dazu je ein Nachweismittel', 130, 310), T = [];
          xg(s, XRGST(80, 4, 120));
          [['Sulfat', 'Bariumchlorid', '#eef2fb', 0.25, '#f4f4f4', 0.95], ['Kupfer', 'Ammoniak', '#8cc8ff', 0.5, '#2440d8', 0.95], ['Eisen(III)', 'Thiocyanat', '#e8d890', 0.5, '#b01010', 0.95], ['Carbonat', 'Salzsäure', '#eef2fb', 0.25, '#eef2fb', 0.25]].forEach(([ion, rg, c0, o0, c1, o1], i) => {
            const x = 80 + i * 120, l = sv('path', { d: `M${x - 18} 300V370a18 18 0 0 0 36 0V300Z`, fill: c0, opacity: o0, style: 'transition:fill 1.4s, opacity 1.4s' }); s.append(l);
            xg(s, XRG(x, 220, 170, 40, 0, 'none') + `<text x="${x}" y="200" font-size="13" fill="#ffc52e" text-anchor="middle">${ion}</text><text x="${x}" y="428" font-size="12.5" fill="#dfe6f5" text-anchor="middle">+ ${rg}</text>`); T.push([l, c1, o1, x]); });
          const B = []; let on = false;
          ctx.add({ tick(dt) { if (!on || REDUCED) return; if (Math.random() < dt * 12) { const b = sv('circle', { cx: 440 + (Math.random() - 0.5) * 24, cy: 380, r: 2.5, fill: 'none', stroke: '#eef2fb' }); s.append(b); B.push(b); } for (let i = B.length - 1; i >= 0; i--) { const y = +B[i].getAttribute('cy') - 50 * dt; B[i].setAttribute('cy', y); if (y < 306) { B[i].remove(); B.splice(i, 1); } } } });
          sbtn(ctx, 'Nachweismittel zugeben', b => { b.disabled = true; on = true; T.forEach(([l, c, o]) => { l.setAttribute('fill', c); l.setAttribute('opacity', o); }); ctx.cap('Im vierten Glas steigt ein Gas auf, das Kalkwasser trübt.'); }); return s; },
        ui: Task.match({ pairs: [['Sulfat-Ionen', 'weißer Niederschlag'], ['Kupfer-Ionen', 'tiefblaue Lösung'], ['Eisen(III)-Ionen', 'blutrote Lösung'], ['Carbonat-Ionen', 'Gas trübt Kalkwasser']],
          ok: 'Fällungs- und Farbreaktionen zeigen Ionen schon in kleinen Mengen an. Mit solchen Nachweisen untersucht man zum Beispiel Mineralwasser oder Dünger.' })
      },
      {
        id: 'n8', pts: 2, erst: 6,
        q: 'Auf dem Etikett eines Mineralwassers stehen die gelösten Ionen. Welche sind Kationen, welche Anionen?',
        how: 'Tippe auf eine Zeile des Etiketts.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Eine Mineralwasserflasche mit Etikett');
          s.append(sv('path', { d: 'M58 30h36v24q22 14 22 40v126a8 8 0 0 1 -8 8h-64a8 8 0 0 1 -8 -8v-126q0 -26 22 -40z', fill: '#7fb0ff', opacity: 0.35, stroke: '#d4dcf0', 'stroke-width': 2 }), sv('rect', { x: 56, y: 16, width: 40, height: 16, rx: 3, fill: '#4f8fd8' }));
          s.append(sv('rect', { x: 150, y: 14, width: 256, height: 214, rx: 10, fill: '#eef2fb' })); tx(s, 278, 38, 'Analyse (mg/L)', '').setAttribute('style', 'fill:#1b1070;font-weight:700');
          [['Calcium', 'Ca²⁺', 120], ['Magnesium', 'Mg²⁺', 30], ['Natrium', 'Na⁺', 20], ['Hydrogencarbonat', 'HCO₃⁻', 400], ['Sulfat', 'SO₄²⁻', 50], ['Chlorid', 'Cl⁻', 30]].forEach(([n, f, v], i) => {
            const y = 66 + i * 26, g = sv('g', {}); g.append(sv('rect', { x: 158, y: y - 16, width: 240, height: 24, rx: 4, fill: i % 2 ? '#dfe6f3' : '#eef2fb' })); const a = tx(g, 166, y, n, 'sm', 'start'), b = tx(g, 390, y, String(v), 'sm', 'end'); [a, b].forEach(e => e.setAttribute('style', 'fill:#1b1070'));
            const fo = tx(g, 330, y, '', 'sm'); fo.setAttribute('style', 'fill:#b03040;font-weight:700'); s.append(g); tap(g, () => { fo.textContent = f; }, n); });
          return s;
        },
        ui: Task.classify({ cats: ['Kation (positiv)', 'Anion (negativ)'],
          items: [{ t: 'Calcium', a: 0 }, { t: 'Magnesium', a: 0 }, { t: 'Natrium', a: 0 }, { t: 'Hydrogencarbonat', a: 1 }, { t: 'Sulfat', a: 1 }, { t: 'Chlorid', a: 1 }],
          ok: 'Hier sind die Metall-Ionen die Kationen, die Nichtmetall- und Molekül-Ionen die Anionen. Zusammen gleichen sich die Ladungen aus: Das Wasser ist neutral.' })
      },
      {
        id: 'n9', pts: 2, erst: 2,
        q: 'Ein weißes Salz soll bestimmt werden. Es färbt die Flamme, und seine Lösung gibt mit Silbernitratlösung einen Niederschlag. Welches Salz ist es?',
        how: 'Führe beide Proben durch.',
        scene: ctx => {
          const s = XBILD(ctx, 'Ein Brenner mit Magnesiastäbchen für die Flammenprobe und ein Reagenzglas mit der Salzlösung im Ständer', 110, 330);
          xg(s, XBRENNER(130, '') + `<path d="M40 190L120 236" stroke="#eef2fb" stroke-width="3" stroke-linecap="round"/><circle cx="122" cy="238" r="4" fill="#f4f6fb"/><text x="130" y="150" font-size="14" fill="#ffc52e" text-anchor="middle">Flammenprobe</text>`
            + XRGST(380, 1, 0) + XRG(380, 230, 160, 36, 0.45, '#eef6ff', 0.4) + XPIPETTE(380, 214, '#eef2fb') + `<text x="368" y="150" font-size="14" fill="#ffc52e" text-anchor="end">mit Silbernitrat</text>` + XL(250, 410, 'Gasbrenner', 144, 360) + XL(20, 170, 'Magnesiastäbchen', 60, 200, '', 1) + XL(350, 300, 'Salzlösung', 366, 340));
          const fl = sv('path', { d: flamePath(130, 297, 18, 80), fill: '#7fb0ff', opacity: 0.8, style: 'transition:fill .5s' }); s.append(fl);
          const pr = sv('g', { opacity: 0, style: 'transition:opacity 1.4s' }); pr.append(sv('path', { d: 'M364 318V372a16 16 0 0 0 32 0V318Z', fill: '#f6f6f6', opacity: 0.45 }), sv('path', { d: 'M364 370q8 -4 16 -1t16 0V372a16 16 0 0 1 -32 0Z', fill: '#f6f6f6', opacity: 0.9 })); const rf = RND(6); for (let i = 0; i < 26; i++) pr.append(sv('circle', { cx: (368 + rf() * 24).toFixed(1), cy: (370 - rf() * rf() * 46).toFixed(1), r: (1.4 + rf() * 1.4).toFixed(1), fill: '#ffffff' })); s.append(pr);
          sbtn(ctx, 'Flammenprobe', b => { b.disabled = true; fl.setAttribute('fill', '#ffd23f'); ctx.cap('Die Flamme leuchtet kräftig gelb.'); });
          sbtn(ctx, 'Silbernitrat zutropfen', b => { b.disabled = true; pr.setAttribute('opacity', 1); ctx.cap('Ein weißer Niederschlag fällt aus.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Natriumchlorid', ok: 1 }, { t: 'Kaliumchlorid', fb: 'Kalium färbt die Flamme violett, nicht gelb.' }, { t: 'Natriumsulfat', fb: 'Der weiße Niederschlag mit Silbernitrat zeigt Chlorid-Ionen.' }],
          ok: 'Die gelbe Flamme zeigt Natrium-Ionen, der Niederschlag mit Silbernitrat Chlorid-Ionen. Zwei Nachweise, ein Ergebnis: Kochsalz, NaCl.' })
      },
      {
        id: 'n10', pts: 2, erst: 1,
        q: 'Ein feuchtes Filterpapier liegt zwischen zwei Elektroden. In der Mitte liegt ein Kristall, der violette Ionen abgibt. Was zeigt die Wanderung der Farbe?',
        how: 'Lege die Spannung an und warte.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Feuchter Papierstreifen zwischen Minuspol und Pluspol, in der Mitte ein violetter Fleck');
          s.append(sv('rect', { x: 40, y: 86, width: 340, height: 40, rx: 4, fill: '#d8e2f0' }), sv('rect', { x: 30, y: 80, width: 16, height: 52, fill: '#8f9cc0' }), sv('rect', { x: 374, y: 80, width: 16, height: 52, fill: '#8f9cc0' }));
          tx(s, 38, 66, '−', 'b big'); tx(s, 382, 66, '+', 'r big');
          const spot = sv('ellipse', { cx: 210, cy: 106, rx: 10, ry: 10, fill: '#8a3cc8', opacity: 0.85 }); s.append(spot, sv('rect', { x: 205, y: 101, width: 10, height: 10, fill: '#3a1060' }));
          let on = false, x = 210;
          ctx.add({ tick(dt) { if (!on) return; x = Math.min(330, x + dt * (REDUCED ? 999 : 18)); spot.setAttribute('cx', ((210 + x) / 2).toFixed(1)); spot.setAttribute('rx', ((x - 210) / 2 + 10).toFixed(1)); } });
          sbtn(ctx, 'Spannung anlegen', b => { on = !on; b.textContent = on ? 'Spannung abschalten' : 'Spannung anlegen'; ctx.cap(on ? 'Die violette Farbe zieht in eine Richtung.' : 'Ohne Spannung bleibt die Farbe stehen.'); });
          sbtn(ctx, 'Fleck neu auftragen', () => { x = 210; spot.setAttribute('cx', 210); spot.setAttribute('rx', 10); ctx.cap(''); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die violetten Ionen sind negativ geladen.', ok: 1 }, { t: 'Die violetten Ionen sind positiv geladen.', fb: 'Sie wandern zum Pluspol. Ungleiche Ladungen ziehen sich an.' }, { t: 'Die Farbe breitet sich nur aus wie Tinte.', fb: 'Dann liefe sie nach beiden Seiten.' }],
          ok: 'Das violette Permanganat-Ion MnO₄⁻ wandert zum Pluspol. Ionen sind geladen und beweglich, darum leiten Salzlösungen den Strom.' })
      }
    ]
  },
  {
    block: 3, title: 'Ein Blick ins Atom', sub: 'C9 SG 4',
    steps: [
      /*@ein*/
      { id: 'o1e1', pts: 1, ein: 1, erst: { n: 4, oft: 1 },
        q: 'In einem geschlossenen Kasten liegt etwas, das man nicht sieht. Man rollt Murmeln hindurch. Fast alle kommen gerade heraus, eine einzige prallt zurück. Was schließt du daraus?',
        how: 'Rolle Murmeln hinein.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Ein geschlossener Kasten, von links rollen Murmeln hinein'), Y = [60, 140, 90, 172, 112, 40, 150, 110];
          const box = sv('rect', { x: 120, y: 20, width: 180, height: 180, rx: 6, fill: '#2a3760', stroke: '#8f9cc0', 'stroke-width': 2 }); s.append(box);
          const hid = sv('circle', { cx: 210, cy: 110, r: 9, fill: '#ffc52e', opacity: 0, style: 'transition:opacity .8s' }); s.append(hid);
          const tr = sv('g', {}); s.append(tr); const ball = sv('circle', { r: 6, fill: '#eef2fb', opacity: 0 }); s.append(ball);
          let k = 0, run = null;
          ctx.add({ tick(dt) { if (!run) return; run.t += dt * 1.6; const { y, back } = run, t = run.t; let x; if (back) x = t < 0.5 ? 20 + t * 2 * 178 : 198 - (t - 0.5) * 2 * 178; else x = 20 + t * 380; ball.setAttribute('cx', x.toFixed(1)); ball.setAttribute('cy', y); ball.setAttribute('opacity', 1); box.setAttribute('fill-opacity', 1);
            if (t >= 1) { tr.append(sv('line', { x1: 20, y1: y, x2: back ? 198 : 400, y2: y, stroke: back ? '#ff7a7a' : '#8f9cc0', 'stroke-width': 1.4, 'stroke-dasharray': '3 4' })); ball.setAttribute('opacity', 0); ctx.cap(back ? 'Diese Murmel prallt zurück!' : 'Gerade hindurch.'); run = null; } } });
          sbtn(ctx, 'Murmel rollen', () => { if (run) return; const y = Y[k % Y.length]; k++; run = { y, back: Math.abs(y - 110) < 12, t: REDUCED ? 1 : 0 }; });
          ctx.reveal = () => { hid.setAttribute('opacity', 1); box.setAttribute('fill-opacity', 0.25); };
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'Im Kasten liegt ein kleines, festes Hindernis.', ok: 1 }, { t: 'Der Kasten ist ganz mit Sand gefüllt.', fb: 'Dann käme kaum eine Murmel gerade hindurch.' }, { t: 'Der Kasten ist leer.', fb: 'Dann käme keine Murmel zurück.' }],
          ok: 'Genauso schloss Rutherford aus wenigen zurückprallenden Teilchen auf einen winzigen, festen Atomkern.' })
      },
      /*@/ein*/
      {
        id: 'o1', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Rutherford beschoss eine hauchdünne Goldfolie mit Alpha-Teilchen, winzigen, schweren und positiv geladenen Teilchen. Was folgerte er?',
        how: 'Schieße Alpha-Teilchen ab und beobachte, wohin sie fliegen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Streuversuch: Alpha-Teilchen fliegen durch eine Goldfolie, wenige werden abgelenkt'), fx = 210, ny = [40, 76, 112, 148, 184];
          s.append(sv('rect', { x: 14, y: 96, width: 40, height: 32, rx: 5, fill: '#5b6788' })); tx(s, 34, 148, 'Quelle', 'dim sm');
          s.append(sv('rect', { x: fx - 5, y: 20, width: 10, height: 184, fill: '#ffc52e', opacity: 0.25 })); ny.forEach(y => s.append(sv('circle', { cx: fx, cy: y, r: 1.6, fill: '#ffc52e' }))); tx(s, fx, 222, 'Goldfolie', 'y sm'); tx(s, 14, 222, 'Kerne stark vergrößert', 'dim sm', 'start');
          s.append(sv('path', { d: 'M380 14V216', stroke: '#4fd494', 'stroke-width': 3, opacity: 0.6 })); const cnt = tx(s, 300, 16, '', 'sm');
          let shot = 0, bent = 0, gerade = 0; const fly = [];
          const fire = () => {
            const y0 = 106 + (Math.random() - 0.5) * 12, yAt = gerade > 17 ? ny[Math.floor(Math.random() * 5)] + Math.random() - 0.5 : 22 + Math.random() * 180, near = ny.reduce((a, y) => Math.abs(yAt - y) < Math.abs(yAt - a) ? y : a), d = yAt - near;
            let ang = 0; /* nur wer den winzigen Kern fast trifft, wird abgelenkt: etwa jedes fünfzehnte Teilchen, spätestens das neunzehnte */ if (Math.abs(d) < 0.4) ang = (d >= 0 ? 1 : -1) * (Math.abs(d) < 0.2 ? 2.6 : 0.9 + Math.random() * 0.8); else if (Math.abs(d) < 0.6) ang = (d >= 0 ? 1 : -1) * 0.25;
            const e = sv('circle', { r: 2.4, fill: '#ff8a80' }); s.append(e); shot++; gerade++; if (ang) { bent++; gerade = 0; }
            fly.push({ e, x: 54, y: y0, vx: (fx - 54), vy: (yAt - y0), phase: 0, ang, t: 0 });
            cnt.textContent = `${shot} geschossen · ${bent} abgelenkt`;
          };
          const o = ctx.add({ tick(dt) { for (let i = fly.length - 1; i >= 0; i--) { const p = fly[i]; p.t += dt; if (p.phase === 0) { const k = Math.min(1, p.t / 0.5); p.e.setAttribute('cx', (p.x + p.vx * k).toFixed(1)); p.e.setAttribute('cy', (p.y + p.vy * k).toFixed(1)); if (k === 1) { p.phase = 1; p.t = 0; p.x += p.vx; p.y += p.vy; const L = Math.hypot(p.vx, p.vy), a0 = Math.atan2(p.vy, p.vx) + p.ang; p.vx = Math.cos(a0) * L; p.vy = Math.sin(a0) * L; } } else { p.x += p.vx * dt * 2; p.y += p.vy * dt * 2; p.e.setAttribute('cx', p.x.toFixed(1)); p.e.setAttribute('cy', p.y.toFixed(1)); if (p.x > 380 || p.x < 0 || p.y < 0 || p.y > 230) { if (p.x > 380) s.append(sv('circle', { cx: 380, cy: clamp(p.y, 14, 216).toFixed(1), r: 2, fill: '#4fd494' })); p.e.remove(); fly.splice(i, 1); } } } } });
          sbtn(ctx, '1 Teilchen', () => fire()); sbtn(ctx, '20 Teilchen', () => { for (let i = 0; i < 20; i++) ctx.later(fire, i * 90); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Masse und positive Ladung sitzen in einem winzigen Kern.', ok: 1 }, { t: 'Die Goldfolie hat Löcher.', fb: 'Die Folie ist lückenlos. Die Lücken liegen im Atom selbst.' }, { t: 'Alpha-Teilchen lassen sich von Goldatomen gar nicht ablenken.', fb: 'Einige werden stark abgelenkt, manche sogar zurückgeworfen.' }],
          ok: 'Fast alle Teilchen fliegen gerade durch. Nur wer einem Kern sehr nahe kommt, wird abgelenkt. So entstand das Kern-Hülle-Modell.' })
      },
      {
        id: 'o2', pts: 2, erst: 1,
        q: 'Ein Heliumatom: Welches Teilchen hat welche Ladung und welchen Ort?',
        how: 'Tippe auf den Kern.',
        scene: ctx => { const s = board(ctx, 420, 230, 'Heliumatom mit vergrößertem Kern aus zwei Protonen und zwei Neutronen und zwei Elektronen in der Hülle'), cx = 150, cy = 115;
          s.append(sv('circle', { cx, cy, r: 90, fill: 'rgba(127,176,255,.06)', stroke: '#8f9cc0', 'stroke-dasharray': '4 5' }));
          const K = sv('g', { style: `transition:transform .6s;transform-origin:${cx}px ${cy}px` }); [[-7, -7, 1], [7, 7, 1], [7, -7, 0], [-7, 7, 0]].forEach(([a, b, p]) => { K.append(sv('circle', { cx: cx + a, cy: cy + b, r: 9, fill: p ? '#ff7a7a' : '#9aa6c4', stroke: '#0d1630' })); if (p) tx(K, cx + a, cy + b + 5, '+', 'ink').setAttribute('style', 'font-weight:700;font-size:14px'); }); K.append(sv('circle', { cx, cy, r: 24, fill: 'transparent' })); s.append(K);
          let big = false; tap(K, () => { big = !big; K.style.transform = big ? 'scale(2.2)' : ''; ctx.cap(big ? 'Im Kern: zwei Protonen und zwei Neutronen.' : ''); }, 'Atomkern');
          const E = [0, Math.PI].map(a => { const g = sv('g', {}); g.append(sv('circle', { r: 7, fill: '#7fb0ff', stroke: '#0d1630' })); const t = sv('text', { y: 4, 'text-anchor': 'middle', fill: '#0d1630', style: 'font:700 13px var(--f-body)', text: '−' }); g.append(t); s.append(g); return { g, a }; });
          const put = () => E.forEach(e => e.g.setAttribute('transform', `translate(${(cx + 90 * Math.cos(e.a)).toFixed(1)} ${(cy + 90 * Math.sin(e.a)).toFixed(1)})`)); put();
          if (!REDUCED) ctx.add({ tick(dt) { E.forEach(e => { e.a += dt * 0.9; }); put(); } });
          const L = [tx(s, 300, 70, '', 'r', 'start'), tx(s, 300, 116, '', 'dim', 'start'), tx(s, 300, 162, '', 'b', 'start')]; tx(s, cx, 222, 'Kern stark vergrößert', 'dim sm'); return { s, L }; },
        ui: Task.match({
          pairs: [['Proton', 'positiv, im Kern'], ['Neutron', 'ungeladen, im Kern'], ['Elektron', 'negativ, in der Hülle']],
          ok: 'Zwei Protonen und zwei Elektronen: Das Atom ist nach außen ungeladen. Die Zahl der Protonen legt das Element fest.' }),
        done: ctx => ['Proton', 'Neutron', 'Elektron'].forEach((n, i) => { ctx.scene.L[i].textContent = n; })
      },
      {
        id: 'o4', pts: 2, erst: 1,
        q: 'Ein Natrium-Atom hat 11 Protonen und 11 Elektronen. Es gibt ein Elektron ab. Was entsteht?',
        how: 'Lass das Atom ein Elektron abgeben und zähle.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Natrium-Atom mit Kern und Elektronenhülle, ein Elektron löst sich'), cx = 160, cy = 110, r = RND(7);
          s.append(sv('circle', { cx, cy, r: 90, fill: '#1b1070', opacity: 0.6, stroke: '#5058b0', 'stroke-dasharray': '4 5' }), sv('circle', { cx, cy, r: 14, fill: '#ff8a80', stroke: '#0d1630' })); tx(s, cx, cy + 4, '11+', 'sm fs-d');
          const E = [...Array(11)].map((_, i) => { const a = i / 11 * 6.283 + r() * 0.3, d = 34 + r() * 50, e = sv('circle', { cx: cx + Math.cos(a) * d, cy: cy + Math.sin(a) * d, r: 4.5, fill: '#7fb0ff', style: 'transition:transform 1.4s,opacity 1.4s' }); s.append(e); return e; });
          const tp = tx(s, 400, 80, 'Protonen: 11', 'r', 'end'), te = tx(s, 400, 110, 'Elektronen: 11', 'b', 'end');
          sbtn(ctx, 'Elektron abgeben', b => { b.disabled = true; const e = E[2]; e.style.transform = 'translate(220px,-40px)'; e.style.opacity = '0'; te.textContent = 'Elektronen: 10'; ctx.cap('Ein Elektron hat das Atom verlassen.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'ein Na⁺-Ion: ein Proton mehr als Elektronen', ok: 1 }, { t: 'ein Na⁻-Ion', fb: 'Abgegeben wurde negative Ladung. Was bleibt übrig?' }, { t: 'ein ungeladenes Atom, denn das Elektron ist winzig', fb: 'Klein, aber geladen: Vergleiche Protonen und Elektronen.' }],
          ok: 'Ionen entstehen, wenn Atome Elektronen abgeben oder aufnehmen. Der Kern bleibt unverändert: Es ist weiterhin Natrium.' })
      },
      {
        id: 'o5', pts: 2, erst: 2,
        q: 'Was erklärt schon Daltons Atommodell, wofür braucht man das Kern-Hülle-Modell?',
        how: 'Tippe auf die beiden Modelle.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Links Daltons massive Atomkugel, rechts ein Atom mit Kern und Elektronenhülle');
          const d = sv('g', {}); d.append(sv('circle', { cx: 110, cy: 96, r: 56, fill: '#9aa6c4', stroke: '#0d1630', 'stroke-width': 2 }), sv('circle', { cx: 92, cy: 76, r: 16, fill: '#eef2fb', opacity: 0.35 })); s.append(d); tx(s, 110, 186, 'Dalton', 'b');
          const k = sv('g', {}); k.append(sv('circle', { cx: 310, cy: 96, r: 56, fill: '#1b1070', stroke: '#5058b0', 'stroke-dasharray': '4 5' }), sv('circle', { cx: 310, cy: 96, r: 5, fill: '#ff8a80' })); [[0.4, 40], [2.2, 30], [4.1, 48]].forEach(([a, r0]) => k.append(sv('circle', { cx: 310 + Math.cos(a) * r0, cy: 96 + Math.sin(a) * r0, r: 4, fill: '#7fb0ff' }))); s.append(k); tx(s, 310, 186, 'Kern-Hülle', 'b');
          tap(d, () => ctx.cap('Dalton: massive, unteilbare Kugel, für jedes Element eine eigene Sorte.'), 'Dalton');
          tap(k, () => ctx.cap('Kern-Hülle: winziger positiver Kern, Elektronen in einer fast leeren Hülle.'), 'Kern-Hülle');
          return s;
        },
        ui: Task.classify({ cats: ['erklärt schon Dalton', 'erst Kern-Hülle-Modell'],
          items: [{ t: 'Die Masse bleibt bei Reaktionen erhalten.', a: 0 }, { t: 'Jedes Element hat eigene Atome.', a: 0 }, { t: 'Ein geriebener Ballon wird geladen.', a: 1 }, { t: 'Salze bestehen aus Ionen.', a: 1 }, { t: 'Alpha-Teilchen fliegen fast ungehindert durch Goldfolie.', a: 1 }],
          ok: 'Daltons Kugeln reichen für Massen und Formeln. Ladungen, Ionen und den fast leeren Raum im Atom erklärt erst das Kern-Hülle-Modell.' })
      },
      {
        id: 'o3', pts: 2, erst: 3,
        q: 'Wäre der Atomkern so groß wie ein Stecknadelkopf (1 mm), wie groß wäre dann das ganze Atom?',
        how: 'Vergrößere den Kern in drei Stufen. Nach welcher Regel wächst das Atom mit?',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Atom mit winzigem Kern, daneben Größenvergleiche'), P = PROT(ctx, 'Durchmesser des Atoms');
          const bg = sv('circle', { cx: 120, cy: 108, r: 92, fill: '#7fb0ff', opacity: 0.13 }), k = sv('circle', { cx: 120, cy: 108, r: 1.6, fill: '#ff7a7a' }); s.append(bg, sv('circle', { cx: 120, cy: 108, r: 92, fill: 'none', stroke: '#7fb0ff', 'stroke-dasharray': '3 5' }), k); tx(s, 120, 130, 'Kern', 'r sm');
          const a = tx(s, 320, 70, 'Kern: ?', 'r'), b = tx(s, 320, 110, 'Atom: ?', 'b big'), c = tx(s, 320, 142, '', 'dim sm');
          [['0,001 mm', '10 cm', 'wie ein kleiner Ball'], ['0,01 mm', '1 m', 'wie ein großer Gymnastikball'], ['0,1 mm', '10 m', 'wie ein Haus']].forEach(([x, y, z]) => sbtn(ctx, 'Kern ' + x, () => { a.textContent = 'Kern: ' + x; b.textContent = 'Atom: ' + y; c.textContent = z; P('Kern ' + x, y); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'rund 100 m', ok: 1 }, { t: 'rund 11 m', fb: 'Vergleiche die Zeilen: Wird der Kern 10-mal so groß, wird es auch das Atom.' }, { t: 'rund 1 km', fb: 'Von 0,1 mm auf 1 mm ist es ein Faktor 10. Wende ihn auf 10 m an.' }],
          ok: 'Das Atom ist etwa 100 000-mal so groß wie sein Kern. Trotzdem steckt im Kern fast die ganze Masse.' }), done: ctx => { if (ctx.stadium) ctx.stadium.setAttribute('opacity', 1); }
      }
    ]
  },
  {
    block: 4, title: 'Kern und Isotope', sub: 'C9 SG 5',
    steps: [
      /*@ein*/
      { id: 'zc1e1', pts: 1, ein: 1, erst: 1,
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
        id: 'zc1', pts: 2, erst: { n: 3, oft: 1 },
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
        id: 'zc2', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Was bedeutet welcher Begriff?',
        how: 'Ändere die Zahl der Neutronen.',
        scene: ctx => { const s = board(ctx, 420, 170, 'Elementsymbol mit Nukleonenzahl oben und Protonenzahl unten'); tx(s, 210, 120, 'C', 'big').setAttribute('style', 'font-size:84px'); const top = tx(s, 176, 66, '14', 'y big', 'end'); tx(s, 176, 132, '6', 'b big', 'end'); tx(s, 300, 66, '← Nukleonenzahl', 'y sm', 'start'); tx(s, 300, 132, '← Protonenzahl', 'b sm', 'start');
          slider(ctx, { label: 'Neutronen', min: 6, max: 8, step: 1, value: 8, fmt: v => v, on: v => { top.textContent = 6 + v; ctx.cap(`Kohlenstoff-${6 + v}: Die untere Zahl bleibt 6.`); } }); return s; },
        ui: Task.match({ pairs: [['Protonenzahl', 'legt das Element fest'], ['Nukleonenzahl', 'Protonen und Neutronen zusammen'], ['Isotope', 'gleiche Protonenzahl, andere Neutronenzahl']],
          ok: 'Isotope eines Elements reagieren chemisch gleich, sie sind nur verschieden schwer.' })
      },
      {
        id: 'zc4', pts: 2, erst: { n: 2, oft: 1 },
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
        id: 'zc5', pts: 2, erst: 6,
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
        id: 'zc6', pts: 2, erst: 3,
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
        id: 'zc3', pts: 2, erst: { n: 4, oft: 1 },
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
    block: 4, title: 'Energiestufen', sub: 'C9 SG 5',
    steps: [
      /*@ein*/
      { id: 'zd1e1', pts: 1, ein: 1, erst: { max: 1 },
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
        id: 'zd1', pts: 2, erst: 3,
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
        id: 'zd2', pts: 2,
        q: 'Setze die 17 Elektronen eines Chlor-Atoms auf die Energiestufen.<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Auf die erste Stufe passen 2 Elektronen, auf die zweite 8. Auf der dritten sitzen bis zum Element Argon höchstens 8. Im Periodensystem heißen die Spalten Hauptgruppen, die Zeilen Perioden.</span>',
        how: 'Tippe auf eine Stufe, um dort ein Elektron zu setzen.',
        scene: ctx => levelScene(ctx, 17),
        ui: Task.goal({ check: ctx => ctx.lv.join() === '2,8,7',
          diag: ctx => { const n = ctx.lv[0] + ctx.lv[1] + ctx.lv[2]; return n !== 17 ? `Gesetzt sind ${n} Elektronen, Chlor hat 17.` : 'Die unteren Stufen werden zuerst ganz gefüllt.'; },
          solve: ctx => { ctx.lv = [2, 8, 7]; ctx.lvDraw(); },
          ok: 'Chlor: 2, 8, 7. Auf der äußersten Stufe sitzen 7 Valenzelektronen, genau so viele wie die Nummer der Hauptgruppe.' })
      },
      {
        id: 'zd4', pts: 2,
        q: 'Setze die 13 Elektronen eines Aluminium-Atoms auf die Energiestufen.',
        how: 'Tippe auf eine Stufe, um dort ein Elektron zu setzen.',
        scene: ctx => levelScene(ctx, 13),
        ui: Task.goal({ check: ctx => ctx.lv.join() === '2,8,3',
          diag: ctx => { const n = ctx.lv[0] + ctx.lv[1] + ctx.lv[2]; return n !== 13 ? `Gesetzt sind ${n} Elektronen, Aluminium hat 13.` : 'Fülle die unteren Stufen zuerst ganz.'; },
          solve: ctx => { ctx.lv = [2, 8, 3]; ctx.lvDraw(); },
          ok: 'Aluminium: 2, 8, 3. Drei Valenzelektronen, also III. Hauptgruppe, und drei besetzte Stufen, also 3. Periode.' })
      },
      {
        id: 'zd3', pts: 2, erst: 3,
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
        id: 'zd8', pts: 2, erst: 3,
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
        id: 'zd6', pts: 2, erst: 4,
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
        id: 'zd7', pts: 2, erst: { max: 1 },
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
    block: 4, title: 'Edelgasregel', sub: 'C9 SG 5',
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
        id: 'ze1', pts: 2, erst: 3,
        q: 'Schwefel steht in der VI. Hauptgruppe. Wie viele Valenzelektronen hat ein Schwefel-Atom?',
        how: 'Tippe auf ein Element.',
        scene: ctx => pseScene(ctx, ['S']),
        ui: Task.num({ sym: 'Valenzelektronen', v: 6, tol: 0, nopm: true, diag: v => v === 3 ? 'Die 3 ist die Periode. Die Hauptgruppe nennt die Valenzelektronen.' : v === 16 ? '16 sind alle Elektronen, gefragt sind die äußersten.' : null,
          ok: 'Hauptgruppe VI: 6 Valenzelektronen. Die Periode nennt die Zahl der besetzten Stufen.' })
      },
      {
        id: 'ze4', pts: 2, erst: 4,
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
        id: 'ze2', pts: 2, erst: { n: 3, oft: 1 },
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
        id: 'ze3', pts: 2, erst: 2,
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
        id: 'ze6', pts: 2, erst: 3,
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
  {
    block: 5, title: 'Oxidation und Reduktion', sub: 'C9 SG 6',
    steps: [
      /*@ein*/
      { id: 'zf1e1', pts: 1, ein: 1, erst: 2, vor: { q: 'Magnesium verbrennt im Tiegel. Wie ändert sich die Masse?', o: ['Sie wird kleiner.', 'Sie bleibt gleich.', 'Sie wird größer.'] },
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
        id: 'zf1', pts: 2, erst: 4,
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
        id: 'zf2', pts: 2, erst: 1,
        q: 'Wer gibt, wer nimmt?<span style="display:block;margin-top:.5em;font-weight:400;font-size:.8em;color:var(--ink2)"><b style="color:var(--ink)">Merkhilfe:</b> Sauerstoff ist das ursprüngliche Oxidationsmittel, daher der Name. Sauerstoff nimmt Elektronen auf. Also: Das Oxidationsmittel nimmt, das Reduktionsmittel gibt.</span>',
        how: 'Tippe auf Natrium.',
        scene: ctx => { const s = board(ctx, 420, 160, 'Reduktionsmittel gibt Elektronen an das Oxidationsmittel'), N = sv('g', {}), C = sv('g', {}); N.append(sv('rect', { x: 20, y: 40, width: 150, height: 70, rx: 12, fill: '#2c4f8f' })); C.append(sv('rect', { x: 250, y: 40, width: 150, height: 70, rx: 12, fill: '#1f5c43' })); const tn = tx(N, 95, 82, 'Natrium', 'big'), tc = tx(C, 325, 82, 'Chlor', 'big'); s.append(N, C); arrowL(s, 178, 75, 242, 75, '#ffc52e'); tx(s, 210, 64, 'e⁻', 'y');
          const e = sv('circle', { cx: 150, cy: 75, r: 7, fill: '#7fb0ff', stroke: '#0d1630', opacity: 0 }); s.append(e);
          tap(N, () => { e.style.transition = 'none'; e.style.transform = ''; e.setAttribute('opacity', 1); ctx.later(() => { e.style.transition = 'transform 1.2s'; e.style.transform = 'translate(120px,0)'; }, 40); ctx.later(() => { e.setAttribute('opacity', 0); tn.textContent = 'Na⁺'; tc.textContent = 'Cl⁻'; ctx.cap('Natrium hat ein Elektron abgegeben, Chlor hat es aufgenommen.'); }, REDUCED ? 60 : 1300); }, 'Natrium'); return s; },
        ui: Task.match({ pairs: [['Reduktionsmittel', 'Elektronendonator: gibt ab'], ['Oxidationsmittel', 'Elektronenakzeptor: nimmt auf'], ['Natrium hier', 'Reduktionsmittel'], ['Chlor hier', 'Oxidationsmittel']],
          ok: 'Das Reduktionsmittel wird selbst oxidiert, das Oxidationsmittel selbst reduziert.' })
      },
      {
        id: 'zf4', pts: 2, erst: 1,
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
        id: 'zf6', pts: 2, erst: { n: 2, oft: 1 },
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
        id: 'zf5', pts: 2, erst: 5,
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
        id: 'zf7', pts: 2, erst: 3,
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
        id: 'zf8', pts: 2, erst: 3,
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
        id: 'zf3', pts: 2, erst: { max: 1 },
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
    block: 5, title: 'Elektrolyse', sub: 'C9 SG 6',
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
        id: 'zg1', pts: 2, erst: 1,
        q: 'Durch Kupferchloridlösung fließt Strom. Warum scheidet sich Kupfer am Minuspol ab?',
        scene: ctx => electrolysis(ctx),
        ui: Task.mc({ opts: [{ t: 'Cu²⁺-Ionen nehmen dort Elektronen auf.', ok: 1 }, { t: 'Kupfer-Atome geben dort Elektronen ab.', fb: 'In der Lösung sind Kupfer-Ionen, keine Atome.' }, { t: 'Das Kupfer kommt aus dem Draht.', fb: 'Die Elektrode ist aus Graphit.' }],
          ok: 'Die Spannungsquelle erzwingt die Reaktion: eine erzwungene Redoxreaktion. Am Minuspol werden Kationen reduziert, am Pluspol Anionen oxidiert.' })
      },
      {
        id: 'zg2', pts: 2, erst: 1,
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
        id: 'zg3', pts: 2, erst: 1,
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
        id: 'zg5', pts: 2, erst: 2, vor: { q: 'Schwarzes Kupferoxid wird stark erhitzt. Reicht das, um Kupfer zu gewinnen?', o: ['Ja, Hitze genügt.', 'Nein, es braucht einen Partner.'] },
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
    block: 5, title: 'Batterien', sub: 'C9 SG 6',
    steps: [
      /*@ein*/
      { id: 'zh1e1', pts: 1, ein: 1, erst: 2,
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
        id: 'zh1', pts: 2, erst: { max: 1 },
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
        id: 'zh2', pts: 2, erst: 4,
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
        id: 'zh3', pts: 2, erst: 6,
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
        id: 'zh4', pts: 2, erst: 3,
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
        id: 'zh6', pts: 2, erst: { max: 1 }, vor: { q: 'Drei Eisennägel liegen eine Woche in verschlossenen Gläsern. Wo rostet der Nagel?', o: ['in allen Gläsern', 'nur mit Wasser und Luft', 'nur in trockener Luft'] },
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
        id: 'zh5', pts: 2, erst: 3, vor: { q: 'Welcher Block am Schiffsrumpf schützt Stahl vor Rost?', o: ['Zink', 'Kupfer', 'keiner von beiden'] },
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
  }
];