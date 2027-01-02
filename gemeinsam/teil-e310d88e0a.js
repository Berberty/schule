'use strict';/*teil*/
const ALLCOURSE = [
  /* ================= Lernbereich 2: Farbigkeit ================= */
  {
    block: 1, title: 'Licht und Farbe', sub: 'C13 2',
    steps: [
      /*@ein*/
      { id: 'fa1e1', pts: 1, ein: 1, erst: 3,
        q: 'Drei Lampen werfen rotes, grünes und blaues Licht auf eine weiße Wand. Welche Farbe erscheint dort, wo sich alle drei überlagern?',
        how: 'Schalte die Lampen ein und aus.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Drei farbige Lichtkreise auf einer dunklen Wand, die sich überlappen'), on = { r: true, g: true, b: true }, C = {};
          s.append(sv('rect', { x: 60, y: 8, width: 300, height: 214, rx: 8, fill: '#000' }));
          [['r', 180, 90, '#ff0000'], ['g', 240, 90, '#00ff00'], ['b', 210, 140, '#0000ff']].forEach(([k, x, y, c]) => { C[k] = sv('circle', { cx: x, cy: y, r: 58, fill: c, style: 'mix-blend-mode:screen;transition:opacity .3s' }); s.append(C[k]); });
          [['r', 'Rot'], ['g', 'Grün'], ['b', 'Blau']].forEach(([k, n]) => sbtn(ctx, n, () => { on[k] = !on[k]; C[k].setAttribute('opacity', on[k] ? 1 : 0); ctx.cap(on.r && on.g && !on.b ? 'Rot und Grün ergeben Gelb.' : on.r && on.b && !on.g ? 'Rot und Blau ergeben Magenta.' : on.g && on.b && !on.r ? 'Grün und Blau ergeben Cyan.' : ''); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weiß', ok: 1 }, { t: 'Schwarz', fb: 'Schwarz entsteht, wenn gar kein Licht ankommt.' }, { t: 'Braun', fb: 'So mischen sich Malfarben, nicht Lichtfarben.' }],
          ok: 'Lichtfarben addieren sich (additive Farbmischung). Malfarben und Farbfilter nehmen dagegen Licht weg (subtraktive Farbmischung).' })
      },
      /*@/ein*/
      {
        id: 'faw', pts: 2, erst: { max: 1 },
        q: 'Weißes Licht enthält alle Farben. Jede Farbe hat ihre Wellenlänge. Ordne zu.',
        how: 'Verändere die Wellenlänge.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Spektrum von 380 bis 750 nm mit einstellbarer Wellenlänge'), X = l => 30 + (l - 380) / 370 * 360, G = sv('g', {});
          for (let l = 380; l <= 750; l += 2) s.append(sv('rect', { x: X(l), y: 40, width: 2.2, height: 50, fill: WLC(l) })); [400, 500, 600, 700].forEach(l => tx(s, X(l), 108, l, 'dim sm')); tx(s, 390, 126, 'λ in nm', 'dim sm', 'end'); s.append(G);
          const set = l => { G.innerHTML = ''; G.append(sv('path', { d: `M${X(l)} 32l-6 -10h12z`, fill: '#eef2fb' }), sv('rect', { x: 170, y: 140, width: 80, height: 40, rx: 8, fill: WLC(l) })); };
          slider(ctx, { label: 'Wellenlänge', min: 400, max: 700, step: 10, value: 550, fmt: v => v + ' nm', on: set }); set(550); return s;
        },
        ui: Task.match({ pairs: [['450 nm', 'blau'], ['530 nm', 'grün'], ['590 nm', 'gelb-orange'], ['680 nm', 'rot']],
          ok: 'Sichtbares Licht reicht von etwa 380 nm (violett) bis 750 nm (rot). Kürzer: ultraviolett, länger: infrarot.' })
      },
      {
        id: 'fa1', pts: 2, erst: 6,
        q: 'Ein Stoff verschluckt aus weißem Licht nur den blauen Anteil, den Rest wirft er zurück. Welche Farbe sieht man?' + HW('Die Farbe, die man sieht, ist die Komplementärfarbe der verschluckten. Im Farbkreis liegen Komplementärfarben einander gegenüber.'),
        how: 'Tippe auf eine Farbe im Farbkreis.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Farbkreis mit sechs Farben'), F = [['Rot', '#ff2a2a'], ['Gelb', '#ffe22a'], ['Grün', '#2ad04a'], ['Cyan', '#2ad8e8'], ['Blau', '#2a4aff'], ['Magenta', '#e82ad8']], cx = 150, cy = 115, out = tx(s, 330, 100, '', 'sm'), out2 = tx(s, 330, 124, '', 'y sm'), mk = sv('circle', { r: 14, fill: 'none', stroke: '#fff', 'stroke-width': 3, opacity: 0 });
          F.forEach(([n, c], i) => { const a0 = (i - 0.5) * Math.PI / 3 - Math.PI / 2, a1 = a0 + Math.PI / 3; const p = sv('path', { d: `M${cx} ${cy}L${cx + 90 * Math.cos(a0)} ${cy + 90 * Math.sin(a0)}A90 90 0 0 1 ${cx + 90 * Math.cos(a1)} ${cy + 90 * Math.sin(a1)}Z`, fill: c }); s.append(p);
            tap(p, () => { const k = F[(i + 3) % 6]; out.textContent = `verschluckt: ${n}`; out2.textContent = `man sieht: ${k[0]}`; const a = (i + 3) % 6 * Math.PI / 3 - Math.PI / 2; mk.setAttribute('cx', cx + 60 * Math.cos(a)); mk.setAttribute('cy', cy + 60 * Math.sin(a)); mk.setAttribute('opacity', 1); }, n); });
          s.append(mk); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Gelb', ok: 1 }, { t: 'Blau', fb: 'Blau wird verschluckt, gerade das sieht man nicht.' }, { t: 'Schwarz', fb: 'Schwarz erscheint ein Stoff, der alles Licht verschluckt.' }],
          ok: 'Blau und Gelb sind Komplementärfarben. Ein Stoff erscheint in der Komplementärfarbe des Lichts, das er absorbiert.' })
      },
      {
        id: 'fae', pts: 2, erst: { max: 1 },
        q: 'Ein Lichtteilchen (Photon) trägt die Energie E = 1240 eV·nm geteilt durch λ. Wie viel Energie trägt ein Photon roten Lichts mit 620 nm?',
        how: 'Vergleiche die Energie verschiedener Farben.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Photonen verschiedener Farbe als Wellenzüge'), G = sv('g', {}); s.append(G);
          const set = l => { G.innerHTML = ''; const P = []; for (let x = 0; x <= 300; x += 2) P.push(`${60 + x},${80 - 26 * Math.sin(2 * Math.PI * x / (l / 6))}`); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: WLC(l), 'stroke-width': 2.6 }));
            tx(G, 210, 150, l === 620 ? `λ = ${l} nm: rechne selbst` : `λ = ${l} nm: E = ${(1240 / l).toFixed(1).replace('.', ',')} eV`, 'sm'); };
          slider(ctx, { label: 'Wellenlänge', min: 400, max: 700, step: 20, value: 400, fmt: v => v + ' nm', on: set }); set(400); return s;
        },
        ui: Task.num({ sym: '<i>E</i>', post: 'eV', v: 2, tol: 0.02, nopm: true, diag: v => Math.abs(v - 0.5) < 0.02 ? 'Teile 1240 durch 620, nicht umgekehrt.' : null,
          ok: `${Z(`E = ${FR('1240 eV·nm', '620 nm')} = 2,0 eV`)}. Violettes Licht trägt mit 3,1 eV deutlich mehr Energie. Je kürzer die Welle, desto energiereicher das Photon.` })
      },
      {
        id: 'fa2', pts: 2, erst: { max: 1 },
        q: 'Das Absorptionsspektrum zeigt, wie stark ein Stoff jede Wellenlänge verschluckt. Ein Farbstoff absorbiert am stärksten bei 590 nm, also gelbes Licht. In welcher Farbe erscheint seine Lösung?',
        how: 'Verschiebe das Absorptionsmaximum.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Absorptionsspektrum eines Farbstoffs und die Farbe seiner Lösung'), G = sv('g', {}), X = l => 30 + (l - 400) * 0.9, Y = a => 170 - a * 130;
          for (let l = 400; l < 700; l += 5) s.append(sv('rect', { x: X(l), y: 176, width: 4.6, height: 12, fill: WLC(l) })); [400, 500, 600, 700].forEach(l => tx(s, X(l), 204, l, 'dim sm')); tx(s, 300, 222, 'λ in nm', 'dim sm', 'end');
          s.append(sv('path', { d: 'M30 30V170H300', stroke: '#9fb0d8', fill: 'none' })); tx(s, 34, 24, 'Absorption', 'dim sm', 'start'); s.append(G);
          const K = [[435, 'Gelbgrün', '#c8e030'], [480, 'Gelb', '#f0e040'], [490, 'Orange', '#ff9a30'], [500, 'Rot', '#e83030'], [560, 'Purpur', '#c02ac0'], [580, 'Violett', '#8a3ae0'], [595, 'Blau', '#3a5ae8'], [605, 'Grünblau', '#2aa0c0'], [750, 'Blaugrün', '#2ac0a0']];
          const set = m => { G.innerHTML = ''; const P = []; for (let l = 400; l <= 700; l += 3) P.push(`${X(l)},${Y(Math.exp(-Math.pow((l - m) / 32, 2)))}`); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4 }));
            const k = K.find(q => m < q[0]); G.append(sv('path', { d: 'M330 70V170a10 10 0 0 0 10 10H390a10 10 0 0 0 10 -10V70', fill: 'none', stroke: '#d6e6ff', 'stroke-width': 2 }), sv('rect', { x: 332, y: 100, width: 66, height: 78, rx: 6, fill: m === 590 ? '#3a4256' : k[2], opacity: 0.85 })); /* der gefragte Wert bleibt verdeckt */
            tx(G, 365, 210, m === 590 ? '?' : k[1], 'y sm'); ctx.cap(m === 590 ? 'Maximum bei 590 nm: Welche Farbe hat die Lösung? Schließe aus den Nachbarwerten.' : `Maximum bei ${m} nm: verschluckt wird ${WLN(m)}, die Lösung erscheint ${k[1].toLowerCase()}.`); };
          const WLN = l => l < 435 ? 'Violett' : l < 480 ? 'Blau' : l < 490 ? 'Grünblau' : l < 500 ? 'Blaugrün' : l < 560 ? 'Grün' : l < 580 ? 'Gelbgrün' : l < 595 ? 'Gelb' : l < 605 ? 'Orange' : 'Rot';
          slider(ctx, { label: 'Absorptionsmaximum', min: 420, max: 650, step: 10, value: 420, fmt: v => v + ' nm', on: set }); set(420); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Blau', ok: 1 }, { t: 'Gelb', fb: 'Gelb wird verschluckt.' }, { t: 'Grün', fb: 'Grün liegt neben Gelb, nicht gegenüber.' }],
          ok: 'Das Absorptionsspektrum verrät die Farbe: Man sieht das, was übrig bleibt, also etwa die Komplementärfarbe des Maximums.' })
      },
      {
        id: 'fab', pts: 2, erst: 1,
        q: 'Das Absorptionsspektrum von Chlorophyll hat zwei Maxima: bei etwa 430 nm (blau) und bei etwa 660 nm (rot). Warum sind Blätter grün?',
        how: 'Schicke weißes Licht durch die Chlorophyll-Lösung.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Absorptionsspektrum von Chlorophyll'), X = l => 50 + (l - 380) / 370 * 340, Y = a => 180 - a * 140, A = l => 0.9 * Math.exp(-Math.pow((l - 430) / 22, 2)) + 0.75 * Math.exp(-Math.pow((l - 662) / 16, 2)) + 0.05, G = sv('g', {});
          for (let l = 380; l <= 750; l += 2) s.append(sv('rect', { x: X(l), y: 190, width: 2, height: 12, fill: WLC(l) })); [400, 500, 600, 700].forEach(l => tx(s, X(l), 220, l, 'dim sm')); s.append(sv('path', { d: 'M50 30V186H392', stroke: '#9fb0d8', fill: 'none' })); tx(s, 54, 24, 'Absorption', 'dim sm', 'start'); s.append(G); let on = false;
          const draw = () => { G.innerHTML = ''; const P = []; for (let l = 380; l <= 750; l += 3) P.push(`${X(l)},${Y(A(l))}`); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#5fd17a', 'stroke-width': 2.6 }));
            if (on) { G.append(sv('rect', { x: 190, y: 40, width: 50, height: 50, rx: 6, fill: '#3caa5a' })); tx(G, 215, 106, 'durchgelassen', 'dim sm'); } };
          sbtn(ctx, 'Licht durchschicken', b => { on = !on; b.textContent = on ? 'Licht aus' : 'Licht durchschicken'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Blau und Rot werden verschluckt, Grün bleibt übrig.', ok: 1 }, { t: 'Chlorophyll sendet grünes Licht aus.', fb: 'Das Blatt leuchtet nicht. Es wirft einen Teil des Lichts zurück.' }, { t: 'Grünes Licht wird vom Blatt am stärksten verschluckt.', fb: 'Bei 500 bis 600 nm ist die Absorption am kleinsten.' }],
          ok: 'Die Pflanze nutzt das blaue und rote Licht für die Photosynthese. Grün wird kaum gebraucht und zurückgeworfen.' })
      },
      {
        id: 'fat', pts: 2, erst: 4,
        q: 'Eine rote Tomate liegt im Dunkeln und wird nur mit grünem Licht beleuchtet. Wie sieht sie aus?',
        how: 'Wähle die Farbe der Lampe.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Tomate unter farbigem Licht'), G = sv('g', {}); s.append(G);
          const L = { weiß: [1, 1, 1], rot: [1, 0, 0], grün: [0, 1, 0], blau: [0, 0, 1] };
          const set = k => { const [r, g, b] = L[k], t = [Math.round(220 * r), Math.round(40 * g), Math.round(30 * b)], bg = `rgb(${40 * r + 10},${40 * g + 10},${40 * b + 20})`; G.innerHTML = '';
            G.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: bg }), sv('circle', { cx: 210, cy: 110, r: 60, fill: `rgb(${t.join(',')})` }), sv('path', { d: 'M196 52q14 -14 28 0q-14 6 -28 0', fill: `rgb(${Math.round(40 * r)},${Math.round(150 * g)},${Math.round(40 * b)})` }));
            ctx.cap(k === 'grün' ? 'Rechne nach: Was wirft die Tomate von diesem Licht zurück?' : ''); };
          ['weiß', 'rot', 'grün', 'blau'].forEach(k => sbtn(ctx, `${k[0].toUpperCase() + k.slice(1)}es Licht`, () => set(k))); set('weiß'); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Fast schwarz', ok: 1 }, { t: 'Grün', fb: 'Die Tomate verschluckt Grün. Was bleibt zum Zurückwerfen?' }, { t: 'Rot wie immer', fb: 'Rot kann sie nur zurückwerfen, wenn rotes Licht da ist.' }],
          ok: 'Ein Gegenstand kann nur die Farben zurückwerfen, die im Licht enthalten sind. Die Tomate verschluckt das Grün fast ganz.' })
      },
      {
        id: 'fak', pts: 2, erst: { max: 1 },
        q: 'Ein gelber und ein blaugrüner (cyanfarbener) Farbfilter liegen übereinander vor einer weißen Lampe. Welche Farbe kommt durch beide hindurch?',
        how: 'Schiebe die Filter übereinander.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Gelber und cyanfarbener Filter vor einer weißen Fläche'), G = sv('g', {}); s.append(sv('rect', { x: 40, y: 30, width: 340, height: 140, fill: '#f4f4f4' }), G);
          const set = d => { G.innerHTML = ''; const x1 = 80, x2 = 240 - d; G.append(sv('rect', { x: x1, y: 50, width: 120, height: 100, fill: '#ffee00', 'mix-blend-mode': 'multiply', style: 'mix-blend-mode:multiply' }), sv('rect', { x: x2, y: 50, width: 120, height: 100, fill: '#00e0e8', style: 'mix-blend-mode:multiply' })); };
          slider(ctx, { label: 'Filter überlagern', min: 0, max: 80, step: 20, value: 0, fmt: v => v ? v / 20 + ' Schritte' : 'getrennt', on: set }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Grün', ok: 1 }, { t: 'Weiß', fb: 'Filter nehmen Licht weg. Weiß kann nicht übrig bleiben.' }, { t: 'Blau', fb: 'Der gelbe Filter verschluckt Blau.' }],
          ok: 'Gelb verschluckt Blau, Cyan verschluckt Rot. Durch beide kommt nur Grün. So mischen Drucker ihre Farben: subtraktive Farbmischung.' })
      },
      {
        id: 'fal', pts: 2, erst: { max: 1 },
        q: 'In einer Leuchtdiode erzeugt jedes Elektron ein Photon. Seine Energie in eV ist etwa so groß wie die Spannung in V, die man mindestens anlegen muss. Welche LED braucht die größte Spannung?',
        how: 'Erhöhe die Spannung an den Leuchtdioden.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Drei Leuchtdioden: rot, grün, blau, an regelbarer Spannung'), G = sv('g', {}); s.append(G); const D = [['rot', 630, 2.0], ['grün', 525, 2.4], ['blau', 465, 2.7]];
          const set = U => { G.innerHTML = ''; D.forEach(([n, l, u], i) => { const x = 90 + i * 120, an = U >= u; G.append(sv('path', { d: `M${x - 18} 110V70a18 18 0 0 1 36 0V110Z`, fill: WLC(l), opacity: an ? 0.95 : 0.25 }), sv('rect', { x: x - 22, y: 110, width: 44, height: 8, fill: '#8a93a6' }), sv('path', { d: `M${x - 8} 118V150M${x + 8} 118V140`, stroke: '#c8ccd6', 'stroke-width': 2 }));
              if (an) G.append(sv('circle', { cx: x, cy: 80, r: 40, fill: WLC(l), opacity: 0.18 })); tx(G, x, 176, `${n}, ${l} nm`, 'sm'); }); };
          slider(ctx, { label: 'Spannung', min: 1.6, max: 3, step: 0.2, value: 1.6, fmt: v => v.toFixed(1).replace('.', ',') + ' V', on: set }); set(1.6); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die blaue', ok: 1 }, { t: 'Die rote', fb: 'Rotes Licht hat die größte Wellenlänge, also die kleinste Photonenenergie.' }, { t: 'Alle brauchen dieselbe Spannung.', fb: 'Probiere aus, wann welche LED angeht.' }],
          ok: 'Blau bei 465 nm: E = 1240 eV·nm geteilt durch 465 nm ≈ 2,7 eV, also mindestens etwa 2,7 V. Rot braucht nur etwa 2 V.' })
      },
      {
        id: 'fa3', pts: 2, erst: 1,
        q: 'Eine Natriumflamme leuchtet gelb. Eine Kaliumpermanganatlösung ist violett, leuchtet aber nicht. Worin unterscheiden sich die beiden?',
        how: 'Vergleiche Flamme und Lösung im Spektroskop.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Spektrum einer Natriumflamme und Spektrum von weißem Licht nach einer violetten Lösung'), G = sv('g', {}), X = l => 30 + (l - 400) * 1.2; s.append(G); let k = 0;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 30, y: 80, width: 360, height: 50, fill: '#05070f', stroke: '#5058b0' }));
            if (k === 0) { G.append(sv('rect', { x: X(589) - 2, y: 80, width: 4, height: 50, fill: WLC(589) })); tx(G, 210, 50, 'Natriumflamme: Emission', 'y'); }
            else { for (let l = 400; l < 700; l += 4) { const a = Math.exp(-Math.pow((l - 530) / 28, 2)); G.append(sv('rect', { x: X(l), y: 80, width: 5, height: 50, fill: WLC(l), opacity: (1 - 0.95 * a).toFixed(2) })); } tx(G, 210, 50, 'Weißes Licht durch Kaliumpermanganatlösung: Absorption', 'y sm'); }
            [400, 500, 600, 700].forEach(l => tx(G, X(l), 150, l + ' nm', 'dim sm')); };
          sbtn(ctx, 'Lösung im Licht', b => { k = 1 - k; b.textContent = k ? 'Natriumflamme' : 'Lösung im Licht'; draw(); ctx.cap(k ? 'Grünes Licht fehlt. Rot und Blau bleiben übrig: Violett.' : 'Nur eine gelbe Linie, der Rest ist dunkel.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Flamme sendet Licht aus, die Lösung verschluckt es zum Teil.', ok: 1 }, { t: 'Beide senden selbst Licht aus, nur in ganz unterschiedlicher Farbe.', fb: 'Im Dunkeln ist die Lösung nicht zu sehen.' }, { t: 'Beide verschlucken Licht.', fb: 'Die Flamme leuchtet von selbst.' }],
          ok: 'Emission: Angeregte Elektronen fallen zurück und senden Licht aus. Absorption: Elektronen werden durch Licht angehoben, diese Wellenlängen fehlen dann. Die meisten farbigen Stoffe sind farbig durch Absorption.' })
      },
      {
        id: 'fap', pts: 2, erst: 2,
        q: 'Ein Fotometer misst, wie stark eine farbige Lösung Licht schwächt (Extinktion E). E wächst proportional zur Konzentration. Eine Probe zeigt E = 0,45. Wie groß ist ihre Konzentration?',
        how: 'Miss die Eichlösungen und lies an der Geraden ab.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Kalibriergerade: Extinktion gegen Konzentration'), X = c => 60 + c * 600, Y = e => 200 - e * 220, G = sv('g', {}); let n = 0;
          s.append(sv('path', { d: 'M60 20V200H400', stroke: '#9fb0d8', fill: 'none' })); tx(s, 400, 232, 'c in mmol/L', 'dim sm', 'end'); tx(s, 64, 16, 'Extinktion E', 'dim sm', 'start');
          [0.1, 0.2, 0.3, 0.4, 0.5].forEach(c => tx(s, X(c), 216, String(c).replace('.', ','), 'dim sm')); [0.25, 0.5, 0.75].forEach(e => tx(s, 54, Y(e) + 4, String(e).replace('.', ','), 'dim sm', 'end')); s.append(G);
          const draw = () => { G.innerHTML = ''; [0.1, 0.2, 0.4, 0.5].slice(0, n).forEach(c => G.append(sv('circle', { cx: X(c), cy: Y(1.5 * c), r: 5, fill: '#7fb0ff' }))); if (n >= 4) G.append(sv('line', { x1: X(0), y1: Y(0), x2: X(0.55), y2: Y(0.825), stroke: '#7fb0ff', 'stroke-width': 1.6 }));
            if (n >= 5) G.append(sv('line', { x1: 60, y1: Y(0.45), x2: 400, y2: Y(0.45), stroke: '#ffc52e', 'stroke-dasharray': '4 4' })); };
          sbtn(ctx, 'Eichlösung messen', () => { n = n >= 4 ? 1 : n + 1; draw(); ctx.cap(n >= 4 ? 'Die Punkte liegen auf einer Geraden durch den Ursprung.' : ''); });
          sbtn(ctx, 'Probe messen', () => { n = 5; draw(); ctx.cap('Probe: E = 0,45'); }); draw(); return s;
        },
        ui: Task.num({ sym: '<i>c</i>', post: 'mmol/L', v: 0.3, tol: 0.01, nopm: true, diag: v => Math.abs(v - 0.675) < 0.02 ? 'Lies von der Extinktion zur Konzentration ab, nicht umgekehrt.' : null,
          ok: 'Die Gerade hat die Steigung 1,5 L/mmol: c = 0,45 geteilt durch 1,5 = 0,3 mmol/L. So bestimmt man Konzentrationen farbiger Stoffe. Nitrat oder Eisen im Wasser wandelt man dafür erst mit einem Reagenz in eine farbige Verbindung um.' })
      },
    ]
  },
  {
    block: 1, title: 'Farbe und Molekülbau', sub: 'C13 2',
    steps: [
      /*@ein*/
      { id: 'fm0e1', pts: 1, ein: 1, erst: 1,
        q: 'Möhren sind orange, Tomaten rot. Die Farbstoffe beider bestehen aus langen Kohlenstoffketten. Was fällt an den Bindungen der Kette auf?',
        how: 'Zeige die Doppelbindungen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ausschnitt aus der Kohlenstoffkette eines Möhrenfarbstoffs'), G = sv('g', {}); s.append(G); let h = false;
          const draw = () => { G.innerHTML = ''; const P = Array.from({ length: 15 }, (_, i) => [30 + i * 25, 80 + (i % 2 ? -14 : 0)]);
            for (let i = 0; i < 14; i++) { const [a, b] = [P[i], P[i + 1]]; G.append(sv('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: h && i % 2 === 0 ? '#ffc52e' : '#d4dcf0', 'stroke-width': 2 })); if (i % 2 === 0) { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * 5, ny = dx / L * 5; G.append(sv('line', { x1: a[0] + nx + dx * 0.15, y1: a[1] + ny + dy * 0.15, x2: b[0] + nx - dx * 0.15, y2: b[1] + ny - dy * 0.15, stroke: h ? '#ffc52e' : '#d4dcf0', 'stroke-width': 2 })); } }
            tx(G, 210, 140, 'Ausschnitt, ohne H-Atome und Seitengruppen', 'dim sm'); };
          sbtn(ctx, 'Doppelbindungen zeigen', b => { h = !h; b.textContent = h ? 'Markierung aus' : 'Doppelbindungen zeigen'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Doppel- und Einfachbindungen wechseln sich ab.', ok: 1 }, { t: 'Es gibt nur Einfachbindungen.', fb: 'Schau genau: Jede zweite Bindung ist doppelt.' }, { t: 'Alle Doppelbindungen stehen direkt nebeneinander.', fb: 'Zwischen zwei Doppelbindungen liegt immer eine Einfachbindung.' }],
          ok: 'Abwechselnde Doppel- und Einfachbindungen heißen konjugiert. Die π-Elektronen sind dann über die ganze Kette verteilt. Das ist der Schlüssel zur Farbe.' })
      },
      /*@/ein*/
      {
        id: 'fs1', pts: 2, erst: { max: 1 },
        q: 'Licht wird absorbiert, wenn seine Energie genau dem Abstand zwischen HOMO und LUMO entspricht. Je mehr Doppelbindungen konjugiert sind, über desto mehr Atome sind die π-Elektronen verteilt, und desto kleiner wird dieser Abstand. Wie ändert sich die absorbierte Wellenlänge?',
        how: 'Verlängere das konjugierte System.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'HOMO-LUMO-Abstand und absorbierte Wellenlänge bei wachsender Zahl konjugierter Doppelbindungen'), G = sv('g', {}); s.append(G);
          const L = { 1: 170, 2: 217, 3: 258, 4: 290, 6: 360, 8: 410, 11: 450 }, N = [1, 2, 3, 4, 6, 8, 11];
          const set = i => { const n = N[i], l = L[n], E = 1240 / l; G.innerHTML = ''; const y1 = 200, y2 = 200 - E * 16;
            G.append(sv('line', { x1: 60, y1, x2: 140, y2: y1, stroke: '#d4dcf0', 'stroke-width': 3 }), sv('line', { x1: 60, y1: y2, x2: 140, y2, stroke: '#d4dcf0', 'stroke-width': 3, 'stroke-dasharray': '6 4' }), sv('path', { d: `M100 ${y1 - 4}V${y2 + 8}M94 ${y2 + 14}L100 ${y2 + 4}L106 ${y2 + 14}`, stroke: l > 380 ? WLC(l) : '#9fb0d8', 'stroke-width': 2.4, fill: 'none' }));
            tx(G, 150, y1 + 4, 'HOMO', 'sm', 'start'); tx(G, 150, y2 + 4, 'LUMO', 'sm', 'start');
            const m = 2 * n, d = Math.min(26, 180 / m), Q = Array.from({ length: m }, (_, j) => [220 + j * d, 70 + (j % 2 ? -10 : 0)]); /* Kette mit abwechselnd Doppel- und Einfachbindungen */
            for (let j = 0; j < m - 1; j++) { G.append(sv('line', { x1: Q[j][0], y1: Q[j][1], x2: Q[j + 1][0], y2: Q[j + 1][1], stroke: '#ffc52e', 'stroke-width': 1.8 })); if (j % 2 === 0) { const g = Math.hypot(d, 10), ux = d / g, uy = -10 / g, o = Math.min(4.5, g * 0.27); /* zweiter Strich parallel im Abstand o, an beiden Enden 2,6 kürzer */ G.append(sv('line', { x1: Q[j][0] - uy * o + ux * 2.6, y1: Q[j][1] + ux * o + uy * 2.6, x2: Q[j + 1][0] - uy * o - ux * 2.6, y2: Q[j + 1][1] + ux * o - uy * 2.6, stroke: '#ffc52e', 'stroke-width': 1.8 })); } }
            tx(G, 310, 110, `${n} konjugierte Doppelbindung${n > 1 ? 'en' : ''}`, 'sm'); tx(G, 310, 140, `λ ≈ ${l} nm`, 'y'); const FB = l < 400 ? null : l < 435 ? ['sichtbar: Violett wird absorbiert', 'gelbgrün', '#c8e030'] : ['absorbiert: Blau und Blaugrün', 'orange', '#ff8a1c']; tx(G, 310, 166, FB ? FB[0] : 'UV: unsichtbar, Stoff farblos', FB ? 'sm' : 'dim sm');
            if (FB) { G.append(sv('rect', { x: 250, y: 180, width: 40, height: 30, rx: 4, fill: FB[2] })); tx(G, 300, 200, `Stoff ${FB[1]}`, 'sm', 'start'); } ctx.cap(n === 11 ? 'β-Carotin aus Karotten: Es absorbiert am stärksten bei 450 nm, aber auch noch bis etwa 500 nm. Darum ist es orange und nicht gelb.' : ''); };
          slider(ctx, { label: 'Doppelbindungen', min: 0, max: 6, step: 1, value: 0, fmt: i => N[i], on: set }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie wird größer, bis in den sichtbaren Bereich.', ok: 1 }, { t: 'Sie wird kleiner, bis tief in den UV-Bereich hinein.', fb: 'Kleinerer Energieabstand bedeutet energieärmeres Licht, also größere Wellenlänge.' }, { t: 'Sie bleibt gleich.', fb: 'Vergleiche Ethen mit β-Carotin.' }],
          ok: 'Farbstoffmoleküle haben ausgedehnte konjugierte Systeme, oft mit Benzolringen. Darum sind kurze Moleküle wie Ethen farblos, β-Carotin dagegen orange.' })
      },
      {
        id: 'fmk', pts: 2, erst: { max: 1 },
        q: 'Ordne zu: farblos oder farbig?' + HW('Ethen hat 1 Doppelbindung, Buta-1,3-dien 2 konjugierte, Hexa-1,3,5-trien 3, β-Carotin und Lycopin je 11.'),
        how: 'Verlängere das konjugierte System.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Kette mit einstellbarer Zahl konjugierter Doppelbindungen und die Lage ihrer Absorption'), G = sv('g', {}); s.append(G); const LM = { 1: 170, 2: 217, 3: 258, 4: 290, 5: 330, 6: 360, 8: 410, 11: 450 };
          const set = i => { const k = [1, 2, 3, 4, 5, 6, 8, 11][i], l = LM[k]; G.innerHTML = ''; const n = 2 * k, d = Math.min(26, 360 / n), P = Array.from({ length: n }, (_, j) => [30 + j * d, 70 + (j % 2 ? -10 : 0)]);
              for (let j = 0; j < n - 1; j++) { G.append(sv('line', { x1: P[j][0], y1: P[j][1], x2: P[j + 1][0], y2: P[j + 1][1], stroke: '#d4dcf0', 'stroke-width': 1.8 })); if (j % 2 === 0) G.append(sv('line', { x1: P[j][0] + 2, y1: P[j][1] + 5, x2: P[j + 1][0] - 2, y2: P[j + 1][1] + 5, stroke: '#d4dcf0', 'stroke-width': 1.8 })); }
              const X = v => 40 + (v - 150) / 600 * 340; G.append(sv('rect', { x: X(150), y: 140, width: X(380) - X(150), height: 16, fill: '#3a2a60' })); for (let v = 380; v <= 750; v += 4) G.append(sv('rect', { x: X(v), y: 140, width: 2.4, height: 16, fill: WLC(v) }));
              G.append(sv('path', { d: `M${X(l)} 132l-6 -10h12z`, fill: '#eef2fb' })); tx(G, X(l), 116, `${l} nm`, 'sm'); tx(G, X(260), 176, 'UV, unsichtbar', 'dim sm'); tx(G, X(560), 176, 'sichtbar', 'dim sm'); ctx.cap(`${k} konjugierte Doppelbindung${k > 1 ? 'en' : ''}: ${l < 400 ? 'absorbiert im UV, der Stoff ist farblos' : l < 435 ? 'absorbiert Violett, der Stoff ist gelbgrün' : 'absorbiert Blau und Blaugrün, β-Carotin ist orange'}`); };
          slider(ctx, { label: 'Doppelbindungen', min: 0, max: 7, step: 1, value: 0, fmt: v => String([1, 2, 3, 4, 5, 6, 8, 11][v]), on: set }); set(0); return s;
        },
        ui: Task.classify({ cats: ['farblos', 'farbig'],
          items: [{ t: 'Ethen', a: 0 }, { t: 'Buta-1,3-dien', a: 0 }, { t: 'Hexa-1,3,5-trien', a: 0 }, { t: 'β-Carotin', a: 1 }, { t: 'Lycopin', a: 1 }],
          ok: 'Je länger das konjugierte System, desto kleiner der Energieabstand und desto größer die absorbierte Wellenlänge. Erst ab etwa 7 bis 8 konjugierten Doppelbindungen rückt die Absorption ins Sichtbare.' })
      },
      {
        id: 'fmn', pts: 2, erst: 1,
        q: 'β-Carotin absorbiert am stärksten bei 450 nm. Wie groß ist der Energieabstand zwischen den beiden beteiligten Orbitalen in eV?',
        how: 'Zeige den Elektronensprung.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Zwei Energiestufen: höchstes besetztes und niedrigstes unbesetztes Orbital'), G = sv('g', {}); s.append(G); let up = false;
          const draw = () => { G.innerHTML = ''; G.append(sv('line', { x1: 140, y1: 50, x2: 280, y2: 50, stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('line', { x1: 140, y1: 150, x2: 280, y2: 150, stroke: '#d4dcf0', 'stroke-width': 2.4 })); tx(G, 290, 54, 'unbesetzt', 'dim sm', 'start'); tx(G, 290, 154, 'besetzt', 'dim sm', 'start');
            epf(G, up ? 200 : 196, up ? 28 : 128, true); if (!up) epf(G, 214, 128, false); else epf(G, 214, 128, false);
            G.append(sv('path', { d: 'M60 100q10 -10 20 0t20 0t20 0', stroke: WLC(450), 'stroke-width': 3, fill: 'none' })); tx(G, 90, 130, '450 nm', 'sm'); };
          sbtn(ctx, 'Licht absorbieren', b => { up = !up; b.textContent = up ? 'Zurück' : 'Licht absorbieren'; draw(); }); draw(); return s;
        },
        ui: Task.num({ sym: 'Δ<i>E</i>', post: 'eV', v: 2.76, tol: 0.05, nopm: true, diag: v => Math.abs(v - 0.36) < 0.02 ? 'Teile 1240 durch 450.' : null,
          ok: `${Z(`ΔE = ${FR('1240 eV·nm', '450 nm')} ≈ 2,8 eV`)}. Bei Ethen sind es rund 7 eV, das entspricht UV-Licht von 170 nm.` })
      },
      {
        id: 'fmb', pts: 2, erst: 1,
        q: 'Ein Fleck von Möhrensaft verschwindet mit Chlorbleiche. Das Bleichmittel lagert sich an einige Doppelbindungen der Farbstoffkette an. Warum wird der Fleck farblos?',
        how: 'Gib Bleichmittel auf den Fleck.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Stoff mit orangem Fleck und darunter die Farbstoffkette'), G = sv('g', {}); s.append(G); let k = 0, on = false;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 20, y: 20, width: 380, height: 80, rx: 8, fill: '#eef2fb' }), sv('ellipse', { cx: 210, cy: 60, rx: 60, ry: 26, fill: '#f08a24', opacity: 0.85 * (1 - k) }));
            const P = Array.from({ length: 15 }, (_, i) => [30 + i * 25, 150 + (i % 2 ? -12 : 0)]); for (let i = 0; i < 14; i++) { const br = k > 0.5 && (i === 4 || i === 10); G.append(sv('line', { x1: P[i][0], y1: P[i][1], x2: P[i + 1][0], y2: P[i + 1][1], stroke: br ? '#ff8a80' : '#d4dcf0', 'stroke-width': 2 })); if (i % 2 === 0 && !br) G.append(sv('line', { x1: P[i][0] + 2, y1: P[i][1] + 5, x2: P[i + 1][0] - 2, y2: P[i + 1][1] + 5, stroke: '#d4dcf0', 'stroke-width': 2 })); }
            if (k > 0.5) [4, 10].forEach(i => tx(G, (P[i][0] + P[i + 1][0]) / 2, 186, 'Cl, OH', 'r sm')); };
          ctx.add({ tick(dt) { if (on && k < 1) { k = Math.min(1, k + dt / 2); draw(); } } });
          sbtn(ctx, 'Bleichmittel auftragen', () => { on = true; k = 0; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das konjugierte System zerfällt in kurze Stücke.', ok: 1 }, { t: 'Das Bleichmittel überdeckt den Fleck mit weißer Farbe.', fb: 'Es deckt nichts ab, es verändert die Farbstoffmoleküle.' }, { t: 'Der Farbstoff verdunstet.', fb: 'Die Moleküle bleiben, sie sind nur verändert.' }],
          ok: 'Wo sich das Bleichmittel anlagert, wird eine Doppelbindung zur Einfachbindung. Die Konjugation reißt ab, und die kurzen Abschnitte sind farblos.' })
      },
      {
        id: 'fmc', pts: 2, erst: 1,
        q: 'Geraspelte Möhren werden einmal mit Wasser, einmal mit Speiseöl geschüttelt. Warum rät man, Möhren mit etwas Fett zu essen?',
        how: 'Schüttle beide Gläser.',
        scene: ctx => reihe(ctx, 'Zwei Reagenzgläser mit Möhrenraspeln: in Wasser und in Speiseöl', [['Möhren', 'in Wasser'], ['Möhren', 'in Speiseöl']],
          [['Schütteln', i => i ? ['#f08a24', 0.8, '#e07020'] : ['#cfe3ff', 0.35, '#e07020'], 'Das Öl färbt sich kräftig orange, das Wasser bleibt fast farblos.']]),
        ui: Task.mc({ opts: [{ t: 'Carotin löst sich in Fett und wird so besser aufgenommen.', ok: 1 }, { t: 'Fett macht die Möhren süßer.', fb: 'Es geht um das Lösen des Farbstoffs.' }, { t: 'Carotin reagiert mit dem Fett sofort zu einem neuen Vitamin.', fb: 'Erst im Körper wird aus Carotin Vitamin A. Fett hilft beim Aufnehmen, weil es Carotin löst.' }],
          ok: 'Die lange Kohlenwasserstoffkette macht β-Carotin unpolar. Ähnliches löst sich in Ähnlichem.' })
      },
      {
        id: 'fmi', pts: 2, erst: 1,
        q: 'Phenolphthalein ist in saurer Lösung farblos, in Lauge pink. Was ändert sich am Molekül?',
        how: 'Gib Säure und Lauge zu.',
        scene: ctx => reihe(ctx, 'Zwei Reagenzgläser mit Phenolphthalein', [['Phenolphthalein', 'mit Säure'], ['Phenolphthalein', 'mit Lauge']],
          [['Zutropfen', i => i ? ['#e84a9a', 0.85] : ['#e8eef8', 0.3], 'Links farblos: Das Molekül absorbiert nur UV. Rechts pink: In der Lauge hat es Protonen abgegeben, und seine Absorption ist ins Sichtbare gerückt.']]),
        ui: Task.mc({ opts: [{ t: 'In Lauge wird das konjugierte System viel größer.', ok: 1 }, { t: 'Die Lauge ist selbst pink.', fb: 'Natronlauge ist farblos.' }, { t: 'In der Säure zerfällt der Farbstoff in farblose Teile.', fb: 'Gibt man wieder Lauge zu, kehrt das Pink zurück. Es ist ein Gleichgewicht.' }],
          ok: 'Viele Indikatoren sind Säure-Base-Paare: Die Abgabe eines Protons verändert die Bindungen so, dass ein größeres konjugiertes System entsteht. Die Absorption rückt ins Sichtbare.' })
      },
      {
        id: 'fmr', pts: 2, erst: { max: 1 },
        q: 'Rotkohlsaft enthält Anthocyane. Je nach pH-Wert ändern sie ihren Bau und damit ihre Farbe. Ordne zu.',
        how: 'Verändere den pH-Wert.',
        scene: ctx => {
          const s = XBILD(ctx, 'Reagenzglas mit Rotkohlsaft bei einstellbarem pH-Wert', 150, 290), G = xg(s, ''), F = [[2, '#d8204a', 'rot'], [4, '#b0308a', 'rotviolett'], [7, '#7040b0', 'violett'], [9, '#3060c0', 'blau'], [11, '#30a080', 'grün'], [13, '#d8c020', 'gelb']];
          const set = i => { const [p, c] = F[i]; G.innerHTML = XRGST(260, 1, 0) + XRG(260, 220, 172, 44, 0.5, c, 0.85) + `<text x="260" y="420" font-size="14" fill="#dfe6f5" text-anchor="middle">pH ${p}</text>`; ctx.cap(i === 0 || i === 5 ? '' : ''); };
          slider(ctx, { label: 'pH-Wert', min: 0, max: 5, step: 1, value: 2, fmt: v => String(F[v][0]), on: set }); set(2); return s;
        },
        ui: Task.match({ pairs: [['Zitronensaft, pH 2', 'rot'], ['Wasser, pH 7', 'violett'], ['Seifenlösung, pH 11', 'grün'], ['Abflussreiniger, pH 13', 'gelb']],
          ok: 'Anthocyane geben je nach pH-Wert Protonen ab oder nehmen sie auf. Jede Form hat ein anders ausgedehntes konjugiertes System und darum eine andere Farbe.' })
      },
    ]
  },
  {
    block: 1, title: 'Farbstoffe im Alltag', sub: 'C13 2',
    steps: [
      /*@ein*/
      { id: 'fd0e1', pts: 1, ein: 1, erst: 1,
        q: 'Ein schwarzer Filzstift-Punkt auf einem Streifen Küchenpapier taucht unten in Wasser. Das Wasser steigt im Papier nach oben. Was geschieht mit dem Punkt?',
        how: 'Stelle den Streifen ins Wasser.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Papierstreifen mit schwarzem Punkt in einem Glas Wasser'), G = sv('g', {}); s.append(sv('path', { d: 'M150 120V220H270V120', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('rect', { x: 152, y: 190, width: 116, height: 28, fill: '#7fb0ff', opacity: 0.3 }), G); let t = -1;
          const draw = () => { G.innerHTML = ''; const f = t < 0 ? 0 : Math.min(1, t / 5), top = 196 - 170 * f; G.append(sv('rect', { x: 190, y: 20, width: 40, height: 190, fill: '#f4f1ea' }), sv('rect', { x: 190, y: top, width: 40, height: 210 - top, fill: '#cfe3ff', opacity: 0.5 }));
            const g = Math.max(0, (176 - top) / 150); /* 0, bis das Wasser den schwarzen Punkt erreicht */
            if (g) [['#d0306a', 0.25], ['#3a60d0', 0.45], ['#e8c440', 0.7]].forEach(([c, r]) => G.append(sv('ellipse', { cx: 210, cy: 176 - 150 * r * g, rx: 9, ry: 5 + 6 * g, fill: c, opacity: 0.85 * Math.min(1, 4 * g) })));
            G.append(sv('ellipse', { cx: 210, cy: 176, rx: 9, ry: 6, fill: '#1a1a1a', opacity: 1 - 0.7 * Math.min(1, 2 * g) })); };
          ctx.add({ tick(dt) { if (t >= 0 && t < 5) { t += dt; draw(); } } });
          sbtn(ctx, 'In das Wasser stellen', () => { t = 0; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er trennt sich in mehrere bunte Farbstoffe auf.', ok: 1 }, { t: 'Er bleibt schwarz und wandert ganz nach oben.', fb: 'Schau, welche Farben sich auf dem Streifen zeigen.' }, { t: 'Er verschwindet ganz.', fb: 'Die Farbstoffe bleiben auf dem Papier, nur an verschiedenen Stellen.' }],
          ok: 'Das ist eine Chromatographie: Die Farbstoffe wandern verschieden weit, je nachdem, wie gut sie sich im Wasser lösen und wie fest sie am Papier haften.' })
      },
      /*@/ein*/
      {
        id: 'fs2', pts: 2, erst: 4,
        q: 'Farbstoffe stecken in Lebensmitteln, Textilien, Haarfarben, Lacken und Tätowierfarben. Warum gelten für Farbstoffe in Tätowierfarben und Haarfarben strengere Regeln als für Farbstoffe in Lacken?',
        how: 'Tippe auf die Produkte.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Produkte mit Farbstoffen: Lebensmittel, Jeans, Haarfarbe, Tätowierung'), P = [['Lebensmittel', '#ff8a1c', 'Zum Beispiel β-Carotin (E 160a) aus Pflanzen. Zugelassene Farbstoffe tragen eine E-Nummer.'], ['Jeans', '#2a4aff', 'Indigo, heute meist synthetisch hergestellt. Azofarbstoffe, die krebserregende Amine abspalten können, sind in Kleidung mit Hautkontakt in der EU verboten.'], ['Haarfarbe', '#a0462a', 'Oxidationshaarfarben bilden den Farbstoff erst im Haar. Manche Bestandteile können Allergien auslösen.'], ['Tätowierung', '#3a5ae8', 'Die Farbe bleibt dauerhaft in der Haut und kann dort zerfallen. Seit 2022 sind in der EU viele Stoffe in Tätowierfarben beschränkt.']];
          P.forEach(([n, c, t], i) => { const x = 60 + i * 100; const r = sv('rect', { x: x - 34, y: 50, width: 68, height: 68, rx: 12, fill: c, opacity: 0.8 }); s.append(r); tx(s, x, 140, n, 'sm'); tap(r, () => ctx.cap(t), n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil sie in den Körper gelangen und schaden können.', ok: 1 }, { t: 'Weil sie teurer sind als die meisten anderen Farbstoffe.', fb: 'Der Preis ist kein Grund für strengere Regeln.' }, { t: 'Weil sie besonders kräftig färben.', fb: 'Entscheidend ist, wo der Farbstoff landet.' }],
          ok: 'Bewerten heißt abwägen: Nutzen, Gesundheit, Umwelt bei Herstellung und Entsorgung. Zuverlässige Quellen sind etwa Behörden und Verbraucherzentralen.' })
      },
      {
        id: 'fdc', pts: 2, erst: 5,
        q: 'Der Rf-Wert ist die Laufstrecke des Flecks geteilt durch die Laufstrecke des Fließmittels. Wie groß ist er für den blauen Fleck?',
        how: 'Tippe die Marken an und miss.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Chromatogramm mit Startlinie, Fließmittelfront und drei Flecken, daneben ein Lineal'), Y = cm => 210 - cm * 28, out = tx(s, 250, 120, '', 'sm', 'start');
          s.append(sv('rect', { x: 150, y: 20, width: 90, height: 200, fill: '#f4f1ea' }), sv('line', { x1: 150, y1: Y(0), x2: 240, y2: Y(0), stroke: '#5a5e68', 'stroke-dasharray': '4 3' }), sv('line', { x1: 150, y1: Y(6), x2: 240, y2: Y(6), stroke: '#3a7fe0', 'stroke-width': 1.6 }));
          s.append(sv('rect', { x: 100, y: Y(6.6), width: 30, height: Y(0) - Y(6.6) + 8, fill: '#e8dcc0' })); for (let c = 0; c <= 6; c++) { s.append(sv('path', { d: `M130 ${Y(c)}h-10`, stroke: '#3b4256' })); tx(s, 112, Y(c) + 4, c, 'sm', 'end').style.fill = '#3b4256'; }
          [['rot', 1.8, '#d0306a'], ['blau', 3, '#3a60d0'], ['gelb', 4.8, '#e8c440'], ['Fließmittelfront', 6, '#3a7fe0'], ['Startlinie', 0, '#5a5e68']].forEach(([n, c, f]) => { const g = sv('g', {}); g.append(c && n.length < 6 ? sv('ellipse', { cx: 195, cy: Y(c), rx: 12, ry: 7, fill: f }) : sv('rect', { x: 150, y: Y(c) - 12, width: 90, height: 24, fill: 'transparent' })); if (c && n.length < 6) g.append(sv('rect', { x: 175, y: Y(c) - 12, width: 40, height: 24, fill: 'transparent' })); s.append(g); tap(g, () => { out.textContent = `${n}: ${String(c).replace('.', ',')} cm`; }, n); });
          tx(s, 115, 232, 'Lineal in cm', 'dim sm'); return s;
        },
        ui: Task.num({ sym: '<i>R</i><sub>f</sub>', v: 0.5, tol: 0.01, nopm: true, diag: v => v === 2 ? 'Fleck durch Front, nicht umgekehrt.' : v === 3 ? 'Teile noch durch die Laufstrecke der Front.' : null,
          ok: `${Z(`R_f = ${FR('3,0 cm', '6,0 cm')} = 0,5`)}. Unter gleichen Bedingungen hat jeder Stoff seinen Rf-Wert. So lassen sich Farbstoffe vergleichen und erkennen.` })
      },
      {
        id: 'fdh', pts: 2, erst: 1,
        q: 'Blattfarbstoffe werden auf einer polaren Platte mit einem fast unpolaren Fließmittel getrennt. Das orange Carotin wandert am weitesten. Warum?',
        how: 'Starte die Trennung.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Dünnschichtplatte mit Blattfarbstoffen'), G = sv('g', {}); s.append(G); let t = -1;
          const D = [['Carotin', 0.95, '#f08a24'], ['Chlorophyll a', 0.6, '#2a9a5a'], ['Chlorophyll b', 0.47, '#8ab040'], ['Xanthophylle', 0.3, '#e8c440']];
          const draw = () => { G.innerHTML = ''; const f = t < 0 ? 0 : Math.min(1, t / 4); G.append(sv('rect', { x: 150, y: 20, width: 90, height: 200, fill: '#f1f3f8' }), sv('rect', { x: 150, y: 200 - 170 * f, width: 90, height: 170 * f, fill: '#cfe3ff', opacity: 0.25 }));
            D.forEach(([n, r, c]) => { const y = 200 - 170 * f * r; G.append(sv('ellipse', { cx: 195, cy: y, rx: 14, ry: 5, fill: c, opacity: 0.85 })); if (f >= 1) tx(G, 250, y + 4, n, 'sm', 'start'); }); };
          ctx.add({ tick(dt) { if (t >= 0 && t < 4) { t += dt; draw(); } } });
          sbtn(ctx, 'Trennung starten', () => { t = 0; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Carotin ist unpolar und haftet kaum an der Platte.', ok: 1 }, { t: 'Carotin ist das schwerste Molekül.', fb: 'Die Masse entscheidet hier nicht. Es geht um die Polarität.' }, { t: 'Carotin ist am stärksten polar und löst sich daher gut.', fb: 'Polare Stoffe bleiben an der polaren Platte hängen.' }],
          ok: 'Chlorophylle und Xanthophylle tragen polare Gruppen und haften stärker an der Platte. Die Trennung beruht auf dem Wechselspiel zwischen Haften und Lösen.' })
      },
      {
        id: 'fdl', pts: 2, erst: 5,
        q: 'Lebensmittelfarbstoffe stehen als E-Nummern auf der Packung. Ordne zu: aus der Natur oder synthetisch hergestellt?',
        how: 'Tippe die Etiketten an.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Fünf Etiketten mit E-Nummern'), D = [['E 160a', 'Carotin, orange, hier aus Karotten gewonnen. Oft wird es auch synthetisch hergestellt.'], ['E 162', 'Rote-Bete-Rot, aus dem Saft der Roten Bete'], ['E 102', 'Tartrazin, gelb, ein im Labor hergestellter Azofarbstoff'], ['E 133', 'Brillantblau, ein im Labor aus Erdölprodukten hergestellter Farbstoff'], ['E 140', 'Chlorophyll, grün, aus grünen Pflanzen gewonnen']];
          D.forEach(([e, n], i) => { const x = 50 + i * 80, g = sv('g', {}); g.append(sv('rect', { x: x - 34, y: 50, width: 68, height: 60, rx: 8, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x, 86, e, 'sm'); s.append(g); tap(g, () => ctx.cap(`${e}: ${n}`), e); });
          return s;
        },
        ui: Task.classify({ cats: ['aus der Natur', 'synthetisch'],
          items: [{ t: 'E 160a, Carotin aus Karotten', a: 0 }, { t: 'E 162, Rote-Bete-Rot', a: 0 }, { t: 'E 140, Chlorophyll', a: 0 }, { t: 'E 102, Tartrazin', a: 1 }, { t: 'E 133, Brillantblau', a: 1 }],
          ok: 'Synthetische Farbstoffe sind oft leuchtender und lichtbeständiger, natürliche dagegen empfindlicher. Für alle gilt: Sie müssen geprüft und zugelassen sein.' })
      },
      {
        id: 'fdt', pts: 2, erst: 1,
        q: 'Ein Farbstoff mit geladenen Gruppen färbt Wolle kräftig und dauerhaft, Polyester dagegen kaum. Warum?' + HW('Wolle ist ein Eiweißstoff mit vielen geladenen und polaren Gruppen. Polyester ist weitgehend unpolar.'),
        how: 'Färbe beide Stoffe.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Zwei Stoffproben im Färbebad: Wolle und Polyester'), G = sv('g', {}); s.append(G); let k = 0, on = false;
          const draw = () => { G.innerHTML = ''; [[110, 'Wolle', 1], [310, 'Polyester', 0.12]].forEach(([x, n, a]) => { G.append(sv('rect', { x: x - 60, y: 30, width: 120, height: 110, rx: 10, fill: XMIX('#f1f3f8', '#c02060', k * a) })); tx(G, x, 166, n, 'sm'); if (k > 0.9 && a > 0.5) for (let i = 0; i < 6; i++) { tx(G, x - 40 + i * 16, 60, '+', 'sm').style.fill = '#0b1022'; tx(G, x - 40 + i * 16, 76, '−', 'sm').style.fill = '#fff'; } }); };
          ctx.add({ tick(dt) { if (on && k < 1) { k = Math.min(1, k + dt / 2); draw(); } } });
          sbtn(ctx, 'Färben und spülen', () => { on = true; k = 0; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die geladenen Gruppen des Farbstoffs binden über Ionenbindungen und Wasserstoffbrücken an die Wolle.', ok: 1 }, { t: 'Polyester ist zu glatt.', fb: 'Es geht um die Kräfte zwischen Farbstoff und Faser.' }, { t: 'Wolle ist dicker.', fb: 'Auch dünne Wolle färbt sich gut. Entscheidend sind die Gruppen der Faser.' }],
          ok: 'Färben ist angewandte Bindungslehre: Die Faser hält den Farbstoff durch Anziehungskräfte fest. Für Polyester nimmt man unpolare Dispersionsfarbstoffe.' })
      },
      {
        id: 'fdb', pts: 2, erst: { max: 1 },
        q: 'Ein buntes Plakat im Schaufenster bleicht in der Sonne aus. Was geschieht mit den Farbstoffmolekülen?',
        how: 'Lass die Sonne wochenlang scheinen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Plakat mit drei Farbflächen, links abgedeckt, rechts im Sonnenlicht'), G = sv('g', {}); s.append(G);
          const set = w => { G.innerHTML = ''; const k = w / 12; ['#d0306a', '#3a60d0', '#e8c440'].forEach((c, i) => { G.append(sv('rect', { x: 40, y: 30 + i * 50, width: 160, height: 40, fill: c }), sv('rect', { x: 220, y: 30 + i * 50, width: 160, height: 40, fill: XMIX(c, '#f1f3f8', k * [0.8, 0.5, 0.6][i]) })); }); tx(G, 120, 190, 'abgedeckt', 'dim sm'); tx(G, 300, 190, 'in der Sonne', 'dim sm'); };
          slider(ctx, { label: 'Wochen in der Sonne', min: 0, max: 12, step: 3, value: 0, on: set }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'UV-Licht spaltet Bindungen im konjugierten System.', ok: 1 }, { t: 'Die Farbstoffe verdunsten langsam in der Wärme der Sonne.', fb: 'Die abgedeckte Hälfte war genauso warm und bleibt farbig.' }, { t: 'Das Licht wäscht die Farbe aus.', fb: 'Licht wäscht nichts. Es bringt Energie in die Moleküle.' }],
          ok: 'UV-Photonen tragen genug Energie, um Bindungen zu brechen oder Reaktionen mit Sauerstoff anzustoßen. Lichtechte Farbstoffe sind gegen solche Angriffe beständiger.' })
      },
      {
        id: 'fdk', pts: 2, erst: { max: 1 },
        q: 'Farbstoffe lösen sich im Material, Pigmente liegen als winzige, ungelöste Körnchen darin. Ordne zu.',
        how: 'Vergrößere die beiden Proben.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Vergrößerung: gelöster Farbstoff und ungelöste Pigmentkörnchen'), G = sv('g', {}); s.append(G);
          const set = z => { G.innerHTML = ''; [[110, 'Tinte'], [310, 'Wandfarbe']].forEach(([x, n], i) => { G.append(sv('circle', { cx: x, cy: 90, r: 70, fill: i ? '#eef2fb' : '#3a60d0', opacity: i ? 1 : 0.9, stroke: '#8a93a6' }));
              if (z > 0 && i) { const r = RND(i + 2); for (let k = 0; k < 30; k++) { const a = r() * 6.28, d = r() * 60; G.append(sv('circle', { cx: x + d * Math.cos(a), cy: 90 + d * Math.sin(a), r: 3 + z, fill: '#f8f8f8', stroke: '#b9c0cc' })); } } tx(G, x, 186, n, 'sm'); }); ctx.cap(z > 0 ? 'Die Tinte bleibt gleichmäßig blau: Einzelne Moleküle sind selbst bei 10 000-facher Vergrößerung unsichtbar.' : ''); };
          slider(ctx, { label: 'Vergrößerung', min: 0, max: 3, step: 1, value: 0, fmt: v => ['ohne', '100-fach', '1000-fach', '10 000-fach'][v], on: set }); set(0); return s;
        },
        ui: Task.classify({ cats: ['Farbstoff, gelöst', 'Pigment, ungelöst'],
          items: [{ t: 'Tinte im Füller', a: 0 }, { t: 'Lebensmittelfarbe im Sirup', a: 0 }, { t: 'Titandioxid in weißer Wandfarbe', a: 1 }, { t: 'Eisenoxid im roten Ziegel', a: 1 }, { t: 'Ruß in schwarzer Druckfarbe', a: 1 }],
          ok: 'Pigmente sind meist anorganisch und sehr lichtbeständig. Farbstoffe sind meist organische Moleküle mit konjugierten Systemen.' })
      },
      {
        id: 'fdw', pts: 2, erst: 1,
        q: 'Waschmittel enthalten optische Aufheller. Sie nehmen unsichtbares UV-Licht auf und geben blaues Licht ab. Warum wirkt die Wäsche dadurch weißer?',
        how: 'Schalte das UV-Licht ein.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Zwei weiße Stoffstücke unter Licht mit UV-Anteil'), G = sv('g', {}); s.append(G); let uv = false;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 50, y: 40, width: 140, height: 110, rx: 8, fill: '#f2ecd6' }), sv('rect', { x: 230, y: 40, width: 140, height: 110, rx: 8, fill: uv ? '#f4f6ff' : '#f2ecd6' })); if (uv) G.append(sv('rect', { x: 230, y: 40, width: 140, height: 110, rx: 8, fill: '#7f9fff', opacity: 0.18 }));
            tx(G, 120, 176, 'ohne Aufheller', 'sm'); tx(G, 300, 176, 'mit Aufheller', 'sm'); };
          sbtn(ctx, 'Tageslicht mit UV', b => { uv = !uv; b.textContent = uv ? 'Licht ohne UV' : 'Tageslicht mit UV'; draw(); ctx.cap(uv ? 'Rechts kommt zusätzliches Blau aus dem Stoff.' : 'Beide Stücke haben einen leichten Gelbstich.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das zusätzliche Blau gleicht den Gelbstich aus.', ok: 1 }, { t: 'Der Aufheller entfernt auch noch den restlichen Schmutz.', fb: 'Er wäscht nicht, er verändert das zurückkommende Licht.' }, { t: 'Er bleicht die Fasern.', fb: 'Er zerstört nichts. Er fügt Licht hinzu.' }],
          ok: 'Gelb und Blau ergänzen sich zu Weiß. Den Vorgang, bei dem ein Stoff Licht aufnimmt und Licht größerer Wellenlänge abgibt, nennt man Fluoreszenz.' })
      },
    ]
  },
  /* ================= Lernbereich 3: Säure-Base-Gleichgewichte ================= */
  {
    block: 2, title: 'Säuren und Basen nach Brønsted', sub: 'C13 3',
    steps: [
      /*@ein*/
      {
        id: 'bs0e1', pts: 1, ein: 1, erst: 3,
        q: 'Konzentrierte Salzsäure gibt das Gas HCl ab, Ammoniaklösung das Gas NH₃. Stehen beide Flaschen offen nebeneinander, bildet sich weißer Rauch. Was ist geschehen?',
        how: 'Öffne erst jede Flasche allein, dann beide.',
        scene: ctx => VERGL(ctx, 'Drei Paare aus Salzsäure- und Ammoniakflasche im Abzug: nur die Salzsäure offen, nur das Ammoniak offen, beide offen', 200, 240, 'Beobachtung', [['nur Salzsäure offen', 'Nur Salzsäure öffnen', 'kaum etwas zu sehen'], ['nur Ammoniak offen', 'Nur Ammoniak öffnen', 'nichts zu sehen'], ['beide offen', 'Beide öffnen', 'dichter weißer Rauch']], (i, f) => { const x = 12 + i * 170, r = RND(4), auf = [i !== 1, i !== 0]; let g = '';
            [0, 1].forEach(k => { const c = x + 38 + k * 76, o = f && auf[k]; g += `<path d="M${c - 26} 394V326Q${c - 26} 310 ${c - 9} 304V288H${c + 9}V304Q${c + 26} 310 ${c + 26} 326V394Z" fill="#cfe3ff" fill-opacity=".22" stroke="#d6e6ff" stroke-opacity=".85"/><path d="M${c - 25} 346H${c + 25}V393H${c - 25}Z" fill="#a8c8ff" opacity=".35"/><rect x="${c - 11}" y="276" width="22" height="13" rx="3" fill="${k ? '#3a6fd8' : '#c8503a'}" transform="${o ? `translate(${k ? 24 : -24} 105)` : ''}"/><text x="${c}" y="376" font-size="13" fill="#eef2fb" text-anchor="middle">${k ? 'NH₃' : 'HCl'}</text>`; });
            if (i === 2) for (let k = 0; k < 80 * f; k++) g += `<circle cx="${(x + 40 + r() * 74).toFixed(1)}" cy="${(272 - r() * 54).toFixed(1)}" r="${(3 + r() * 5).toFixed(1)}" fill="#f6f6f6" opacity=".5"/>`;
            return g + `<text x="${x + 76}" y="426" font-size="13" fill="#dfe6f5" text-anchor="middle">${['nur HCl offen', 'nur NH₃ offen', 'beide offen'][i]}</text>`; }),
        ui: Task.mc({ opts: [{ t: 'HCl und NH₃ reagieren zu festem Ammoniumchlorid.', ok: 1 }, { t: 'Die Säure verdampft und kondensiert dann als Wasser.', fb: 'Der Rauch ist ein Feststoff, kein Wasserdampf.' }, { t: 'Nichts Chemisches, das ist nur Nebel.', fb: 'Der Rauch bleibt als weißer Belag auf den Flaschen zurück.' }],
          ok: 'HCl + NH₃ → NH₄Cl. Auch ohne Wasser findet eine Säure-Base-Reaktion statt: Ein Proton H⁺ wechselt den Partner.' })
      },
      /*@/ein*/
      {
        id: 'bsd', pts: 2, erst: 2,
        q: 'Nach Brønsted ist eine Säure ein Teilchen, das ein Proton abgibt, eine Base eines, das ein Proton aufnimmt. Ordne zu.',
        how: 'Lass das Proton wandern.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Protonenübergang in zwei Reaktionen'), G = sv('g', {}); s.append(G); let st = [0, 0];
          const draw = () => { G.innerHTML = ''; [['HCl + H₂O', 'Cl⁻ + H₃O⁺', 60], ['NH₃ + H₂O', 'NH₄⁺ + OH⁻', 140]].forEach(([a, b, y], i) => { tx(G, 120, y, st[i] ? b : a, 'big'); if (st[i]) tx(G, 300, y, '← H⁺ gewechselt', 'y sm', 'start'); }); };
          ['Reaktion 1', 'Reaktion 2'].forEach((n, i) => sbtn(ctx, n, () => { st[i] ^= 1; draw(); })); draw(); return s;
        },
        ui: Task.classify({ cats: ['Säure', 'Base'],
          items: [{ t: 'HCl in HCl + H₂O', a: 0 }, { t: 'H₂O in HCl + H₂O', a: 1 }, { t: 'NH₃ in NH₃ + H₂O', a: 1 }, { t: 'H₂O in NH₃ + H₂O', a: 0 }],
          ok: 'Wasser ist einmal Base, einmal Säure, je nach Partner. Solche Teilchen heißen Ampholyte.' })
      },
      {
        id: 'bsk', pts: 2, erst: 2,
        q: 'Gibt eine Säure ihr Proton ab, entsteht ihre korrespondierende Base. Ordne die Paare zu.',
        how: 'Nimm ein Proton weg.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Säure links, nach Abgabe eines Protons die Base rechts'), G = sv('g', {}); s.append(G); const P = [['H₃O⁺', 'H₂O'], ['NH₄⁺', 'NH₃'], ['H₂O', 'OH⁻']]; let i = 0, ab = false;
          const draw = () => { G.innerHTML = ''; tx(G, 110, 80, P[i][0], 'big'); if (ab) { tx(G, 210, 80, '− H⁺ →', 'y sm'); tx(G, 310, 80, P[i][1], 'big'); } tx(G, 210, 140, 'Beispiel ' + (i + 1) + ' von 3', 'dim sm'); };
          sbtn(ctx, 'Proton abgeben', b => { ab = !ab; b.textContent = ab ? 'Zurück' : 'Proton abgeben'; draw(); }); sbtn(ctx, 'Nächstes Beispiel', () => { i = (i + 1) % 3; draw(); }); draw(); return s;
        },
        ui: Task.match({ pairs: [['HCl', 'Cl⁻'], ['CH₃COOH', 'CH₃COO⁻'], ['NH₄⁺', 'NH₃'], ['H₂O', 'OH⁻']],
          ok: 'Säure und korrespondierende Base unterscheiden sich um genau ein Proton. Jede Säure-Base-Reaktion enthält zwei solche Paare.' })
      },
      {
        id: 'bsa', pts: 2, erst: 2,
        q: 'Das Hydrogencarbonat-Ion HCO₃⁻ aus Natron reagiert mit Salzsäure und auch mit Natronlauge. Welche Rolle spielt es jeweils?',
        how: 'Gib Natron zu Säure und zu Lauge.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Hydrogencarbonat reagiert mit Säure und mit Lauge'), G = sv('g', {}); s.append(G);
          const set = k => { G.innerHTML = ''; tx(G, 210, 50, ['HCO₃⁻', 'HCO₃⁻ + H₃O⁺ → H₂CO₃ + H₂O', 'HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O'][k], 'big'); tx(G, 210, 110, ['', 'mit Säure: Es sprudelt CO₂.', 'mit Lauge: Es entsteht Carbonat.'][k], 'dim sm'); };
          sbtn(ctx, 'Mit Salzsäure', () => set(1)); sbtn(ctx, 'Mit Natronlauge', () => set(2)); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Mit Salzsäure ist es Base, mit Natronlauge Säure.', ok: 1 }, { t: 'Es ist in beiden Fällen die Säure.', fb: 'Mit Salzsäure nimmt es ein Proton auf.' }, { t: 'Es ist beide Male die Base, weil es ein Anion ist.', fb: 'Mit Natronlauge gibt es ein Proton ab.' }],
          ok: 'Teilchen, die Protonen abgeben und aufnehmen können, heißen Ampholyte: Wasser, Hydrogencarbonat, Hydrogensulfat. Darum hilft Natron gegen zu viel Magensäure.' })
      },
      {
        id: 'bsn', pts: 2, erst: 1,
        q: 'Salzsäure und Natronlauge neutralisieren sich. Ergänze die Gleichung der Teilchen, die dabei eigentlich reagieren.',
        how: 'Mische die beiden Lösungen im Teilchenbild.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Teilchenbild: Oxonium- und Hydroxid-Ionen reagieren zu Wasser, Natrium- und Chlorid-Ionen bleiben'), G = sv('g', {}); s.append(G); let m = false; const P = Array.from({ length: 16 }, (_, i) => [60 + (i % 4) * 100 + (Math.floor(i / 4) % 2) * 30, 36 + Math.floor(i / 4) * 40, ['H₃O⁺', 'Cl⁻', 'Na⁺', 'OH⁻'][(i + Math.floor(i / 4)) % 4]]);
          const draw = () => { G.innerHTML = ''; P.forEach(([x, y, k], i) => { const t = m && (k === 'H₃O⁺' || k === 'OH⁻') ? 'H₂O' : k; tx(G, x, y, t, t === 'H₂O' ? 'b sm' : k === 'Na⁺' || k === 'Cl⁻' ? 'dim sm' : 'y sm'); }); };
          sbtn(ctx, 'Mischen', b => { m = !m; b.textContent = m ? 'Getrennt' : 'Mischen'; draw(); ctx.cap(m ? 'Na⁺ und Cl⁻ bleiben unverändert in der Lösung.' : ''); }); draw(); return s;
        },
        ui: Task.slots({ html: 'H₃O⁺ + [[0]] → [[1]]', chips: [C('OH⁻', 'OH⁻'), C('2 H₂O', '2 H₂O'), C('Na⁺', 'Na⁺'), C('NaCl', 'NaCl')], want: ['OH⁻', '2 H₂O'],
          ok: 'Neutralisation: H₃O⁺ + OH⁻ → 2 H₂O. Natrium- und Chlorid-Ionen sind nur Zuschauer.' })
      },
      {
        id: 'bsp', pts: 2, erst: 3,
        q: 'Der pH-Wert ist der negative Zehnerlogarithmus der Oxonium-Konzentration: pH = −lg c(H₃O⁺). Welchen pH-Wert hat eine Lösung mit c(H₃O⁺) = 0,01 mol/L?',
        how: 'Vergleiche Konzentration und pH-Wert.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'pH-Skala mit den zugehörigen Oxonium-Konzentrationen'), X = p => 30 + p * 26;
          const DZ = p => p === 0 ? '1' : '0,' + '0'.repeat(p - 1) + '1'; /* Tipp: Konzentration als Dezimalzahl; pH 2 bleibt verdeckt */
          for (let p = 0; p <= 14; p++) { const r = sv('rect', { x: X(p) - 12, y: 50, width: 24, height: 30, fill: XMIX(XMIX('#e8243b', '#5fd17a', Math.min(1, p / 7)), '#3a40c0', Math.max(0, (p - 7) / 7)) }); s.append(r); tx(s, X(p), 100, p, 'sm'); tap(r, () => ctx.cap(p === 2 ? 'pH 2: Rechne selbst.' : `pH ${p}: c(H₃O⁺) = 10<sup>${p ? '−' + p : 0}</sup> mol/L = ${DZ(p)} mol/L`), 'pH ' + p); }
          tx(s, 30, 34, 'pH', 'dim sm', 'start'); [[1, '0,1'], [3, '0,001'], [7, '0,000 000 1']].forEach(([p, c]) => tx(s, X(p), 128, c, 'dim sm')); tx(s, 210, 156, 'c(H₃O⁺) in mol/L', 'dim sm'); return s;
        },
        ui: Task.num({ sym: 'pH', v: 2, tol: 0, nopm: true, diag: v => v === 0.01 ? 'Gesucht ist der pH-Wert, nicht die Konzentration.' : v === -2 ? 'Der pH ist der negative Logarithmus.' : null,
          ok: `${Z('0,01 = 10⁻²')}, also pH = 2. Jede pH-Stufe bedeutet den Faktor 10 in der Konzentration.` })
      },
      {
        id: 'bsv', pts: 2, erst: { max: 1 },
        q: 'Salzsäure mit pH 1 wird im Verhältnis 1 : 1000 mit Wasser verdünnt. Welchen pH-Wert hat sie danach?',
        how: 'Verdünne in Zehnerschritten.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Verdünnungsreihe in Bechergläsern'), G = sv('g', {}); s.append(G);
          const set = k => { G.innerHTML = ''; for (let i = 0; i <= k; i++) { const x = 60 + i * 100; G.append(sv('path', { d: `M${x - 30} 60V160H${x + 30}V60`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }), sv('rect', { x: x - 28, y: 90, width: 56, height: 68, fill: XMIX('#e8243b', '#e8eef8', i / 3), opacity: 0.5 })); tx(G, x, 184, i ? `1 : ${Math.pow(10, i).toLocaleString('de-DE')}` : 'Start', 'sm'); } ctx.cap(k === 1 ? '1 : 10 verdünnt: pH 2.' : ''); };
          slider(ctx, { label: 'Verdünnen', min: 0, max: 3, step: 1, value: 0, fmt: v => v ? `${v}-mal 1 : 10` : 'gar nicht', on: set }); set(0); return s;
        },
        ui: Task.num({ sym: 'pH', v: 4, tol: 0, nopm: true, diag: v => v === 1000 || v === 1001 ? 'Jede Verzehnfachung des Volumens erhöht den pH um 1.' : v === 3 ? 'Es sind drei Zehnerschritte, ausgehend von pH 1.' : null,
          ok: 'c(H₃O⁺) sinkt von 10⁻¹ auf 10⁻⁴ mol/L: pH 4. Verdünnen nähert eine Säure dem pH 7, überschreitet ihn aber nie.' })
      },
    ]
  },
  {
    block: 2, title: 'Säurestärke und pH-Wert', sub: 'C13 3',
    steps: [
      /*@ein*/
      { id: 'sb1e1', pts: 1, ein: 1, erst: 1, vor: { q: 'Salzsäure und Essigsäure, beide 0,1 mol/L: Haben sie denselben pH-Wert?', o: ['ja', 'nein, die Salzsäure ist saurer', 'nein, die Essigsäure ist saurer'] },
        q: 'Salzsäure und Essigsäure haben dieselbe Konzentration: 0,1 mol/L. Welche Lösung hat den kleineren pH-Wert?',
        how: 'Miss den pH-Wert beider Lösungen.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Bechergläser mit Salzsäure und Essigsäure, je mit pH-Elektrode und Messgerät', 120, 320), G = xg(s, ''); let on = false;
          const draw = () => { G.innerHTML = [[110, 'Salzsäure', '1,0'], [370, 'Essigsäure', '2,9']].map(([x, n, p]) => XBECHER(x - 60, 270, 120, 124, 0.6, '#cfe3ff', 0.35) + `<rect x="${x - 4}" y="180" width="8" height="190" rx="3" fill="#c8ccd6"/><circle cx="${x}" cy="372" r="7" fill="url(#x-gl)" stroke="#d6e6ff"/>` + XLCD(x - 50, 130, 100, on ? p : '–', 'pH', 'pH-METER') + `<text x="${x}" y="420" font-size="13" fill="#dfe6f5" text-anchor="middle">${n}, 0,1 mol/L</text>`).join(''); };
          sbtn(ctx, 'pH messen', b => { on = !on; b.textContent = on ? 'Anzeige aus' : 'pH messen'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Salzsäure', ok: 1 }, { t: 'Die Essigsäure', fb: 'Vergleiche die Anzeigen: 1,0 und 2,9.' }, { t: 'Beide gleich, die Konzentration ist ja gleich', fb: 'Gleiche Konzentration heißt nicht gleich viele Oxonium-Ionen.' }],
          ok: 'Chlorwasserstoff gibt praktisch alle Protonen ab: eine starke Säure. Essigsäure nur ein kleiner Teil ihrer Moleküle: eine schwache Säure. Sie steht im Gleichgewicht.' })
      },
      /*@/ein*/
      {
        id: 'sb1', pts: 2, erst: { max: 1 },
        q: 'Auch reines Wasser enthält Ionen: 2 H₂O ⇌ H₃O⁺ + OH⁻ (Autoprotolyse). Bei 25 °C gilt c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ mol²/L². Mit pOH = −lg c(OH⁻), analog zum pH-Wert, folgt daraus pH + pOH = 14. Welchen pOH-Wert hat eine Lösung mit pH = 3?',
        how: 'Verändere den pH-Wert und vergleiche die Ionen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Konzentrationen von Oxonium- und Hydroxid-Ionen bei verschiedenen pH-Werten'), G = sv('g', {}); s.append(G);
          const set = p => { G.innerHTML = ''; const a = 14 - p; [[120, p, 'H₃O⁺', '#ff8a80'], [300, a, 'OH⁻', '#7fb0ff']].forEach(([x, e, n, c]) => { const h = (14 - e) * 11; G.append(sv('rect', { x: x - 40, y: 180 - h, width: 80, height: h, fill: c, opacity: 0.7 })); tx(G, x, 200, `c(${n})`, 'sm'); tx(G, x, 172 - h, '', 'sm').innerHTML = `10<tspan dy="-6" font-size="70%">${e ? '−' + e : '0'}</tspan><tspan dy="6"> mol/L</tspan>`; });
            tx(G, 210, 30, `pH = ${p}, pOH = ${a}`, 'y'); };
          slider(ctx, { label: 'pH', min: 0, max: 14, step: 1, value: 7, on: set }); set(7); return s;
        },
        ui: Task.num({ sym: 'pOH', v: 11, tol: 0, nopm: true, diag: v => v === 3 ? 'pH und pOH ergeben zusammen 14.' : null,
          ok: 'pOH = 14 − 3 = 11. In saurer Lösung gibt es also auch Hydroxid-Ionen, nur sehr wenige: 10⁻¹¹ mol/L.' })
      },
      {
        id: 'sbm', pts: 2, erst: { max: 1 },
        q: 'Welchen pH-Wert hat Natronlauge mit c(OH⁻) = 0,01 mol/L?' + HW('pOH = −lg c(OH⁻) und pH + pOH = 14'),
        how: 'Lies auf beiden Skalen ab.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'pH- und pOH-Skala gegenläufig'), X = p => 56 + p * 25, G = sv('g', {}); s.append(G);
          for (let p = 0; p <= 14; p++) { tx(s, X(p), 60, p, 'sm'); tx(s, X(p), 120, 14 - p, 'dim sm'); } tx(s, 40, 60, 'pH', 'y sm', 'end'); tx(s, 40, 120, 'pOH', 'dim sm', 'end');
          const set = p => { G.innerHTML = ''; G.append(sv('rect', { x: X(p) - 12, y: 40, width: 24, height: 90, rx: 6, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2 })); };
          slider(ctx, { label: 'Markierung', min: 0, max: 14, step: 1, value: 7, on: set }); set(7); return s;
        },
        ui: Task.num({ sym: 'pH', v: 12, tol: 0, nopm: true, diag: v => v === 2 ? 'Das ist der pOH-Wert. Rechne mit pH + pOH = 14 um.' : null,
          ok: 'pOH = 2, also pH = 14 − 2 = 12.' })
      },
      {
        id: 'sbg', pts: 2, erst: 1,
        q: 'In Essigsäure mit 0,1 mol/L beträgt c(H₃O⁺) nur etwa 0,0013 mol/L. Welcher Anteil der Essigsäure-Moleküle hat sein Proton abgegeben?',
        how: 'Vergleiche 100 Säureteilchen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Je 100 Teilchen Salzsäure und Essigsäure im Teilchenbild'), G = sv('g', {}); s.append(G);
          const draw = k => { G.innerHTML = ''; for (let i = 0; i < 100; i++) { const x = 20 + (i % 10) * 18, y = 30 + Math.floor(i / 10) * 17; [[0, 100], [210, 1]].forEach(([dx, n]) => G.append(sv('circle', { cx: x + dx, cy: y, r: 6, fill: k && i < n ? '#ff8a80' : '#7fb0ff' }))); } tx(G, 105, 208, 'Salzsäure', 'sm'); tx(G, 315, 208, 'Essigsäure', 'sm'); };
          draw(0); sbtn(ctx, 'In Wasser geben', b => { const k = b.textContent === 'In Wasser geben'; draw(k); b.textContent = k ? 'Zurück' : 'In Wasser geben'; ctx.cap(k ? 'Rot: Proton abgegeben, blau: Molekül unverändert.' : ''); }); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Etwa 1 %', ok: 1 }, { t: 'Etwa 13 %', fb: 'Teile 0,0013 durch 0,1.' }, { t: 'Alle', fb: 'Das gilt für Salzsäure, eine starke Säure.' }],
          ok: `${Z(`${FR('0,0013', '0,1')} ≈ 0,013`)}, also gut 1 %. Die übrigen Moleküle bleiben unverändert. Darum ist der pH der Essigsäure viel höher als der einer gleich konzentrierten Salzsäure.` })
      },
      {
        id: 'sb2', pts: 2, erst: 4,
        q: `Für HA + H₂O ⇌ H₃O⁺ + A⁻ gilt ${Z(`<i>K</i><sub>S</sub> = ${FR('c(H₃O⁺) · c(A⁻)', 'c(HA)')}`)} und pK<sub>S</sub> = −lg K<sub>S</sub>. Je kleiner der pK<sub>S</sub>-Wert, desto stärker die Säure. Ordne von der stärksten zur schwächsten.`,
        how: 'Tippe auf die Säulen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Anteil der Moleküle, die bei 0,1 mol/L ein Proton abgeben'), D = [['Salzsäure', -6, 100], ['Ameisensäure', 3.75, 4.2], ['Essigsäure', 4.75, 1.3], ['Ammonium-Ion', 9.25, 0.01]];
          s.append(sv('path', { d: 'M40 20V180H400', stroke: '#9fb0d8', fill: 'none' })); tx(s, 44, 16, 'Anteil, der ein Proton abgibt (0,1 mol/L), logarithmisch', 'dim sm', 'start');
          /* logarithmische Achse von 0,01 % bis 100 % */
          [['0,01 %', -2], ['0,1 %', -1], ['1 %', 0], ['10 %', 1], ['100 %', 2]].forEach(([t, e]) => { const y = 176 - (e + 2) / 4 * 150; s.append(sv('path', { d: `M36 ${y}H400`, stroke: '#2a3560', 'stroke-width': 0.8 })); tx(s, 34, y + 4, t, 'dim sm', 'end').style.fontSize = '10px'; });
          D.forEach(([n, pk, a], i) => { const x = 100 + i * 84, h = Math.max(4, (Math.log10(a) + 2) / 4 * 150 + 4), r = sv('rect', { x: x - 26, y: 180 - h, width: 52, height: h, fill: '#ff8a80', opacity: 0.7 }); s.append(r); tx(s, x, 198, n, 'sm'); const z = sv('rect', { x: x - 40, y: 20, width: 80, height: 168, fill: 'transparent' }); s.append(z); tap(z, () => ctx.cap(`${n}: pK<sub>S</sub> = ${MI(String(pk).replace('.', ','))}, etwa ${String(a).replace('.', ',')} % der Teilchen geben ein Proton ab.`), n); });
          return s;
        },
        ui: Task.slots({ keep: true, sym: false, html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]', chips: [C('Essigsäure, pKs 4,75', 'Essigsäure, pK<sub>S</sub> 4,75'), C('Ammonium-Ion, pKs 9,25', 'Ammonium-Ion, pK<sub>S</sub> 9,25'), C('Salzsäure, pKs −6', 'Salzsäure, pK<sub>S</sub> −6'), C('Ameisensäure, pKs 3,75', 'Ameisensäure, pK<sub>S</sub> 3,75')],
          want: ['Salzsäure, pKs −6', 'Ameisensäure, pKs 3,75', 'Essigsäure, pKs 4,75', 'Ammonium-Ion, pKs 9,25'],
          ok: 'Je größer K<sub>S</sub>, desto weiter liegt das Gleichgewicht bei den Ionen. Für Basen gilt entsprechend pK<sub>B</sub>; für ein Säure-Base-Paar ist pK<sub>S</sub> + pK<sub>B</sub> = 14.' })
      },
      {
        id: 'sbk', pts: 2, erst: { max: 1 },
        q: 'Für ein korrespondierendes Säure-Base-Paar gilt pK<sub>S</sub> + pK<sub>B</sub> = 14. Das Ammonium-Ion hat pK<sub>S</sub> = 9,25. Wie groß ist pK<sub>B</sub> von Ammoniak?',
        how: 'Verschiebe die Säure auf der Skala.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei gegenläufige Skalen für pKs und pKb'), X = p => 30 + p * 26, G = sv('g', {}); s.append(G);
          for (let p = 0; p <= 14; p += 2) { tx(s, X(p), 50, p, 'sm'); tx(s, X(p), 110, 14 - p, 'dim sm'); } tx(s, 210, 24, '', 'y sm').innerHTML = 'pK<tspan baseline-shift="sub" font-size="75%">S</tspan> der Säure'; tx(s, 210, 140, '', 'dim sm').innerHTML = 'pK<tspan baseline-shift="sub" font-size="75%">B</tspan> der korrespondierenden Base';
          const set = p => { G.innerHTML = ''; G.append(sv('line', { x1: X(p), y1: 60, x2: X(p), y2: 96, stroke: '#ffc52e', 'stroke-width': 2.4 })); ctx.cap(p === 9.25 ? '' : `pK<sub>S</sub> = ${String(p).replace('.', ',')}: pK<sub>B</sub> = ${String(14 - p).replace('.', ',')}`); };
          slider(ctx, { label: 'pK<sub>S</sub>', min: 1.25, max: 13.25, step: 2, value: 3.25, fmt: v => String(v).replace('.', ','), on: set }); set(3.25); return s;
        },
        ui: Task.num({ sym: 'pK<sub>B</sub>', v: 4.75, tol: 0.01, nopm: true, diag: v => Math.abs(v - 9.25) < 0.01 ? 'Das ist pK<sub>S</sub> des Ammonium-Ions.' : null,
          ok: 'pK<sub>B</sub> = 14 − 9,25 = 4,75. Je schwächer die Säure, desto stärker ihre korrespondierende Base.' })
      },
      {
        id: 'sbl', pts: 2, erst: 1,
        q: 'Salzsäure und Essigsäure gleicher Konzentration werden auf Leitfähigkeit geprüft. Die Lampe leuchtet bei Salzsäure hell, bei Essigsäure schwach. Warum?',
        how: 'Prüfe beide Lösungen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Zwei Bechergläser mit Elektroden, je einer Batterie und einer Lampe im Stromkreis'), G = sv('g', {}); s.append(G); let on = false;
          const draw = () => { G.innerHTML = ''; [[110, 'Salzsäure', 1], [310, 'Essigsäure', 0.18]].forEach(([x, n, h]) => { G.append(sv('path', { d: `M${x - 50} 90V180H${x + 50}V90`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }), sv('rect', { x: x - 48, y: 110, width: 96, height: 68, fill: '#cfe3ff', opacity: 0.3 }), sv('rect', { x: x - 22, y: 70, width: 6, height: 90, fill: '#2a2c32' }), sv('rect', { x: x + 16, y: 70, width: 6, height: 90, fill: '#2a2c32' }), sv('path', { d: `M${x - 19} 70V58H${x - 44}V49M${x - 44} 39V36H${x - 12}M${x + 19} 70V36H${x + 12}`, stroke: '#c8ccd6', fill: 'none', 'stroke-width': 2 }), sv('path', { d: `M${x - 56} 49H${x - 32}`, stroke: '#eef2fb', 'stroke-width': 2 }), sv('path', { d: `M${x - 50} 39H${x - 38}`, stroke: '#eef2fb', 'stroke-width': 5 }), sv('circle', { cx: x, cy: 36, r: 12, fill: on ? '#ffe680' : '#3a4256', opacity: on ? 0.25 + 0.75 * h : 1 })); tx(G, x, 196, n, 'sm'); }); };
          sbtn(ctx, 'Strom an', b => { on = !on; b.textContent = on ? 'Strom aus' : 'Strom an'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'In der Salzsäure liegen viel mehr Ionen vor.', ok: 1 }, { t: 'Essigsäure ist stärker verdünnt.', fb: 'Beide haben dieselbe Konzentration.' }, { t: 'Essigsäure-Ionen sind größer und leiten nicht.', fb: 'Acetat-Ionen leiten auch. Es sind nur viel weniger da.' }],
          ok: 'Starke Säuren geben fast alle ihr Proton an Wasser ab, schwache nur zu einem kleinen Teil. Die Leitfähigkeit zeigt, wie viele Ionen in der Lösung sind.' })
      },
      {
        id: 'sb3', pts: 2, erst: { max: 1 },
        q: 'Berechne den pH-Wert einer Essigsäure mit c₀ = 0,1 mol/L und pK<sub>S</sub> = 4,75.' + HW('Starke Säure: pH = −lg c₀. Schwache Säure, näherungsweise: pH = ½ · (pK<sub>S</sub> − lg c₀).'),
        how: 'Vergleiche starke und schwache Säure bei verschiedenen Konzentrationen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'pH-Werte einer starken und einer schwachen Säure bei einstellbarer Konzentration'), G = sv('g', {}); s.append(G);
          const set = k => { const c = Math.pow(10, -k); G.innerHTML = ''; [[110, 'starke Säure', k], [310, 'Essigsäure', 0.5 * (4.75 + k)]].forEach(([x, n, p]) => { G.append(sv('rect', { x: x - 70, y: 50, width: 140, height: 70, rx: 8, fill: '#1c2850', stroke: '#7fb0ff' })); tx(G, x, 76, n, 'dim sm'); tx(G, x, 104, x > 200 && k === 1 ? 'pH = ? (rechne selbst)' : `pH ${p.toFixed(2).replace('.', ',')}`, x > 200 && k === 1 ? 'y sm' : 'sm'); });
            tx(G, 210, 30, `c₀ = ${String(c).replace('.', ',')} mol/L, lg c₀ = ${MI(-k)}`, 'sm'); };
          slider(ctx, { label: 'Konzentration c₀', min: 1, max: 3, step: 1, value: 2, fmt: k => String(Math.pow(10, -k)).replace('.', ',') + ' mol/L', on: set }); set(2); return s;
        },
        ui: Task.num({ sym: 'pH', v: 2.875, tol: 0.03, nopm: true, diag: v => Math.abs(v - 1) < 0.01 ? 'Das wäre der Wert einer starken Säure.' : Math.abs(v - 5.75) < 0.01 ? 'Noch durch 2 teilen.' : Math.abs(v - 2.375) < 0.01 ? 'lg 0,1 = −1, also 4,75 − (−1).' : null,
          ok: `${Z('pH = ½ · (4,75 − (−1)) = ½ · 5,75 ≈ 2,9')}. Das passt zur Messung vom Anfang.` })
      },
      {
        id: 'sb4', pts: 2, erst: 1,
        q: 'Chloressigsäure (pK<sub>S</sub> = 2,9) ist viel stärker als Essigsäure (pK<sub>S</sub> = 4,75). Woran liegt das?',
        how: 'Vergleiche die beiden Anionen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Strukturformeln von Acetat und Chloracetat mit Elektronenverschiebung'), G = sv('g', {}); s.append(G); let on = false;
          const draw = () => { G.innerHTML = ''; [[60, 'H', 'Acetat-Ion'], [250, 'Cl', 'Chloracetat-Ion']].forEach(([x, X, n]) => { const A = [[x, 110, X, X === 'Cl' ? 'g' : 'sm'], [x + 40, 110, 'C'], [x + 80, 110, 'C'], [x + 110, 78, 'O', 'r'], [x + 110, 142, 'O', 'r'], [x + 40, 78, 'H'], [x + 40, 142, 'H']];
              strukt(G, A, [[0, 1], [1, 2], [2, 3, 2], [2, 4], [1, 5], [1, 6]]); lad(G, x + 110, 142, '−', -40, 15, 'r sm'); tx(G, x + 60, 196, n, 'sm');
              if (on) { if (X === 'Cl') G.append(sv('path', { d: `M${x + 30} 96L${x + 10} 96M${x + 16} 91l-6 5l6 5`, stroke: '#ffc52e', 'stroke-width': 2, fill: 'none' })); G.append(sv('ellipse', { cx: x + 100, cy: 110, rx: 22, ry: 40, fill: '#ff8a80', opacity: X === 'Cl' ? 0.2 : 0.35 })); } });
            ctx.cap(on ? 'Gelb: So verschieben sich die Elektronen. Was ändert das an der Ladung der O-Atome?' : 'Die Ladung der Carboxylatgruppe ist auf beide O-Atome verteilt (Mesomerie).'); };
          sbtn(ctx, 'Elektronenzug zeigen', b => { on = !on; b.textContent = on ? 'ausblenden' : 'Elektronenzug zeigen'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Cl-Atom zieht Elektronen an und stabilisiert so das Anion.', ok: 1 }, { t: 'Chloressigsäure hat zwei saure H-Atome, Essigsäure hat nur eines.', fb: 'Sie hat wie Essigsäure nur eine Carboxygruppe.' }, { t: 'Chlor gibt selbst Protonen ab.', fb: 'Das Cl-Atom ist fest an C gebunden und gibt nichts ab.' }],
          ok: 'Elektronenziehende Atome (Halogene, OH) stärken eine Säure. Alkylgruppen schieben Elektronen (+I-Effekt): Propansäure ist etwas schwächer als Essigsäure.' })
      },
      {
        id: 'sbs', pts: 2, erst: 1,
        q: 'Auch Salzlösungen können sauer oder basisch sein. Ordne zu.' + HW('Ammonium-Ionen sind eine schwache Säure, Acetat- und Carbonat-Ionen schwache Basen. Natrium- und Chlorid-Ionen reagieren nicht mit Wasser.'),
        how: 'Gib Universalindikator in die Lösungen.',
        scene: ctx => reihe(ctx, 'Vier Salzlösungen mit Universalindikator', [['NH₄Cl', ''], ['NaCl', ''], ['CH₃COONa', ''], ['Na₂CO₃', '']],
          [['Universalindikator', i => [['#f08a24', '#5fd17a', '#3aa0a0', '#3a60d0'][i], 0.8], 'Orange, grün, blaugrün, blau.']]),
        ui: Task.classify({ cats: ['sauer', 'neutral', 'basisch'],
          items: [{ t: 'Ammoniumchlorid-Lösung', a: 0 }, { t: 'Kochsalzlösung', a: 1 }, { t: 'Natriumacetat-Lösung', a: 2 }, { t: 'Sodalösung', a: 2 }],
          ok: 'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ macht die Lösung sauer. CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻ macht sie basisch. Darum löst Soda Fett.' })
      },
    ]
  },
  {
    block: 2, title: 'Titration und Puffer', sub: 'C13 3',
    steps: [
      /*@ein*/
      { id: 'ti0e1', pts: 1, ein: 1, erst: { n: 12, oft: 1 },
        q: 'Zu Essig mit einem Indikator tropft man Natronlauge bekannter Konzentration, bis die Farbe umschlägt. Was verrät die Zahl der Tropfen?',
        how: 'Tropfe Lauge zu.',
        scene: ctx => {
          const s = XBILD(ctx, 'Erlenmeyerkolben mit Essig und Phenolphthalein, darüber eine Tropfpipette mit Natronlauge', 120, 320), G = xg(s, ''); let n = 0;
          const draw = () => { G.innerHTML = XERLEN(260, 250, 140, 130, 0.35, n >= 12 ? '#e84a9a' : '#e8eef8', n >= 12 ? 0.6 : 0.3) + XPIPETTE(260, 230, '#cfe3ff') + `<text x="380" y="300" font-size="14" fill="#dfe6f5">${n} Tropfen</text>`; };
          sbtn(ctx, 'Ein Tropfen', () => { n = n >= 12 ? 0 : n + 1; draw(); ctx.cap(n >= 12 ? 'Umschlag nach 12 Tropfen: Die Lösung bleibt pink.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wie viel Säure im Essig war', ok: 1 }, { t: 'Wie warm der Essig ist', fb: 'Die Temperatur misst man mit dem Thermometer.' }, { t: 'Wie viel Wasser im Essig ist', fb: 'Die Lauge reagiert mit der Säure, nicht mit dem Wasser.' }],
          ok: 'Am Umschlag ist die Säure gerade verbraucht. Aus der zugegebenen Menge Lauge lässt sich die Säuremenge berechnen: das Prinzip der Titration.' })
      },
      /*@/ein*/
      {
        id: 'ti1', pts: 2, erst: { max: 1 },
        q: '10 mL Salzsäure (0,1 mol/L) werden mit Natronlauge (0,1 mol/L) titriert. Am Äquivalenzpunkt ist die Säure genau neutralisiert. Bei welchem Volumen Natronlauge liegt er?',
        how: 'Lass Natronlauge zulaufen.',
        scene: ctx => titr(ctx, phStark),
        ui: Task.num({ sym: '<i>V</i>', post: 'mL', v: 10, tol: 0.1, nopm: true, diag: v => v === 20 ? 'So viel ist gar nicht nötig: gleiche Konzentration, gleiche Stoffmenge.' : null,
          ok: `${Z('n(NaOH) = n(HCl) = 0,1 mol/L · 0,01 L = 1 mmol')}, das sind 10 mL. Am Äquivalenzpunkt springt der pH-Wert steil, bei starker Säure und starker Base liegt er bei 7.` })
      },
      {
        id: 'tic', pts: 2, erst: 1,
        q: '20 mL Essig verbrauchen bis zum Umschlag 16 mL Natronlauge mit 1 mol/L. Wie groß ist die Konzentration der Essigsäure?' + HW('Am Äquivalenzpunkt gilt n(Säure) = n(Lauge), mit n = c · V.'),
        how: 'Lies die Bürette ab.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Bürette mit Skala vor und nach der Titration'), G = sv('g', {}); s.append(G); let v = 0;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 190, y: 12, width: 24, height: 186, fill: 'none', stroke: '#d6e6ff' }), sv('rect', { x: 192, y: 20 + v * 7, width: 20, height: 178 - v * 7, fill: '#cfe3ff', opacity: 0.4 }), sv('path', { d: 'M196 198V206H208V198M202 206V218', stroke: '#d6e6ff', 'stroke-width': 2, fill: 'none' }), sv('rect', { x: 186, y: 200, width: 32, height: 6, rx: 2, fill: '#8a93a6' })); tx(G, 170, 205, 'Hahn', 'dim sm', 'end'); for (let m = 0; m <= 25; m += 5) { G.append(sv('path', { d: `M214 ${20 + m * 7}h10`, stroke: '#eef3ff' })); tx(G, 230, 24 + m * 7, m, 'dim sm', 'start'); } tx(G, 120, 110, 'Bürette, Skala in mL', 'dim sm'); };
          sbtn(ctx, 'Titrieren', b => { v = v ? 0 : 16; b.textContent = v ? 'Neu füllen' : 'Titrieren'; draw(); ctx.cap(v ? 'Umschlag bei 16 mL.' : 'Start bei 0 mL.'); }); draw(); return s;
        },
        ui: Task.num({ sym: '<i>c</i>', post: 'mol/L', v: 0.8, tol: 0.01, nopm: true, diag: v => Math.abs(v - 1.25) < 0.01 ? 'Säure: n = 0,016 mol. Teile durch 0,020 L, nicht umgekehrt.' : Math.abs(v - 16) < 0.1 ? 'Rechne mit Litern: 16 mL = 0,016 L.' : null,
          ok: `${Z(`n = 1 mol/L · 0,016 L = 0,016 mol`)}, ${Z(`c = ${FR('0,016 mol', '0,020 L')} = 0,8 mol/L`)}. Das entspricht rund 5 g Essigsäure in 100 mL: Speiseessig.` })
      },
      {
        id: 'ti2', pts: 2, erst: { max: 1 },
        q: 'Jetzt wird Essigsäure titriert. Am Halbtitrationspunkt ist genau die Hälfte der Säure in Acetat umgewandelt. Welchen pH-Wert zeigt die Kurve dort?',
        how: 'Lass Natronlauge zulaufen und lies den Wert ab.',
        scene: ctx => titr(ctx, phSchwach, { mark: (G, X, Y) => { G.append(sv('circle', { cx: X(5), cy: Y(4.75), r: 5, fill: 'none', stroke: '#5fd17a', 'stroke-width': 2 })); tx(G, X(5) + 8, Y(4.75) + 18, 'halbe Menge', 'g sm', 'start'); } }),
        ui: Task.num({ sym: 'pH', v: 4.75, tol: 0.1, nopm: true, diag: v => Math.abs(v - 7) < 0.1 ? 'pH 7 wird erst kurz vor dem Äquivalenzpunkt erreicht. Lies bei 5 mL ab.' : Math.abs(v - 8.7) < 0.2 ? 'Das ist der Äquivalenzpunkt bei 10 mL.' : null,
          ok: `Am Halbtitrationspunkt ist c(HA) = c(A⁻), also ${Z('pH = pK<sub>S</sub> = 4,75')}. So bestimmt man pK<sub>S</sub>-Werte.` })
      },
      {
        id: 'tiv', pts: 2, erst: { max: 1 },
        q: 'Bei der Titration von Salzsäure liegt der Äquivalenzpunkt bei pH 7, bei Essigsäure dagegen bei etwa pH 8,7. Warum?',
        how: 'Vergleiche die beiden Kurven am Äquivalenzpunkt.',
        scene: ctx => titr(ctx, phSchwach, { mark: (G, X, Y) => { const P = []; for (let v = 0; v <= 20; v += 0.2) P.push(`${X(v)},${Y(Math.min(14, Math.max(0, phStark(v))))}`); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#7fb0ff', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }), sv('circle', { cx: X(10), cy: Y(8.7), r: 5, fill: 'none', stroke: '#5fd17a', 'stroke-width': 2 })); } }),
        ui: Task.mc({ opts: [{ t: 'Am Äquivalenzpunkt liegt Acetat vor, eine schwache Base.', ok: 1 }, { t: 'Essigsäure ist stärker als Salzsäure.', fb: 'Umgekehrt: Sie ist viel schwächer.' }, { t: 'Man hat deutlich mehr Lauge zugegeben, als Säure vorhanden war.', fb: 'Am Äquivalenzpunkt ist genau so viel Lauge zugegeben wie Säure da war.' }],
          ok: 'Acetat-Ionen nehmen von Wasser Protonen auf: CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻. Darum ist die Lösung leicht basisch. Gestrichelt: die Kurve der Salzsäure.' })
      },
      {
        id: 'ti3', pts: 2, erst: { max: 1 },
        q: 'Ein Indikator soll im steilen Sprung um den Äquivalenzpunkt umschlagen. Welcher passt zur Titration von Essigsäure mit Natronlauge?',
        how: 'Blende die Umschlagsbereiche ein und titriere.',
        scene: ctx => titr(ctx, phSchwach, { ind: 1 }),
        ui: Task.mc({ opts: [{ t: 'Phenolphthalein, Umschlag zwischen pH 8,2 und 10', ok: 1 }, { t: 'Methylorange, Umschlag zwischen pH 3,1 und 4,4', fb: 'Methylorange schlägt schon am Anfang um, weit vor dem Äquivalenzpunkt.' }, { t: 'Bromthymolblau, Umschlag zwischen pH 6,0 und 7,6', fb: 'Hier liegt der Sprung höher als bei einer starken Säure.' }],
          ok: 'Der Umschlagsbereich muss im steilen Teil der Kurve liegen. Bei Salzsäure mit Natronlauge ist der Sprung so groß, dass auch Bromthymolblau passt.' })
      },
      {
        id: 'ti4', pts: 2, erst: 2,
        q: 'Ein Acetatpuffer enthält gleich viel Essigsäure und Acetat. Zu Wasser und zum Puffer kommt jeweils etwas Salzsäure. Warum ändert sich der pH-Wert des Puffers kaum?',
        how: 'Tropfe Salzsäure in beide Gläser.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Bechergläser mit Wasser und Acetatpuffer, je mit pH-Messgerät', 120, 320), G = xg(s, ''); let n = 0;
          const draw = () => { const pw = n ? -Math.log10(n * 0.001 / (0.1 + n * 0.001)) : 7, pp = 4.75 + Math.log10((0.01 - n * 0.001) / (0.01 + n * 0.001));
            G.innerHTML = [[110, 'Wasser', pw], [370, 'Acetatpuffer', pp]].map(([x, nm, p]) => XBECHER(x - 60, 270, 120, 124, 0.6, '#cfe3ff', 0.35) + `<rect x="${x - 4}" y="180" width="8" height="190" rx="3" fill="#c8ccd6"/>` + XLCD(x - 50, 130, 100, p.toFixed(2).replace('.', ','), 'pH', 'pH-METER') + `<text x="${x}" y="420" font-size="13" fill="#dfe6f5" text-anchor="middle">${nm}, 100 mL</text>`).join('')
              + `<text x="240" y="200" font-size="13" fill="#ffc52e" text-anchor="middle">${n} mL Salzsäure</text><text x="240" y="216" font-size="11" fill="#aeb8d0" text-anchor="middle">(1 mol/L) je Glas</text>`; };
          sbtn(ctx, '1 mL Salzsäure zutropfen', () => { if (n < 5) n++; draw(); ctx.cap(n >= 5 ? 'Weiter ginge es, aber die Pufferkapazität sinkt.' : ''); }); sbtn(ctx, 'Neu ansetzen', () => { n = 0; draw(); ctx.cap(''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Acetat-Ionen nehmen die zugegebenen Protonen auf und werden zu Essigsäure.', ok: 1 }, { t: 'Der Puffer enthält schon so viele Oxonium-Ionen, dass es auf ein paar mehr nicht ankommt.', fb: 'Bei pH 4,75 sind es nur etwa 0,00002 mol/L.' }, { t: 'Die Salzsäure verdunstet aus dem Puffer.', fb: 'Sie reagiert, sie verdunstet nicht.' }],
          ok: `Henderson-Hasselbalch: ${Z(`pH = pK<sub>S</sub> + lg ${FR('c(A⁻)', 'c(HA)')}`)}. Das Verhältnis ändert sich nur wenig, solange von beiden genug da ist (Pufferkapazität). Auch unser Blut ist gepuffert.` })
      },
      {
        id: 'tip', pts: 2, erst: { max: 1 },
        q: 'Für einen Puffer gilt: pH = pK<sub>S</sub> + lg(c(A⁻) geteilt durch c(HA)). Ein Acetatpuffer (pK<sub>S</sub> = 4,75) enthält zehnmal so viel Acetat wie Essigsäure. Welchen pH-Wert hat er?',
        how: 'Verändere das Verhältnis von Acetat zu Essigsäure.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Balken für Essigsäure und Acetat und der pH-Wert des Puffers'), G = sv('g', {}); s.append(G); const R = [0.1, 1, 10];
          const set = i => { G.innerHTML = ''; const r = R[i], a = r / (1 + r); G.append(sv('rect', { x: 60, y: 50, width: 300 * (1 - a), height: 40, fill: '#7fb0ff' }), sv('rect', { x: 60 + 300 * (1 - a), y: 50, width: 300 * a, height: 40, fill: '#ff8a80' })); tx(G, 60, 110, 'Essigsäure', 'b sm', 'start'); tx(G, 360, 110, 'Acetat', 'r sm', 'end');
            tx(G, 210, 160, i === 2 ? 'pH = ?' : `pH = ${(4.75 + Math.log10(r)).toFixed(2).replace('.', ',')}`, 'big'); };
          slider(ctx, { label: 'Acetat : Essigsäure', min: 0, max: 2, step: 1, value: 1, fmt: v => ['1 : 10', '1 : 1', '10 : 1'][v], on: set }); set(1); return s;
        },
        ui: Task.num({ sym: 'pH', v: 5.75, tol: 0.01, nopm: true, diag: v => Math.abs(v - 3.75) < 0.01 ? 'Mehr Acetat (Base) macht den Puffer basischer, der pH steigt.' : Math.abs(v - 14.75) < 0.01 ? 'lg 10 = 1, nicht 10.' : null,
          ok: `${Z('pH = 4,75 + lg 10 = 4,75 + 1 = 5,75')}. Über das Mischungsverhältnis stellt man den gewünschten pH-Wert ein.` })
      },
      {
        id: 'tiq', pts: 2, erst: { max: 1 },
        q: 'Zu einem Acetatpuffer gibt man immer mehr Salzsäure. Erst bleibt der pH fast gleich, dann fällt er plötzlich. Warum?',
        how: 'Gib Salzsäure zu.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'pH-Wert eines Puffers gegen die zugegebene Salzsäure'), X = v => 60 + v * 32, Y = p => 200 - p * 26, G = sv('g', {}); s.append(sv('path', { d: 'M60 20V200H400', stroke: '#9fb0d8', fill: 'none' })); tx(s, 64, 16, 'pH', 'dim sm', 'start'); tx(s, 400, 220, 'Salzsäure in mmol', 'dim sm', 'end'); [2, 4, 6].forEach(p => tx(s, 54, Y(p) + 4, p, 'dim sm', 'end')); s.append(G);
          /* exakt aus der Ladungsbilanz: 5 mmol Essigsäure + 5 mmol Natriumacetat in 100 mL, v mmol HCl; c(H₃O⁺) + c(Na⁺) = c(Ac⁻) + c(Cl⁻) */
          const pH = v => { const Ka = Math.pow(10, -4.75), cT = 0.1, na = 0.05, cl = v / 100; let lo = 0, hi = 14; for (let i = 0; i < 60; i++) { const p = (lo + hi) / 2, h = Math.pow(10, -p), f = h + na - cT * Ka / (Ka + h) - cl - 1e-14 / h; if (f > 0) lo = p; else hi = p; } return (lo + hi) / 2; };
          const set = V => { G.innerHTML = ''; const P = []; for (let v = 0; v <= V; v += 0.05) P.push(`${X(v)},${Y(pH(v))}`); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4 })); ctx.cap(`${V} mmol Salzsäure: pH ${pH(V).toFixed(1).replace('.', ',')}`); };
          slider(ctx, { label: 'Salzsäure', min: 0, max: 10, step: 1, value: 0, fmt: v => v + ' mmol', on: set }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Acetat ist aufgebraucht und fängt nichts mehr ab.', ok: 1 }, { t: 'Die Essigsäure ist während der Zugabe verdunstet.', fb: 'Sie bleibt in der Lösung.' }, { t: 'Die Salzsäure wird schwächer.', fb: 'Salzsäure bleibt eine starke Säure.' }],
          ok: 'Jeder Puffer hat eine Kapazität: So viel Säure, wie Base im Puffer steckt, kann er abfangen. Danach verhält er sich wie Wasser.' })
      },
      {
        id: 'tib', pts: 2, erst: 1,
        q: 'Im Blut puffert das Paar Kohlensäure/Hydrogencarbonat. Gelangt Milchsäure aus den Muskeln ins Blut, fängt Hydrogencarbonat die Oxonium-Ionen ab. Was geschieht mit dem entstehenden Kohlenstoffdioxid?',
        how: 'Lass die Muskeln arbeiten.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Blutgefäß zwischen Muskel und Lunge mit pH-Anzeige'), G = sv('g', {}); s.append(G); let a = 0;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 30, y: 80, width: 360, height: 50, rx: 25, fill: '#b02a3a', opacity: 0.6 })); tx(G, 60, 60, 'Muskel', 'sm'); tx(G, 360, 60, 'Lunge', 'sm'); tx(G, 210, 190, `pH des Blutes: ${(7.4 - 0.02 * a).toFixed(2).replace('.', ',')}`, 'y sm');
            for (let i = 0; i < a * 4; i++) { tx(G, 70 + (i * 37) % 280, 100 + (i % 2) * 18, i % 2 ? 'CO₂' : 'H⁺', 'sm'); } if (a) tx(G, 360, 170, 'CO₂ wird ausgeatmet', 'dim sm'); };
          sbtn(ctx, 'Muskeln arbeiten', b => { a = a ? 0 : 1; b.textContent = a ? 'Ruhe' : 'Muskeln arbeiten'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es wird über die Lunge ausgeatmet.', ok: 1 }, { t: 'Es bleibt im Blut und macht es saurer.', fb: 'Der Körper atmet es aus. Darum atmet man bei Anstrengung schneller.' }, { t: 'Es wird zu Sauerstoff umgebaut.', fb: 'Im Körper entsteht aus Kohlenstoffdioxid kein Sauerstoff.' }],
          ok: 'HCO₃⁻ + H₃O⁺ → H₂CO₃ + H₂O → CO₂ + 2 H₂O. Die Atmung entfernt das CO₂. Puffer und Lunge halten den pH zwischen 7,35 und 7,45.' })
      },
      {
        id: 'tim', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Seit Beginn der Industrialisierung ist der pH-Wert der Meeresoberfläche von etwa 8,2 auf 8,1 gesunken. Um wie viel Prozent ist c(H₃O⁺) gestiegen?' + HW('10 hoch 0,1 ≈ 1,26'),
        how: 'Vergleiche die Konzentrationen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Oxonium-Konzentration im Meer bei pH 8,2 und pH 8,1'), G = sv('g', {}); s.append(G);
          const set = p => { G.innerHTML = ''; G.append(sv('path', { d: 'M50 10V170H400', stroke: '#9fb0d8', fill: 'none' })); [[1, '1'], [2, '2']].forEach(([v, t]) => { const y = 170 - 70 * v; G.append(sv('path', { d: `M46 ${y}H400`, stroke: '#2a3560', 'stroke-dasharray': '3 4' })); tx(G, 42, y + 4, t, 'dim sm', 'end'); }); tx(G, 54, 14, 'c(H₃O⁺), bezogen auf pH 8,2', 'dim sm', 'start');
            [[8.2, 130], [p, 310]].forEach(([q, x]) => { const c = Math.pow(10, 8.2 - q); G.append(sv('rect', { x: x - 40, y: 170 - 70 * c, width: 80, height: 70 * c, fill: '#3a7fe0', opacity: 0.7 })); tx(G, x, 190, `pH ${String(q).replace('.', ',')}`, 'sm'); }); };
          slider(ctx, { label: 'pH heute', min: 7.9, max: 8.2, step: 0.1, value: 8.2, fmt: v => v.toFixed(1).replace('.', ','), on: set }); set(8.2); return s;
        },
        ui: Task.num({ sym: 'Zunahme', post: '%', v: 26, tol: 2, nopm: true, diag: v => Math.abs(v - 10) < 1 ? 'Der pH ist logarithmisch: 0,1 Stufen sind nicht 10 %.' : Math.abs(v - 126) < 2 ? 'Das ist der neue Wert in Prozent des alten. Gefragt ist die Zunahme.' : null,
          ok: 'Faktor 10 hoch 0,1 ≈ 1,26: rund 26 % mehr Oxonium-Ionen. Das Meer nimmt CO₂ aus der Luft auf. Muscheln und Korallen bauen ihre Kalkschalen dann schwerer auf.' })
      },
    ]
  },
  /* ================= Lernbereich 4: Makromoleküle ================= */
  {
    block: 3, title: 'Aminosäuren', sub: 'C13 4.1',
    steps: [
      /*@ein*/
      { id: 'am1e1', pts: 1, ein: 1, erst: { max: 1 },
        q: 'Eiklar ist klar und flüssig. In der heißen Pfanne wird es weiß und fest. Lässt sich das durch Abkühlen rückgängig machen?',
        how: 'Erhitze das Eiklar und kühle es wieder ab.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eiklar in einer Pfanne, darunter eine Herdplatte'), G = sv('g', {}); s.append(G); let T = 20, fest = 0;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 100, y: 150, width: 220, height: 14, rx: 4, fill: T > 25 ? '#d8502a' : '#3a3f4a' }), sv('path', { d: 'M90 140h240l-14 12H104Z', fill: '#5b6070' }), sv('path', { d: 'M330 144h70', stroke: '#5b6070', 'stroke-width': 8, 'stroke-linecap': 'round' }));
            G.append(sv('ellipse', { cx: 210, cy: 134, rx: 80, ry: 10, fill: XMIX('#e8eef8', '#ffffff', fest), opacity: (0.3 + 0.7 * fest).toFixed(2) }), sv('circle', { cx: 210, cy: 130, r: 16, fill: '#ffc52e' }));
            tx(G, 210, 40, `${Math.round(T)} °C`, 'y big'); tx(G, 210, 190, fest > 0.95 ? 'Eiklar: weiß und fest' : fest > 0 ? 'wird weiß' : 'Eiklar: klar', 'sm'); };
          slider(ctx, { label: 'Temperatur', min: 20, max: 100, step: 20, value: 20, fmt: v => v + ' °C', on: v => { T = v; if (v >= 60) fest = Math.max(fest, (v - 40) / 60 + 0.3 > 1 ? 1 : (v - 40) / 60 + 0.3); draw(); ctx.cap(fest && v < 40 ? 'Auch nach dem Abkühlen bleibt es weiß und fest.' : ''); } }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein, die Veränderung bleibt.', ok: 1 }, { t: 'Ja, beim Abkühlen wird es wieder klar.', fb: 'Kühle es ab: Es bleibt weiß.' }, { t: 'Ja, mit Wasser verdünnt.', fb: 'Auch Wasser löst geronnenes Eiweiß nicht wieder.' }],
          ok: 'Eiweiß besteht aus Proteinen, langen Ketten aus Aminosäuren mit einer festen räumlichen Faltung. Hitze zerstört diese Faltung: Das Protein denaturiert. Wie Proteine aufgebaut sind, zeigt dieser Lernpfad.' })
      },
      /*@/ein*/
      {
        id: 'am1', pts: 2, erst: 1,
        q: 'Glycin, H₂N–CH₂–COOH, ist die einfachste Aminosäure. In Wasser gibt die Carboxygruppe ein Proton an die Aminogruppe ab. Welches Teilchen entsteht?',
        how: 'Lass das Proton wandern.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Glycin-Molekül; ein Proton wandert von der Carboxygruppe zur Aminogruppe'), G = sv('g', {}); s.append(G); let z = false, unterwegs = false;
          /* das wandernde Proton ist gelb und wird nur einmal gezählt */
          const draw = () => { G.innerHTML = ''; const t = tx(G, 210, 88, '', 'sm'); t.style.fontSize = '18px'; t.innerHTML = unterwegs ? 'H₂N–CH₂–COO' : z ? 'H<tspan fill="#ffc52e">₃</tspan>N<tspan fill="#ffc52e">⁺</tspan>–CH₂–COO⁻' : 'H₂N–CH₂–COO<tspan fill="#ffc52e">H</tspan>';
            if (unterwegs) { G.append(sv('path', { d: z ? 'M290 70Q210 20 130 70' : 'M130 70Q210 20 290 70', fill: 'none', stroke: '#ffc52e', 'stroke-width': 2, 'stroke-dasharray': '5 4' })); spitze(G, z ? 130 : 290, 70, z ? Math.PI * 0.8 : Math.PI * 0.2, '#ffc52e'); }
            tx(G, 210, 140, z && !unterwegs ? 'Zwitter-Ion: insgesamt ungeladen' : 'Glycin-Molekül', 'y sm'); };
          sbtn(ctx, 'Proton wandern lassen', b => { z = !z; unterwegs = true; draw(); b.textContent = z ? 'Proton zurück' : 'Proton wandern lassen'; ctx.later(() => { unterwegs = false; draw(); }, REDUCED ? 0 : 1200); }); draw(); return s;
        },
        ui: Task.slots({ html: '[[0]]–CH₂–[[1]]', chips: [C('H₃N⁺', 'H₃N⁺'), C('H₂N', 'H₂N'), C('COO⁻', 'COO⁻'), C('COOH', 'COOH')], want: ['H₃N⁺', 'COO⁻'],
          ok: 'Aminosäuren liegen als Zwitter-Ionen vor. Sie können Protonen abgeben und aufnehmen: Sie sind Ampholyte.' })
      },
      {
        id: 'am2', pts: 2, erst: { max: 1 },
        q: 'Bei der Elektrophorese wandern geladene Teilchen im elektrischen Feld. In stark saurer Lösung (pH 1) nimmt Glycin ein Proton auf und wird zum Kation. Wohin wandert es?',
        how: 'Stelle den pH-Wert ein und schalte die Spannung ein.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Elektrophorese: Gelstreifen zwischen Minuspol und Pluspol, darauf eine Probe Glycin'), G = sv('g', {}); s.append(G); let p = 1, x = 210, on = false;
          const Q = { 1: ['H₃N⁺–CH₂–COOH', 1], 6: ['H₃N⁺–CH₂–COO⁻', 0], 12: ['H₂N–CH₂–COO⁻', -1] };
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 50, y: 80, width: 320, height: 40, rx: 4, fill: '#c8d8ff', opacity: 0.25, stroke: '#d4dcf0' }), sv('rect', { x: 30, y: 70, width: 18, height: 60, fill: '#2f6fd6' }), sv('rect', { x: 372, y: 70, width: 18, height: 60, fill: '#e0463b' }));
            tx(G, 39, 60, '−', 'b big'); tx(G, 381, 60, '+', 'r big'); G.append(sv('rect', { x: x - 6, y: 84, width: 12, height: 32, rx: 3, fill: '#ffc52e' })); G.append(sv('line', { x1: 210, y1: 122, x2: 210, y2: 132, stroke: '#9fb0d8' })); tx(G, 210, 146, 'Start', 'dim sm');
            tx(G, 210, 180, `pH ${p}: ${Q[p][0]}`, 'sm'); };
          ctx.add({ tick(dt) { if (!on) return; const q = Q[p][1]; if (q && x > 70 && x < 350) { x -= q * dt * 40; draw(); } } });
          slider(ctx, { label: 'pH-Wert', min: 0, max: 2, step: 1, value: 0, fmt: k => [1, 6, 12][k], on: k => { p = [1, 6, 12][k]; x = 210; on = false; draw(); ctx.cap(''); } });
          sbtn(ctx, 'Spannung an', () => { x = 210; on = true; ctx.cap(Q[p][1] > 0 ? 'Das Kation wandert zum Minuspol.' : Q[p][1] < 0 ? 'Das Anion wandert zum Pluspol.' : 'Als Zwitter-Ion ist Glycin insgesamt ungeladen und bleibt am Start. Diesen pH-Wert nennt man isoelektrischen Punkt.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zum Minuspol', ok: 1 }, { t: 'Zum Pluspol', fb: 'Positiv geladene Teilchen werden vom Minuspol angezogen.' }, { t: 'Es bleibt am Start.', fb: 'Am Start bleibt Glycin nur, wenn es als ungeladenes Zwitter-Ion vorliegt, bei Glycin um pH 6.' }],
          ok: 'Am isoelektrischen Punkt liegt die Aminosäure als Zwitter-Ion vor und wandert nicht. Verschiedene Aminosäuren haben verschiedene isoelektrische Punkte; so lassen sie sich trennen.' })
      },
      {
        id: 'amp', pts: 2, erst: 1,
        q: 'Glycin ist ein kleines Molekül, kaum größer als Ethanol. Trotzdem ist es bei Raumtemperatur fest und zersetzt sich erst bei etwa 230 °C. Warum?',
        how: 'Vergleiche die Teilchen im Feststoff.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Zwitterionen von Glycin im Kristall, daneben Ethanolmoleküle'), G = sv('g', {}); s.append(G); let z = true;
          const draw = () => { G.innerHTML = ''; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = 40 + i * 44 + (j % 2) * 22, y = 40 + j * 40; G.append(sv('ellipse', { cx: x, cy: y - 4, rx: 18, ry: 9, fill: '#c8ccd6', opacity: 0.35 })); if (z) { tx(G, x - 11, y, '+', 'sm').style.fill = '#ffc52e'; tx(G, x + 11, y, '−', 'sm').style.fill = '#7fb0ff'; } }
            for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) G.append(sv('ellipse', { cx: 280 + i * 44 + (j % 2) * 14, cy: 36 + j * 40, rx: 14, ry: 8, fill: '#7fb0ff', opacity: 0.5 }));
            tx(G, 100, 200, 'Glycin: Zwitterionen', 'sm'); tx(G, 320, 200, 'Ethanol: Moleküle', 'sm'); };
          sbtn(ctx, 'Ladungen zeigen', b => { z = !z; b.textContent = z ? 'Ladungen ausblenden' : 'Ladungen zeigen'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Zwitterionen ziehen sich gegenseitig stark an.', ok: 1 }, { t: 'Glycin bildet wie ein Kunststoff lange, verknüpfte Ketten.', fb: 'Einzelne Glycin-Teilchen sind nicht verknüpft. Entscheidend sind ihre Ladungen.' }, { t: 'Glycin enthält ein Metall.', fb: 'Glycin besteht nur aus C, H, N und O.' }],
          ok: 'Im Kristall stehen Ammonium- und Carboxylatgruppen benachbarter Zwitterionen einander gegenüber. Das hält zusammen wie in einem Salzgitter.' })
      },
      {
        id: 'am3', pts: 2, erst: 1,
        q: 'Alanin heißt systematisch 2-Aminopropansäure. Das C-Atom der Carboxygruppe erhält die Nummer 1. Wie heißt Glycin systematisch?',
        how: 'Nummeriere die C-Atome.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Strukturformeln von Alanin und Glycin'), G = sv('g', {}); s.append(G); let n = false;
          const draw = () => { G.innerHTML = ''; [[40, 1, 'Alanin'], [240, 0, 'Glycin']].forEach(([x, ala, nm]) => { const A = [[x + 110, 90, 'C'], [x + 150, 66, 'O', 'r'], [x + 150, 114, 'OH', 'r'], [x + 70, 90, 'C'], [x + 70, 50, ' '], [x + 70, 130, 'H']]; tx(G, x + 79, 55, 'NH₂', 'b'); /* Bindung endet am N */ const B = [[0, 1, 2], [0, 2], [0, 3], [3, 4], [3, 5]];
              if (ala) { A.push([x + 30, 90, ' ']); B.push([3, 6]); tx(G, x + 22, 95, 'H₃C'); } else { A.push([x + 30, 90, 'H']); B.push([3, 6]); }
              strukt(G, A, B); tx(G, x + 90, 180, nm, 'sm'); if (n) { tx(G, x + 110, 76, '1', 'y sm'); tx(G, x + 84, 106, '2', 'y sm'); if (ala) tx(G, x + 30, 76, '3', 'y sm'); } }); };
          sbtn(ctx, 'Nummerieren', b => { n = !n; b.textContent = n ? 'Nummern aus' : 'Nummerieren'; draw(); ctx.cap(n ? 'Alanin: drei C-Atome, Stammname Propansäure. Glycin: zwei C-Atome.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: '2-Aminoethansäure', ok: 1 }, { t: '2-Aminopropansäure', fb: 'Glycin hat nur zwei C-Atome.' }, { t: '1-Aminoethansäure', fb: 'Die Aminogruppe sitzt am C-Atom 2, neben der Carboxygruppe.' }],
          ok: 'Bei den 2-Aminocarbonsäuren sitzt die Aminogruppe immer am C-Atom 2. Sie unterscheiden sich nur im Rest R an diesem C-Atom.' })
      },
      {
        id: 'am4', pts: 2, erst: 4,
        q: 'Die Aminosäuren unterscheiden sich im Rest R. Ordne die Aminosäuren nach der Art ihres Restes.',
        how: 'Setze verschiedene Reste ein.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Allgemeine Aminosäure mit austauschbarem Rest R'), G = sv('g', {}); s.append(G);
          const R = [['Alanin', '–CH₃', 'unpolar', '#9aa6c4'], ['Serin', '–CH₂–OH', 'polar: OH-Gruppe', '#7fb0ff'], ['Asparaginsäure', '–CH₂–COOH', 'sauer: Carboxygruppe', '#ff8a80'], ['Lysin', '–(CH₂)₄–NH₂', 'basisch: Aminogruppe', '#5fd17a']];
          const set = k => { G.innerHTML = ''; tx(G, 150, 70, 'C', 'sm'); tx(G, 142, 70, 'H₂N–', 'sm', 'end'); tx(G, 158, 70, '–COOH', 'sm', 'start'); tx(G, 150, 36, 'H', 'sm'); G.append(sv('line', { x1: 150, y1: 42, x2: 150, y2: 56, stroke: '#d4dcf0' }), sv('line', { x1: 150, y1: 76, x2: 150, y2: 96, stroke: '#d4dcf0' })); const [n, r, t, c] = R[k]; G.append(sv('rect', { x: 92, y: 98, width: 116, height: 30, rx: 8, fill: c, opacity: 0.35 })); tx(G, 150, 118, r.replace(/^–/, ''), 'sm'); tx(G, 320, 90, n, 'y'); tx(G, 320, 116, t, 'sm'); };
          R.forEach((r, k) => sbtn(ctx, r[0], () => set(k))); set(0); return s;
        },
        ui: Task.classify({ cats: ['unpolar', 'polar', 'sauer', 'basisch'],
          items: [{ t: 'Alanin, Rest –CH₃', a: 0 }, { t: 'Valin, Rest –CH(CH₃)₂', a: 0 }, { t: 'Serin, Rest –CH₂–OH', a: 1 }, { t: 'Asparaginsäure, Rest –CH₂–COOH', a: 2 }, { t: 'Lysin, Rest –(CH₂)₄–NH₂', a: 3 }],
          ok: 'Die Reste bestimmen Löslichkeit und Ladung. In Proteinen legen sie fest, wie sich die Kette faltet: unpolare Reste nach innen, polare und geladene nach außen zum Wasser.' })
      },
      {
        id: 'am5', pts: 2, erst: 3,
        q: 'Mit drei Nachweisen lassen sich Aminosäuren und Proteine erkennen. Ordne zu.' + HW('Peptidbindung: die Gruppe –CO–NH–, die in Proteinen Aminosäuren verknüpft. Aromatischer Rest: ein Rest mit Benzolring, dessen π-Elektronen über den Ring verteilt sind.'),
        how: 'Prüfe Milch mit allen drei Reagenzien.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei Reagenzgläser mit Milch für Ninhydrin, Biuret und Xanthoprotein', 150, 290), G = xg(s, ''); const R = [['Ninhydrin', '#7a2ac0'], ['Biuret', '#9a5ad8'], ['Xanthoprotein', '#e8c020']], on = [0, 0, 0];
          xg(s, XRGST(110, 3, 150));
          const draw = () => { G.innerHTML = R.map(([n, c], i) => { const x = 110 + i * 150; return XRG(x, 220, 172, 40, 0.45, on[i] ? c : '#f4f4f0', on[i] ? 0.8 : 0.6) + `<text x="${x}" y="420" font-size="13" fill="#dfe6f5" text-anchor="middle">${n}</text>`; }).join(''); };
          R.forEach(([n], i) => sbtn(ctx, n, () => { on[i] = 1 - on[i]; draw(); ctx.cap(on[i] ? ['Ninhydrin, erwärmt, reagiert mit freien Aminogruppen: violett.', 'Kupfersulfat in Natronlauge: Die Kupfer-Ionen lagern sich an mehrere Peptidbindungen an: violett.', 'Konzentrierte Salpetersäure, Lehrerversuch, greift Benzolringe an: gelb.'][i] : ''); })); draw(); return s;
        },
        ui: Task.match({ pairs: [['Ninhydrin-Nachweis', 'violett: freie Aminogruppen'], ['Biuret-Probe', 'violett mit Kupfer-Ionen: Peptidbindungen'], ['Xanthoprotein-Reaktion', 'gelb: aromatische Reste']],
          ok: 'Milch zeigt alle drei: Sie enthält Proteine mit Peptidbindungen, freien Aminogruppen und aromatischen Resten. Die Biuret-Probe spricht erst ab drei verknüpften Aminosäuren an.' })
      },
    ]
  },
  {
    block: 3, title: 'Peptide, Proteine, Enzyme', sub: 'C13 4.1',
    steps: [
      /*@ein*/
      { id: 'pe0e1', pts: 1, ein: 1, erst: { n: 3, oft: 1 },
        q: 'Es gibt 20 Sorten Perlen. Man fädelt eine Kette aus nur drei Perlen auf. Wie viele verschiedene Ketten sind möglich?',
        how: 'Fädle zufällige Ketten auf.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Kette aus drei Perlen in zufälligen Farben'), G = sv('g', {}); s.append(G); let n = 0;
          const draw = () => { G.innerHTML = ''; G.append(sv('line', { x1: 80, y1: 70, x2: 340, y2: 70, stroke: '#9fb0d8', 'stroke-width': 2 })); for (let i = 0; i < 3; i++) G.append(sv('circle', { cx: 130 + i * 80, cy: 70, r: 24, fill: `hsl(${Math.floor(Math.random() * 20) * 18},70%,60%)` })); tx(G, 210, 140, `aufgefädelte Ketten: ${n}`, 'dim sm'); };
          sbtn(ctx, 'Neue Kette', () => { n++; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: '20 · 20 · 20 = 8000', ok: 1 }, { t: '20 + 20 + 20 = 60', fb: 'Für jede Wahl der ersten Perle gibt es 20 Möglichkeiten für die zweite.' }, { t: '20', fb: 'Schon bei zwei Perlen sind es 400 Möglichkeiten.' }],
          ok: 'Proteine sind Ketten aus bis zu 20 verschiedenen Aminosäuren, oft Hunderte Bausteine lang. Die Zahl möglicher Proteine ist unvorstellbar groß.' })
      },
      /*@/ein*/
      {
        id: 'pe1', pts: 2, erst: 1,
        q: 'Zwei Aminosäuren verknüpfen sich, dabei wird Wasser abgespalten (Kondensation). Welche Gruppen reagieren miteinander?',
        how: 'Verknüpfe Glycin und Alanin.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Glycin und Alanin werden zu einem Dipeptid verknüpft'), G = sv('g', {}); s.append(G); let v = false;
          const draw = () => { G.innerHTML = '';
            if (!v) { tx(G, 110, 80, 'H₂N–CH₂–CO', 'sm'); tx(G, 160, 80, 'OH', 'r sm', 'start'); tx(G, 250, 80, 'H', 'r sm', 'end'); tx(G, 320, 80, '–NH–CH(CH₃)–COOH', 'sm'); G.append(sv('rect', { x: 156, y: 62, width: 98, height: 26, rx: 6, fill: 'none', stroke: '#ff8a80', 'stroke-dasharray': '4 3' })); tx(G, 210, 120, 'Glycin + Alanin', 'dim sm'); }
            else { tx(G, 210, 80, 'H₂N–CH₂–CO–NH–CH(CH₃)–COOH', 'sm'); G.append(sv('rect', { x: 164, y: 62, width: 56, height: 26, rx: 6, fill: '#ffc52e', opacity: 0.25 })); tx(G, 192, 110, 'Peptidbindung', 'y sm'); tx(G, 360, 140, '+ H₂O', 'r'); tx(G, 210, 160, 'Dipeptid Gly-Ala', 'dim sm'); } };
          sbtn(ctx, 'Verknüpfen', b => { v = !v; b.textContent = v ? 'Trennen' : 'Verknüpfen'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Eine Carboxygruppe mit einer Aminogruppe', ok: 1 }, { t: 'Die beiden Aminogruppen der zwei Aminosäuren', fb: 'Dann gäbe es kein Wasser: Das OH kommt aus der Carboxygruppe.' }, { t: 'Die Reste der beiden Aminosäuren', fb: 'Die Reste bleiben unverändert.' }],
          ok: 'Die neue Gruppe –CO–NH– heißt Peptidbindung. Aus vielen Aminosäuren entstehen Polypeptide und Proteine. Das N-Atom der Aminogruppe greift als Nukleophil das C-Atom der Carboxygruppe an.' })
      },
      {
        id: 'pez', pts: 2, erst: { max: 1 },
        q: 'Ein Protein besteht aus einer Kette von 150 Aminosäuren. Wie viele Peptidbindungen enthält die Kette?',
        how: 'Verknüpfe Aminosäuren.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Kette aus Aminosäuren, die Peptidbindungen markiert'), G = sv('g', {}); s.append(G);
          const set = n => { G.innerHTML = ''; const d = Math.min(60, 360 / n); for (let i = 0; i < n; i++) { const x = 30 + i * d + d / 2; G.append(sv('circle', { cx: x, cy: 60, r: Math.min(16, d / 2.6), fill: '#7fb0ff' })); if (i) G.append(sv('rect', { x: x - d / 2 - 3, y: 56, width: 6, height: 8, fill: '#ffc52e' })); } ctx.cap(`${n} Aminosäuren, ${n - 1} Peptidbindungen (gelb)`); };
          slider(ctx, { label: 'Aminosäuren', min: 2, max: 8, step: 1, value: 2, on: set }); set(2); return s;
        },
        ui: Task.num({ sym: 'Peptidbindungen', v: 149, tol: 0, nopm: true, diag: v => v === 150 ? 'Zwischen zwei Nachbarn liegt eine Bindung. Am Kettenende ist keine.' : null,
          ok: 'Bei n Aminosäuren sind es n − 1 Peptidbindungen. Bei jeder wird ein Wassermolekül abgespalten.' })
      },
      {
        id: 'pe2', pts: 2, erst: 1,
        q: 'Die C–N-Bindung der Peptidgruppe ist kürzer als eine gewöhnliche C–N-Einfachbindung. Außerdem liegen die Atome der Gruppe in einer Ebene. Warum?',
        how: 'Wechsle zwischen den beiden Schreibweisen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Peptidgruppe in zwei mesomeren Grenzformeln'), G = sv('g', {}); s.append(G); let k = 0;
          const draw = () => { G.innerHTML = ''; /* trans-Peptidgruppe, alle Winkel 120°: O und H auf entgegengesetzten Seiten */
            const A = [[170, 100, 'C'], [145, 57, 'O', 'r'], [220, 100, 'N', 'b'], [245, 143, 'H'], [145, 143, 'Cα', 'dim'], [245, 57, 'Cα', 'dim']]; strukt(G, A, [[0, 1, k ? 1 : 2], [0, 2, k ? 2 : 1], [2, 3], [0, 4], [2, 5]]);
            if (k) { tx(G, 158, 50, '−', 'r sm', 'start'); tx(G, 232, 108, '+', 'b sm', 'start'); } else G.append(sv('circle', { cx: 206, cy: 116, r: 2.5, fill: '#ffc52e' }), sv('circle', { cx: 212, cy: 120, r: 2.5, fill: '#ffc52e' }));
            tx(G, 330, 100, k ? 'Grenzformel 2' : 'Grenzformel 1', 'y sm'); ctx.cap(k ? 'Vergleiche beide Schreibweisen: Wo steht das Elektronenpaar, wo die Doppelbindung?' : 'Gelb: freies Elektronenpaar am N-Atom.'); };
          sbtn(ctx, 'Andere Grenzformel', () => { k = 1 - k; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Durch Mesomerie hat die C–N-Bindung teilweise Doppelbindungscharakter.', ok: 1 }, { t: 'Das N-Atom ist sp³-hybridisiert.', fb: 'Dann wäre die Gruppe nicht eben.' }, { t: 'Zwischen C und N liegt in jeder Peptidgruppe eine echte Doppelbindung.', fb: 'Der wahre Zustand liegt zwischen den Grenzformeln.' }],
          ok: 'Um die C–N-Bindung der Peptidgruppe ist keine freie Drehung möglich. Diese starre, ebene Gruppe ist der Grund für die regelmäßigen Strukturen der Proteine.' })
      },
      {
        id: 'pe3', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Proteine sind auf vier Ebenen geordnet. Ordne zu.',
        how: 'Gehe die Strukturebenen durch.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Strukturebenen eines Proteins'), G = sv('g', {}); s.append(G); let k = 0; const N = ['Primärstruktur', 'Sekundärstruktur', 'Tertiärstruktur', 'Quartärstruktur'];
          const draw = () => { G.innerHTML = ''; const r = RND(4);
            if (k === 0) 'Gly Ala Ser Lys Val Asp Leu'.split(' ').forEach((a, i) => { G.append(sv('circle', { cx: 50 + i * 52, cy: 100, r: 20, fill: ['#7fb0ff', '#5fd17a', '#ffc52e', '#ff8a80'][i % 4], opacity: 0.7 })); tx(G, 50 + i * 52, 105, a, 'sm'); if (i) G.append(sv('line', { x1: 50 + i * 52 - 32, y1: 100, x2: 50 + i * 52 - 20, y2: 100, stroke: '#d4dcf0', 'stroke-width': 2 })); });
            if (k === 1) { const P = []; for (let t = 0; t <= 12.6; t += 0.1) P.push(`${40 + t * 11},${100 + 28 * Math.sin(t * 2)}`); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#7fb0ff', 'stroke-width': 4 })); tx(G, 110, 160, 'α-Helix', 'sm'); [0, 1, 2].forEach(i => G.append(sv('path', { d: `M250 ${60 + i * 30}h${120}l-10 -8M370 ${60 + i * 30}l-10 8`, stroke: '#5fd17a', 'stroke-width': 4, fill: 'none' }))); tx(G, 310, 160, 'β-Faltblatt', 'sm'); }
            if (k >= 2) { const blob = (cx, cy, col) => { const P = []; for (let i = 0; i < 40; i++) P.push(`${cx + (r() * 60 - 30)},${cy + (r() * 60 - 30)}`); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: col, 'stroke-width': 2.4, 'stroke-linejoin': 'round' })); };
              if (k === 2) blob(210, 100, '#7fb0ff'); else [[170, 70, '#7fb0ff'], [250, 70, '#5fd17a'], [170, 140, '#ffc52e'], [250, 140, '#ff8a80']].forEach(b => blob(...b)); }
            tx(G, 210, 192, N[k], 'y sm'); };
          sbtn(ctx, 'Nächste Ebene', () => { k = (k + 1) % 4; draw(); }); draw(); return s;
        },
        ui: Task.match({ pairs: [['Primärstruktur', 'Reihenfolge der Aminosäuren'], ['Sekundärstruktur', 'Helix und Faltblatt durch Wasserstoffbrücken zwischen Peptidgruppen'], ['Tertiärstruktur', 'räumliche Faltung der ganzen Kette durch Wechselwirkungen der Reste'], ['Quartärstruktur', 'Zusammenlagerung mehrerer Ketten']],
          ok: 'Die Primärstruktur legt alles Weitere fest. Hämoglobin zum Beispiel besteht aus vier Ketten, hat also eine Quartärstruktur.' })
      },
      {
        id: 'pe4', pts: 2, erst: 4,
        q: 'Wird die räumliche Struktur eines Proteins zerstört, ohne die Peptidbindungen zu spalten, spricht man von Denaturierung. Was denaturiert Eiklar?',
        how: 'Behandle das Protein unterschiedlich.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Gefaltete Proteinkette, die je nach Behandlung entfaltet wird'), G = sv('g', {}); s.append(G); let auf = false, t = '';
          const draw = () => { G.innerHTML = ''; const P = [], r = RND(2); for (let i = 0; i < 36; i++) P.push(auf ? `${40 + i * 10},${100 + (r() * 40 - 20)}` : `${210 + 50 * Math.cos(i * 0.7) * (0.5 + r() * 0.5)},${100 + 50 * Math.sin(i * 0.9) * (0.5 + r() * 0.5)}`);
            G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#7fb0ff', 'stroke-width': 3, 'stroke-linejoin': 'round' })); tx(G, 210, 190, t, 'y sm'); };
          [['Erhitzen', 1], ['Säure', 1], ['Kupfersulfat', 1], ['Kühlen', 0]].forEach(([n, d]) => sbtn(ctx, n, () => { if (d) { auf = true; t = `${n}: Die Faltung bricht auf.`; } else t = auf ? 'Kühlen: Die Kette bleibt entfaltet. Die Denaturierung ist nicht umkehrbar.' : 'Kühlen: Die Faltung bleibt erhalten.'; draw(); }));
          sbtn(ctx, 'Frisches Protein', () => { auf = false; t = ''; draw(); }); draw(); return s;
        },
        ui: Task.classify({ cats: ['denaturiert', 'denaturiert nicht'],
          items: [{ t: 'Ein Ei kocht in Wasser.', a: 0 }, { t: 'Eiklar wird mit Salzsäure versetzt.', a: 0 }, { t: 'Eiklar wird mit Kupfersulfatlösung versetzt.', a: 0, fb: 'Schwermetall-Ionen binden an die Reste und zerstören die Faltung.' }, { t: 'Eiklar steht im Kühlschrank.', a: 1 }, { t: 'Eiklar wird mit etwas Wasser verdünnt.', a: 1 }],
          ok: 'Hitze, Säuren, Basen und Schwermetall-Ionen zerstören die Wechselwirkungen, die die Faltung halten. Ein denaturiertes Enzym verliert seine Wirkung.' })
      },
      {
        id: 'pen', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Im Magen spaltet das Enzym Pepsin Proteine, im Dünndarm setzen weitere Enzyme die Spaltung fort. Dabei wird an der Peptidbindung Wasser angelagert (Hydrolyse). Was entsteht am Ende der Verdauung?',
        how: 'Lass das Enzym arbeiten.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Peptidkette, die Stück für Stück gespalten wird'), G = sv('g', {}); s.append(G); let k = 0;
          const draw = () => { G.innerHTML = ''; const sz = [8, 4, 2, 1][k]; for (let i = 0; i < 8; i++) { const x = 40 + i * 38 + Math.floor(i / sz) * 14; G.append(sv('circle', { cx: x, cy: 60, r: 14, fill: '#7fb0ff' })); if (i % sz) G.append(sv('rect', { x: x - 22, y: 57, width: 6, height: 6, fill: '#ffc52e' })); } tx(G, 210, 120, ['ein Protein', 'zwei Bruchstücke', 'Dipeptide', 'einzelne Aminosäuren'][k], 'sm'); };
          sbtn(ctx, 'Spalten', () => { k = (k + 1) % 4; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Vor allem einzelne Aminosäuren', ok: 1 }, { t: 'Zucker', fb: 'Proteine bestehen aus Aminosäuren, nicht aus Zuckerbausteinen.' }, { t: 'Nur noch Kohlenstoffdioxid und Wasser', fb: 'Das ist das Ergebnis einer Verbrennung, nicht der Verdauung.' }],
          ok: 'Hydrolyse ist die Umkehrung der Kondensation. Aus den Aminosäuren baut der Körper seine eigenen Proteine.' })
      },
      {
        id: 'pe5', pts: 2, erst: 3,
        q: 'Das Enzym Urease spaltet Harnstoff, aber keinen anderen Stoff. Wie erklärt das Modell vom Schlüssel und Schloss diese Spezifität?',
        how: 'Biete dem Enzym verschiedene Moleküle an.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Enzym mit aktivem Zentrum und drei verschieden geformte Moleküle'), G = sv('g', {}); s.append(G); let k = -1, t = 0;
          const F = [['Dreieck', 'M0 -28H36L18 0Z', 1], ['Quadrat', 'M0 0V-28H28V0Z', 0], ['Kreis', 'M0 -14a14 14 0 1 0 0.1 0Z', 0]];
          const draw = () => { G.innerHTML = ''; G.append(sv('path', { d: 'M120 200V130H192L210 158L228 130H300V200Z', fill: '#5fd17a', opacity: 0.55, stroke: '#d4dcf0' })); tx(G, 210, 184, 'Enzym', 'sm');
            F.forEach(([n, d], i) => { const sel = i === k, x = sel ? [192, 196, 210][i] : 60 + i * 140, y = sel ? (F[i][2] ? 158 : i === 2 ? 106 : 120) : 50; if (sel && F[i][2] && t > 1) { G.append(sv('path', { d: 'M0 -28H18V0Z', transform: 'translate(150 90)', fill: '#ffc52e', opacity: 0.85 }), sv('path', { d: 'M18 -28H36L18 0Z', transform: 'translate(234 90)', fill: '#ffc52e', opacity: 0.85 })); tx(G, 210, 116, 'zwei Spaltprodukte verlassen das Enzym', 'y sm'); } else G.append(sv('path', { d, transform: `translate(${x} ${y})`, fill: '#ffc52e', opacity: 0.85 })); }); };
          F.forEach(([n], i) => sbtn(ctx, n, () => { k = i; t = 0; draw(); ctx.cap(F[i][2] ? 'Das Molekül wird umgesetzt.' : 'Keine Reaktion.'); ctx.later(() => { t = 2; draw(); }, REDUCED ? 0 : 900); })); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nur Harnstoff hat die passende Form für das aktive Zentrum.', ok: 1 }, { t: 'Das Enzym ist gerade so groß, dass nur Harnstoff hineinpasst.', fb: 'Entscheidend ist die Form des aktiven Zentrums, nicht die Größe des Enzyms.' }, { t: 'Harnstoff ist das einzige Molekül in der Zelle.', fb: 'Zellen enthalten Tausende verschiedener Stoffe.' }],
          ok: 'Substratspezifität: Das aktive Zentrum passt nur zu einem Substrat. Wirkungsspezifität: Das Enzym katalysiert nur eine bestimmte Reaktion. Enzyme sind Biokatalysatoren.' })
      },
      {
        id: 'pe6', pts: 2, erst: { max: 1 },
        q: 'Die Aktivität eines menschlichen Enzyms steigt mit der Temperatur bis etwa 37 °C. Oberhalb von etwa 45 °C fällt sie steil ab. Warum?',
        how: 'Verändere die Temperatur.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Enzymaktivität in Abhängigkeit von der Temperatur'), X = T => 40 + T * 5, Y = a => 190 - a * 150, f = T => T < 37 ? Math.pow(2, (T - 37) / 10) : Math.max(0, 1 - Math.pow((T - 37) / 18, 2)), G = sv('g', {});
          s.append(sv('path', { d: 'M40 30V190H400', stroke: '#9fb0d8', fill: 'none' })); [0, 20, 40, 60].forEach(T => tx(s, X(T), 206, T + ' °C', 'dim sm')); tx(s, 44, 26, 'Aktivität', 'dim sm', 'start');
          const P = []; for (let T = 0; T <= 70; T += 1) P.push(`${X(T)},${Y(f(T))}`); s.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#5fd17a', 'stroke-width': 2.4 }), G);
          const set = T => { G.innerHTML = ''; G.append(sv('circle', { cx: X(T), cy: Y(f(T)), r: 6, fill: '#ffc52e' })); ctx.cap(T > 45 ? 'Die Reaktion wird rasch langsamer, obwohl es wärmer wird.' : T > 30 ? 'Nahe am Optimum.' : 'Kühl: Die Teilchen stoßen seltener und schwächer zusammen.'); };
          slider(ctx, { label: 'Temperatur', min: 0, max: 70, step: 5, value: 20, fmt: v => v + ' °C', on: set }); set(20); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das aktive Zentrum verliert durch die Hitze seine Form.', ok: 1 }, { t: 'Die Teilchen bewegen sich bei dieser Hitze viel zu langsam.', fb: 'Wärme macht die Teilchen schneller, nicht langsamer.' }, { t: 'Das Substrat verdampft.', fb: 'Bei 50 °C verdampft weder Wasser noch Substrat in nennenswertem Maß.' }],
          ok: 'Auch der pH-Wert hat ein Optimum: Pepsin im Magen arbeitet bei etwa pH 2, Enzyme im Dünndarm im schwach Basischen. Schwermetall-Ionen hemmen Enzyme.' })
      },
      {
        id: 'pe7', pts: 2, erst: 7,
        q: 'Proteine liefern Fleisch, Milchprodukte und Eier ebenso wie Hülsenfrüchte und Soja. Für 100 g Protein wird unterschiedlich viel Ackerland oder Weide gebraucht. Welche Aussage ist fachlich haltbar?',
        how: 'Tippe auf die Säulen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Flächenbedarf für 100 g Protein aus verschiedenen Lebensmitteln'), D = [['Fleischrind', 164, 'Rindfleisch von Fleischrindern'], ['Käse', 40], ['Milchrind', 22, 'Rindfleisch aus der Milchviehhaltung'], ['Schwein', 11], ['Geflügel', 7], ['Erbsen', 3], ['Tofu', 2]];
          s.append(sv('path', { d: 'M110 20V196', stroke: '#9fb0d8' })); tx(s, 410, 214, 'm² je 100 g Protein, Mittelwerte nach Poore und Nemecek 2018', 'dim sm', 'end');
          D.forEach(([n, a, l], i) => { const y = 32 + i * 25, r = sv('rect', { x: 112, y: y - 11, width: Math.max(3, a * 1.7), height: 18, fill: a > 20 ? '#ff8a80' : '#5fd17a', opacity: 0.75 }); s.append(r); tx(s, 104, y + 3, n, 'sm', 'end'); const z = sv('rect', { x: 0, y: y - 14, width: 420, height: 25, fill: 'transparent' }); s.append(z); tap(z, () => ctx.cap(`${l || n}: etwa ${a} m² Fläche für 100 g Protein.`), n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Pflanzliche Quellen brauchen meist weniger Fläche, es zählen aber auch Kosten und Tierwohl.', ok: 1 }, { t: 'Tierische Proteine brauchen weniger Fläche, weil Tiere das Futter vollständig umwandeln.', fb: 'Tiere verbrauchen den größten Teil der Futterenergie selbst.' }, { t: 'Der Flächenbedarf ist bei allen Quellen gleich.', fb: 'Vergleiche Rindfleisch und Tofu.' }],
          ok: 'Bewerten heißt, mehrere Gesichtspunkte abzuwägen: ökologisch, ökonomisch und ethisch. Proteine nutzt man auch technisch, etwa als Enzyme in Waschmitteln und in der Biotechnologie.' })
      },
    ]
  },
  {
    block: 3, title: 'Kunststoffe', sub: 'C13 4.2',
    steps: [
      /*@ein*/
      { id: 'ku0e1', pts: 1, ein: 1, erst: 1,
        q: 'Ein Joghurtbecher wird in heißem Wasser weich und lässt sich verformen. Das Gehäuse einer Steckdose bleibt hart. Was folgt daraus?',
        how: 'Erwärme beide.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Joghurtbecher und Steckdosen-Abdeckung im heißen Wasserbad'), G = sv('g', {}); s.append(G); let k = 0, on = false;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 20, y: 112, width: 380, height: 66, fill: '#7fb0ff', opacity: 0.4 }), sv('path', { d: 'M12 74q8 0 8 8v88q0 10 10 10h360q10 0 10 -10V82q0 -8 8 -8', fill: 'none', stroke: '#d6e6ff', 'stroke-opacity': 0.85, 'stroke-width': 2.4 }), sv('path', { d: 'M20 112q24 -4 48 0t48 0t48 0t48 0t48 0t48 0t48 0t44 0', fill: 'none', stroke: '#fff', 'stroke-opacity': 0.45, 'stroke-width': 1.6 })); const h = 70 - 40 * k; G.append(sv('path', { d: `M${100 - 30 - 10 * k} ${160 - h}L${100 - 22} 160H${100 + 22}L${100 + 30 + 10 * k} ${160 - h}Z`, fill: '#f1f3f8' }), sv('path', { d: `M${100 - 28 - 6 * k} ${160 - h * 0.72}L${100 - 24 - 2 * k} ${160 - h * 0.3}H${100 + 24 + 2 * k}L${100 + 28 + 6 * k} ${160 - h * 0.72}Z`, fill: '#e07a9a' })); { const q = sv('g', {}); q.innerHTML = '<rect x="262" y="86" width="76" height="76" rx="9" fill="#e8e4dc" stroke="#b9b4a8"/><circle cx="300" cy="124" r="28" fill="#cfcabd"/><circle cx="300" cy="124" r="24" fill="#e0dbd0"/><circle cx="289" cy="124" r="4" fill="#1b2030"/><circle cx="311" cy="124" r="4" fill="#1b2030"/><path d="M296 98h8v6h-8zM296 144h8v6h-8z" fill="#a7b0c4"/>'; G.append(q); }
            tx(G, 100, 30, 'Joghurtbecher', 'sm'); tx(G, 300, 30, 'Steckdose', 'sm'); };
          ctx.add({ tick(dt) { if (on && k < 1) { k = Math.min(1, k + dt / 3); draw(); } } });
          sbtn(ctx, 'Erwärmen', () => { on = true; k = 0; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Kunststoffe sind innen verschieden gebaut.', ok: 1 }, { t: 'Der Becher ist nur dünner als das Steckdosengehäuse.', fb: 'Auch ein dicker Becher würde weich. Es liegt am Aufbau der Moleküle.' }, { t: 'Die Steckdose ist aus Metall.', fb: 'Sie ist aus Kunststoff, aber aus einem anderen.' }],
          ok: 'Ob ein Kunststoff schmilzt, hängt davon ab, ob seine langen Molekülketten frei nebeneinander liegen oder fest miteinander vernetzt sind.' })
      },
      /*@/ein*/
      {
        id: 'ku1', pts: 2, erst: { max: 1 },
        q: 'Drei Kunststoffproben werden erwärmt. Die erste wird weich und schmilzt, die zweite bleibt hart und zersetzt sich schließlich, die dritte bleibt gummielastisch und zersetzt sich dann. Ordne zu.',
        how: 'Erwärme die Proben und schau dir den Aufbau an.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Drei Kunststoffproben mit ihrem molekularen Aufbau bei steigender Temperatur'), G = sv('g', {}); s.append(G); let T = 20;
          const draw = () => { G.innerHTML = ''; [[80, 'Thermoplast', 0], [210, 'Duroplast', 2], [340, 'Elastomer', 1]].forEach(([x, n, v], k) => { const r = RND(k + 5), weich = v === 0 && T >= 150, zer = v > 0 && T >= 250;
              for (let i = 0; i < 4; i++) { const P = []; for (let j = 0; j < 8; j++) P.push(`${x - 44 + j * 12 + (weich ? r() * 10 : 0)},${50 + i * 18 + (r() - 0.5) * (weich ? 18 : 8)}`); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: zer ? '#5b4a3a' : '#7fb0ff', 'stroke-width': 2.4 })); }
              if (v) for (let i = 0; i < (v === 2 ? 10 : 3); i++) { const xx = v === 1 ? x + [-26, 24, -4][i] : x - 40 + r() * 80, yy = 50 + (v === 1 ? i : Math.floor(r() * 3)) * 18; G.append(sv('line', { x1: xx, y1: yy, x2: xx, y2: yy + 18, stroke: zer ? '#5b4a3a' : '#ffc52e', 'stroke-width': 2 })); }
              G.append(sv('rect', { x: x - 40, y: weich ? 168 : 140, width: 80, height: weich ? 14 : 40, rx: weich ? 7 : 4, fill: zer ? '#3a2f2a' : v === 1 ? '#5b6788' : '#c8d0e4' })); tx(G, x, 210, n, 'sm'); });
            tx(G, 210, 20, `${T} °C`, 'y'); };
          slider(ctx, { label: 'Temperatur', min: 20, max: 300, step: 70, value: 20, fmt: v => v + ' °C', on: v => { T = v; draw(); ctx.cap(v >= 250 ? 'Die vernetzten Kunststoffe zersetzen sich, statt zu schmelzen.' : v >= 150 ? 'Der Thermoplast schmilzt: Seine Ketten gleiten aneinander vorbei.' : 'Gelb: Querverbindungen zwischen den Ketten.'); } }); draw(); return s;
        },
        ui: Task.classify({ cats: ['Thermoplast', 'Duroplast', 'Elastomer'],
          items: [{ t: 'Unvernetzte Ketten, schmilzt beim Erwärmen (PET-Flasche)', a: 0 }, { t: 'Eng vernetzt, hart, zersetzt sich (Steckdosengehäuse)', a: 1 }, { t: 'Weitmaschig vernetzt, gummielastisch (Gummiband)', a: 2 }],
          ok: 'Nur Thermoplaste lassen sich einschmelzen und neu formen. Zwischen ihren Ketten wirken nur zwischenmolekulare Kräfte, die beim Erwärmen überwunden werden.' })
      },
      {
        id: 'ku2', pts: 2, erst: { n: 4, oft: 1 },
        q: 'Aus Ethen entsteht Polyethen durch radikalische Polymerisation. Bringe die Schritte in die richtige Reihenfolge.',
        how: 'Spiele die Reaktion in Teilschritten ab.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Teilschritte der radikalischen Polymerisation von Ethen'), G = sv('g', {}); s.append(G); let k = -1;
          const ST = [['Start', 'R· + CH₂=CH₂ → R–CH₂–CH₂·', 'Ein Startradikal öffnet die Doppelbindung.'], ['Wachstum', 'R–CH₂–CH₂· + CH₂=CH₂ → R–(CH₂)₄·', 'Das Kettenende bleibt ein Radikal und greift das nächste Ethen an.'], ['Wachstum', '… und so weiter, tausendfach', 'Die Kette wächst sehr schnell.'], ['Abbruch', 'R–(CH₂)ₙ· + ·(CH₂)ₘ–R → R–(CH₂)ₙ₊ₘ–R', 'Zwei Radikale verbinden sich.']];
          const draw = () => { G.innerHTML = ''; ST.forEach(([n, f], i) => { const on = i <= k; tx(G, 20, 34 + i * 36, n, on ? 'y sm' : 'dim sm', 'start'); tx(G, 110, 34 + i * 36, on ? f : '…', on ? 'sm' : 'dim sm', 'start'); }); ctx.cap(k >= 0 ? ST[k][2] : ''); };
          sbtn(ctx, 'Nächster Schritt', b => { k = k >= 3 ? -1 : k + 1; b.textContent = k >= 3 ? 'Von vorn' : 'Nächster Schritt'; draw(); }); draw(); return s;
        },
        ui: Task.slots({ sym: false, html: 'Start: [[0]]<br>Kettenwachstum: [[1]]<br>Abbruch: [[2]]', chips: [C('R· + CH₂=CH₂ → R–CH₂–CH₂·', 'R· + CH₂=CH₂ → R–CH₂–CH₂·'), C('R–CH₂–CH₂· + CH₂=CH₂ → R–(CH₂)₄·', 'R–CH₂–CH₂· + CH₂=CH₂ → R–(CH₂)₄·'), C('2 Radikale verbinden sich', '2 Radikale verbinden sich'), C('CH₂=CH₂ → 2 CH₂·', 'CH₂=CH₂ → 2 CH₂·')],
          want: ['R· + CH₂=CH₂ → R–CH₂–CH₂·', 'R–CH₂–CH₂· + CH₂=CH₂ → R–(CH₂)₄·', '2 Radikale verbinden sich'],
          ok: 'Monomere mit C=C-Doppelbindung lassen sich so verknüpfen: Ethen zu Polyethen, Propen zu Polypropen, Styrol zu Polystyrol. Aus verschiedenen Monomeren entstehen Copolymere.' })
      },
      {
        id: 'kum', pts: 2, erst: 1,
        q: 'Ordne jedem Kunststoff sein Monomer zu.',
        how: 'Verknüpfe Monomere zur Kette.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Monomere mit Doppelbindung werden zu einer Kette verknüpft'), G = sv('g', {}); s.append(G); let p = false;
          const draw = () => { G.innerHTML = ''; for (let i = 0; i < 4; i++) { const x = 60 + i * 90, d = p ? 22 : 16, A = [[x - d, 76, 'C'], [x + d, 76, 'C'], [x - d, 44, 'H'], [x - d, 108, 'H'], [x + d, 44, 'H'], [x + d, 108, 'Cl', 'r']], B = [[0, 1, p ? 1 : 2], [0, 2], [0, 3], [1, 4], [1, 5]];
              if (p) { A.push([i ? x - 68 : x - 50, 76, i ? 'C' : ''], [x + 50, 76, '']); B.push([0, 6]); if (i === 3) B.push([1, 7]); } strukt(G, A, B); }
            if (p) { tx(G, 14, 80, '…', 'sm'); tx(G, 404, 80, '…', 'sm'); } tx(G, 210, 160, p ? 'Polyvinylchlorid, PVC' : 'Vinylchlorid, CH₂=CHCl', 'sm'); };
          sbtn(ctx, 'Polymerisieren', b => { p = !p; b.textContent = p ? 'Zurück' : 'Polymerisieren'; draw(); }); draw(); return s;
        },
        ui: Task.match({ pairs: [['Polyethen, PE', 'Ethen'], ['Polyvinylchlorid, PVC', 'Vinylchlorid'], ['Polystyrol, PS', 'Styrol'], ['Polyethylenterephthalat, PET', 'Ethandiol und Terephthalsäure']],
          ok: 'PE, PVC und PS entstehen durch Polymerisation an einer Doppelbindung. PET entsteht durch Polykondensation aus zwei Monomeren mit je zwei funktionellen Gruppen.' })
      },
      {
        id: 'ku3', pts: 2, erst: 2,
        q: 'Polyester entstehen aus einem Diol und einer Dicarbonsäure, dabei wird Wasser abgespalten (Polykondensation). Warum brauchen beide Monomere zwei funktionelle Gruppen?',
        how: 'Baue eine Kette aus Monomeren.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Kette aus abwechselnd Diol und Dicarbonsäure'), G = sv('g', {}); s.append(G); let n = 1, ein = false;
          const draw = () => { G.innerHTML = ''; for (let i = 0; i < n; i++) { const x = 30 + i * 52, d = i % 2 === 0; G.append(sv('rect', { x, y: 70, width: 40, height: 30, rx: 6, fill: d ? '#7fb0ff' : '#ff8a80', opacity: 0.7 })); tx(G, x + 20, 90, d ? 'Diol' : 'Säure', 'sm').style.fontSize = '10px';
              if (i) G.append(sv('line', { x1: x - 12, y1: 85, x2: x, y2: 85, stroke: '#ffc52e', 'stroke-width': 3 })); if (i) tx(G, x - 6, 130, 'H₂O', 'dim sm'); }
            if (ein) { const x = 30 + n * 52; G.append(sv('line', { x1: x - 12, y1: 85, x2: x, y2: 85, stroke: '#ffc52e', 'stroke-width': 3 }), sv('rect', { x, y: 70, width: 40, height: 30, rx: 6, fill: '#c8ccd6', opacity: 0.8 })); tx(G, x - 6, 130, 'H₂O', 'dim sm'); tx(G, x + 20, 90, '1 Gruppe', 'sm').style.fontSize = '9.5px'; tx(G, x + 46, 90, '✕', 'r sm', 'start'); tx(G, 210, 160, 'Ein Monomer mit nur einer Gruppe: Die Kette endet.', 'r sm'); } else tx(G, 210, 160, `${n} Bausteine`, 'y sm'); };
          sbtn(ctx, 'Baustein anhängen', () => { if (ein) { ctx.cap('Am Endbaustein lässt sich nichts mehr anhängen.'); return; } if (n < 6) n++; draw(); });
          sbtn(ctx, 'Baustein mit nur einer Gruppe', () => { if (n > 5) n = 5; ein = true; draw(); });
          sbtn(ctx, 'Neu', () => { n = 1; ein = false; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nur dann kann die Kette an beiden Enden weiterwachsen.', ok: 1 }, { t: 'Zwei Gruppen machen das Monomer wasserlöslich.', fb: 'Es geht um die Verknüpfung, nicht um die Löslichkeit.' }, { t: 'Eine der Gruppen reagiert, die andere bleibt immer frei.', fb: 'In der Kette sind beide Gruppen verknüpft.' }],
          ok: 'Mit Diaminen statt Diolen entstehen Polyamide wie Nylon. Monomere mit drei funktionellen Gruppen verknüpfen die Ketten untereinander: Es entstehen vernetzte Kunststoffe.' })
      },
      {
        id: 'kup', pts: 2, erst: 1,
        q: 'Nylon entsteht aus einem Diamin und einer Dicarbonsäure. Welche Bindung verknüpft die Bausteine?',
        how: 'Verknüpfe die Bausteine.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Diamin und Dicarbonsäure verknüpfen sich'), G = sv('g', {}); s.append(G); let k = false;
          const draw = () => { G.innerHTML = ''; tx(G, 210, 70, k ? '…–NH–(CH₂)₆–NH–CO–(CH₂)₄–CO–…' : 'H₂N–(CH₂)₆–NH₂   +   HOOC–(CH₂)₄–COOH', 'sm'); if (k) { tx(G, 210, 110, '+ 2 H₂O', 'b sm'); tx(G, 228, 44, '↓ Amidgruppe', 'y sm'); } };
          sbtn(ctx, 'Kondensieren', b => { k = !k; b.textContent = k ? 'Zurück' : 'Kondensieren'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Eine Amidgruppe wie in Proteinen', ok: 1 }, { t: 'Eine Esterbindung wie in Fetten', fb: 'Ester entstehen aus Alkohol und Säure. Hier reagiert eine Aminogruppe.' }, { t: 'Eine C=C-Doppelbindung wie in Ethen', fb: 'Dabei würde kein Wasser abgespalten.' }],
          ok: 'Polyamide wie Nylon sind gebaut wie künstliche Proteine. Wasserstoffbrücken zwischen den Ketten machen die Fasern reißfest.' })
      },
      {
        id: 'ku4', pts: 2, erst: 3,
        q: 'Kunststoffabfall lässt sich auf drei Wegen verwerten. Ordne zu.',
        how: 'Verfolge die drei Wege.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Drei Wege der Kunststoffverwertung'), G = sv('g', {}); s.append(G);
          const W = [['werkstofflich', 'sortieren, waschen, einschmelzen → neues Granulat', '#5fd17a'], ['rohstofflich', 'durch Hitze in Öl und Gas zerlegen → neue Grundstoffe', '#ffc52e'], ['thermisch', 'verbrennen → Wärme und Strom', '#ff8a80']];
          const set = k => { G.innerHTML = ''; G.append(sv('rect', { x: 20, y: 80, width: 90, height: 50, rx: 8, fill: '#5b6788' })); tx(G, 65, 110, 'Abfall', 'sm'); W.forEach(([n, t, c], i) => { const y = 40 + i * 60, on = i === k; G.append(sv('path', { d: `M110 105L150 ${y + 10}H170`, stroke: on ? c : '#5058b0', 'stroke-width': on ? 3 : 1.6, fill: 'none' })); tx(G, 176, y + 4, n, on ? 'y sm' : 'dim sm', 'start'); if (on) tx(G, 210, 204, t, 'sm'); }); };
          W.forEach(([n], i) => sbtn(ctx, n, () => set(i))); set(0); return s;
        },
        ui: Task.classify({ cats: ['werkstofflich', 'rohstofflich', 'thermisch'],
          items: [{ t: 'Sortenreine PET-Flaschen werden zu neuen Flaschen.', a: 0 }, { t: 'Gemischte Kunststoffreste werden zu Öl zerlegt, daraus entstehen neue Kunststoffe.', a: 1 }, { t: 'Verschmutzte Verpackungen wärmen im Müllheizkraftwerk Wohnungen.', a: 2 }],
          ok: 'Am besten ist es, Abfall zu vermeiden. Werkstoffliches Recycling erhält am meisten vom Wert, braucht aber sortenreinen Abfall. Biologisch abbaubare Kunststoffe zerfallen nur unter passenden Bedingungen.' })
      },
      {
        id: 'kub', pts: 2, erst: { max: 1 },
        q: 'Polymilchsäure (PLA) wird aus Maisstärke hergestellt. Unter den Bedingungen einer Industrie-Kompostieranlage wird sie abgebaut. Welche Aussage ist fachlich haltbar?',
        how: 'Vergleiche den Abbau.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Abbau von PE und PLA im Kompost über Wochen'), G = sv('g', {}); s.append(G);
          const set = w => { G.innerHTML = ''; [['PE', 1], ['PLA, Industriekompost', Math.max(0, 1 - w / 12)], ['PLA, Garten', Math.max(0, 1 - w / 100)]].forEach(([n, a], i) => { G.append(sv('rect', { x: 60 + i * 110, y: 120 - 80 * a, width: 70, height: 80 * a, fill: ['#9aa6b8', '#5fd17a', '#c8e07a'][i] })); tx(G, 95 + i * 110, 146, n, 'sm'); }); tx(G, 210, 20, `nach ${w} Wochen`, 'dim sm'); };
          slider(ctx, { label: 'Zeit', min: 0, max: 12, step: 3, value: 0, fmt: v => v + ' Wochen', on: set }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'PLA ist unter passenden Bedingungen abbaubar, im Meer nur sehr langsam.', ok: 1 }, { t: 'PLA zerfällt überall, auch im Meer, von selbst in wenigen Tagen.', fb: 'Dafür braucht es hohe Temperatur und Feuchte wie in einer Industrieanlage.' }, { t: 'PLA ist dasselbe wie Polyethen.', fb: 'PLA ist ein Polyester aus Milchsäure.' }],
          ok: 'Nachwachsend und abbaubar sind zwei verschiedene Eigenschaften. Für die Bewertung zählt auch, ob es eine passende Entsorgung gibt.' })
      },
      {
        id: 'ku5', pts: 2, erst: 1,
        q: 'Silikone haben ein Gerüst aus Si–O–Si-Ketten, an den Si-Atomen sitzen Methylgruppen. Warum eignen sie sich zum Imprägnieren von Stoffen gegen Wasser?',
        how: 'Imprägniere den Stoff und tropfe Wasser darauf.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Wassertropfen auf unbehandeltem und auf silikonbehandeltem Stoff'), G = sv('g', {}); s.append(G); let imp = false;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 60, y: 130, width: 300, height: 14, fill: '#8a6a4a' })); if (imp) for (let i = 0; i < 14; i++) G.append(sv('line', { x1: 66 + i * 21, y1: 130, x2: 66 + i * 21, y2: 122, stroke: '#ffc52e', 'stroke-width': 2 }));
            G.append(imp ? sv('circle', { cx: 210, cy: 104, r: 18, fill: '#7fb0ff', opacity: 0.7 }) : sv('ellipse', { cx: 210, cy: 132, rx: 60, ry: 6, fill: '#7fb0ff', opacity: 0.6 }));
            tx(G, 210, 176, imp ? 'imprägniert: Tropfen perlt ab' : 'unbehandelt: Wasser zieht ein', 'sm'); };
          sbtn(ctx, 'Imprägnieren', b => { imp = !imp; b.textContent = imp ? 'unbehandelt' : 'Imprägnieren'; draw(); ctx.cap(imp ? 'Gelb: Methylgruppen der Silikonschicht.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Methylgruppen sind unpolar, deshalb perlt Wasser ab.', ok: 1 }, { t: 'Silikone reagieren mit Wasser zu einer festen Schutzschicht.', fb: 'Silikone sind sehr beständig.' }, { t: 'Silikone saugen das Wasser auf.', fb: 'Dann würde der Stoff nass.' }],
          ok: 'Silikone sind Polymere mit anorganischem Gerüst. Sie sind hitzebeständig und wasserabweisend; man nutzt sie in Dichtungen, Kosmetika und in der Nanotechnik.' })
      },
      {
        id: 'ku6', pts: 2, erst: 1,
        q: 'Kunststoffe gelten als Isolatoren. Polyacetylen mit abwechselnden Einfach- und Doppelbindungen leitet aber Strom, wenn man ihm Elektronen entzieht oder zuführt (Dotieren). Woran liegt das?',
        how: 'Dotiere die Kette.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Polyacetylenkette mit konjugierten Doppelbindungen'), G = sv('g', {}); s.append(G); let d = false, t = 0;
          const draw = () => { G.innerHTML = ''; const P = []; for (let i = 0; i < 16; i++) P.push([30 + i * 24, 80 + (i % 2 ? -12 : 12)]); for (let i = 0; i < 15; i++) strukt(G, [[...P[i], ''], [...P[i + 1], '']], [[0, 1, i % 2 ? 1 : 2]]);
            if (d) { const x = 30 + ((t * 60) % 360); G.append(sv('circle', { cx: x, cy: 80, r: 9, fill: '#ffc52e', opacity: 0.7 })); tx(G, x, 84, '+', 'sm'); } tx(G, 210, 140, d ? 'dotiert: Die Ladung wandert entlang der Kette' : 'konjugiertes System', 'sm'); };
          ctx.add({ tick(dt) { if (d) { t += dt; draw(); } } });
          sbtn(ctx, 'Dotieren', b => { d = !d; b.textContent = d ? 'nicht dotiert' : 'Dotieren'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ladung kann sich entlang der konjugierten Kette bewegen.', ok: 1 }, { t: 'In die Kette werden dabei leitfähige Metallatome eingebaut.', fb: 'Polyacetylen besteht nur aus C und H.' }, { t: 'Alle Kunststoffe leiten, wenn sie warm sind.', fb: 'Polyethen leitet auch warm nicht: Ihm fehlt das konjugierte System.' }],
          ok: 'Leitfähige Polymere (Nobelpreis 2000) stecken heute in biegsamen Bildschirmen (OLED) und antistatischen Beschichtungen.' })
      },
      {
        id: 'kux', pts: 2, erst: { max: 1 },
        q: 'Mikroplastik sind Kunststoffteilchen kleiner als 5 mm. Ordne die Quellen zu.',
        how: 'Zerkleinere ein Kunststoffstück.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Kunststoffstück zerfällt in immer kleinere Teilchen'), G = sv('g', {}); s.append(G);
          const set = k => { G.innerHTML = ''; const n = Math.pow(4, k), a = 80 / Math.pow(2, k); const r = RND(3); for (let i = 0; i < Math.min(n, 256); i++) G.append(sv('rect', { x: 60 + r() * 300, y: 30 + r() * 100, width: a, height: a * 0.6, fill: '#7fb0ff', opacity: 0.8, transform: `rotate(${r() * 90})`, 'transform-origin': 'center' })); tx(G, 210, 170, ['ein Stück', 'Bruchstücke', 'Splitter', 'Mikroplastik'][k], 'sm'); };
          slider(ctx, { label: 'Zerfall', min: 0, max: 3, step: 1, value: 0, fmt: v => ['Jahr 0', 'Jahr 5', 'Jahr 20', 'Jahr 50'][v], on: set }); set(0); return s;
        },
        ui: Task.classify({ cats: ['entsteht durch Zerfall', 'wird so hergestellt oder abgerieben'],
          items: [{ t: 'Plastiktüte, die jahrelang im Meer treibt', a: 0 }, { t: 'Reifenabrieb auf der Straße', a: 1 }, { t: 'Fasern aus Fleecejacken in der Waschmaschine', a: 1 }, { t: 'Zerbröselnde Folie auf dem Acker', a: 0 }],
          ok: 'Kunststoffe zerfallen im Licht in immer kleinere Teile, verschwinden aber kaum. Weniger Einweg-Kunststoff und Filter in Waschmaschinen und Kläranlagen verringern den Eintrag.' })
      },
    ]
  },
  /* ================= Lernbereich 5: Chemie und Nachhaltigkeit ================= */
  {
    block: 4, title: 'Sonnenlicht und Wasserstoff', sub: 'C13 5',
    steps: [
      /*@ein*/
      { id: 'na1e1', pts: 1, ein: 1, erst: 1,
        q: 'Pflanzen bauen aus Kohlenstoffdioxid und Wasser mit Licht Traubenzucker auf und geben Sauerstoff ab. Woher stammt die Energie, die danach im Zucker steckt?',
        how: 'Schalte das Licht ein.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Ein Blatt im Licht nimmt CO₂ und Wasser auf und gibt Sauerstoff ab'), G = sv('g', {}); s.append(G); let on = false, t = 0;
          const draw = () => { G.innerHTML = ''; G.append(sv('path', { d: 'M100 170C100 100 170 60 300 60C300 140 230 170 100 170Z', fill: '#3a9a4a', opacity: 0.8 }), sv('path', { d: 'M100 170L260 80', stroke: '#2a6a3a', 'stroke-width': 3 }));
            if (on) { G.append(sv('circle', { cx: 360, cy: 30, r: 18, fill: '#ffe680' })); for (let i = 0; i < 4; i++) G.append(sv('path', { d: `M${344 - i * 10} ${44 + i * 6}L${270 - i * 20} ${80 + i * 10}`, stroke: '#ffe680', 'stroke-width': 2, 'stroke-dasharray': '4 4' }));
              const k = (t % 2) / 2; tx(G, 60 + 40 * k, 60, 'CO₂', 'dim sm'); tx(G, 150, 210 - 30 * k, 'H₂O', 'b sm'); tx(G, 320 + 40 * k, 150, 'O₂', 'r sm'); tx(G, 200, 130, 'C₆H₁₂O₆', 'y sm'); } };
          ctx.add({ tick(dt) { if (on) { t += dt; draw(); } } });
          sbtn(ctx, 'Licht an', b => { on = !on; b.textContent = on ? 'Licht aus' : 'Licht an'; draw(); ctx.cap(on ? '6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂, angetrieben vom Licht.' : 'Im Dunkeln läuft der Aufbau nicht.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Aus dem Sonnenlicht', ok: 1 }, { t: 'Aus dem Wasser', fb: 'Wasser ist energiearm; im Dunkeln entsteht kein Zucker.' }, { t: 'Aus dem Boden', fb: 'Der Boden liefert Wasser und Mineralstoffe, keine Energie.' }],
          ok: 'Die Photosynthese speichert Lichtenergie als chemische Energie. Fast alle Energie unserer Nahrung und der fossilen Brennstoffe stammt letztlich aus diesem Vorgang.' })
      },
      /*@/ein*/
      {
        id: 'na1', pts: 2, erst: 2,
        q: 'Bei der Photosynthese wird zuerst Wasser im Licht gespalten (Photolyse). Die frei werdenden Elektronen reduzieren dann Kohlenstoffdioxid. Woher stammt der Sauerstoff, den die Pflanze abgibt?',
        how: 'Markiere die O-Atome einmal im CO₂, einmal im Wasser. Wo tauchen sie wieder auf?',
        scene: ctx => VERGL(ctx, 'Zwei Glasgefäße mit Wasserpflanze im Licht: links ist der Sauerstoff im Kohlenstoffdioxid markiert, rechts der im Wasser', 130, 310, 'Markierung im abgegebenen O₂', [['O im CO₂ markiert', 'O-Atome im CO₂ markieren', 'nein'], ['O im Wasser markiert', 'O-Atome im Wasser markieren', 'ja']], (i, f) => { const x = 24 + i * 246, r = RND(3), rot = '#ff5a4a', blass = '#aeb8d0'; let g = XBECHER(x, 230, 210, 164, 0.8, '#4f9fd8', 0.35);
            for (let k = 0; k < 4; k++) g += `<path d="M${x + 70 + k * 24} 390q${k % 2 ? 14 : -14} -44 0 -92" stroke="#3f9a4f" stroke-width="5" fill="none" stroke-linecap="round"/>` + [0, 1, 2, 3].map(j => `<path d="M${x + 70 + k * 24 + (k % 2 ? 5 : -5)} ${372 - j * 20}q${j % 2 ? 14 : -14} -9 ${j % 2 ? 17 : -17} 3" stroke="#5fc06f" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('');
            if (f) for (let k = 0; k < 9; k++) { const u = (r() * 0.5 + f * 0.9), cx = x + 58 + k * 12, y = Math.max(190 + (k % 3) * 13, 330 - u * 150); g += `<circle cx="${(cx - 4).toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${i ? rot : blass}"/><circle cx="${(cx + 4).toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${i ? rot : blass}"/>`; }
            const mk = (cx, cy, t, on) => `<text x="${cx}" y="${cy}" font-size="14" font-weight="700" fill="${on && f ? rot : '#eef2fb'}" text-anchor="middle">${t}</text>`;
            return g + mk(x + 32, 282, 'CO₂', !i) + mk(x + 172, 282, 'H₂O', i) + `<text x="${x + 105}" y="176" font-size="13" fill="#dfe6f5" text-anchor="middle">${f ? 'abgegebenes O₂' : ''}</text><text x="${x + 105}" y="426" font-size="13.5" fill="#dfe6f5" text-anchor="middle">rot: O-Atome im ${i ? 'Wasser' : 'CO₂'} markiert</text>`; }),
        ui: Task.mc({ opts: [{ t: 'Aus dem Wasser', ok: 1 }, { t: 'Aus dem Kohlenstoffdioxid', fb: 'Die O-Atome des CO₂ landen im Zucker und im neu gebildeten Wasser.' }, { t: 'Aus der Luft', fb: 'Die Pflanze gibt Sauerstoff ab, sie nimmt ihn hier nicht auf.' }],
          ok: 'Wasser wird oxidiert, Kohlenstoffdioxid reduziert. Genau diese beiden Schritte möchte die Technik nachahmen: Wasser mit Licht spalten und CO₂ in Brennstoffe verwandeln.' })
      },
      {
        id: 'na2', pts: 2, erst: 2,
        q: 'Wasserstoff lässt sich auf zwei Wegen nachhaltig gewinnen: durch Elektrolyse mit Ökostrom oder durch photokatalytische Spaltung, bei der Licht an einem Katalysator direkt Wasser zerlegt. Was ist das Ziel der „künstlichen Photosynthese“?',
        how: 'Vergleiche beide Wege.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Zwei Wege vom Sonnenlicht zum Wasserstoff'), G = sv('g', {}); s.append(G);
          const W = [['elektrochemisch', ['Sonne', 'Solarzelle: Strom', 'Elektrolyse', 'H₂'], 'Zwei Schritte, beide technisch ausgereift; Verluste bei jeder Umwandlung.'], ['photokatalytisch', ['Sonne', 'Katalysator im Wasser', 'H₂'], 'Ein Schritt. Bisher geringe Ausbeute; der Katalysator (etwa Titandioxid) muss lange halten.']];
          const set = k => { G.innerHTML = ''; const [n, L, t] = W[k]; L.forEach((b, i) => { const x = 20 + i * (380 / L.length); G.append(sv('rect', { x, y: 70, width: 380 / L.length - 16, height: 50, rx: 8, fill: '#1c2850', stroke: '#7fb0ff' })); tx(G, x + (380 / L.length - 16) / 2, 100, b, 'sm').style.fontSize = '11px'; if (i) G.append(sv('path', { d: `M${x - 14} 95h10`, stroke: '#9fb0d8', 'stroke-width': 2 })); });
            tx(G, 210, 40, n, 'y'); ctx.cap(t); };
          W.forEach(([n], k) => sbtn(ctx, n, () => set(k))); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Mit Sonnenlicht direkt Wasserstoff oder Brennstoffe herstellen.', ok: 1 }, { t: 'Pflanzen genetisch so verändern, dass sie selbst Wasserstoff abgeben.', fb: 'Gemeint ist ein technisches Verfahren mit Katalysatoren.' }, { t: 'Mehr Sauerstoff für die Luft erzeugen.', fb: 'Sauerstoff ist hier nur ein Nebenprodukt.' }],
          ok: 'Zu beurteilen sind Wirkungsgrad, Kosten, Rohstoffe für Katalysatoren und Elektroden sowie die Lebensdauer. Noch ist die Elektrolyse mit Ökostrom der übliche Weg.' })
      },
      {
        id: 'nae', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Ökostrom wird per Elektrolyse in Wasserstoff umgewandelt (Wirkungsgrad 70 %), später in einer Brennstoffzelle zurück in Strom (50 %). Welcher Anteil des Stroms kommt am Ende an?',
        how: 'Schicke 100 kWh durch die Kette.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Energiekette: Strom, Elektrolyse, Wasserstoff, Brennstoffzelle, Strom'), G = sv('g', {}); s.append(G); let k = 0;
          const draw = () => { G.innerHTML = ''; const V = [100, 70, 35]; ['Ökostrom', 'Wasserstoff', 'Strom'].forEach((n, i) => { const x = 60 + i * 150, h = i <= k ? V[i] : 0; G.append(sv('rect', { x: x - 30, y: 150 - h, width: 60, height: h, fill: ['#ffc52e', '#7fb0ff', '#ffc52e'][i] })); tx(G, x, 172, n, 'sm'); if (i <= k && i < 2) tx(G, x, 140 - h, `${V[i]} kWh`, 'sm'); }); if (k >= 1) tx(G, 135, 40, 'Elektrolyse', 'dim sm'); if (k >= 2) tx(G, 285, 40, 'Brennstoffzelle', 'dim sm'); };
          sbtn(ctx, 'Nächste Stufe', () => { k = (k + 1) % 3; draw(); }); draw(); return s;
        },
        ui: Task.num({ sym: 'Anteil', post: '%', v: 35, tol: 0.5, nopm: true, diag: v => v === 120 ? 'Wirkungsgrade werden multipliziert, nicht addiert.' : v === 20 ? 'Rechne 0,7 · 0,5.' : null,
          ok: `${Z('0,7 · 0,5 = 0,35')}: Nur 35 % kommen zurück. Wasserstoff lohnt sich vor allem dort, wo Strom direkt nicht genutzt werden kann, etwa in der Stahl- und Düngerherstellung.` })
      },
      {
        id: 'nah', pts: 2, erst: 1,
        q: 'Wie viel Kilogramm Wasser braucht man mindestens, um 1 kg Wasserstoff herzustellen?' + HW('2 H₂O → 2 H₂ + O₂. Molare Massen: H₂O 18 g/mol, H₂ 2 g/mol.'),
        how: 'Zerlege Wassermoleküle.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Teilchenbild: Wassermoleküle werden in Wasserstoff und Sauerstoff zerlegt'), G = sv('g', {}); s.append(G); let z = false;
          const draw = () => { G.innerHTML = ''; for (let i = 0; i < 2; i++) { const x = 120 + i * 180; if (!z) wasser(G, x, 80, Math.PI / 2); else { G.append(sv('circle', { cx: x - 8, cy: 80, r: 4.5, fill: '#eef2fb' }), sv('circle', { cx: x + 2, cy: 80, r: 4.5, fill: '#eef2fb' })); } } if (z) G.append(sv('circle', { cx: 200, cy: 130, r: 7, fill: '#ff7a7a' }), sv('circle', { cx: 216, cy: 130, r: 7, fill: '#ff7a7a' })); tx(G, 210, 170, z ? '2 H₂ (4 g) + O₂ (32 g)' : '2 H₂O (36 g)', 'sm'); };
          sbtn(ctx, 'Zerlegen', b => { z = !z; b.textContent = z ? 'Zurück' : 'Zerlegen'; draw(); }); draw(); return s;
        },
        ui: Task.num({ sym: '<i>m</i>(Wasser)', post: 'kg', v: 9, tol: 0.05, nopm: true, diag: v => Math.abs(v - 18) < 0.1 ? 'Aus einem H₂O entsteht ein H₂: 18 g Wasser für 2 g Wasserstoff.' : null,
          ok: '36 g Wasser liefern 4 g Wasserstoff, also 9 kg Wasser für 1 kg. In trockenen Gegenden ist auch das Wasser ein Thema.' })
      },
      {
        id: 'naf', pts: 2, erst: { max: 1 },
        q: 'Wasserstoff wird nach seiner Herkunft mit Farben bezeichnet. Ordne zu.',
        how: 'Wähle einen Herstellungsweg.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Herstellungswege für Wasserstoff mit ihrem CO₂-Ausstoß'), G = sv('g', {}); s.append(G); const W = [['Erdgas, CO₂ in die Luft', 10, '#8a8a8a'], ['Erdgas, CO₂ abgeschieden', 3, '#3a7fe0'], ['Elektrolyse mit Ökostrom', 0.5, '#5fd17a']];
          const set = i => { G.innerHTML = ''; W.forEach(([n, c, f], j) => { G.append(sv('rect', { x: 60 + j * 110, y: 140 - c * 10, width: 70, height: c * 10, fill: f, opacity: j === i ? 1 : 0.35 })); }); tx(G, 210, 166, W[i][0], 'sm'); tx(G, 210, 20, 'kg CO₂ je kg Wasserstoff (gerundet)', 'dim sm'); };
          slider(ctx, { label: 'Weg', min: 0, max: 2, step: 1, value: 0, fmt: v => String(v + 1), on: set }); set(0); return s;
        },
        ui: Task.classify({ cats: ['grau', 'blau', 'grün'],
          items: [{ t: 'aus Erdgas, das CO₂ entweicht', a: 0 }, { t: 'aus Erdgas, das CO₂ wird abgeschieden und gelagert', a: 1 }, { t: 'per Elektrolyse mit Strom aus Wind und Sonne', a: 2 }],
          ok: 'Heute ist der meiste Wasserstoff grau. Klimafreundlich ist er nur, wenn bei der Herstellung kaum CO₂ entsteht.' })
      },
      {
        id: 'nap', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Aus Kohlenstoffdioxid und grünem Wasserstoff lässt sich Methanol herstellen, ein flüssiger Brennstoff und Grundstoff. Ergänze die Gleichung.',
        how: 'Zähle die Atome auf beiden Seiten.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Atomzählung für die Methanol-Synthese'), G = sv('g', {}); s.append(G); let n = 1;
          const draw = () => { G.innerHTML = ''; tx(G, 210, 50, `CO₂ + ${n} H₂ → CH₃OH + H₂O`, 'big'); const H = 2 * n; tx(G, 110, 110, `links: C 1, O 2, H ${H}`, H === 6 ? 'y sm' : 'sm'); tx(G, 310, 110, 'rechts: C 1, O 2, H 6', 'sm'); };
          sbtn(ctx, '+ 1 H₂', () => { n = n >= 5 ? 1 : n + 1; draw(); }); draw(); return s;
        },
        ui: Task.slots({ html: 'CO₂ + [[0]] H₂ → CH₃OH + H₂O', chips: [C('1', '1'), C('2', '2'), C('3', '3'), C('4', '4')], want: ['3'],
          ok: 'CO₂ + 3 H₂ → CH₃OH + H₂O. So wird CO₂ zum Rohstoff. Klimafreundlich ist das nur mit Wasserstoff aus Ökostrom.' })
      },
      {
        id: 'na3', pts: 2, erst: 5,
        q: 'Wasserstoff ist ein sehr leichtes Gas und schwer zu speichern. Ordne die Speicher zu.' + HW('Physikalisch: Der Wasserstoff bleibt H₂. Chemisch: Er wird in eine Verbindung eingebaut.'),
        how: 'Tippe auf die Speicher.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Speicher für Wasserstoff'), P = [['Druckflasche', '700 bar: Das Gas wird stark zusammengepresst.', '#7fb0ff'], ['Flüssigtank', '−253 °C: Wasserstoff wird flüssig, die Kühlung kostet viel Energie.', '#7fb0ff'], ['Metallhydrid', 'Wasserstoff wird in ein Metallgitter eingebaut und beim Erwärmen wieder frei.', '#ffc52e'], ['Methan', 'Power-to-Gas: Wasserstoff reagiert mit CO₂ zu Methan.', '#ffc52e'], ['Methanol', 'Power-to-Liquid: ein flüssiger Brennstoff aus H₂ und CO₂.', '#ffc52e']];
          const IC = ['<rect x="-16" y="-22" width="32" height="54" rx="12" fill="#d0403a"/><rect x="-6" y="-32" width="12" height="11" fill="#c8ccd6"/><path d="M-12 -34h24" stroke="#c8ccd6" stroke-width="5" stroke-linecap="round"/><path d="M-9 -8v28" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/><text x="2" y="12" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">H₂</text>', '<rect x="-24" y="-26" width="48" height="56" rx="16" fill="#c8ccd6"/><rect x="-18" y="-20" width="36" height="44" rx="12" fill="#1b1070"/><path d="M-16 2h32v10q0 10 -10 10h-12q-10 0 -10 -10z" fill="#7fc8f0"/><path d="M0 -16v14M-6 -12.500l12 7M6 -12.500l-12 7" stroke="#eef2fb" stroke-width="2"/>', [0, 1, 2, 3].map(a => [0, 1, 2].map(b => `<circle cx="${-18 + b * 18}" cy="${-22 + a * 17}" r="8" fill="#a7b0c4"/>`).join('')).join('') + [0, 1, 2].map(a => [0, 1].map(b => `<circle cx="${-9 + b * 18}" cy="${-13.5 + a * 17}" r="4" fill="#ffffff"/>`).join('')).join(''), '<path d="M0 2L-18 -14M0 2L18 -14M0 2L-14 20M0 2L14 20" stroke="#d4dcf0" stroke-width="3"/><circle cx="0" cy="2" r="13" fill="#5a6278"/><circle cx="-19" cy="-15" r="8" fill="#ffffff"/><circle cx="19" cy="-15" r="8" fill="#ffffff"/><circle cx="-15" cy="21" r="8" fill="#ffffff"/><circle cx="15" cy="21" r="8" fill="#ffffff"/>', '<path d="M-20 -14h30l10 10v34h-40z" fill="#3f8a5a"/><path d="M-12 -14v-9h16v9" fill="none" stroke="#3f8a5a" stroke-width="5"/><path d="M10 -16l10 -10" stroke="#c8ccd6" stroke-width="6"/><path d="M-12 -4l24 26M12 -4l-24 26" stroke="#256a42" stroke-width="3"/>'];
          P.forEach(([n, t, c], i) => { const x = 50 + i * 80, r = sv('rect', { x: x - 36, y: 42, width: 72, height: 98, rx: 10, fill: '#1c2850', stroke: c, 'stroke-width': 1.6 }), ic = sv('g', { transform: `translate(${x} 92)`, style: 'pointer-events:none' }); ic.innerHTML = IC[i]; s.append(r, ic); tx(s, x, 160, n, 'sm').style.fontSize = '11px'; tap(r, () => ctx.cap(t), n); });
          return s;
        },
        ui: Task.classify({ cats: ['physikalisch', 'chemisch'],
          items: [{ t: 'Druckflasche mit 700 bar', a: 0 }, { t: 'Flüssigwasserstoff bei −253 °C', a: 0 }, { t: 'Metallhydridspeicher', a: 1 }, { t: 'Methan aus Power-to-Gas', a: 1 }, { t: 'Methanol aus Power-to-Liquid', a: 1 }],
          ok: 'Chemische Speicher lassen sich oft mit vorhandener Technik lagern und transportieren. Jeder Umwandlungsschritt kostet aber Energie.' })
      },
      {
        id: 'nab', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Ein Liter Benzin enthält etwa 9 kWh. Ein Liter Wasserstoff, auf 700 bar gepresst, enthält etwa 1,3 kWh. Was folgt für Fahrzeuge?',
        how: 'Vergleiche die Tanks für 50 kWh.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Tankvolumen für gleiche Energie: Benzin und Wasserstoff'), G = sv('g', {}); s.append(G);
          const set = e => { G.innerHTML = ''; [[9, 'Benzin', '#ffc52e'], [1.3, 'H₂, 700 bar', '#7fb0ff']].forEach(([d, n, f], i) => { const V = e / d; G.append(sv('rect', { x: 150, y: 40 + i * 60, width: V * 4.2, height: 36, fill: f })); tx(G, 140, 64 + i * 60, n, 'sm', 'end'); tx(G, 158 + V * 4.2, 64 + i * 60, `${Math.round(V)} L`, 'sm', 'start'); }); };
          slider(ctx, { label: 'Energie', min: 10, max: 50, step: 20, value: 50, fmt: v => v + ' kWh', on: set }); set(50); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ein Wasserstofftank braucht viel mehr Platz für dieselbe Energie.', ok: 1 }, { t: 'Wasserstoff ist schwerer als Benzin, der Wagen wird langsamer.', fb: 'Er ist viel leichter. Das Problem ist sein Volumen.' }, { t: 'Wasserstoff enthält pro Liter mehr Energie.', fb: 'Vergleiche die beiden Zahlen pro Liter.' }],
          ok: 'Pro Kilogramm enthält Wasserstoff sehr viel Energie, pro Liter aber wenig. Deshalb sind Speicherung und Transport die großen Aufgaben.' })
      },
    ]
  },
  {
    block: 4, title: 'Korrosion und Korrosionsschutz', sub: 'C13 5',
    steps: [
      /*@ein*/
      { id: 'ko0e1', pts: 1, ein: 1, erst: 1,
        q: 'Vier Eisennägel liegen eine Woche lang: in trockener Luft, in Leitungswasser, in Salzwasser und in abgekochtem Wasser unter einer Ölschicht. Welche rosten?',
        how: 'Lass eine Woche vergehen.',
        scene: ctx => reihe(ctx, 'Vier Reagenzgläser mit je einem Eisennagel', [['trockene Luft', 'mit Trockenmittel'], ['Leitungswasser', ''], ['Salzwasser', ''], ['ohne Luft', 'Öl darüber']],
          [['Eine Woche später', i => [['#e8eef8', '#c8a080', '#a8502a', '#cfe3ff'][i], [0.1, 0.5, 0.75, 0.35][i], i === 1 || i === 2 ? '#8a3a1a' : null], 'Leitungswasser: Rost. Salzwasser: viel Rost. Trockene Luft und ohne Luft: kein Rost.']],
          { fill: [0, 0.45, 0.45, 0.45], extra: (i, x, spaeter) => { const rost = spaeter && (i === 1 || i === 2); /* Nagel in jedem Glas; trockenes Glas mit Trockenmittel, Ölschicht über abgekochtem Wasser */
            return `<rect x="${x - 3}" y="292" width="6" height="84" rx="1" fill="${rost ? (i === 2 ? '#8a3a1a' : '#a0602a') : '#9aa0aa'}"/><rect x="${x - 8}" y="288" width="16" height="5" rx="1" fill="${rost ? '#8a4a2a' : '#9aa0aa'}"/><path d="M${x - 3} 376l3 8l3 -8z" fill="#9aa0aa"/>`
              + (i === 0 ? `<path d="M${x - 16} 384h32" stroke="#f1f3f8" stroke-width="6" stroke-dasharray="3 2"/>` : '') + (i === 3 ? `<rect x="${x - 17}" y="305" width="34" height="10" fill="#e8c84a" opacity=".7"/>` : ''); } }),
        ui: Task.mc({ opts: [{ t: 'Nur die Nägel mit Wasser und Sauerstoff', ok: 1 }, { t: 'Alle vier, nur verschieden schnell', fb: 'In trockener Luft und unter Öl bleibt der Nagel blank.' }, { t: 'Nur der Nagel, der in trockener Luft liegt', fb: 'Ohne Wasser rostet Eisen nicht.' }],
          ok: 'Rosten braucht Wasser und Sauerstoff. Salz beschleunigt es. Warum, zeigen die nächsten Folien.' })
      },
      /*@/ein*/
      {
        id: 'ko1', pts: 2, erst: { max: 1 },
        q: 'Ein Wassertropfen liegt auf Eisen. Nach einiger Zeit ist die Mitte angefressen, am Rand bildet sich Rost. Wo wird Eisen oxidiert, wo Sauerstoff reduziert?',
        how: 'Lass die Zeit laufen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Schnitt durch einen Wassertropfen auf einem Eisenblech'), G = sv('g', {}); s.append(G);
          const set = k => { G.innerHTML = ''; G.append(sv('rect', { x: 20, y: 150, width: 380, height: 40, fill: '#8a93a6' }), sv('path', { d: 'M80 150C110 60 310 60 340 150Z', fill: '#7fb0ff', opacity: 0.35 }));
            if (k) { G.append(sv('path', { d: `M180 150q30 ${12 * k} 60 0`, fill: '#3a3f4a' })); tx(G, 210, 120, 'Eisen gibt Elektronen ab', 'sm'); [100, 320].forEach(x => G.append(sv('ellipse', { cx: x, cy: 146, rx: 18, ry: 5 * k, fill: '#b8501c' }))); tx(G, 14, 96, 'O₂ nimmt Elektronen auf', 'sm', 'start'); G.append(sv('path', { d: 'M70 102L98 142', stroke: '#9fb0d8', 'stroke-width': 1.2 })); tx(G, 14, 80, 'am Tropfenrand:', 'dim sm', 'start'); G.append(sv('path', { d: 'M200 172H110M118 166l-8 6l8 6', stroke: '#7fb0ff', 'stroke-width': 2, fill: 'none' })); }
            tx(G, 210, 30, ['Anfang', 'nach einem Tag', 'nach einer Woche'][k], 'y sm'); };
          slider(ctx, { label: 'Zeit', min: 0, max: 2, step: 1, value: 0, fmt: k => ['Anfang', '1 Tag', '1 Woche'][k], on: k => { set(k); ctx.cap(k ? 'Verfolge die Elektronen: Wo starten sie, wo kommen sie an?' : ''); } }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'In der Mitte wird Eisen oxidiert, am Rand Sauerstoff reduziert.', ok: 1 }, { t: 'Am Rand wird Eisen oxidiert, in der Mitte Sauerstoff reduziert.', fb: 'Angefressen ist die Mitte: Dort geht Eisen in Lösung.' }, { t: 'Überall gleichmäßig', fb: 'Beobachte, wo das Metall verschwindet und wo Rost entsteht.' }],
          ok: 'Tropfenmitte und Tropfenrand bilden zusammen eine galvanische Zelle. Sauerstoffkorrosion: Fe²⁺ und OH⁻ bilden Eisenhydroxid, das mit weiterem Sauerstoff zu Rost wird. In saurer Lösung nimmt H⁺ die Elektronen auf: Säurekorrosion, dabei entsteht Wasserstoff.' })
      },
      {
        id: 'kor', pts: 2, erst: 1,
        q: 'Ergänze die Teilgleichungen der Sauerstoffkorrosion.',
        how: 'Verfolge die Elektronen im Tropfen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Wassertropfen auf Eisen: Elektronen fließen im Metall von der Mitte zum Rand'), G = sv('g', {}); s.append(sv('rect', { x: 20, y: 140, width: 380, height: 40, fill: '#8a8e96' }), sv('path', { d: 'M80 140Q210 20 340 140Z', fill: '#7fb0ff', opacity: 0.35 }), G); let on = false;
          const draw = () => { G.innerHTML = ''; tx(G, 210, 132, 'Fe → Fe²⁺', 'sm'); tx(G, 100, 118, 'O₂ → OH⁻', 'sm'); tx(G, 320, 118, 'O₂ → OH⁻', 'sm'); if (on) G.innerHTML += XELEKTR('M210 160H110', 4, 1.5) + XELEKTR('M210 160H310', 4, 1.5); };
          sbtn(ctx, 'Elektronen zeigen', b => { on = !on; b.textContent = on ? 'Elektronen ausblenden' : 'Elektronen zeigen'; draw(); }); draw(); return s;
        },
        ui: Task.slots({ reuse: true, html: 'Oxidation: Fe → Fe²⁺ + [[0]]<br>Reduktion: O₂ + 2 H₂O + [[1]] → 4 OH⁻', chips: [C('2 e⁻', '2 e⁻'), C('4 e⁻', '4 e⁻'), C('e⁻', 'e⁻')], want: ['2 e⁻', '4 e⁻'],
          ok: 'Damit die Elektronen aufgehen, laufen zwei Oxidationen auf eine Reduktion: 2 Fe + O₂ + 2 H₂O → 2 Fe(OH)₂. Mit weiterem Sauerstoff entsteht Rost.' })
      },
      {
        id: 'kos', pts: 2, erst: { max: 1 },
        q: 'Im Winter rosten Autos schneller, wenn Salz gestreut wird. Warum?',
        how: 'Gib Salz ins Wasser.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Leitfähigkeit von Wasser mit und ohne Salz, daneben die Rostmenge'), G = sv('g', {}); s.append(G);
          const set = k => { G.innerHTML = ''; G.append(sv('rect', { x: 60, y: 140 - 20 - 80 * k, width: 70, height: 20 + 80 * k, fill: '#ffc52e' }), sv('rect', { x: 260, y: 140 - 20 - 70 * k, width: 70, height: 20 + 70 * k, fill: '#a8502a' })); tx(G, 95, 162, 'Leitfähigkeit', 'sm'); tx(G, 295, 162, 'Rost nach einer Woche', 'sm'); };
          slider(ctx, { label: 'Salz', min: 0, max: 1, step: 0.5, value: 0, fmt: v => ['kein', 'wenig', 'viel'][v * 2], on: set }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Salzwasser leitet den elektrischen Strom besser.', ok: 1 }, { t: 'Salz ist selbst ein besonders starkes Oxidationsmittel.', fb: 'Na⁺ und Cl⁻ nehmen hier keine Elektronen auf. Sie leiten den Strom.' }, { t: 'Salz macht das Wasser wärmer.', fb: 'Salzwasser gefriert sogar erst bei tieferer Temperatur.' }],
          ok: 'Korrosion ist ein kurzgeschlossenes galvanisches Element. Je besser der Elektrolyt leitet, desto schneller läuft sie.' })
      },
      {
        id: 'ko2', pts: 2, erst: 1,
        q: 'Ein Eisenblech ist mit einer Kupferniete verbunden, beides liegt in Salzwasser. Welches Metall korrodiert, und warum schneller als ohne das Kupfer?',
        how: 'Verbinde die Metalle.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eisenblech mit Kupferniete in Salzwasser'), G = sv('g', {}); s.append(G); let v = false;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 20, y: 70, width: 380, height: 110, fill: '#7fb0ff', opacity: 0.18 }), sv('rect', { x: 60, y: 110, width: 220, height: 24, fill: '#8a93a6' }), sv('rect', { x: v ? 280 : 320, y: 104, width: 40, height: 36, rx: 6, fill: '#c8743a' }));
            tx(G, 170, 160, 'Eisen', 'sm'); tx(G, v ? 300 : 340, 160, 'Kupfer', 'sm');
            if (v) { G.innerHTML += XELEKTR('M120 122H300', 4, 1.6); tx(G, 120, 94, 'Fe → Fe²⁺ + 2 e⁻', 'sm'); tx(G, 300, 90, 'O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻', 'sm'); [90, 140, 200].forEach(x => G.append(sv('circle', { cx: x, cy: 108, r: 4, fill: '#b8501c' }))); } };
          sbtn(ctx, 'Verbinden', b => { v = !v; b.textContent = v ? 'Trennen' : 'Verbinden'; draw(); ctx.cap(v ? 'Blau: Elektronen. Woher kommen sie, wohin fließen sie?' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Eisen, weil es unedler ist und Elektronen an das Kupfer abgibt.', ok: 1 }, { t: 'Das Kupfer, weil es edler ist und Elektronen an das Eisen abgibt.', fb: 'Edle Metalle geben schwerer Elektronen ab.' }, { t: 'Keines, Salzwasser greift Metalle nicht an.', fb: 'Salzwasser leitet und beschleunigt die Korrosion.' }],
          ok: 'Kontaktkorrosion: Zwei verschiedene Metalle im Elektrolyten bilden ein galvanisches Element. Das unedlere Metall wird zur Anode und löst sich auf.' })
      },
      {
        id: 'ko3', pts: 2, erst: 1,
        q: 'Ein verzinkter Eimer rostet auch an einem Kratzer nicht. Verzinntes Eisen (Konservendose) rostet an einem Kratzer dagegen besonders schnell. Warum?' + HW('Standardpotentiale: Zink −0,76 V, Eisen −0,41 V, Zinn −0,14 V.'),
        how: 'Kratze die Schutzschicht an.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eisen mit Zinkschicht und Eisen mit Zinnschicht, jeweils mit einem Kratzer'), G = sv('g', {}); s.append(G); let kr = false;
          let t = 0; /* Wassertropfen über dem Kratzer; Zink löst sich und weicht zurück, beim Zinn rostet das Eisen unter der Schicht */
          const draw = () => { G.innerHTML = ''; [[110, 'Zink', '#b8c0cc', 1], [310, 'Zinn', '#e3e8f2', 0]].forEach(([x, n, c, opf]) => { const w = kr ? (opf ? 8 + 18 * t : 8) : 0, r = kr && !opf ? 6 + 22 * t : 0;
              G.append(sv('rect', { x: x - 80, y: 100, width: 160, height: 30, fill: '#8a93a6' }), sv('rect', { x: x - 80, y: 92, width: 80 - w, height: 8, fill: c }), sv('rect', { x: x + w, y: 92, width: 80 - w, height: 8, fill: c }));
              if (kr) { G.append(sv('path', { d: `M${x - 30} 92Q${x - 28} 62 ${x} 60Q${x + 28} 62 ${x + 30} 92Z`, fill: '#7fb0ff', opacity: 0.3, stroke: '#7fb0ff', 'stroke-opacity': 0.6 }), sv('rect', { x: x - 8, y: 100, width: 16, height: 3, fill: '#5a6070' }));
                if (r) G.append(sv('ellipse', { cx: x, cy: 104, rx: r, ry: 4 + 6 * t, fill: '#b8501c' }));
                const [x1, x2] = opf ? [x - w - 14, x - 4] : [x - 4, x - r - 16]; G.append(sv('path', { d: `M${x1} 120H${x2}`, stroke: '#ffc52e', 'stroke-width': 2 })); spitze(G, x2, 120, x2 > x1 ? 0 : Math.PI, '#ffc52e'); tx(G, (x1 + x2) / 2, 140, 'e⁻', 'y sm');
                tx(G, x, 166, opf ? 'Zink löst sich' : 'Eisen rostet', opf ? 'g sm' : 'r sm'); tx(G, x + 40, 58, 'Wasser', 'dim sm', 'start'); }
              tx(G, x, 30, `Eisen, ${n === 'Zink' ? 'verzinkt' : 'verzinnt'}`, 'sm'); }); };
          ctx.add({ tick(dt) { if (kr && t < 1) { t = Math.min(1, t + dt / 4); draw(); } } });
          sbtn(ctx, 'Kratzer', b => { kr = !kr; t = 0; b.textContent = kr ? 'unversehrt' : 'Kratzer'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zink ist unedler als Eisen und löst sich an seiner Stelle auf. Zinn ist edler, dann löst sich das Eisen auf.', ok: 1 }, { t: 'Zink ist härter als Zinn.', fb: 'Auf die Härte kommt es nach dem Kratzer nicht mehr an.' }, { t: 'Zinn reagiert mit Eisen zu Rost.', fb: 'Rost ist Eisenoxid, Zinn ist daran nicht beteiligt.' }],
          ok: 'Eine Zinkschicht schützt passiv als Überzug und aktiv als Opferanode. Schiffe und Rohrleitungen tragen Blöcke aus Magnesium oder Zink, die sich statt des Stahls auflösen.' })
      },
      {
        id: 'kog', pts: 2, erst: 2,
        q: 'Ein Eisenteil soll elektrolytisch verzinkt werden. Es hängt in Zinksulfatlösung. An welchen Pol der Spannungsquelle gehört es?',
        how: 'Schließe das Werkstück an.',
        scene: ctx => {
          const s = XBILD(ctx, 'Becherglas mit Zinksulfatlösung, eine Zinkelektrode und ein Eisenteil, verbunden mit einem Netzgerät', 20, 420), G = xg(s, ''); let pol = 0, t = 0;
          const draw = () => { G.innerHTML = XBECHER(120, 220, 280, 172, 0.7, '#dfe6f2', 0.4) + XNETZ(185, 24, '3,0', pol ? '0,50' : '0,00', !!pol) + `<rect x="160" y="200" width="16" height="170" fill="#9aa6b8"/><rect x="340" y="200" width="24" height="150" fill="${pol === 1 ? XMIX('#5a5e68', '#c8ccd6', Math.min(1, t)) : '#5a5e68'}"/>`
              + (pol === 1 ? XKABEL('M168 200V150H295V122', '#e0463b') + XKABEL('M352 200V164H225V122', '#2f6fd6') : pol === 2 ? XKABEL('M168 200V150H225V122', '#2f6fd6') + XKABEL('M352 200V164H295V122', '#e0463b') : '') + `<text x="208" y="122" font-size="16" fill="#7fb0ff" text-anchor="end">−</text><text x="312" y="122" font-size="16" fill="#ff8a80">+</text>` + `<text x="168" y="412" font-size="12.5" fill="#dfe6f5" text-anchor="middle">Zink</text><text x="352" y="412" font-size="12.5" fill="#dfe6f5" text-anchor="middle">Eisenteil</text>`; };
          ctx.add({ tick(dt) { if (pol === 1 && t < 1) { t += dt / 3; draw(); } } });
          sbtn(ctx, 'Eisen an den Minuspol', () => { pol = 1; t = 0; draw(); ctx.cap('Auf dem Eisen wächst eine silbrige Zinkschicht.'); }); sbtn(ctx, 'Eisen an den Pluspol', () => { pol = 2; t = 0; draw(); ctx.cap('Das Eisen würde sich jetzt auflösen.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'An den Minuspol: Dort werden Zink-Ionen zu Zink reduziert.', ok: 1 }, { t: 'An den Pluspol, weil dort Elektronen ankommen.', fb: 'Am Pluspol werden Elektronen abgezogen: Dort wird oxidiert.' }, { t: 'Egal, Hauptsache Strom fließt.', fb: 'Am falschen Pol löst sich das Eisen auf.' }],
          ok: 'Zn²⁺ + 2 e⁻ → Zn am Werkstück. Die Zinkelektrode am Pluspol löst sich auf und ergänzt die Zink-Ionen.' })
      },
      {
        id: 'ko4', pts: 2, erst: 2,
        q: 'Aluminium ist unedler als Eisen (Standardpotential −1,66 V). Trotzdem korrodieren Fensterrahmen aus Aluminium kaum. Warum?',
        how: 'Kratze beide Metalle an und lass sie an feuchter Luft liegen.',
        scene: ctx => VERGL(ctx, 'Schnitt durch zwei Metalle an feuchter Luft: links Eisen, rechts Aluminium mit dünner Oxidschicht', 230, 210, 'Nach einigen Wochen am Kratzer', [['Eisen', 'Eisen ankratzen', 'lockerer Rost, das Loch wird tiefer'], ['Aluminium', 'Aluminium ankratzen', 'dünne Schicht, das Loch bleibt gleich']], (i, f) => { const x = 20 + i * 250, k = Math.min(1, f * 5), z = Math.max(0, (f - 0.2) / 0.8), r = RND(4); let g = `<rect x="${x}" y="300" width="230" height="80" rx="3" fill="${i ? '#c8ccd6' : '#8a93a6'}"/>`;
            g += i ? `<rect x="${x}" y="294" width="${k ? 90 : 230}" height="6" fill="#7fe0a0"/>` + (k ? `<rect x="${x + 140}" y="294" width="90" height="6" fill="#7fe0a0"/>` : '') : '';
            if (k) g += `<path d="M${x + 90} 299h50l-8 ${12 * k}h-34Z" fill="#0c0640"/>`;
            if (i && z) g += `<path d="M${x + 90} 300l8 ${12}h34l8 -12" stroke="#7fe0a0" stroke-width="5" fill="none" opacity="${z}"/>`;
            if (!i && z) { g += `<path d="M${x + 90 - 34 * z} 300q${25 + 34 * z} ${70 * z + 14} ${50 + 68 * z} 0Z" fill="#7a3a1a"/>`; for (let n = 0; n < 40 * z; n++) g += `<circle cx="${(x + 60 + r() * 110).toFixed(1)}" cy="${(296 - r() * 9).toFixed(1)}" r="${(2 + r() * 3).toFixed(1)}" fill="${r() > 0.5 ? '#b8501c' : '#d8742c'}"/>`; }
            return g + `<text x="${x + 115}" y="${262}" font-size="12.5" fill="#aeb8d0" text-anchor="middle">${i ? 'grün: Oxidschicht, vergrößert' : 'blankes Eisen'}</text><text x="${x + 115}" y="424" font-size="14" fill="#dfe6f5" text-anchor="middle">${i ? 'Aluminium' : 'Eisen'}</text>`; }),
        ui: Task.mc({ opts: [{ t: 'Eine dichte Oxidschicht schützt das Metall darunter.', ok: 1 }, { t: 'Aluminium reagiert grundsätzlich nicht mit Sauerstoff.', fb: 'Es reagiert sogar sehr schnell, darum bildet sich die Schicht.' }, { t: 'Fensterrahmen sind innen aus Eisen.', fb: 'Sie sind aus Aluminium, nur die Oberfläche hat sich verändert.' }],
          ok: 'Bei Eisen ist die Rostschicht porös und blättert ab, darum frisst sich die Korrosion weiter. Für die Verwendung eines Metalls zählt also nicht nur sein Standardpotential.' })
      },
      {
        id: 'koe', pts: 2, erst: 2,
        q: 'Edelstahl enthält neben Eisen mindestens 10,5 % Chrom. Er rostet kaum, obwohl Chrom unedler ist als Eisen. Warum?',
        how: 'Kratze gewöhnliches Eisen und Edelstahl an.',
        scene: ctx => VERGL(ctx, 'Schnitt durch zwei Metalle an feuchter Luft: links Eisen, rechts Edelstahl mit dünner Chromoxidschicht', 230, 210, 'Nach einigen Wochen am Kratzer', [['Eisen', 'Eisen ankratzen', 'lockerer Rost, das Loch wird tiefer'], ['Edelstahl', 'Edelstahl ankratzen', 'die Schicht ist wieder geschlossen']], (i, f) => { const x = 20 + i * 250, k = Math.min(1, f * 5), z = Math.max(0, (f - 0.2) / 0.8), r = RND(4); let g = `<rect x="${x}" y="300" width="230" height="80" rx="3" fill="${i ? '#b4bccb' : '#8a93a6'}"/>`;
            g += i ? `<rect x="${x}" y="294" width="${k ? 90 : 230}" height="6" fill="#7fe0a0"/>` + (k ? `<rect x="${x + 140}" y="294" width="90" height="6" fill="#7fe0a0"/>` : '') : '';
            if (k) g += `<path d="M${x + 90} 299h50l-8 ${12 * k}h-34Z" fill="#0c0640"/>`;
            if (i && z) g += `<path d="M${x + 90} 300l8 ${12}h34l8 -12" stroke="#7fe0a0" stroke-width="5" fill="none" opacity="${z}"/>`;
            if (!i && z) { g += `<path d="M${x + 90 - 34 * z} 300q${25 + 34 * z} ${70 * z + 14} ${50 + 68 * z} 0Z" fill="#7a3a1a"/>`; for (let n = 0; n < 40 * z; n++) g += `<circle cx="${(x + 60 + r() * 110).toFixed(1)}" cy="${(296 - r() * 9).toFixed(1)}" r="${(2 + r() * 3).toFixed(1)}" fill="${r() > 0.5 ? '#b8501c' : '#d8742c'}"/>`; }
            return g + `<text x="${x + 115}" y="${262}" font-size="12.5" fill="#aeb8d0" text-anchor="middle">${i ? 'grün: Oxidschicht, vergrößert' : 'blankes Eisen'}</text><text x="${x + 115}" y="424" font-size="14" fill="#dfe6f5" text-anchor="middle">${i ? 'Edelstahl' : 'Eisen'}</text>`; }),
        ui: Task.mc({ opts: [{ t: 'Chrom bildet eine dichte, unsichtbare Oxidschicht.', ok: 1 }, { t: 'Chrom ist edler als Eisen.', fb: 'Chrom ist unedler. Gerade darum oxidiert es zuerst und bildet die Schutzschicht.' }, { t: 'Edelstahl ist mit einem farblosen Schutzlack überzogen.', fb: 'Edelstahl ist blank. Die Schutzschicht ist unsichtbar dünn.' }],
          ok: 'Wie beim Aluminium schützt eine Passivschicht. Bei Edelstahl heilt sie sich selbst, solange genug Sauerstoff an die Oberfläche kommt.' })
      },
      {
        id: 'kof', pts: 2, erst: 1,
        q: 'Eine Gasleitung im Boden wird mit dem Minuspol einer Gleichspannungsquelle verbunden, der Pluspol mit einem Metallblock im Boden daneben. Wie schützt das die Leitung?',
        how: 'Schalte die Spannung ein.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Rohrleitung im Erdreich, Spannungsquelle und Hilfselektrode'), G = sv('g', {}); s.append(sv('rect', { x: 0, y: 60, width: 420, height: 140, fill: '#5a4a3a' }), G); let an = false;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 20, y: 140, width: 260, height: 24, rx: 12, fill: '#8a8e96' }), sv('rect', { x: 340, y: 110, width: 24, height: 60, fill: '#5a5e68' }), sv('rect', { x: 170, y: 14, width: 80, height: 34, rx: 6, fill: '#3b4256' })); tx(G, 210, 36, an ? 'an' : 'aus', 'sm'); G.innerHTML += XKABEL('M190 48V140', '#2f6fd6') + XKABEL('M230 48V80H352V110', '#e0463b') + `<text x="182" y="66" font-size="16" fill="#7fb0ff" text-anchor="end">−</text><text x="238" y="66" font-size="16" fill="#ff8a80">+</text>`; if (an) G.innerHTML += XELEKTR('M190 60V140', 3, 1.2); tx(G, 150, 190, 'Rohrleitung', 'sm'); tx(G, 352, 190, 'Hilfselektrode', 'sm'); };
          sbtn(ctx, 'Spannung an', b => { an = !an; b.textContent = an ? 'Spannung aus' : 'Spannung an'; draw(); ctx.cap(an ? 'Blau: Elektronen. Wohin strömen sie?' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Leitung erhält ständig Elektronen, sodass Eisen nicht oxidiert wird.', ok: 1 }, { t: 'Der Strom heizt die Leitung, damit sie trocken bleibt.', fb: 'Die Ströme sind klein. Es geht um die Richtung der Elektronen.' }, { t: 'Der Strom stößt das Wasser ab.', fb: 'Die Elektronen machen das Eisen zur Kathode, an der nur reduziert wird.' }],
          ok: 'Kathodischer Schutz mit Fremdstrom: Die Leitung wird zur Kathode. Statt des Eisens wird die Hilfselektrode angegriffen.' })
      },
      {
        id: 'ko5', pts: 2, erst: 4,
        q: 'Korrosion kostet viel Geld und Rohstoffe. Ordne die Schutzmaßnahmen zu.' + HW('Passiv: Eine Schicht trennt das Metall von Wasser und Sauerstoff. Aktiv: Man greift in die Redoxreaktion ein.'),
        how: 'Tippe auf die Beispiele.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Beispiele für Korrosionsschutz'), P = [['Lack', 'Eine Farbschicht hält Wasser und Sauerstoff fern.'], ['Opferanode', 'Ein Magnesiumblock am Schiff löst sich anstelle des Stahls auf.'], ['Kunststoff', 'Eine Kunststoffschicht umhüllt das Rohr.'], ['Fremdstrom', 'Eine Spannungsquelle liefert dem Stahl Elektronen, er wird nicht oxidiert.']];
          P.forEach(([n, t], i) => { const x = 60 + i * 100, r = sv('rect', { x: x - 44, y: 26, width: 88, height: 118, rx: 10, fill: '#1c2850', stroke: '#7fb0ff' }), ic = sv('g', { transform: `translate(${x} 78)`, style: 'pointer-events:none' }); ic.innerHTML = ['<rect x="-30" y="6" width="60" height="22" fill="#a7b0c4"/><rect x="-30" y="-2" width="42" height="9" fill="#d0403a"/><path d="M4 -4l22 -34l9 6l-22 33z" fill="#c89050"/><path d="M-2 6q0 -14 8 -14l9 6q-4 8 -17 8z" fill="#3b4256"/>', '<path d="M-34 -24h68q-4 34 -20 40h-34q-12 -10 -14 -40z" fill="#8f9cc0"/><path d="M-36 -6q9 -5 18 0t18 0t18 0t18 0v36h-72z" fill="#3f8fd0" opacity=".55"/><rect x="-12" y="15" width="24" height="10" rx="2" fill="#ffffff"/><path d="M-8 25v4M0 25v5M8 25v4" stroke="#a8e6ff" stroke-width="2" stroke-dasharray="2 2"/>', '<rect x="-34" y="-14" width="50" height="36" fill="#2f9a5a"/><rect x="14" y="-8" width="20" height="24" fill="#a7b0c4"/><ellipse cx="34" cy="4" rx="4" ry="12" fill="#3b4256"/>', '<rect x="-34" y="10" width="46" height="16" rx="4" fill="#a7b0c4"/><rect x="22" y="0" width="10" height="28" rx="2" fill="#5a6278"/><rect x="-16" y="-34" width="34" height="20" rx="4" fill="#e0b52e"/><path d="M-11 -24h8M6 -24h8M10 -28v8" stroke="#1b2030" stroke-width="2"/><path d="M-10 -14V10M12 -14V-8H27V0" fill="none" stroke="#ff8a80" stroke-width="2.4"/>'][i]; s.append(r, ic); const w = tx(s, x, 134, n, 'sm'); w.style.fontSize = '11px'; w.style.pointerEvents = 'none'; tap(r, () => ctx.cap(t), n); });
          return s;
        },
        ui: Task.classify({ cats: ['passiv', 'aktiv'],
          items: [{ t: 'Lackieren', a: 0 }, { t: 'Opferanode aus Magnesium', a: 1 }, { t: 'Kunststoffbeschichtung', a: 0 }, { t: 'Schutz durch Fremdstrom', a: 1 }],
          ok: 'Korrosionsschutz spart Rohstoffe und Energie für neue Metalle. Wer bewertet, wägt Kosten, Lebensdauer und Umweltfolgen ab, etwa wenn sich Zink aus Opferanoden im Wasser löst.' })
      },
    ]
  },
  {
    block: 4, title: 'Kreisläufe und Ressourcen', sub: 'C13 5',
    steps: [
      /*@ein*/
      { id: 'kr0e1', pts: 1, ein: 1, erst: 1,
        q: 'Neues Aluminium aus Erz braucht etwa 15 kWh je Kilogramm, recyceltes etwa 0,75 kWh. Wie viel Energie spart das Recycling ungefähr?',
        how: 'Vergleiche die Balken.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Energiebedarf für 1 kg Aluminium: neu und recycelt'), G = sv('g', {}); s.append(G); let r = false;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 60, y: 40, width: 300, height: 36, fill: '#ff8a80' })); tx(G, 54, 64, 'neu', 'sm', 'end'); if (r) { G.append(sv('rect', { x: 60, y: 100, width: 15, height: 36, fill: '#5fd17a' })); tx(G, 82, 124, 'recycelt', 'sm', 'start'); } };
          sbtn(ctx, 'Recycelt zeigen', b => { r = !r; b.textContent = r ? 'Ausblenden' : 'Recycelt zeigen'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Etwa 95 %', ok: 1 }, { t: 'Etwa 50 %', fb: 'Vergleiche die Länge der Balken: Recycelt ist nur ein Zwanzigstel.' }, { t: 'Gar nichts, Schmelzen braucht genauso viel', fb: 'Beim Recycling fällt die Elektrolyse weg, und genau die braucht fast alle Energie.' }],
          ok: 'Für neues Aluminium muss Aluminiumoxid elektrolysiert werden. Recycling braucht nur das Umschmelzen. Kreisläufe sparen Energie und Rohstoffe.' })
      },
      /*@/ein*/
      {
        id: 'kra', pts: 2, erst: 1,
        q: 'Die Atomökonomie gibt an, welcher Anteil der Masse der Edukte im gewünschten Produkt landet. Kalk wird zu Branntkalk gebrannt: CaCO₃ → CaO + CO₂. Molare Massen: CaCO₃ 100 g/mol, CaO 56 g/mol. Wie groß ist die Atomökonomie?',
        how: 'Zerlege 100 g Kalk.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Masse der Edukte und Produkte beim Kalkbrennen'), G = sv('g', {}); s.append(G); let z = false;
          const draw = () => { G.innerHTML = ''; if (!z) { G.append(sv('rect', { x: 60, y: 60, width: 300, height: 40, fill: '#e8e4dc' })); tx(G, 210, 86, 'CaCO₃, 100 g', 'sm').style.fill = '#0b1022'; } else { G.append(sv('rect', { x: 60, y: 60, width: 168, height: 40, fill: '#5fd17a' }), sv('rect', { x: 228, y: 60, width: 132, height: 40, fill: '#9aa6c4' })); tx(G, 144, 86, 'CaO', 'sm').style.fill = '#0b1022'; tx(G, 294, 86, 'CO₂', 'sm').style.fill = '#0b1022'; tx(G, 210, 130, 'Produkt   und   Nebenprodukt', 'dim sm'); } };
          sbtn(ctx, 'Brennen', b => { z = !z; b.textContent = z ? 'Zurück' : 'Brennen'; draw(); }); draw(); return s;
        },
        ui: Task.num({ sym: 'Atomökonomie', post: '%', v: 56, tol: 0.5, nopm: true, diag: v => v === 44 ? 'Das ist der Anteil des CO₂. Gewünscht ist der Branntkalk.' : null,
          ok: `${Z(`${FR('56 g', '100 g')} = 56 %`)}. Der Rest entweicht als CO₂. Additionen erreichen dagegen 100 %, weil alle Atome im Produkt landen.` })
      },
      {
        id: 'krg', pts: 2, erst: 1,
        q: 'Die „Grüne Chemie“ sucht Verfahren, die Menschen und Umwelt weniger belasten. Ordne zu.',
        how: 'Vergleiche zwei Wege zum selben Produkt.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Zwei Wege zum selben Produkt: viel Abfall oder wenig Abfall'), G = sv('g', {}); s.append(G); let w = 0;
          const draw = () => { G.innerHTML = ''; const A = w ? [1, 0.1] : [1, 1.4]; G.append(sv('rect', { x: 60, y: 60, width: 120, height: 40, fill: '#5fd17a' }), sv('rect', { x: 200, y: 60, width: 120 * A[1], height: 40, fill: '#a8502a' })); tx(G, 120, 86, 'Produkt', 'sm').style.fill = '#0b1022'; tx(G, 200 + 60 * A[1], 120, 'Abfall', 'dim sm'); tx(G, 210, 30, w ? 'Weg B: Katalysator, Wasser als Lösemittel' : 'Weg A: viel Reagenz, giftiges Lösemittel', 'sm'); };
          sbtn(ctx, 'Anderer Weg', () => { w ^= 1; draw(); }); draw(); return s;
        },
        ui: Task.classify({ cats: ['grüner', 'weniger grün'],
          items: [{ t: 'Ein Katalysator statt großer Mengen Reagenz', a: 0 }, { t: 'Wasser statt Dichlormethan als Lösemittel', a: 0 }, { t: 'Reaktion bei Raumtemperatur statt bei 300 °C', a: 0 }, { t: 'Abfall entsorgen statt vermeiden', a: 1 }, { t: 'Rohstoff aus Erdöl, obwohl es einen nachwachsenden gibt', a: 1 }],
          ok: 'Abfall vermeiden, Energie sparen, ungefährliche Stoffe und nachwachsende Rohstoffe nutzen: Das sind Leitlinien der Grünen Chemie.' })
      },
      {
        id: 'krk', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Bioethanol aus Zuckerrüben gilt als annähernd klimaneutral, Benzin nicht. Warum?',
        how: 'Verfolge den Kohlenstoff.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Kohlenstoffkreislauf: Pflanze, Ethanol, Verbrennung, CO₂ in der Luft'), G = sv('g', {}); s.append(G); let k = 0;
          const P = [[80, 120, 'Rübe wächst'], [210, 140, 'Bioethanol'], [340, 120, 'Motor'], [210, 56, 'CO₂ in der Luft']];
          const draw = () => { G.innerHTML = ''; P.forEach(([x, y, n], i) => { G.append(sv('circle', { cx: x, cy: y, r: 26, fill: i === k ? '#5fd17a' : '#2a3560', stroke: '#8a93a6' })); tx(G, x, i === 3 ? y - 34 : y + 44, n, 'sm'); }); G.append(sv('path', { d: 'M106 120Q140 150 184 140M236 140Q290 150 314 120M330 94Q300 60 236 56M184 56Q110 60 90 94', stroke: '#9fb0d8', fill: 'none', 'stroke-dasharray': '4 4' })); };
          sbtn(ctx, 'Weiter im Kreis', () => { k = (k + 1) % 4; draw(); ctx.cap(['Die Pflanze nimmt CO₂ aus der Luft auf.', 'Der Kohlenstoff steckt jetzt im Ethanol.', 'Beim Verbrennen wird CO₂ frei.', 'Dasselbe CO₂ steht der nächsten Ernte zur Verfügung.'][k]); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Pflanze hat das CO₂ zuvor der Luft entnommen.', ok: 1 }, { t: 'Bioethanol verbrennt ohne CO₂.', fb: 'Auch Ethanol verbrennt zu CO₂ und Wasser.' }, { t: 'Zuckerrüben speichern das CO₂ auf Dauer fest im Boden.', fb: 'Der Kohlenstoff wird mit dem Ethanol verbrannt.' }],
          ok: '„Annähernd“, weil Anbau, Dünger und Transport selbst Energie brauchen. Benzin setzt Kohlenstoff frei, der Millionen Jahre im Boden lag.' })
      },
      {
        id: 'krm', pts: 2, erst: { max: 1 },
        q: 'Eine Tonne Golderz enthält etwa 5 g Gold, eine Tonne alter Handys etwa 250 g. Um welchen Faktor ist die „Stadtmine“ ergiebiger?',
        how: 'Vergleiche die Goldmengen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Goldgehalt in einer Tonne Erz und in einer Tonne Handys'), G = sv('g', {}); s.append(G);
          const set = k => { G.innerHTML = ''; [[5, 'Erz'], [250, 'Handys']].forEach(([m, n], i) => { const v = k ? m : m / 50; G.append(sv('rect', { x: 140, y: 40 + i * 60, width: Math.max(2, v), height: 36, fill: '#e8c440' })); tx(G, 130, 64 + i * 60, n, 'sm', 'end'); tx(G, 146 + Math.max(2, v), 64 + i * 60, `${m} g`, 'sm', 'start'); }); };
          slider(ctx, { label: 'Maßstab', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? 'gestreckt' : 'normal', on: set }); set(0); return s;
        },
        ui: Task.num({ sym: 'Faktor', v: 50, tol: 0, nopm: true, diag: v => v === 245 ? 'Gefragt ist das Verhältnis, nicht der Unterschied.' : null,
          ok: `${Z(`${FR('250 g', '5 g')} = 50`)}. Außer Gold stecken Kupfer, Silber, Cobalt und seltene Metalle in Elektronikschrott. Sammeln und Recyceln schont Lagerstätten.` })
      },
      {
        id: 'krc', pts: 2, erst: { max: 1 },
        q: 'In der Industrie wird ein Teil des Erdöls für Schaumstoffe durch Kohlenstoffdioxid ersetzt: Ein Katalysator baut CO₂ in die Kunststoffketten ein. Welche Aussage ist fachlich haltbar?',
        how: 'Ersetze Erdöl-Bausteine durch CO₂.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Kunststoffkette aus Bausteinen, ein Teil aus CO₂'), G = sv('g', {}); s.append(G);
          const set = k => { G.innerHTML = ''; for (let i = 0; i < 10; i++) G.append(sv('rect', { x: 30 + i * 36, y: 60, width: 32, height: 32, rx: 6, fill: i < k ? '#9aa6c4' : '#3a3026' })); tx(G, 210, 120, `${k * 10} % der Bausteine aus CO₂`, 'sm'); };
          slider(ctx, { label: 'CO₂-Anteil', min: 0, max: 2, step: 1, value: 0, fmt: v => v * 10 + ' %', on: set }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es spart Erdöl, löst aber das Klimaproblem nicht allein.', ok: 1 }, { t: 'Damit lässt sich das gesamte CO₂ der Welt sinnvoll verwerten.', fb: 'Die Kunststoffmengen sind viel kleiner als der CO₂-Ausstoß.' }, { t: 'Der Kunststoff besteht danach nur noch aus CO₂.', fb: 'Es wird nur ein Teil der Bausteine ersetzt.' }],
          ok: 'CO₂ als Rohstoff ist reaktionsträge und braucht Katalysatoren und Energie. Es ist ein Baustein unter vielen, keine Lösung für alles.' })
      },
      {
        id: 'kre', pts: 2, erst: 5,
        q: 'Ordne die Wege, mit Abfall umzugehen, vom besten zum schlechtesten.',
        how: 'Tippe die Wege an und vergleiche, was erhalten bleibt.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Fünf Wege mit Abfall und was jeweils erhalten bleibt: Gegenstand, Material, Energie'), G = sv('g', {}); s.append(G);
          /* Was bleibt erhalten? Daraus ergibt sich die Rangfolge, ohne dass das Bild sie vorgibt */
          const W = [['Recyceln', [0, 1, 0.5], 'Das Material wird neu verarbeitet; dafür braucht man Energie.'], ['Deponie', [0, 0, 0], 'Alles geht verloren, der Abfall belegt Fläche.'], ['Vermeiden', [1, 1, 1], 'Es entsteht gar kein Abfall: Nichts muss hergestellt werden.'], ['Verbrennen mit Energienutzung', [0, 0, 0.5], 'Nur ein Teil der Energie wird als Wärme oder Strom zurückgewonnen.'], ['Wiederverwenden', [1, 1, 0.8], 'Der Gegenstand wird noch einmal benutzt, etwa eine Pfandflasche. Nur Spülen und Transport brauchen Energie.']], Z3 = ['Gegenstand', 'Material', 'Energie'];
          let k = -1; const draw = () => { G.innerHTML = ''; W.forEach(([n], i) => { const x = 46 + i * 82, r = sv('rect', { x: x - 38, y: 14, width: 76, height: 40, rx: 6, fill: i === k ? '#3b4a7a' : '#2a3560', stroke: i === k ? '#ffc52e' : '#8a93a6' }); G.append(r); const t = tx(G, x, 38, n.split(' ')[0], 'sm'); t.style.fontSize = n.length > 12 ? '9px' : '10.5px'; tap(r, () => { k = i; draw(); ctx.cap(`${n}: ${W[i][2]}`); }, n); });
            Z3.forEach((z, j) => { const y = 90 + j * 36; tx(G, 20, y + 5, z, 'dim sm', 'start'); if (k >= 0) { const ja = W[k][1][j], b = 240 * ja || 30; G.append(sv('rect', { x: 130, y: y - 12, width: b, height: 22, rx: 4, fill: ja > 0.5 ? '#5fd17a' : ja ? '#d09018' : '#ff8a80', opacity: 0.7 })); tx(G, ja ? 130 + b / 2 : 180, y + 5, ja === 1 ? 'bleibt erhalten' : ja > 0.5 ? 'größtenteils erhalten' : ja ? 'teilweise erhalten' : 'geht verloren', 'sm', ja ? 'middle' : 'start'); } });
            tx(G, 210, 204, k < 0 ? 'Tippe einen Weg an.' : 'Je mehr erhalten bleibt, desto besser.', 'dim sm'); };
          draw(); return s;
        },
        ui: Task.slots({ sym: false, html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]', chips: [C('Vermeiden', 'Vermeiden'), C('Wiederverwenden', 'Wiederverwenden'), C('Recyceln', 'Recyceln'), C('Verbrennen mit Energienutzung', 'Verbrennen mit Energienutzung')], want: ['Vermeiden', 'Wiederverwenden', 'Recyceln', 'Verbrennen mit Energienutzung'],
          ok: 'Am besten entsteht Abfall gar nicht. Ganz unten steht das Ablagern auf der Deponie.' })
      },
      {
        id: 'krl', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Eine Ökobilanz erfasst die Umweltwirkung eines Produkts. Was gehört dazu?',
        how: 'Gehe den Lebensweg einer Flasche durch.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Lebensweg einer Flasche in vier Stationen'), G = sv('g', {}); s.append(G); let k = 0; const N = ['Rohstoffe', 'Herstellung', 'Nutzung', 'Entsorgung'];
          const draw = () => { G.innerHTML = ''; N.forEach((n, i) => { G.append(sv('rect', { x: 20 + i * 100, y: 26, width: 86, height: 80, rx: 8, fill: i === k ? '#3a7fe0' : '#2a3560', stroke: i === k ? '#ffc52e' : '#5058b0', 'stroke-width': 2 })); { const q = sv('g', { transform: `translate(${63 + i * 100} 66)` }); q.innerHTML = ['<path d="M-32 26q8 -26 20 -30q10 -14 20 0q14 4 24 30z" fill="#d9b870"/><path d="M-14 10l10 -8M4 14l10 -6" stroke="#a8843c" stroke-width="2"/>', '<path d="M-30 26V0l18 9V0l18 9V0l18 9v17z" fill="#c8ccd6"/><rect x="12" y="-28" width="10" height="34" fill="#8f9cc0"/><path d="M-22 16h8M-6 16h8M10 16h8" stroke="#ffd34d" stroke-width="5"/>', '<path d="M-6 -30h12v13q12 6 12 18v20q0 6 -6 6h-24q-6 0 -6 -6v-20q0 -12 12 -18z" fill="#5fc08a" fill-opacity=".85"/><rect x="-7" y="-35" width="14" height="7" rx="2" fill="#d0403a"/><rect x="-18" y="2" width="36" height="14" fill="#f4f1ea"/><path d="M-12 -6v4" stroke="#fff" stroke-width="3"/>', '<path d="M-22 -14h44l-5 41h-34z" fill="#3f8a5a"/><rect x="-26" y="-22" width="52" height="8" rx="3" fill="#2f6a44"/><path d="M-9 12a10 10 0 1 1 9 6M0 18l5 -5M0 18l6 4" fill="none" stroke="#fff" stroke-width="2.6"/>'][i]; G.append(q); } tx(G, 63 + i * 100, 124, n, 'sm'); if (i < 3) G.append(sv('path', { d: `M${108 + i * 100} 75h10`, stroke: '#9fb0d8', 'stroke-width': 2 })); }); };
          sbtn(ctx, 'Nächste Station', () => { k = (k + 1) % 4; draw(); }); draw(); return s;
        },
        ui: Task.classify({ cats: ['gehört dazu', 'gehört nicht dazu'],
          items: [{ t: 'Energie für das Gewinnen der Rohstoffe', a: 0 }, { t: 'Transportwege', a: 0 }, { t: 'Reinigen und Wiederbefüllen', a: 0 }, { t: 'Recycling oder Verbrennung am Ende', a: 0 }, { t: 'Die Farbe des Etiketts', a: 1 }],
          ok: 'Erst der ganze Lebensweg zeigt, was ein Produkt die Umwelt kostet. Eine leichte Flasche kann besser abschneiden als eine schwere, eine oft befüllte besser als eine Einwegflasche.' })
      },
    ]
  },
];