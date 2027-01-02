'use strict';/*teil*/
const ALLCOURSE = [
  /* ================= Lernbereich 2: Atombau ================= */
  {
    block: 1, title: 'Linien und Ionisierung', sub: 'C12 2',
    steps: [
      /*@ein*/
      { id: 'at1e1', pts: 1, ein: 1, erst: 2,
        q: 'Wasserstoff leuchtet in einer Leuchtröhre rosa. Ein Prisma zerlegt das Licht in seine Farben. Was erscheint auf dem Schirm?',
        how: 'Schalte die Röhre ein und stelle das Prisma in den Strahl.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Leuchtröhre mit Wasserstoff, Prisma und Schirm'), G = sv('g', {}); s.append(G); let an = false, pr = false;
          const L = [[656, 124], [486, 150], [434, 162], [410, 170]]; /* alle Farben zur Prismenbasis (nach unten) abgelenkt, Rot am wenigsten */
          const draw = () => { G.innerHTML = '';
            G.append(sv('rect', { x: 30, y: 60, width: 24, height: 110, rx: 12, fill: an ? '#ff7ac8' : 'none', opacity: an ? 0.8 : 1, stroke: '#d4dcf0', 'stroke-width': 2 }), sv('rect', { x: 36, y: 48, width: 12, height: 14, fill: '#8a93a6' }), sv('rect', { x: 36, y: 168, width: 12, height: 14, fill: '#8a93a6' }));
            tx(G, 42, 204, 'Wasserstoff', 'sm');
            G.append(sv('rect', { x: 330, y: 40, width: 60, height: 150, fill: '#05070f', stroke: '#5058b0' })); tx(G, 360, 208, 'Schirm', 'sm');
            if (pr) { G.append(sv('path', { d: 'M160 150L195 84L230 150Z', fill: '#a8c8ff', opacity: 0.18, stroke: '#d4dcf0', 'stroke-width': 2 })); tx(G, 195, 170, 'Prisma', 'sm'); }
            if (!an) return;
            G.append(sv('path', { d: `M56 115H${pr ? 178 : 330}`, stroke: '#ff9ad6', 'stroke-width': 6, opacity: 0.55 }));
            if (!pr) G.append(sv('rect', { x: 332, y: 106, width: 56, height: 18, fill: '#ff9ad6' }));
            else L.forEach(([l, y]) => G.append(sv('path', { d: `M178 115L214 ${117 + (y - 112) * 0.3}L330 ${y}`, stroke: WLC(l), 'stroke-width': 2.4, fill: 'none', opacity: 0.85 }), sv('rect', { x: 332, y: y - 3, width: 56, height: 6, fill: WLC(l) })));
            ctx.cap(!pr ? 'Ohne Prisma: ein rosa Fleck.' : 'Vier scharfe Linien, dazwischen ist es dunkel.'); };
          sbtn(ctx, 'Röhre ein', b => { an = !an; b.textContent = an ? 'Röhre aus' : 'Röhre ein'; draw(); });
          sbtn(ctx, 'Prisma hinein', b => { pr = !pr; b.textContent = pr ? 'Prisma heraus' : 'Prisma hinein'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Einzelne farbige Linien', ok: 1 }, { t: 'Ein lückenloser Regenbogen', fb: 'So sieht das Licht einer Glühlampe aus. Hier fehlen die meisten Farben.' }, { t: 'Nur ein rosa Fleck', fb: 'Das Prisma zerlegt das Rosa in mehrere Farben.' }],
          ok: 'Wasserstoff sendet nur Licht bestimmter Wellenlängen aus: ein Linienspektrum. Die vier sichtbaren Linien liegen bei 656, 486, 434 und 410 nm.' })
      },
      /*@/ein*/
      {
        id: 'at1', pts: 2, erst: 4,
        q: 'Je kürzer die Wellenlänge, desto mehr Energie trägt das Licht. Welche Wasserstofflinie gehört zum größten Energiesprung im Atom?',
        how: 'Tippe auf die Linien.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Linienspektrum des Wasserstoffs von 380 bis 700 nm'), X = l => 20 + (l - 380) / 320 * 380;
          s.append(sv('rect', { x: 20, y: 40, width: 380, height: 60, fill: '#05070f', stroke: '#5058b0' }));
          for (let l = 400; l <= 700; l += 50) { s.append(sv('line', { x1: X(l), y1: 100, x2: X(l), y2: 106, stroke: '#9fb0d8' })); tx(s, X(l), 120, l, 'dim sm'); } tx(s, 400, 138, 'λ in nm', 'dim sm', 'end');
          const out = tx(s, 210, 28, 'Tippe auf eine Linie.', 'sm');
          [656, 486, 434, 410].forEach(l => { const r = sv('rect', { x: X(l) - 2, y: 40, width: 4, height: 60, fill: WLC(l) }), hit = sv('rect', { x: X(l) - 15, y: 30, width: 30, height: 80, fill: 'transparent' }); s.append(r, hit);
            tap(hit, () => { out.textContent = `λ = ${l} nm: E = ${String((1240 / l).toFixed(2)).replace('.', ',')} eV`; ctx.cap('Energie eines Lichtteilchens: E = 1240 eV·nm geteilt durch λ.'); }, `Linie bei ${l} nm`); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: '410 nm, violett', ok: 1 }, { t: '656 nm, rot', fb: 'Rot hat die größte Wellenlänge, also die kleinste Energie.' }, { t: '486 nm, türkis', fb: 'Es gibt eine Linie mit noch kürzerer Wellenlänge.' }],
          ok: `${Z(`E = ${FR('1240 eV·nm', '410 nm')} ≈ 3,0 eV`)}, bei Rot nur 1,9 eV. Jede Linie gehört zu einem bestimmten Sprung zwischen zwei Energiestufen.` })
      },
      {
        id: 'at2', pts: 2, erst: 4,
        q: 'Die Energiestufen des Wasserstoffatoms liegen bei Eₙ = −13,6 eV geteilt durch n². Die sichtbaren Linien entstehen, wenn ein Elektron auf die Stufe n = 2 zurückfällt. Von welcher Stufe fällt es bei der roten Linie?',
        how: 'Lass das Elektron von verschiedenen Stufen fallen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Energiestufen n = 2 bis 6 des Wasserstoffatoms'), Y = E => 30 + (-E) / 3.4 * 170, G = sv('g', {});
          const E = n => -13.6 / n / n;
          s.append(sv('path', { d: 'M40 214V22', stroke: '#9fb0d8', 'stroke-width': 1.6 })); tx(s, 34, 18, 'E', 'dim sm');
          [2, 3, 4, 5, 6].forEach(n => { s.append(sv('line', { x1: 50, y1: Y(E(n)), x2: 300, y2: Y(E(n)), stroke: '#d4dcf0', 'stroke-width': 1.6 })); tx(s, n === 6 ? 340 : 308, Y(E(n)) + 4, `n = ${n}`, 'sm', 'start'); });
          s.append(sv('line', { x1: 50, y1: 30, x2: 300, y2: 30, stroke: '#9fb0d8', 'stroke-dasharray': '4 4' })); tx(s, 308, 26, 'frei: 0 eV', 'dim sm', 'start');
          tx(s, 175, 226, 'n = 1 liegt weit darunter bei −13,6 eV', 'dim sm'); s.append(G);
          const L = { 3: 656, 4: 486, 5: 434, 6: 410 };
          [3, 4, 5, 6].forEach(n => sbtn(ctx, `von n = ${n}`, () => { const x = 40 + (n - 2) * 50, y1 = Y(E(n)), y2 = Y(E(2)), c = WLC(L[n]);
            G.append(sv('path', { d: `M${x} ${y1}V${y2 - 8}M${x - 5} ${y2 - 12}L${x} ${y2 - 2}L${x + 5} ${y2 - 12}`, stroke: c, 'stroke-width': 3, fill: 'none' }));
            const dE = 13.6 * (0.25 - 1 / n / n); ctx.cap(`n = ${n} → n = 2: ΔE = ${dE.toFixed(2).replace('.', ',')} eV, Licht mit λ = ${L[n]} nm.`); }));
          sbtn(ctx, 'Pfeile löschen', () => { G.innerHTML = ''; ctx.cap(''); }); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Von n = 3', ok: 1 }, { t: 'Von n = 6', fb: 'Von n = 6 ist der Sprung am größten: Das gibt Violett.' }, { t: 'Von n = 1', fb: 'Die sichtbaren Linien enden auf n = 2, sie beginnen nicht auf n = 1.' }],
          ok: 'Von n = 3 nach n = 2: ΔE = 1,9 eV, rotes Licht bei 656 nm. Aus den Linien eines Spektrums lassen sich die Energiestufen der Atomhülle ablesen.' })
      },
      {
        id: 'ate', pts: 2, erst: { max: 1 },
        q: 'Berechne mit Eₙ = −13,6 eV geteilt durch n² die Energie, die beim Sprung von n = 3 nach n = 2 frei wird.',
        how: 'Lies die Energie der Stufen ab.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Energiestufen des Wasserstoffatoms mit ihren Werten'), Y = E => 24 + (-E) / 3.4 * 170, G = sv('g', {}); s.append(G); const E = n => -13.6 / n / n;
          s.append(sv('path', { d: 'M40 206V18', stroke: '#9fb0d8', 'stroke-width': 1.6 })); tx(s, 34, 14, 'E', 'dim sm');
          const set = m => { G.innerHTML = ''; [2, 3, 4, 5].forEach(n => { G.append(sv('line', { x1: 50, y1: Y(E(n)), x2: 260, y2: Y(E(n)), stroke: n === m ? '#ffc52e' : '#d4dcf0', 'stroke-width': n === m ? 2.6 : 1.6 })); tx(G, 268, Y(E(n)) + 4, `n = ${n}`, n === m ? 'y sm' : 'sm', 'start'); });
            const e = E(m); ctx.cap(`E${String(m).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])} = −13,6 eV geteilt durch ${m * m} = ${MI(e.toFixed(2).replace('.', ','))} eV`); };
          slider(ctx, { label: 'Stufe', min: 2, max: 5, step: 1, value: 4, fmt: v => 'n = ' + v, on: set }); set(4); return s;
        },
        ui: Task.num({ sym: 'Δ<i>E</i>', post: 'eV', v: 1.89, tol: 0.03, nopm: true, diag: v => Math.abs(v - 1.51) < 0.02 ? 'Das ist der Betrag von E₃. Bilde die Differenz zu E₂.' : Math.abs(v - 3.4) < 0.02 ? 'Das ist der Betrag von E₂. Bilde die Differenz zu E₃.' : null,
          ok: `${Z('ΔE = E₃ − E₂ = −1,51 eV − (−3,40 eV) ≈ 1,9 eV')}. Das passt zur roten Linie bei 656 nm.` })
      },
      {
        id: 'atk', pts: 2, erst: { max: 1 },
        q: 'Im Natriumatom liegen zwei Energiestufen 2,1 eV auseinander. Welche Wellenlänge hat das Licht, das beim Sprung zwischen ihnen entsteht?' + HW('E = 1240 eV·nm geteilt durch λ, umgestellt: λ = 1240 eV·nm geteilt durch E.'),
        how: 'Verändere den Energiesprung und vergleiche die Farbe.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Zwei Energiestufen mit einstellbarem Abstand und die Farbe des ausgesandten Lichts'), G = sv('g', {}); s.append(G);
          const set = e => { G.innerHTML = ''; const h = e * 50, l = 1240 / e; G.append(sv('line', { x1: 40, y1: 170 - h, x2: 200, y2: 170 - h, stroke: '#d4dcf0', 'stroke-width': 2 }), sv('line', { x1: 40, y1: 170, x2: 200, y2: 170, stroke: '#d4dcf0', 'stroke-width': 2 }),
              sv('path', { d: `M120 ${176 - h}V160M114 154L120 166L126 154`, stroke: '#7fb0ff', 'stroke-width': 2.4, fill: 'none' }), sv('path', { d: 'M230 100q10 -10 20 0t20 0t20 0t20 0', stroke: l > 380 && l < 700 ? WLC(l) : '#9aa6c4', 'stroke-width': 3, fill: 'none' }), sv('rect', { x: 330, y: 70, width: 60, height: 60, rx: 8, fill: l > 380 && l < 700 ? WLC(l) : '#2a3560' }));
            tx(G, 210, 190, `ΔE = ${e.toFixed(1).replace('.', ',')} eV`, 'sm'); ctx.cap(l > 700 ? 'unsichtbar: infrarot' : l < 380 ? 'unsichtbar: ultraviolett' : 'sichtbares Licht'); };
          slider(ctx, { label: 'Energiesprung', min: 1.5, max: 3.3, step: 0.3, value: 2.7, fmt: v => v.toFixed(1).replace('.', ',') + ' eV', on: set }); set(2.7); return s;
        },
        ui: Task.num({ sym: 'λ', post: 'nm', v: 590, tol: 4, nopm: true, diag: v => Math.abs(v - 2604) < 10 ? 'Teile 1240 durch 2,1, statt malzunehmen.' : null,
          ok: `${Z(`λ = ${FR('1240 eV·nm', '2,1 eV')} ≈ 590 nm`)}: das Gelb der Natriumflamme.` })
      },
      {
        id: 'atf', pts: 2, erst: 5,
        q: 'Jedes Element hat seine eigenen Energiestufen und damit sein eigenes Linienspektrum. Ordne die Flammenfarbe dem Element zu.',
        how: 'Halte die Salze in die Flamme und betrachte das Spektrum.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Brennerflamme mit Salzprobe und das Linienspektrum im Spektroskop'), G = sv('g', {}); s.append(G);
          const D = { Lithium: ['#ff3a4a', [671, 610]], Natrium: ['#ffcc33', [589]], Kalium: ['#c49aff', [404, 766]], Kupfer: ['#3ad8a0', [510, 515, 522]], Strontium: ['#ff2a2a', [606, 640, 650, 662, 461]] };
          const X = l => 180 + (l - 380) / 320 * 220;
          const draw = k => { G.innerHTML = ''; const c = k ? D[k][0] : '#6f8fff'; G.append(sv('rect', { x: 66, y: 196, width: 28, height: 24, fill: '#8a93a6' }), sv('path', { d: flamePath(80, 196, 30, 130), fill: c, opacity: k ? 0.75 : 0.5 }), sv('path', { d: flamePath(80, 196, 12, 40), fill: '#7fe0ff', opacity: 0.8 }));
            G.append(sv('rect', { x: 180, y: 60, width: 220, height: 50, fill: '#05070f', stroke: '#5058b0' })); if (k) D[k][1].forEach(l => l <= 700 && G.append(sv('rect', { x: X(l) - 1.5, y: 60, width: 3, height: 50, fill: WLC(l) })));
            [400, 500, 600, 700].forEach(l => tx(G, X(l), 128, l, 'dim sm')); tx(G, 400, 146, 'λ in nm', 'dim sm', 'end'); tx(G, 290, 46, k ? `Spektrum: ${k}` : 'Spektroskop', 'sm'); };
          Object.keys(D).forEach(k => sbtn(ctx, k, () => { draw(k); ctx.cap(''); })); draw(''); return s;
        },
        ui: Task.match({ pairs: [['Lithium', 'karminrot'], ['Natrium', 'gelb'], ['Kalium', 'blassviolett'], ['Kupfer', 'grün']],
          ok: 'Mit Flammenfärbung und Spektralanalyse lassen sich Elemente in winzigen Mengen nachweisen. So wurden Caesium und Rubidium entdeckt.' })
      },
      {
        id: 'at3', pts: 2, erst: 1,
        q: 'Die erste Ionisierungsenergie ist die Energie, die man braucht, um einem Atom das äußerste Elektron zu entreißen. Von Lithium bis Neon wächst die Kernladung um je 1. Bei welchen Elementen fällt der Wert trotzdem?',
        how: 'Tippe auf die Säulen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Säulendiagramm der ersten Ionisierungsenergien von Lithium bis Neon'), D = [['Li', 5.4], ['Be', 9.3], ['B', 8.3], ['C', 11.3], ['N', 14.5], ['O', 13.6], ['F', 17.4], ['Ne', 21.6]], Y = v => 196 - v * 8;
          s.append(sv('path', { d: 'M40 20V196H410', stroke: '#9fb0d8', 'stroke-width': 1.6, fill: 'none' })); [5, 10, 15, 20].forEach(v => tx(s, 34, Y(v) + 4, v, 'dim sm', 'end')); tx(s, 44, 14, 'E in eV', 'dim sm', 'start');
          const out = tx(s, 230, 30, '', 'y sm'), P = [];
          D.forEach(([e, v], i) => { const x = 62 + i * 44, r = sv('rect', { x: x - 14, y: Y(v), width: 28, height: v * 8, fill: '#7fb0ff', opacity: 0.75 }); s.append(r); tx(s, x, 214, e, 'sm'); P.push([x, Y(v)]);
            tap(r, () => { out.textContent = `${e}: ${String(v).replace('.', ',')} eV`; }, e); });
          const lin = sv('polyline', { points: P.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#ffc52e', 'stroke-width': 2, opacity: 0 }); s.append(lin);
          sbtn(ctx, 'Verlauf zeigen', b => { const on = lin.getAttribute('opacity') === '0'; lin.setAttribute('opacity', on ? 1 : 0); b.textContent = on ? 'Verlauf ausblenden' : 'Verlauf zeigen'; ctx.cap(on ? 'Folge der Linie von Säule zu Säule.' : ''); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Bei Bor und bei Sauerstoff', ok: 1 }, { t: 'Bei Beryllium und bei Neon', fb: 'Beryllium und Neon liegen jeweils höher als ihr Vorgänger.' }, { t: 'Nirgends, die Werte steigen stetig', fb: 'Vergleiche B mit Be und O mit N.' }],
          ok: 'Bor liegt unter Beryllium, Sauerstoff unter Stickstoff. Mit Schalen allein lässt sich das nicht erklären. Die zweite Schale muss in sich gegliedert sein.' })
      },
      {
        id: 'ati', pts: 2, erst: { n: 4, oft: 1 },
        q: 'Einem Magnesiumatom werden die Elektronen nacheinander entrissen. Wie viele Elektronen lassen sich leicht entfernen, bevor die nötige Energie sprunghaft ansteigt?',
        how: 'Entferne die Elektronen nacheinander.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Ionisierungsenergien des Magnesiums als Balken'), G = sv('g', {}); s.append(G); const W = [7.6, 15, 80, 109, 141], Y = e => 200 - Math.log10(e) / Math.log10(200) * 180; let k = 0;
          s.append(sv('path', { d: 'M50 20V200H400', stroke: '#9fb0d8', fill: 'none' })); tx(s, 54, 16, 'Energie in eV (logarithmisch)', 'dim sm', 'start'); [1, 10, 100].forEach(e => tx(s, 44, Y(e) + 4, e, 'dim sm', 'end'));
          const draw = () => { G.innerHTML = ''; for (let i = 0; i < k; i++) { G.append(sv('rect', { x: 70 + i * 64, y: Y(W[i]), width: 44, height: 200 - Y(W[i]), fill: '#7fb0ff' })); tx(G, 92 + i * 64, Y(W[i]) - 6, String(W[i]).replace('.', ','), 'sm'); tx(G, 92 + i * 64, 218, `${i + 1}.`, 'dim sm'); } };
          sbtn(ctx, 'Nächstes Elektron', () => { k = k >= 5 ? 1 : k + 1; draw(); ctx.cap(`${k}. Elektron: ${String(W[k - 1]).replace('.', ',')} eV`); }); draw(); return s;
        },
        ui: Task.num({ sym: 'leicht entfernbare Elektronen', v: 2, tol: 0, nopm: true, diag: v => v === 3 ? 'Das dritte ist bereits das erste schwer zu entfernende.' : null,
          ok: 'Magnesium hat zwei Außenelektronen. Das dritte stammt aus einer inneren, voll besetzten Schale, die viel näher am Kern liegt. Die Sprünge zeigen den Schalenbau der Hülle.' })
      },
      {
        id: 'at4', pts: 2, erst: 1,
        q: 'Das fünfte Elektron des Bors lässt sich leichter entfernen als das vierte des Berylliums, obwohl Bor ein Proton mehr hat. Was folgt daraus?' + HW('Ein energiereicheres Elektron lässt sich leichter entfernen.'),
        how: 'Spalte die zweite Schale auf.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Energieschema der Elektronen von Beryllium und Bor'), G = sv('g', {}); s.append(G); let auf = false;
          const draw = () => { G.innerHTML = '';
            [[110, 'Be', 4], [310, 'B', 5]].forEach(([x, e, n]) => { tx(G, x, 20, e, 'y');
              if (!auf) { G.append(sv('line', { x1: x - 70, y1: 186, x2: x + 70, y2: 186, stroke: '#d4dcf0', 'stroke-width': 1.6 }), sv('line', { x1: x - 70, y1: 110, x2: x + 70, y2: 110, stroke: '#d4dcf0', 'stroke-width': 1.6 }));
                tx(G, x - 76, 190, '1', 'dim sm', 'end'); tx(G, x - 76, 114, '2', 'dim sm', 'end');
                [0, 1].forEach(i => G.append(sv('circle', { cx: x - 8 + i * 16, cy: 186, r: 5, fill: '#ffc52e' }))); for (let i = 0; i < n - 2; i++) G.append(sv('circle', { cx: x - 8 * (n - 3) + i * 16, cy: 110, r: 5, fill: '#ffc52e' })); }
              else { kast(G, x - 13, 174, 1, 2, '1s'); kast(G, x - 13, 120, 1, 2, '2s'); kast(G, x - 26, 70, 3, n - 4, '2p', '#ff8a80'); } });
            ctx.cap(auf ? 'Vergleiche, auf welcher Höhe das fünfte Elektron jetzt sitzt.' : 'Schalenmodell: Alle Elektronen der zweiten Schale haben dieselbe Energie.'); };
          sbtn(ctx, 'Schale 2 aufspalten', b => { auf = !auf; b.textContent = auf ? 'Schalenmodell' : 'Schale 2 aufspalten'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die zweite Schale hat Unterstufen. Das fünfte Elektron sitzt in einer energiereicheren Unterstufe.', ok: 1 }, { t: 'Bor hat eine kleinere Kernladung.', fb: 'Bor hat 5 Protonen, Beryllium 4.' }, { t: 'Das fünfte Elektron sitzt in der dritten Schale.', fb: 'Bor steht in der zweiten Periode. Seine Elektronen besetzen nur zwei Schalen.' }],
          ok: 'Die zweite Schale besteht aus der s-Unterstufe 2s und der energiereicheren p-Unterstufe 2p. Mit Bor beginnt die Besetzung von 2p.' })
      },
      {
        id: 'at5', pts: 2, erst: { n: 4, oft: 1 },
        q: 'Die 2p-Unterstufe hat drei Orbitale, im Schema drei Kästchen für je höchstens zwei Elektronen. Die Elektronen besetzen erst jedes Orbital einzeln, dann paaren sie sich. Warum lässt sich einem Sauerstoffatom leichter ein Elektron entreißen als einem Stickstoffatom?',
        how: 'Fülle die 2p-Kästchen von Bor bis Neon.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Besetzung der 2p-Orbitale von Bor bis Neon'), G = sv('g', {}); s.append(G); let Z = 5;
          const IE = { 5: '8,3', 6: '11,3', 7: '14,5', 8: '13,6', 9: '17,4', 10: '21,6' };
          const draw = () => { G.innerHTML = ''; kast(G, 160, 140, 1, 2, '2s'); kast(G, 160, 70, 3, Z - 4, '2p', Z === 8 ? '#ff8a80' : undefined);
            tx(G, 340, 90, ELS[Z - 1], 'y big'); tx(G, 340, 116, `${IE[Z]} eV`, 'sm');
            ctx.cap(Z === 7 ? 'Stickstoff: Sieh dir die drei 2p-Kästchen an.' : Z === 8 ? 'Sauerstoff: Was ist in den 2p-Kästchen neu?' : ''); };
          sbtn(ctx, '− Elektron', () => { if (Z > 5) { Z--; draw(); } }); sbtn(ctx, '+ Elektron', () => { if (Z < 10) { Z++; draw(); } }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zwei Elektronen im selben Orbital stoßen sich ab.', ok: 1 }, { t: 'Sauerstoff hat weniger Protonen als Stickstoff.', fb: 'Sauerstoff hat 8 Protonen, Stickstoff 7.' }, { t: 'Das achte Elektron sitzt schon in der dritten Schale.', fb: 'Sauerstoff steht in der zweiten Periode.' }],
          ok: 'Bei Stickstoff ist jedes 2p-Orbital einfach besetzt. Bei Sauerstoff entsteht das erste Elektronenpaar; die Abstoßung erleichtert das Ablösen. Die Regel der Einzelbesetzung heißt Hund\'sche Regel.' })
      },
      {
        id: 'at6', pts: 2, erst: { max: 1 },
        q: 'Natrium leuchtet in der Flamme gelb. Ein sehr genaues Spektroskop zeigt bei 589 nm aber zwei dicht benachbarte Linien. Was folgt daraus?',
        how: 'Vergrößere den Ausschnitt.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ausschnitt aus dem Spektrum des Natriums um 589 nm'), G = sv('g', {}); s.append(sv('rect', { x: 10, y: 30, width: 400, height: 60, fill: '#05070f', stroke: '#5058b0' })); s.append(G);
          const set = k => { G.innerHTML = ''; const w = 150 / Math.pow(2, k), X = l => 210 + (l - 589.3) / w * 200;
            [589.0, 589.6].forEach(l => G.append(sv('rect', { x: X(l) - 1.5, y: 30, width: 3, height: 60, fill: '#ffd23f' })));
            tx(G, 10, 108, String(Math.round((589.3 - w) * 10) / 10).replace('.', ',') + ' nm', 'dim sm', 'start'); tx(G, 410, 108, String(Math.round((589.3 + w) * 10) / 10).replace('.', ',') + ' nm', 'dim sm', 'end');
            if (X(589.6) - X(589.0) > 40) { tx(G, X(589.0), 126, '589,0 nm', 'y sm'); tx(G, X(589.6), 126, '589,6 nm', 'y sm'); }
            ctx.cap(X(589.6) - X(589.0) < 3 ? 'Eine einzige gelbe Linie.' : 'Zwei Linien, nur 0,6 nm voneinander entfernt.'); };
          slider(ctx, { label: 'Vergrößerung', min: 0, max: 8, step: 1, value: 0, fmt: k => '×' + Math.pow(2, k), on: set }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Ausgangsstufe ist in zwei Energien aufgespalten.', ok: 1 }, { t: 'Natrium besteht aus zwei verschieden schweren Isotopen.', fb: 'Natürliches Natrium besteht nur aus ²³Na.' }, { t: 'Das Spektroskop ist falsch eingestellt.', fb: 'Die zwei Linien zeigen sich mit jedem genauen Gerät.' }],
          ok: 'Die Aufspaltung geht auf eine weitere Eigenschaft des Elektrons zurück, den Spin. Er hat zwei Einstellungen. Mit Schale, Unterstufe, Orbital und Spin ist jedes Elektron im Atom eindeutig beschrieben.' })
      },
    ]
  },
  {
    block: 1, title: 'Orbitale und Quantenzahlen', sub: 'C12 2',
    steps: [
      /*@ein*/
      { id: 'qo0e1', pts: 1, ein: 1, erst: 2,
        q: 'Man bestimmt immer wieder den Ort des Elektrons in einem Wasserstoffatom und setzt für jede Messung einen Punkt. Was ergibt sich?',
        how: 'Miss den Ort viele Male.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Kern in der Mitte, Messpunkte für den Ort des Elektrons'), G = sv('g', {}); s.append(G, sv('circle', { cx: 210, cy: 115, r: 4, fill: '#ff8a80' })); let n = 0;
          const pkt = k => { for (let i = 0; i < k; i++) { const r = -18 * Math.log(Math.random() * Math.random()), a = Math.random() * 6.283; G.append(sv('circle', { cx: 210 + r * Math.cos(a), cy: 115 + r * Math.sin(a), r: 1.3, fill: '#7fb0ff' })); } n += k; ctx.cap(`${n} Messungen`); };
          sbtn(ctx, 'Einmal messen', () => pkt(1)); sbtn(ctx, '500-mal messen', () => pkt(500)); sbtn(ctx, 'Löschen', () => { G.innerHTML = ''; n = 0; ctx.cap(''); }); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Eine Wolke, die nach außen dünner wird', ok: 1 }, { t: 'Ein Kreis, auf dem das Elektron umläuft', fb: 'Die Punkte liegen nicht auf einer Linie.' }, { t: 'Immer derselbe Punkt', fb: 'Jede Messung liefert einen anderen Ort.' }],
          ok: 'Man kann nur sagen, wo das Elektron mit welcher Wahrscheinlichkeit anzutreffen ist. Den Raum, in dem es sich mit hoher Wahrscheinlichkeit aufhält, nennt man Orbital.' })
      },
      /*@/ein*/
      {
        id: 'qz1', pts: 2, erst: 3,
        q: 'Jedes Elektron im Atom wird durch vier Quantenzahlen beschrieben. Ordne sie dem zu, was die Spektren gezeigt haben.',
        how: 'Tippe auf ein Kästchen im Schema.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Energieschema der Schalen 1 bis 3 mit ihren Orbitalen'), NM = ['s', 'p', 'd'], P = [['1s', 1, 0, 60, 186], ['2s', 2, 0, 60, 138], ['2p', 2, 1, 130, 124], ['3s', 3, 0, 60, 84], ['3p', 3, 1, 130, 70], ['3d', 3, 2, 240, 56]];
          const mk = sv('rect', { width: 26, height: 26, fill: 'rgba(255,197,46,.2)', stroke: '#ffc52e', 'stroke-width': 2, opacity: 0, style: 'pointer-events:none' });
          P.forEach(([u, n, l, x, y]) => { tx(s, x - 6, y + 18, u, 'sm', 'end'); for (let i = 0; i <= 2 * l; i++) { const r = sv('rect', { x: x + i * 26, y, width: 26, height: 26, fill: 'transparent', stroke: '#d4dcf0', 'stroke-width': 1.6 }); s.append(r);
            tap(r, () => { mk.setAttribute('x', x + i * 26); mk.setAttribute('y', y); mk.setAttribute('opacity', 1); ctx.cap(`n = ${n}, l = ${l} (${NM[l]}), m = ${MI(i - l)}. In diesem Orbital höchstens zwei Elektronen: Spin +½ und −½.`); }, `Orbital ${u}, m = ${i - l}`); } });
          s.append(mk); return s;
        },
        ui: Task.match({ pairs: [['Hauptquantenzahl n', 'Schale'], ['Nebenquantenzahl l', 'Unterstufe s, p, d, f'], ['Magnetquantenzahl m', 'einzelnes Orbital der Unterstufe'], ['Spinquantenzahl mₛ (+½ oder −½)', 'eine der zwei Spineinstellungen']],
          ok: 'Schale, Unterstufe, Orbital, Spin: Kein Elektron eines Atoms stimmt mit einem anderen in allen vier Quantenzahlen überein.' })
      },
      {
        id: 'qos', pts: 2, erst: 4,
        q: 'Orbitale haben verschiedene Formen. Ordne zu.',
        how: 'Schalte die Orbitale ein und aus.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Achsenkreuz mit s- und p-Orbitalen'), G = sv('g', {}); s.append(G); const on = { s: 1, x: 0, y: 0, z: 0 };
          const lobe = (w, c) => [0, 180].forEach(d => G.append(sv('ellipse', { cx: 210 + 50 * Math.cos((w + d) * Math.PI / 180), cy: 120 + 50 * Math.sin((w + d) * Math.PI / 180), rx: 48, ry: 22, transform: `rotate(${w + d} ${210 + 50 * Math.cos((w + d) * Math.PI / 180)} ${120 + 50 * Math.sin((w + d) * Math.PI / 180)})`, fill: c, opacity: 0.45, stroke: '#eef2fb', 'stroke-width': 0.8 })));
          const draw = () => { G.innerHTML = ''; G.append(sv('path', { d: 'M90 120H330M210 220V20M150 180L270 60', stroke: '#9fb0d8', 'stroke-width': 1, 'stroke-dasharray': '3 3' })); tx(G, 336, 124, 'x', 'dim sm', 'start'); tx(G, 214, 18, 'z', 'dim sm', 'start'); tx(G, 274, 58, 'y', 'dim sm', 'start');
            if (on.s) G.append(sv('circle', { cx: 210, cy: 120, r: 30, fill: '#ffc52e', opacity: 0.4, stroke: '#eef2fb', 'stroke-width': 0.8 })); if (on.x) lobe(0, '#7fb0ff'); if (on.z) lobe(-90, '#5fd17a'); if (on.y) lobe(-45, '#c39bff'); G.append(sv('circle', { cx: 210, cy: 120, r: 3, fill: '#ff8a80' })); };
          [['s', '1s'], ['x', '2p, x-Achse'], ['y', '2p, y-Achse'], ['z', '2p, z-Achse']].forEach(([k, n]) => sbtn(ctx, n, () => { on[k] ^= 1; draw(); })); draw(); return s;
        },
        ui: Task.match({ pairs: [['s-Orbital', 'Kugel um den Kern'], ['pₓ-Orbital', 'Hantel entlang der x-Achse'], ['p-Orbitale einer Schale', 'drei Hanteln, senkrecht zueinander'], ['Kern', 'Mitte, wo sich die Hantelhälften treffen']],
          ok: 'Die drei p-Orbitale unterscheiden sich nur in ihrer Ausrichtung, ihre Energie ist gleich. Je höher die Schale, desto größer das Orbital.' })
      },
      {
        id: 'qz2', pts: 2, erst: { max: 1 },
        q: 'Die Nebenquantenzahl l läuft von 0 bis n − 1, dabei steht s für l = 0, p für l = 1 und d für l = 2. Die Magnetquantenzahl m nimmt alle ganzen Zahlen von −l bis +l an. Wie viele Orbitale hat eine d-Unterstufe?',
        how: 'Stelle l ein und zähle die Werte von m.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Werte der Magnetquantenzahl zu einer Nebenquantenzahl'), G = sv('g', {}); s.append(G);
          const set = l => { G.innerHTML = ''; const k = 2 * l + 1, x0 = 210 - k * 15; for (let i = 0; i < k; i++) { G.append(sv('rect', { x: x0 + i * 30, y: 50, width: 30, height: 30, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 1.6 })); tx(G, x0 + i * 30 + 15, 104, MI(i - l), 'sm'); }
            tx(G, 210, 30, `l = ${l}: ${'spdf'[l]}-Unterstufe`, 'y sm'); tx(G, 210, 130, 'm', 'dim sm'); };
          slider(ctx, { label: 'Nebenquantenzahl l', min: 0, max: 3, step: 1, value: 0, on: set }); set(0); return s;
        },
        ui: Task.num({ sym: 'Anzahl', post: 'Orbitale', v: 5, tol: 0, nopm: true, diag: v => v === 2 ? 'Zähle die Werte −2, −1, 0, 1, 2.' : v === 10 ? 'Das ist die Zahl der Elektronen, gefragt sind die Orbitale.' : null,
          ok: 'l = 2: m = −2, −1, 0, 1, 2. Eine d-Unterstufe hat fünf Orbitale, s eines, p drei, f sieben.' })
      },
      {
        id: 'qzq', pts: 2, erst: 6,
        q: 'Welche Quantenzahlen hat ein Elektron in einem 3d-Orbital?',
        how: 'Tippe die Unterstufen an.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Unterstufen der ersten drei Schalen zum Antippen'), out = tx(s, 210, 186, 'Tippe eine Unterstufe an.', 'sm'), L = { s: 0, p: 1, d: 2 };
          [['1s'], ['2s', '2p'], ['3s', '3p', '3d']].forEach((row, i) => row.forEach((u, j) => { const x = 80 + j * 120, y = 140 - i * 50, g = sv('g', {}); g.append(sv('rect', { x: x - 40, y: y - 18, width: 80, height: 34, rx: 8, fill: '#1b1070', stroke: '#5058b0' })); tx(g, x, y + 5, u, 'sm'); s.append(g);
            tap(g, () => { const n = +u[0], l = L[u[1]]; out.textContent = u === '3d' ? '3d: Probiere es selbst.' : `${u}: n = ${n}, l = ${l}, m von ${MI(-l)} bis ${l}`; }, u); }));
          return s;
        },
        ui: Task.slots({ html: 'n = [[0]], l = [[1]], m von [[2]] bis +2', chips: [C('1', '1'), C('2', '2'), C('3', '3'), C('−1', '−1'), C('−2', '−2')], want: ['3', '2', '−2'],
          ok: 'n = 3 (dritte Schale), l = 2 (d), m = −2, −1, 0, +1, +2: fünf d-Orbitale. Dazu kommt der Spin, +½ oder −½.' })
      },
      {
        id: 'qz3', pts: 2, erst: 1,
        q: 'Ein Orbital fasst höchstens zwei Elektronen, und zwar mit entgegengesetztem Spin (Pauli-Prinzip). Wie viele Elektronen fasst die dritte Schale höchstens?',
        how: 'Fülle die Unterstufen der dritten Schale.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Orbitale der dritten Schale: 3s, 3p und 3d'), G = sv('g', {}); s.append(G); const zl = tx(s, 210, 160, '', 'y'); let e = 0, gen = 0;
          const draw = () => { G.innerHTML = ''; const a = Math.min(e, 2), b = Math.min(Math.max(e - 2, 0), 6), c = Math.max(e - 8, 0); kast(G, 60, 110, 1, a, '3s'); kast(G, 130, 80, 3, b, '3p'); kast(G, 240, 50, 5, c, '3d'); zl.textContent = `${e} Elektronen`; };
          sbtn(ctx, 'Auffüllen', b => { const g = ++gen; if (e > 0) { e = 0; draw(); b.textContent = 'Auffüllen'; ctx.cap(''); return; } b.textContent = 'Leeren';
            const step = () => { if (g !== gen || e >= 18) { if (e >= 18) ctx.cap('Alle neun Orbitale sind doppelt besetzt.'); return; } e++; draw(); ctx.later(step, REDUCED ? 0 : 160); }; step(); }); draw(); return s;
        },
        ui: Task.num({ sym: 'Anzahl', post: 'Elektronen', v: 18, tol: 0, nopm: true, diag: v => v === 9 ? 'Das ist die Zahl der Orbitale. In jedes passen zwei Elektronen.' : v === 8 ? 'Acht sind es in 3s und 3p. Dazu kommt noch 3d.' : null,
          ok: '1 + 3 + 5 = 9 Orbitale, also 2 · 9 = 18 Elektronen. Allgemein fasst die n-te Schale 2n² Elektronen.' })
      },
      {
        id: 'qzz', pts: 2, erst: { max: 1 },
        q: 'Wie viele Orbitale hat die vierte Schale (n = 4)?',
        how: 'Baue die Schalen auf.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Orbitale einer Schale als Kästchen, nach Unterstufen geordnet'), G = sv('g', {}); s.append(G);
          const set = n => { G.innerHTML = ''; 'spdf'.slice(0, n).split('').forEach((u, l) => { const k = 2 * l + 1; for (let i = 0; i < k; i++) G.append(sv('rect', { x: 90 + i * 22, y: 30 + l * 40, width: 22, height: 22, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 1.6 })); tx(G, 80, 46 + l * 40, `${n}${u}`, 'sm', 'end'); });
            if (n < 4) ctx.cap(`Schale ${n}: ${n * n} Orbitale`); else ctx.cap('Schale 4: zähle selbst.'); };
          slider(ctx, { label: 'Schale', min: 1, max: 4, step: 1, value: 1, fmt: v => 'n = ' + v, on: set }); set(1); return s;
        },
        ui: Task.num({ sym: 'Orbitale', v: 16, tol: 0, nopm: true, diag: v => v === 32 ? 'Das ist die Zahl der Elektronen, die hineinpassen.' : v === 4 ? 'Jede Unterstufe hat mehrere Orbitale: s 1, p 3, d 5, f 7.' : null,
          ok: `${Z('1 + 3 + 5 + 7 = 16 = 4²')}. Die n-te Schale hat n² Orbitale und fasst 2 n² Elektronen, die vierte also 32.` })
      },
    ]
  },
  {
    block: 1, title: 'Konfiguration und Periodensystem', sub: 'C12 2',
    steps: [
      /*@ein*/
      { id: 'qp0e1', pts: 1, ein: 1, erst: { n: 6, oft: 1 },
        q: 'In einen leeren Bus mit Doppelsitzen steigen nacheinander Fahrgäste ein, die sich nicht kennen. Wie verteilen sie sich meistens?',
        how: 'Lass die Fahrgäste einsteigen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Bus von oben mit drei Doppelsitzen, jeder gestrichelt umrandet'), G = sv('g', {}); s.append(sv('rect', { x: 40, y: 30, width: 340, height: 120, rx: 24, fill: '#2a3560', stroke: '#8a93a6' }), G); let n = 0;
          const ORD = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]];
          const draw = () => { G.innerHTML = ''; for (let i = 0; i < 3; i++) G.append(sv('rect', { x: 92 + i * 90, y: 42, width: 76, height: 96, rx: 10, fill: 'none', stroke: '#ffc52e', 'stroke-opacity': 0.5, 'stroke-dasharray': '4 3' })); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) G.append(sv('rect', { x: 100 + i * 90, y: 50 + j * 44, width: 60, height: 36, rx: 6, fill: '#3b4256', stroke: '#8a93a6' }));
            ORD.slice(0, n).forEach(([i, j]) => G.append(sv('circle', { cx: 130 + i * 90, cy: 68 + j * 44, r: 13, fill: '#ffc52e' }))); tx(G, 210, 172, `${n} Fahrgäste`, 'dim sm'); };
          sbtn(ctx, 'Fahrgast steigt ein', () => { n = n >= 6 ? 0 : n + 1; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Erst setzt sich jeder allein, dann wird geteilt.', ok: 1 }, { t: 'Sie füllen der Reihe nach einen Doppelsitz nach dem anderen.', fb: 'Fremde setzen sich lieber erst einmal allein.' }, { t: 'Alle drängen sich auf einen Sitz.', fb: 'Probiere es aus.' }],
          ok: 'Elektronen machen es ebenso: Orbitale gleicher Energie werden erst einfach besetzt, dann paarweise (Hund\'sche Regel). Einzelne Elektronen stoßen sich so am wenigsten ab.' })
      },
      /*@/ein*/
      {
        id: 'qz4', pts: 2, erst: { n: 6, oft: 1 },
        q: 'Unterstufen werden in der Reihenfolge ihrer Energie besetzt. Das Merkschema liefert diese Reihenfolge, wenn man den Pfeilen folgt. Welche Unterstufe erhält das 19. Elektron, das des Kaliums?',
        how: 'Fahre die Pfeile Unterstufe für Unterstufe nach.',
        scene: ctx => {
          const s = board(ctx, 420, 250, 'Merkschema für die Reihenfolge der Unterstufen'), R = [['1s'], ['2s', '2p'], ['3s', '3p', '3d'], ['4s', '4p', '4d', '4f'], ['5s', '5p', '5d', '5f'], ['6s', '6p'], ['7s']], X = l => 40 + l * 56, Y = n => 22 + (n - 1) * 30, C = {};
          /* Pfeile zuerst (auch durch 1s und 2s), Beschriftungen mit dunklem Rand darüber, damit sie lesbar bleiben */
          for (let k = 1; k <= 8; k++) { const cells = []; for (let l = 3; l >= 0; l--) { const n = k - l; if (n >= l + 1 && n <= 7 && R[n - 1][l]) cells.push([X(l), Y(n)]); } if (cells.length) { const [a, b] = [cells[0], cells[cells.length - 1]]; const x1 = a[0] + 18, y1 = a[1] - 12, x2 = b[0] - 16, y2 = b[1] + 14, L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L; s.append(sv('path', { d: `M${x1} ${y1}L${x2} ${y2}M${x2 - 7 * ux - 4 * uy} ${y2 - 7 * uy + 4 * ux}L${x2} ${y2}L${x2 - 7 * ux + 4 * uy} ${y2 - 7 * uy - 4 * ux}`, stroke: '#7fb0ff', 'stroke-width': 1.4, fill: 'none', opacity: 0.6 })); } }
          R.forEach((row, i) => row.forEach((u, l) => { const t = tx(s, X(l), Y(i + 1) + 5, u, 'sm'); t.style.paintOrder = 'stroke'; t.style.stroke = '#0d1630'; t.style.strokeWidth = '5px'; C[u] = t; }));
          const ORD = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s'], KAP = { s: 2, p: 6, d: 10, f: 14 }, lst = tx(s, 410, 236, '', 'sm', 'end'); let k = 0;
          sbtn(ctx, 'Nächste Unterstufe', () => { if (k >= ORD.length) { k = 0; Object.values(C).forEach(t => t.setAttribute('class', 't sm')); }
            const u = ORD[k++]; C[u].setAttribute('class', 't sm y'); const z = ORD.slice(0, k).reduce((a, w) => a + KAP[w[1]], 0);
            lst.textContent = ORD.slice(Math.max(0, k - 6), k).join(' → '); ctx.cap(`${k}. ${u}: danach sind ${z} Elektronen untergebracht.`); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: '4s', ok: 1 }, { t: '3d', fb: 'Im Merkschema kommt 3d erst nach 4s an die Reihe.' }, { t: '4p', fb: 'Vor 4p werden noch 4s und 3d besetzt.' }],
          ok: '1s, 2s, 2p, 3s, 3p fassen 18 Elektronen. Das 19. kommt nach 4s, weil 4s etwas energieärmer ist als 3d. Mit Kalium beginnt deshalb die vierte Periode.' })
      },
      {
        id: 'qz5', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Schreibe die Elektronenkonfiguration von Schwefel. Ein Schwefelatom hat 16 Elektronen.',
        how: 'Füge Elektron für Elektron hinzu.',
        scene: ctx => {
          const s = board(ctx, 420, 250, 'Energieschema der Unterstufen 1s bis 4p mit Kästchen'), set = aufbau(ctx, s); let Z = 1;
          sbtn(ctx, '− Elektron', () => { if (Z > 1) set(--Z); }); sbtn(ctx, '+ Elektron', () => { if (Z < 36) set(++Z); ctx.cap(Z === 24 || Z === 29 ? 'Ausnahme: Ein 4s-Elektron wechselt nach 3d, die d-Unterstufe wird halb oder ganz voll.' : ''); }); set(Z); return s;
        },
        ui: Task.slots({ html: '1s² 2s² 2p⁶ 3s[[0]] 3p[[1]]', chips: [C('¹', '¹'), C('²', '²'), C('⁴', '⁴'), C('⁶', '⁶')], want: ['²', '⁴'],
          ok: 'Schwefel: 1s² 2s² 2p⁶ 3s² 3p⁴, kurz [Ne] 3s² 3p⁴. Zwei der drei 3p-Orbitale sind einfach besetzt.' })
      },
      {
        id: 'qkh', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Wie viele ungepaarte Elektronen hat ein Phosphoratom? Phosphor hat 15 Elektronen.',
        how: 'Fülle die Kästchen Elektron für Elektron.',
        scene: ctx => {
          const s = board(ctx, 420, 250, 'Energieschema der Unterstufen 1s bis 4p mit Kästchen'), set = aufbau(ctx, s); let Z = 10;
          sbtn(ctx, '− Elektron', () => { if (Z > 1) set(--Z); }); sbtn(ctx, '+ Elektron', () => { if (Z < 36) set(++Z); }); set(Z); return s;
        },
        ui: Task.num({ sym: 'ungepaarte Elektronen', v: 3, tol: 0, nopm: true, diag: v => v === 1 ? 'Die drei 3p-Elektronen verteilen sich erst auf drei Kästchen.' : v === 5 ? 'Die beiden 3s-Elektronen sind gepaart.' : null,
          ok: 'Phosphor: [Ne] 3s² 3p³. Jedes der drei 3p-Orbitale hat ein Elektron. Darum bildet Phosphor wie Stickstoff oft drei Bindungen, zum Beispiel im PH₃.' })
      },
      {
        id: 'qkv', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Ordne jeder Elektronenkonfiguration das Element zu. Die Kurzschreibweise [Ne] steht für die Konfiguration des Edelgases Neon.',
        how: 'Baue die Konfigurationen auf.',
        scene: ctx => {
          const s = board(ctx, 420, 250, 'Energieschema der Unterstufen 1s bis 4p mit Kästchen'), set = aufbau(ctx, s); let Z = 8;
          sbtn(ctx, '− Elektron', () => { if (Z > 1) set(--Z); }); sbtn(ctx, '+ Elektron', () => { if (Z < 36) set(++Z); }); set(Z); return s;
        },
        ui: Task.match({ pairs: [['[He] 2s² 2p⁴', 'Sauerstoff'], ['[Ne] 3s¹', 'Natrium'], ['[Ne] 3s² 3p⁵', 'Chlor'], ['[Ar] 4s²', 'Calcium']],
          ok: 'Die Elektronen der höchsten Schale sind die Valenzelektronen. Ihre Zahl gibt bei den Hauptgruppen die Gruppe an: Natrium 1, Calcium 2, Sauerstoff 6, Chlor 7.' })
      },
      {
        id: 'qki', pts: 2, erst: 2,
        q: 'Ionen der Hauptgruppenelemente haben meist die Konfiguration eines Edelgases. Ordne zu.',
        how: 'Zähle die Elektronen der Ionen und baue sie auf.',
        scene: ctx => {
          const s = board(ctx, 420, 250, 'Energieschema der Unterstufen 1s bis 4p mit Kästchen'), set = aufbau(ctx, s); let Z = 10;
          sbtn(ctx, '− Elektron', () => { if (Z > 1) set(--Z); }); sbtn(ctx, '+ Elektron', () => { if (Z < 36) set(++Z); }); set(Z); ctx.cap('Ein Ion mit 10 Elektronen hat dieselbe Konfiguration wie das Atom mit 10 Elektronen.'); return s;
        },
        ui: Task.classify({ cats: ['wie Neon', 'wie Argon'],
          items: [{ t: 'Na⁺', a: 0 }, { t: 'F⁻', a: 0 }, { t: 'Mg²⁺', a: 0 }, { t: 'Cl⁻', a: 1 }, { t: 'K⁺', a: 1 }, { t: 'S²⁻', a: 1 }],
          ok: 'Na⁺, F⁻ und Mg²⁺ haben 10 Elektronen wie Neon, Cl⁻, K⁺ und S²⁻ haben 18 wie Argon. Edelgaskonfigurationen sind besonders stabil.' })
      },
      {
        id: 'qz6', pts: 2, erst: 3,
        q: 'Die zuletzt besetzte Unterstufe ordnet jedes Element einem Block des Periodensystems zu. Ordne zu.',
        how: 'Tippe auf die Blöcke.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Periodensystem in Langform, gegliedert in s-, p-, d- und f-Block'), W = 21, H = 17, X = g => 22 + (g - 1) * W, Y = p => 18 + (p - 1) * H;
          const BC = { s: '#5aa2ff', p: '#5fd17a', d: '#ffc52e', f: '#ff6f9f' }, groups = { s: [], p: [], d: [], f: [] }, cell = (x, y, b) => { const r = sv('rect', { x, y, width: W - 2, height: H - 2, rx: 2, fill: BC[b], opacity: 0.35 }); s.append(r); groups[b].push(r); return r; };
          for (let p = 1; p <= 7; p++) for (let g = 1; g <= 18; g++) { if (p === 1 && g > 1 && g < 18) continue; if (p <= 3 && g > 2 && g < 13) continue; const b = g <= 2 || (p === 1 && g === 18) ? 's' : g <= 12 ? 'd' : 'p'; cell(X(g), Y(p), b); }
          for (let r = 0; r < 2; r++) for (let i = 0; i < 14; i++) cell(X(5) + i * W, 150 + r * H, 'f');
          tx(s, X(5) - 4, 162, 'Lanthanoide', 'dim sm', 'end'); tx(s, X(5) - 4, 179, 'Actinoide', 'dim sm', 'end');
          [['Na', 1, 3], ['Ca', 2, 4], ['C', 14, 2], ['Cl', 17, 3], ['Fe', 8, 4], ['Cu', 11, 4]].forEach(([e, g, p]) => { const t = tx(s, X(g) + W / 2 - 1, Y(p) + 12, e, 'sm'); t.style.fontSize = '10px'; t.style.pointerEvents = 'none'; });
          const u = tx(s, X(5) + 3 * W + W / 2 - 1, 150 + 12, 'Nd', 'sm'); u.style.fontSize = '10px'; u.style.pointerEvents = 'none';
          const NAME = { s: 's-Block: zuletzt s besetzt, Gruppen 1 und 2 (und Helium)', p: 'p-Block: zuletzt p besetzt, Hauptgruppen III bis VIII', d: 'd-Block: zuletzt d besetzt, die Nebengruppen', f: 'f-Block: zuletzt f besetzt, Lanthanoide und Actinoide' };
          Object.keys(groups).forEach(b => groups[b].forEach(r => tap(r, () => { Object.keys(groups).forEach(c => groups[c].forEach(q => q.setAttribute('opacity', c === b ? 0.9 : 0.2))); ctx.cap(NAME[b]); }, b + '-Block')));
          return s;
        },
        ui: Task.classify({ cats: ['s-Block', 'p-Block', 'd-Block', 'f-Block'],
          items: [{ t: 'Natrium: [Ne] 3s¹', a: 0 }, { t: 'Calcium: [Ar] 4s²', a: 0 }, { t: 'Chlor: [Ne] 3s² 3p⁵', a: 1 }, { t: 'Eisen: [Ar] 4s² 3d⁶', a: 2, fb: 'Nach 4s wird 3d besetzt.' }, { t: 'Neodym: [Xe] 6s² 4f⁴', a: 3, fb: 'Nach 6s wird 4f besetzt; Neodym ist ein Lanthanoid.' }],
          ok: 's- und p-Block bilden die Hauptgruppen, der d-Block die Nebengruppen, der f-Block die Lanthanoide und Actinoide.' })
      },
      {
        id: 'qkp', pts: 2, erst: { max: 1 },
        q: 'Die ersten Perioden haben 2, 8 und 8 Elemente, die vierte dagegen 18. Woran liegt das?',
        how: 'Wähle die Periode.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Periodensystem mit farbig markierten s-, p- und d-Blöcken'), G = sv('g', {}); s.append(G); const B = { s: '#ff8a80', p: '#7fb0ff', d: '#5fd17a' };
          const col = g => g <= 2 ? 's' : g <= 12 ? 'd' : 'p', has = (p, g) => p === 1 ? (g === 1 || g === 18) : p <= 3 ? (g <= 2 || g >= 13) : true;
          const set = P => { G.innerHTML = ''; for (let p = 1; p <= 4; p++) for (let g = 1; g <= 18; g++) if (has(p, g)) { const b = p === 1 && g === 18 ? 's' : col(g); G.append(sv('rect', { x: 20 + (g - 1) * 21.5, y: 30 + (p - 1) * 34, width: 19, height: 30, rx: 3, fill: B[b], opacity: p === P ? 0.9 : 0.2 })); }
            const U = { 1: '1s', 2: '2s 2p', 3: '3s 3p', 4: '4s 3d 4p' }[P]; tx(G, 210, 186, `Periode ${P}: es werden ${U} besetzt`, 'sm'); [['s', 's-Block'], ['d', 'd-Block'], ['p', 'p-Block']].forEach(([k, n], i) => { G.append(sv('rect', { x: 110 + i * 80, y: 200, width: 12, height: 12, fill: B[k] })); tx(G, 126 + i * 80, 210, n, 'dim sm', 'start'); }); };
          slider(ctx, { label: 'Periode', min: 1, max: 4, step: 1, value: 1, on: set }); set(1); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Hier wird auch die 3d-Unterstufe gefüllt.', ok: 1 }, { t: 'Die vierte Schale fasst insgesamt 18 Elektronen.', fb: 'Sie fasst 32. Entscheidend ist, welche Unterstufen in dieser Periode an die Reihe kommen.' }, { t: 'In der 4. Periode stehen mehr Edelgase.', fb: 'Jede Periode endet mit genau einem Edelgas.' }],
          ok: '2 (4s) + 10 (3d) + 6 (4p) = 18. Die zehn Elemente des d-Blocks sind die Übergangsmetalle von Scandium bis Zink.' })
      },
      {
        id: 'qz7', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Eisen hat die Konfiguration [Ar] 4s² 3d⁶. Bei der Ionenbildung gibt es zuerst die 4s-Elektronen ab. Warum bildet Eisen außer Fe²⁺ auch besonders gern Fe³⁺?' + HW('Halb oder voll besetzte Unterstufen sind besonders stabil.'),
        how: 'Lass das Eisenatom Elektronen abgeben.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Kästchenschreibweise von 4s und 3d beim Eisen und seinen Ionen'), G = sv('g', {}); s.append(G); let q = 0;
          const NAME = ['Fe', 'Fe⁺', 'Fe²⁺', 'Fe³⁺'];
          const draw = () => { G.innerHTML = ''; const se = Math.max(0, 2 - q), de = 6 - Math.max(0, q - 2); kast(G, 70, 90, 1, se, '4s'); kast(G, 160, 90, 5, de, '3d', q === 3 ? '#5fd17a' : undefined);
            tx(G, 210, 50, NAME[q], 'y big'); tx(G, 210, 150, `[Ar] ${se ? '4s' + HOCH(se) + ' ' : ''}3d${HOCH(de)}`, 'sm'); ctx.cap(q === 3 ? 'Sieh dir die fünf 3d-Kästchen an.' : q === 2 ? 'Die beiden 4s-Elektronen sind abgegeben.' : ''); };
          sbtn(ctx, 'Elektron abgeben', b => { q = (q + 1) % 4; b.textContent = q === 3 ? 'Zurück zu Fe' : 'Elektron abgeben'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Fe³⁺ hat genau fünf d-Elektronen: Die 3d-Unterstufe ist halb besetzt.', ok: 1 }, { t: 'Fe³⁺ hat Edelgaskonfiguration.', fb: 'Argon hat keine 3d-Elektronen, Fe³⁺ noch fünf.' }, { t: 'Eisen gibt immer drei Elektronen ab.', fb: 'Es gibt auch Fe²⁺, etwa im grünlichen Eisen(II)-sulfat.' }],
          ok: 'Fe³⁺: [Ar] 3d⁵, halb besetzt. Ähnlich beim Kupfer: Cu⁺ hat [Ar] 3d¹⁰, eine voll besetzte d-Unterstufe.' })
      },
      {
        id: 'qkc', pts: 2, erst: 2,
        q: 'Nach dem Merkschema müsste Kupfer [Ar] 4s² 3d⁹ haben. Gemessen wird aber [Ar] 4s¹ 3d¹⁰. Warum?',
        how: 'Baue die Konfigurationen von Nickel, Kupfer und Zink auf.',
        scene: ctx => {
          const s = board(ctx, 420, 250, 'Energieschema der Unterstufen 1s bis 4p mit Kästchen'), set = aufbau(ctx, s); let Z = 28;
          sbtn(ctx, '− Elektron', () => { if (Z > 1) set(--Z); }); sbtn(ctx, '+ Elektron', () => { if (Z < 36) set(++Z); }); set(Z); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Eine volle d-Unterstufe ist besonders stabil.', ok: 1 }, { t: 'Das Merkschema gilt nur für Nichtmetalle.', fb: 'Es gilt fast überall. Kupfer und Chrom sind Ausnahmen.' }, { t: 'Kupfer hat ein Elektron weniger als gedacht.', fb: 'Kupfer hat 29 Elektronen. Nur ihre Verteilung weicht ab.' }],
          ok: '4s und 3d liegen energetisch dicht beieinander. Bei Kupfer wird 3d dadurch ganz voll, bei Chrom ([Ar] 4s¹ 3d⁵) halb voll. Beides ist besonders stabil.' })
      },
    ]
  },
  /* ================= Lernbereich 3: Analytik ================= */
  {
    block: 2, title: 'Ionen nachweisen', sub: 'C12 3',
    steps: [
      /*@ein*/
      { id: 'an1e1', pts: 1, ein: 1, erst: 1,
        q: 'Ein weißes Pulver sprudelt, wenn man Salzsäure darauftropft. Ist damit bewiesen, dass es Kalk ist?',
        how: 'Tropfe Salzsäure auf vier weiße Pulver.',
        scene: ctx => {
          const s = XBILD(ctx, 'Vier Uhrgläser mit weißen Pulvern: Kalk, Natron, Soda und Kochsalz', 250, 190), P = [['Kalk', 1], ['Natron', 1], ['Soda', 1], ['Kochsalz', 0]], B = [];
          P.forEach(([n], i) => { const x = 80 + i * 120; xg(s, `<path d="M${x - 44} 380q44 20 88 0" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="1.5"/><path d="M${x - 24} 384q24 10 48 0q-10 -12 -24 -12q-14 0 -24 12z" fill="#f1f3f8"/><text x="${x}" y="420" font-size="13" fill="#dfe6f5" text-anchor="middle">${n}</text>`); });
          let on = false; ctx.add({ tick(dt) { if (on) P.forEach(([, z], i) => { if (z && Math.random() < dt * 10) { const b = sv('circle', { cx: 80 + i * 120 - 18 + Math.random() * 36, cy: 374, r: 1.5 + Math.random() * 2, fill: 'none', stroke: '#eef2fb' }); s.append(b); B.push(b); } });
            B.forEach(b => b.setAttribute('cy', +b.getAttribute('cy') - dt * 30)); while (B.length && +B[0].getAttribute('cy') < 300) B.shift().remove(); } });
          sbtn(ctx, 'Salzsäure auftropfen', b => { b.disabled = true; on = true; ctx.cap('Kalk, Natron und Soda schäumen. Kochsalz nicht.'); ctx.later(() => on = false, 2200); }); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein. Auch andere Stoffe sprudeln mit Säure.', ok: 1 }, { t: 'Ja. Von allen Stoffen sprudelt nur Kalk mit Säure.', fb: 'Natron und Soda sprudeln ebenso.' }, { t: 'Ja, wenn das Pulver weiß ist.', fb: 'Alle vier Pulver sind weiß.' }],
          ok: 'Ein Hinweis grenzt ein, ein Nachweis ist eindeutig. Das Sprudeln weist auf Carbonat oder Hydrogencarbonat hin. Welches Kation dabei ist, bleibt offen.' })
      },
      /*@/ein*/
      {
        id: 'an1', pts: 2, erst: 1,
        q: 'Das Gas aus dem Sprudeln wird in Kalkwasser geleitet. Das Kalkwasser trübt sich. Welches Gas ist damit nachgewiesen?',
        how: 'Gib Salzsäure zum Pulver.',
        scene: ctx => {
          const s = XBILD(ctx, 'Reagenzglas mit Pulver und Stopfen; ein Gasableitungsrohr führt in ein zweites Reagenzglas mit Kalkwasser', 100, 340);
          xg(s, XRGST(150, 2, 200) + XRG(150, 200, 192, 40, 0.12, '#f1f3f8', 0.95) + `<rect x="${130}" y="188" width="40" height="22" rx="3" fill="#7a4a3a"/>`
            + `<path d="M150 188V140H350V330" fill="none" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="5"/><path d="M150 188V140H350V330" fill="none" stroke="#0c0640" stroke-width="2"/>`
            + XL(30, 160, 'Stopfen', 128, 196, 'mit Rohr', 1) + XL(410, 170, 'Gasableitungsrohr', 352, 180) + XL(420, 300, 'Kalkwasser', 372, 340));
          const kw = xg(s, ''), sr = xg(s, ''), B = []; let t = -1;
          const draw = () => { const k = Math.max(0, Math.min(1, t / 3)); kw.innerHTML = XRG(350, 200, 192, 40, 0.5, XMIX('#cfe3ff', '#f2f2f2', k), 0.25 + 0.65 * k); sr.innerHTML = t >= 0 ? XRG(150, 200, 192, 40, 0.3, '#cfe3ff', 0.35) : ''; };
          ctx.add({ tick(dt) { if (t >= 0 && t < 6) { t += dt; draw(); if (Math.random() < dt * 14) { const b = sv('circle', { cx: 140 + Math.random() * 20, cy: 380, r: 2, fill: 'none', stroke: '#eef2fb' }); s.append(b); B.push(b); } if (Math.random() < dt * 6) { const b = sv('circle', { cx: 350, cy: 328, r: 2.5, fill: 'none', stroke: '#eef2fb' }); s.append(b); B.push(b); } }
            B.forEach(b => b.setAttribute('cy', +b.getAttribute('cy') - dt * 40)); while (B.length && (+B[0].getAttribute('cy') < 300)) B.shift().remove(); } });
          sbtn(ctx, 'Salzsäure zugeben', b => { b.disabled = true; t = 0; ctx.cap('Es schäumt, Gas perlt durch das Kalkwasser. Es wird milchig trüb.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Kohlenstoffdioxid', ok: 1 }, { t: 'Sauerstoff', fb: 'Sauerstoff weist man mit der Glimmspanprobe nach.' }, { t: 'Wasserstoff', fb: 'Wasserstoff zeigt sich mit der Knallgasprobe.' }],
          ok: `${Z('CO₂ + Ca²⁺ + 2 OH⁻ → CaCO₃ + H₂O')}. Der weiße Niederschlag ist Calciumcarbonat. Zusammen mit dem Sprudeln ist Carbonat oder Hydrogencarbonat nachgewiesen.` })
      },
      {
        id: 'an2', pts: 2, erst: 1,
        q: 'Drei Salzlösungen werden mit Salpetersäure angesäuert und mit Silbernitratlösung versetzt. Was beobachtet man jeweils?',
        how: 'Tropfe Silbernitratlösung in alle drei Gläser.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei Reagenzgläser mit Kochsalzlösung, Kaliumbromidlösung und Natriumnitratlösung', 150, 290), N = [['Kochsalz', 'NaCl', '#f6f7fb'], ['Kaliumbromid', 'KBr', '#f3e9a8'], ['Natriumnitrat', 'NaNO₃', null]], G = xg(s, '');
          xg(s, XRGST(110, 3, 150)); let on = 0;
          const draw = () => { G.innerHTML = N.map(([n, f, c], i) => { const x = 110 + i * 150; return XRG(x, 220, 172, 40, 0.45, on && c ? c : '#cfe3ff', on && c ? 0.85 : 0.3, on && c ? 0.12 : 0, c || '#fff') + `<text x="${x}" y="418" font-size="13" fill="#dfe6f5" text-anchor="middle">${n}</text><text x="${x}" y="434" font-size="12" fill="#aeb8d0" text-anchor="middle">${f}</text>`; }).join('') + (on ? '' : `<text x="260" y="190" font-size="13" fill="#aeb8d0" text-anchor="middle">angesäuert mit Salpetersäure</text>`); };
          sbtn(ctx, 'Silbernitrat zutropfen', b => { b.disabled = true; on = 1; draw(); ctx.cap('Weiße Trübung bei Kochsalz, hellgelbe bei Kaliumbromid, klar bei Natriumnitrat.'); }); draw(); return s;
        },
        ui: Task.classify({ cats: ['weißer Niederschlag', 'hellgelber Niederschlag', 'bleibt klar'],
          items: [{ t: 'Kochsalzlösung: enthält Chlorid-Ionen', a: 0 }, { t: 'Kaliumbromidlösung: enthält Bromid-Ionen', a: 1 }, { t: 'Natriumnitratlösung: enthält weder Chlorid noch Bromid', a: 2 }],
          ok: `${Z('Ag⁺ + Cl⁻ → AgCl')} fällt weiß aus, ${Z('Ag⁺ + Br⁻ → AgBr')} hellgelb. Das Ansäuern verhindert, dass Silbercarbonat ausfällt und ein Chlorid vortäuscht.` })
      },
      {
        id: 'anp', pts: 2, erst: 1,
        q: 'Vor dem Chlorid-Nachweis säuert man mit Salpetersäure an, nicht mit Salzsäure. Warum?',
        how: 'Säuere zwei Proben verschieden an und gib Silbernitrat zu.',
        scene: ctx => reihe(ctx, 'Zwei Reagenzgläser mit Natriumnitratlösung, die kein Chlorid enthält', [['Natriumnitrat', 'mit Salpetersäure'], ['Natriumnitrat', 'mit Salzsäure']],
          [['Silbernitrat zutropfen', i => i ? ['#f6f7fb', 0.85, '#fff'] : ['#cfe3ff', 0.3], 'Links bleibt es klar, rechts fällt ein weißer Niederschlag aus.']]),
        ui: Task.mc({ opts: [{ t: 'Salzsäure bringt selbst Chlorid-Ionen in die Probe.', ok: 1 }, { t: 'Salzsäure ist zu schwach.', fb: 'Salzsäure ist eine starke Säure. Schau, was sie selbst enthält.' }, { t: 'Salpetersäure färbt den Niederschlag weiß.', fb: 'Der Niederschlag ist Silberchlorid. Woher kommt rechts das Chlorid?' }],
          ok: 'Salzsäure ist HCl in Wasser: Sie enthält Chlorid-Ionen und täuscht einen Treffer vor. Ein Reagenz darf den gesuchten Stoff nicht selbst mitbringen.' })
      },
      {
        id: 'an3', pts: 2, erst: 1,
        q: 'Leitungswasser wird auf Chlorid geprüft. Daneben stehen eine positive Blindprobe mit Kochsalzlösung und eine negative mit destilliertem Wasser. Wozu dient die negative Blindprobe?',
        how: 'Prüfe alle drei Gläser mit Silbernitratlösung.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei Reagenzgläser: Leitungswasser, Kochsalzlösung und destilliertes Wasser', 150, 290), N = [['Leitungswasser', 'Probe', 0.35], ['Kochsalzlösung', 'positive Blindprobe', 0.9], ['dest. Wasser', 'negative Blindprobe', 0]], G = xg(s, ''); let on = 0;
          xg(s, XRGST(110, 3, 150));
          const draw = () => { G.innerHTML = N.map(([n, r, k], i) => { const x = 110 + i * 150; return XRG(x, 220, 172, 40, 0.45, on ? XMIX('#cfe3ff', '#f6f7fb', k) : '#cfe3ff', on ? 0.3 + 0.6 * k : 0.3) + `<text x="${x}" y="418" font-size="13" fill="#dfe6f5" text-anchor="middle">${n}</text><text x="${x}" y="434" font-size="12" fill="#aeb8d0" text-anchor="middle">${r}</text>`; }).join(''); };
          sbtn(ctx, 'Silbernitrat zutropfen', b => { b.disabled = true; on = 1; draw(); ctx.cap('Leitungswasser: leichte Trübung. Kochsalzlösung: dicht weiß. Destilliertes Wasser: klar.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie zeigt, dass Reagenzien und Gläser selbst kein Chlorid enthalten.', ok: 1 }, { t: 'Sie zeigt, dass das Leitungswasser Chlorid enthält.', fb: 'Das zeigt die Probe selbst im Vergleich mit den Blindproben.' }, { t: 'Sie zeigt, wie ein Treffer aussieht.', fb: 'Das leistet die positive Blindprobe mit Kochsalzlösung.' }],
          ok: 'Die positive Blindprobe zeigt, wie ein Treffer aussieht. Die negative zeigt, dass ohne den gesuchten Stoff nichts geschieht. Erst beide zusammen machen das Ergebnis belastbar.' })
      },
      {
        id: 'ang', pts: 2, erst: 1,
        q: 'Eine Kochsalzlösung wird immer weiter verdünnt und dann mit Silbernitrat geprüft. Ab 1 : 1000 bleibt die Lösung klar. Was bedeutet das?',
        how: 'Prüfe die Verdünnungsreihe.',
        scene: ctx => reihe(ctx, 'Verdünnungsreihe einer Kochsalzlösung in fünf Reagenzgläsern', [['1 : 1', ''], ['1 : 10', ''], ['1 : 100', ''], ['1 : 1000', ''], ['1 : 10 000', '']],
          [['Silbernitrat zutropfen', i => [XMIX('#cfe3ff', '#f6f7fb', [1, 0.6, 0.2, 0, 0][i]), 0.3 + 0.55 * [1, 0.6, 0.2, 0, 0][i], i < 2 ? '#fff' : null], 'Die Trübung wird schwächer und ist ab 1 : 1000 nicht mehr zu sehen.']]),
        ui: Task.mc({ opts: [{ t: 'Das Chlorid ist noch da, aber nicht nachweisbar.', ok: 1 }, { t: 'Ab 1 : 1000 ist kein Chlorid mehr in der Lösung.', fb: 'Beim Verdünnen geht kein Chlorid verloren, es ist nur weniger konzentriert.' }, { t: 'Das Silbernitrat ist verbraucht.', fb: 'In jedes Glas kam frisches Silbernitrat.' }],
          ok: 'Jeder Nachweis hat eine Nachweisgrenze. „Nicht nachgewiesen“ heißt deshalb nur: weniger als diese Grenze.' })
      },
      {
        id: 'ans', pts: 2, erst: 2,
        q: 'Bariumchlorid fällt Sulfat-Ionen als weißes Bariumsulfat. Carbonat-Ionen geben aber auch einen weißen Niederschlag. Wie trennt man die beiden?',
        how: 'Tropfe Bariumchlorid zu, dann Salzsäure.',
        scene: ctx => reihe(ctx, 'Zwei Reagenzgläser mit Natriumsulfatlösung und Natriumcarbonatlösung', [['Natriumsulfat', 'Na₂SO₄'], ['Natriumcarbonat', 'Na₂CO₃']],
          [['Bariumchlorid zutropfen', () => ['#f6f7fb', 0.85, '#fff'], 'In beiden Gläsern fällt ein weißer Niederschlag aus.'], ['Danach Salzsäure zugeben', i => i ? ['#cfe3ff', 0.35, null, 1] : ['#f6f7fb', 0.85, '#fff'], 'Rechts löst sich der Niederschlag unter Sprudeln, links bleibt er.']]),
        ui: Task.mc({ opts: [{ t: 'Mit Salzsäure: Nur Bariumcarbonat löst sich.', ok: 1 }, { t: 'Gar nicht, beide Niederschläge sehen gleich weiß aus.', fb: 'Probiere aus, was die Salzsäure bewirkt.' }, { t: 'Mit Silbernitrat', fb: 'Silbernitrat weist Halogenid-Ionen nach.' }],
          ok: `${Z('Ba²⁺ + SO₄²⁻ → BaSO₄')}: säurefest. Bariumcarbonat reagiert mit Säure zu CO₂. Darum säuert man beim Sulfatnachweis vorher mit Salzsäure an.` })
      },
      {
        id: 'an4', pts: 2, erst: 1,
        q: 'Ein Düngersalz wird mit Natronlauge erwärmt. Ein feuchtes Indikatorpapier über der Öffnung färbt sich blau. Ergänze, was aus den Ammonium-Ionen entsteht.',
        how: 'Erwärme das Reagenzglas.',
        scene: ctx => {
          const s = XBILD(ctx, 'Reagenzglas mit Düngersalz und Natronlauge in einer Klemme über dem Gasbrenner; oben feuchtes Indikatorpapier', 20, 420), G = xg(s, ''); let t = -1, an = false;
          xg(s, XSTATIV(130) + XMUFFE(130, 150, 248) + XKLEMME(260, 150, 30) + XRG(260, 90, 140, 30, 0.35, '#e8eef8', 0.45, 0.06, '#f1f3f8') + XL(420, 120, 'Natronlauge', 272, 200, 'mit Düngersalz') + XL(420, 60, 'Indikatorpapier', 276, 78, 'feucht'));
          const draw = () => { const k = Math.max(0, Math.min(1, t / 3)); G.innerHTML = XBRENNER(260, an ? 'r' : '') + `<rect x="246" y="62" width="44" height="12" rx="1" fill="${XMIX('#c9c43a', '#2f5fd0', k)}" transform="rotate(-8 268 68)"/>`; };
          ctx.add({ tick(dt) { if (an && t < 4) { t += dt; draw(); } } });
          sbtn(ctx, 'Erwärmen', b => { an = !an; if (an) t = 0; b.textContent = an ? 'Brenner aus' : 'Erwärmen'; draw(); ctx.cap(an ? 'Ein stechend riechendes Gas steigt auf, das Papier wird blau.' : ''); }); draw(); return s;
        },
        ui: Task.slots({ html: 'NH₄⁺ + OH⁻ → [[0]] + [[1]]', chips: [C('NH₃', 'NH₃'), C('H₂O', 'H₂O'), C('N₂', 'N₂'), C('H₂', 'H₂')], want: [['NH₃', 'H₂O'], ['NH₃', 'H₂O']], distinct: [[0, 1]],
          ok: 'Die Hydroxid-Ionen nehmen den Ammonium-Ionen ein Proton ab. Ammoniak entweicht und reagiert im feuchten Papier basisch. So ist Ammonium nachgewiesen.' })
      },
      {
        id: 'an5', pts: 2, erst: 4,
        q: 'Auf einem Mineralwasser-Etikett stehen Calcium, Hydrogencarbonat und Chlorid. Die Angaben sollen geprüft werden. Welcher Test passt zu welchem Teilchen?',
        how: 'Tippe auf die Angaben des Etiketts.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Etikett einer Mineralwasserflasche mit Inhaltsstoffen');
          s.append(sv('rect', { x: 80, y: 14, width: 260, height: 172, rx: 8, fill: '#eef2fb' }));
          const t = (x, y, str, w) => { const e = tx(s, x, y, str, 'sm'); e.style.fill = '#1b2440'; if (w) e.style.fontWeight = 700; return e; };
          t(210, 40, 'Quelle am Berg', 1); t(210, 58, 'Natürliches Mineralwasser');
          const R = [['Calcium', '120 mg/L', 'Calcium-Ionen: Flammenfärbung ziegelrot'], ['Hydrogencarbonat', '380 mg/L', 'Hydrogencarbonat: Sprudeln mit Säure, Gas trübt Kalkwasser'], ['Chlorid', '25 mg/L', 'Chlorid: weißer Niederschlag mit Silbernitrat'], ['pH-Wert', '6', 'pH 6: schwach sauer; Universalindikator wird gelb bis gelbgrün']];
          R.forEach(([n, w, i], k) => { const y = 92 + k * 24; t(100, y, n).setAttribute('text-anchor', 'start'); t(320, y, w).setAttribute('text-anchor', 'end'); const h = sv('rect', { x: 90, y: y - 16, width: 240, height: 22, fill: 'transparent' }); s.append(h); tap(h, () => ctx.cap(i), n); });
          return s;
        },
        ui: Task.match({ pairs: [['Calcium', 'Flammenfärbung: ziegelrot'], ['Hydrogencarbonat', 'Säure zugeben: Gas trübt Kalkwasser'], ['Chlorid', 'Silbernitrat: weißer Niederschlag'], ['Oxonium', 'Universalindikator zeigt pH unter 7']],
          ok: 'Jeder Nachweis braucht seine Blindproben. Dann lassen sich Angaben auf Produkten selbst überprüfen.' })
      },
      {
        id: 'anz', pts: 2, erst: 1,
        q: 'Ein Salzgemisch enthält Natrium und Kalium. In der Flamme sieht man nur Gelb. Durch ein blaues Cobaltglas betrachtet, erscheint die Flamme violett. Wozu dient das Glas?',
        how: 'Betrachte die Flamme mit und ohne Glas.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Brennerflamme mit Salzgemisch, wahlweise durch ein blaues Glas betrachtet'), G = sv('g', {}); s.append(G); let gl = false;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 196, y: 196, width: 28, height: 26, fill: '#8a93a6' }), sv('path', { d: flamePath(210, 196, 34, 150), fill: gl ? '#a070ff' : '#ffcc33', opacity: 0.8 }), sv('path', { d: flamePath(210, 196, 12, 40), fill: '#7fe0ff', opacity: 0.6 }));
            if (gl) G.append(sv('rect', { x: 140, y: 30, width: 140, height: 160, rx: 8, fill: '#2a40d0', opacity: 0.45, stroke: '#7fb0ff' }), sv('text', { x: 286, y: 44, class: 't dim sm', text: 'Cobaltglas' })); };
          sbtn(ctx, 'Cobaltglas davor', b => { gl = !gl; b.textContent = gl ? 'Cobaltglas weg' : 'Cobaltglas davor'; draw(); ctx.cap(gl ? 'Das Gelb ist verschwunden, Violett bleibt.' : 'Das helle Gelb überstrahlt alles.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es schluckt das gelbe Natriumlicht.', ok: 1 }, { t: 'Es färbt die Flamme violett.', fb: 'Ohne Kalium bliebe die Flamme durch das Glas dunkel.' }, { t: 'Es schützt die Augen vor dem hellen Licht.', fb: 'Es geht darum, welche Farbe durchgelassen wird.' }],
          ok: 'Ein Stoff kann den Nachweis eines anderen stören. Dann braucht man einen Filter oder einen anderen Test.' })
      },
      {
        id: 'anr', pts: 2, erst: 3,
        q: 'Eine unbekannte Salzlösung wird geprüft. Welches Salz ist gelöst?',
        how: 'Führe die drei Tests durch.',
        scene: ctx => reihe(ctx, 'Drei Proben derselben unbekannten Salzlösung: eine für die Brennerflamme, zwei in Reagenzgläsern', [['Gasbrenner', 'für die Flammenprobe'], ['Probe', 'Salzsäure, BaCl₂'], ['Probe', 'Salpetersäure, AgNO₃']],
          [['Flammenprobe', () => ['#cfe3ff', 0.3], 'Die Flamme leuchtet kräftig gelb.'], ['Bariumchlorid-Test', i => i === 1 ? ['#f6f7fb', 0.85, '#fff'] : ['#cfe3ff', 0.3], 'Weißer Niederschlag, auch in der angesäuerten Lösung.'], ['Silbernitrat-Test', () => ['#cfe3ff', 0.3], 'Die Lösung bleibt klar.']], { flamme: '#ffcc33' }),
        ui: Task.mc({ opts: [{ t: 'Natriumsulfat', ok: 1 }, { t: 'Natriumchlorid', fb: 'Der Silbernitrat-Test ist negativ: kein Chlorid.' }, { t: 'Kaliumsulfat', fb: 'Kalium färbt die Flamme blassviolett, nicht gelb.' }, { t: 'Natriumcarbonat', fb: 'Der Niederschlag mit Bariumchlorid ist säurefest, also kein Carbonat.' }],
          ok: 'Gelbe Flamme: Natrium. Säurefester Niederschlag mit Bariumchlorid: Sulfat. Kein Chlorid. Also Na₂SO₄.' })
      },
    ]
  },
  {
    block: 2, title: 'Funktionelle Gruppen', sub: 'C12 3',
    steps: [
      /*@ein*/
      { id: 'fg0e1', pts: 1, ein: 1, erst: 3,
        q: 'Nagellackentferner, Essig und Spiritus lassen sich am Geruch unterscheiden. Warum reicht Riechen im Labor trotzdem nicht als Nachweis?',
        how: 'Tippe die Flaschen an.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Drei Flaschen: Nagellackentferner, Essig, Spiritus'), D = [['Nagellackentferner', 'Aceton: süßlich-scharf'], ['Essig', 'Essigsäure: stechend sauer'], ['Spiritus', 'Ethanol: alkoholisch']];
          D.forEach(([n, c], i) => { const x = 80 + i * 130, g = sv('g', {}); g.append(sv('rect', { x: x - 30, y: 60, width: 60, height: 100, rx: 10, fill: '#cfe3ff', opacity: 0.25, stroke: '#d6e6ff' }), sv('rect', { x: x - 12, y: 36, width: 24, height: 26, rx: 3, fill: ['#e05a8a', '#e8d23a', '#3a7fe0'][i] }), sv('rect', { x: x - 30, y: 110, width: 60, height: 50, rx: 6, fill: '#cfe3ff', opacity: 0.25 })); tx(g, x, 184, n, 'sm'); s.append(g); tap(g, () => ctx.cap(`${n}: ${c}. Riechen nur durch Zufächeln!`), n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil Gerüche nicht eindeutig sind.', ok: 1 }, { t: 'Weil alle drei gleich riechen.', fb: 'Sie riechen verschieden. Aber ist das ein sicherer Beleg?' }, { t: 'Weil man nur feste Stoffe riechen kann.', fb: 'Gerade flüchtige Flüssigkeiten riecht man gut.' }],
          ok: 'Im Labor braucht man Nachweisreaktionen, die eine bestimmte Atomgruppe sicher und gefahrlos anzeigen. Die folgenden Folien zeigen sie.' })
      },
      /*@/ein*/
      {
        id: 'fg1', pts: 2, erst: 1,
        q: 'Hexan und Hex-1-en sind farblose Flüssigkeiten. Beide werden mit Bromwasser geschüttelt. Welches Glas enthält das Molekül mit der C=C-Doppelbindung?',
        how: 'Gib Bromwasser zu und schüttle.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Reagenzgläser A und B mit farblosen Flüssigkeiten', 150, 290), G = xg(s, ''); let on = 0;
          xg(s, XRGST(170, 2, 180));
          const draw = () => { G.innerHTML = [0, 1].map(i => { const x = 170 + i * 180, br = on && i === 0; return XRG(x, 220, 172, 40, 0.5, on ? (br ? '#c85a1a' : '#f2f2f2') : '#e8eef8', on ? (br ? 0.8 : 0.25) : 0.3) + `<text x="${x}" y="418" font-size="15" fill="#dfe6f5" text-anchor="middle">${'AB'[i]}</text>`; }).join(''); };
          sbtn(ctx, 'Bromwasser zugeben', b => { b.disabled = true; on = 1; draw(); ctx.later(() => ctx.cap('Vergleiche die Farben in A und B.'), 400); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'B, dort wird das Bromwasser entfärbt', ok: 1 }, { t: 'A, dort bleibt die Farbe', fb: 'Das Brom bleibt hier unverbraucht.' }, { t: 'Man kann es so nicht unterscheiden', fb: 'Vergleiche die Farben nach dem Schütteln.' }],
          ok: 'Brom lagert sich an die Doppelbindung an: Hex-1-en wird zu 1,2-Dibromhexan, das Brom verschwindet. Den Ablauf dieser Addition lernst du im Lernbereich Kohlenwasserstoffe kennen.' })
      },
      {
        id: 'fg2', pts: 2, erst: 2,
        q: 'Fünf farblose Flüssigkeiten werden mit 2,4-Dinitrophenylhydrazin (2,4-DNPH) und mit Fehling-Lösung geprüft. Welcher Stoff zeigt bei beiden Tests einen Niederschlag?',
        how: 'Führe beide Tests durch.',
        scene: ctx => schrank(ctx, ['dnph', 'fehling']),
        ui: Task.mc({ opts: [{ t: 'Propanal', ok: 1 }, { t: 'Propanon', fb: 'Propanon reagiert mit 2,4-DNPH, mit Fehling-Lösung aber nicht.' }, { t: 'Ethanol', fb: 'Ethanol zeigt in beiden Tests nichts.' }],
          ok: '2,4-DNPH bildet mit Aldehyden und Ketonen einen gelborangen Niederschlag. Fehling-Lösung reagiert nur mit dem Aldehyd: Es fällt rotes Kupfer(I)-oxid aus.' })
      },
      {
        id: 'fg3', pts: 2, erst: 1,
        q: 'Propanal und Propanon haben beide eine C=O-Gruppe. Warum reagiert nur Propanal mit Fehling-Lösung?' + HW('Fehling-Lösung enthält Cu²⁺-Ionen. Sie nehmen Elektronen auf und werden zu Cu₂O.'),
        how: 'Oxidiere die beiden Moleküle.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Strukturformeln von Propanal und Propanon'), G = sv('g', {}); s.append(G); let ox = false;
          const mol = (x, y, ald) => { const A = [], b = []; const at = (dx, dy, e, c) => { A.push([x + dx, y + dy, e, c]); return A.length - 1; };
            const c1 = at(0, 0, 'C'), c2 = at(44, 0, 'C'), c3 = at(88, 0, 'C'); b.push([c1, c2], [c2, c3]);
            [[-30, 0], [0, -30], [0, 30]].forEach(([a, c]) => b.push([c1, at(a, c, 'H')]));
            if (ald) { b.push([c2, at(44, -30, 'H')], [c2, at(44, 30, 'H')]); const o = at(88, -32, 'O', 1); b.push([c3, o, 2]); if (ox) { const o2 = at(118, 0, 'O', 1); b.push([c3, o2]); b.push([o2, at(146, 0, 'H')]); } else b.push([c3, at(118, 0, 'H', 2)]); }
            else { b.push([c2, at(44, -32, 'O', 1), 2]); [[118, 0], [88, -30], [88, 30]].forEach(([a, c]) => b.push([c3, at(a, c, 'H')])); }
            b.forEach(([i, j, n]) => { const [x1, y1] = A[i], [x2, y2] = A[j], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L; const o = n === 2 ? [-3, 3] : [0]; o.forEach(d => G.append(sv('line', { x1: x1 + ux * 9 - uy * d, y1: y1 + uy * 9 + ux * d, x2: x2 - ux * 9 - uy * d, y2: y2 - uy * 9 + ux * d, stroke: '#d4dcf0', 'stroke-width': 1.6 }))); });
            A.forEach(([ax, ay, e, c]) => tx(G, ax, ay + 5, e, c === 1 ? 'r' : c === 2 ? 'y' : 'sm')); };
          const draw = () => { G.innerHTML = ''; mol(60, 90, true); mol(260, 90, false); tx(G, 120, 180, ox ? 'Propansäure' : 'Propanal', 'sm'); tx(G, 320, 180, 'Propanon', 'sm');
            ctx.cap(ox ? 'Nur eines der Moleküle hat sich verändert. Was fehlt dem anderen?' : 'Gelb: das H-Atom an der C=O-Gruppe des Aldehyds.'); };
          sbtn(ctx, 'Oxidieren', b => { ox = !ox; b.textContent = ox ? 'Ausgangsstoffe' : 'Oxidieren'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Aldehydgruppe trägt ein H-Atom und lässt sich zur Carboxygruppe oxidieren. Cu²⁺ wird dabei reduziert.', ok: 1 }, { t: 'Propanon hat keine C=O-Gruppe.', fb: 'Propanon hat eine C=O-Gruppe, aber in der Mitte der Kette.' }, { t: 'Propanal ist ein Alkohol.', fb: 'Propanal ist ein Aldehyd, erkennbar an der Endung -al.' }],
          ok: 'Aldehyde wirken reduzierend, Ketone nicht. Das nutzt auch die Tollens-Probe (Silberspiegel). Die Schiff-Probe (Violettfärbung) zeigt ebenfalls Aldehyde an, ist aber keine Redoxreaktion.' })
      },
      {
        id: 'fga', pts: 2, erst: 3,
        q: 'Ein glühender, schwarz angelaufener Kupferdraht wird in drei Alkohole getaucht. Das Produkt wird danach mit Fehling-Lösung geprüft. Ordne zu.' + HW('Der schwarze Belag ist Kupferoxid. Er oxidiert einen Alkohol und wird dabei selbst zu blankem Kupfer.'),
        how: 'Tauche den Draht ein und prüfe das Produkt.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei Reagenzgläser mit Propan-1-ol, Propan-2-ol und 2-Methylpropan-2-ol, darüber ein Kupferdraht', 150, 290), G = xg(s, ''), N = [['Propan-1-ol', 'primär'], ['Propan-2-ol', 'sekundär'], ['2-Methylpropan-2-ol', 'tertiär']]; let st = 0;
          xg(s, XRGST(110, 3, 150));
          const draw = () => { G.innerHTML = N.map(([n, a], i) => { const x = 110 + i * 150, bl = st >= 1 && i < 2, fe = st === 2; return XRG(x, 220, 172, 40, 0.45, fe ? (i === 0 ? '#8a4a3a' : '#2a6fd8') : '#e8eef8', fe ? 0.8 : 0.3, fe && i === 0 ? 0.1 : 0, '#b8401c')
              + (st < 2 ? `<path d="M${x + 6} ${st ? 360 : 180}V${st ? 220 : 140}" stroke="${st && bl ? '#c8743a' : '#2a2422'}" stroke-width="4"/><path d="M${x + 6} ${st ? 220 : 140}V120" stroke="#c8743a" stroke-width="2.4"/>` : '') + n.split('|').map((t, k) => `<text x="${x}" y="${416 + k * 14}" font-size="12.5" fill="#dfe6f5" text-anchor="middle">${t}</text>`).join('') + `<text x="${x}" y="${n.includes('|') ? 444 : 432}" font-size="11.5" fill="#aeb8d0" text-anchor="middle">${a}</text>`; }).join(''); };
          sbtn(ctx, 'Draht glühen', () => { st = 0; draw(); ctx.cap('Der Draht ist schwarz von Kupferoxid.'); }); sbtn(ctx, 'Eintauchen', () => { st = 1; draw(); ctx.cap('Links und in der Mitte wird der Draht blank, rechts bleibt er schwarz.'); }); sbtn(ctx, 'Fehling-Probe', () => { st = 2; draw(); ctx.cap('Nur links entsteht ein ziegelroter Niederschlag.'); }); draw(); return s;
        },
        ui: Task.match({ pairs: [['Propan-1-ol', 'Draht blank, Produkt mit Fehling positiv: Aldehyd'], ['Propan-2-ol', 'Draht blank, Produkt mit Fehling negativ: Keton'], ['2-Methylpropan-2-ol', 'Draht bleibt schwarz: keine Oxidation']],
          ok: 'Primäre Alkohole werden zu Aldehyden oxidiert, sekundäre zu Ketonen. Tertiäre tragen am C-Atom mit der OH-Gruppe kein H-Atom und werden so nicht oxidiert.' })
      },
      {
        id: 'fg4', pts: 2, erst: 5,
        q: 'Im Probenschrank stehen weitere Tests. Probiere sie an allen fünf Stoffen aus. Welche Gruppe zeigt der jeweilige Test an?',
        how: 'Führe die Tests nacheinander durch.',
        scene: ctx => schrank(ctx, ['can', 'schiff', 'tollens', 'btb', 'rojahn']),
        ui: Task.classify({ cats: ['Hydroxy', 'Aldehyd', 'Carboxy', 'Ester'],
          items: [{ t: 'Cer(IV)-ammoniumnitrat: gelb → rot', a: 0 }, { t: 'Schiff-Reagenz: farblos → violett', a: 1 }, { t: 'Tollens-Probe: Silberspiegel', a: 1 }, { t: 'Bromthymolblau: grün → gelb', a: 2 }, { t: 'Rojahn-Probe: rosa → farblos erst beim Erwärmen', a: 3, fb: 'Mit Essigsäure entfärbt sie sich sofort, mit dem Ester erst beim Erwärmen.' }],
          ok: 'Jeder Test spricht auf eine bestimmte funktionelle Gruppe an. Ketone zeigen sich nur mit 2,4-DNPH, ohne Fehling-Probe.' })
      },
      {
        id: 'fg5', pts: 2, erst: 2,
        q: 'Bei der Rojahn-Probe verbraucht der Ester beim Erwärmen die Natronlauge, das Phenolphthalein wird farblos. Die Probe entfärbt sich aber auch mit Essigsäure. Wie sichert man ab, dass ein Ester vorliegt?',
        how: 'Vergleiche Essigsäure und Ester in beiden Tests.',
        scene: ctx => schrank(ctx, ['btb', 'rojahn']),
        ui: Task.mc({ opts: [{ t: 'Vorher prüfen, dass keine Säure vorliegt', ok: 1 }, { t: 'Die Probe länger erwärmen', fb: 'Auch dann ist die Essigsäure-Probe farblos.' }, { t: 'Mehr Phenolphthalein als Indikator zugeben', fb: 'Der Indikator zeigt nur an, ob noch Lauge da ist.' }],
          ok: 'Säure entfärbt sofort, weil sie die Lauge neutralisiert. Der Ester entfärbt erst beim Erwärmen, weil er durch die Lauge gespalten wird. Bleibt Bromthymolblau grün, spricht die Entfärbung für einen Ester.' })
      },
      {
        id: 'fgm', pts: 2, erst: 1,
        q: 'Zur Summenformel C₂H₆O passen zwei Moleküle: Ethanol CH₃–CH₂–OH und Dimethylether CH₃–O–CH₃. Eine Probe X reagiert mit Natrium unter Gasentwicklung. Welcher Stoff ist X?' + HW('Natrium reagiert mit einem H-Atom, das an ein O-Atom gebunden ist, zu Wasserstoff.'),
        how: 'Gib je ein Stück Natrium in beide Flüssigkeiten.',
        scene: ctx => reihe(ctx, 'Zwei Reagenzgläser: Probe X und Diethylether, jeweils mit einem Stück Natrium', [['Probe X', ''], ['Diethylether', 'Ether, ohne OH']],
          [['Natrium zugeben', i => i ? ['#e8eef8', 0.3, '#c8ccd6'] : ['#e8eef8', 0.3, '#c8ccd6', 1], 'Links steigen Gasbläschen auf, rechts liegt das Natrium unverändert. Zum Vergleich dient Diethylether, ein Ether wie Dimethylether; Dimethylether selbst ist bei Raumtemperatur ein Gas.']]),
        ui: Task.mc({ opts: [{ t: 'Ethanol, denn nur es hat ein H-Atom am O-Atom.', ok: 1 }, { t: 'Dimethylether, denn er hat ein O-Atom.', fb: 'Beide haben ein O-Atom. Entscheidend ist das H-Atom daran.' }, { t: 'Das lässt sich nicht entscheiden, die Summenformel ist gleich.', fb: 'Die Summenformel ist gleich, die Atomgruppen nicht. Darauf zielt der Test.' }],
          ok: `${Z('2 CH₃CH₂OH + 2 Na → 2 CH₃CH₂O⁻ Na⁺ + H₂')}. Ein Nachweis verrät die Atomgruppe und damit die Strukturformel.` })
      },
      {
        id: 'fg6', pts: 2, erst: 4,
        q: 'Eine unbekannte farblose Flüssigkeit X wird untersucht. Zu welcher Stoffklasse gehört sie?',
        how: 'Führe die Tests mit X durch.',
        scene: ctx => schrank(ctx, ['dnph', 'fehling', 'btb', 'can'], [['X', 2]], { dnph: 'Gelboranger Niederschlag: Hinweis auf eine C=O-Gruppe.', fehling: 'Auch beim Erwärmen bleibt die Lösung blau, kein Niederschlag.', btb: 'Der Indikator bleibt grün, die Lösung ist nicht sauer.', can: 'Die Lösung bleibt gelb: kein Hinweis auf eine Hydroxygruppe.' }),
        ui: Task.mc({ opts: [{ t: 'Keton', ok: 1 }, { t: 'Aldehyd', fb: 'Ein Aldehyd würde Fehling-Lösung rot färben.' }, { t: 'Alkohol', fb: 'Ein Alkohol zeigt keinen Niederschlag mit 2,4-DNPH.' }],
          ok: '2,4-DNPH positiv: eine C=O-Gruppe. Fehling negativ: kein Aldehyd. Also ein Keton, zum Beispiel Propanon.' })
      },
      {
        id: 'fg7', pts: 2, erst: 1,
        q: 'Die Fehling-Probe fällt auch mit Traubenzucker positiv aus. Was bedeutet ein positiver Fehling-Test also?',
        how: 'Erwärme die drei Proben mit Fehling-Lösung.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei Reagenzgläser mit Fehling-Lösung im Wasserbad auf der Heizplatte: Propanal, Traubenzucker, Propanon', 150, 290), N = [['Propanal', 1], ['Traubenzucker', 1], ['Propanon', 0]], G = xg(s, ''); let k = 0, an = false;
          const draw = () => { G.innerHTML = `<rect x="48" y="380" width="424" height="14" rx="3" fill="#4a5060" stroke="#8a93a6"/><path d="M58 387H462" stroke="${an ? '#ff6a2a' : '#3a3f4c'}" stroke-width="3" stroke-dasharray="8 4"/>` + XBECHER(60, 288, 400, 92, 0.7, '#7fb0ff', 0.18) + `<path d="M80 300H440" stroke="#c8ccd6" stroke-width="3"/>` + N.map(([n, p], i) => { const x = 130 + i * 130; return XRG(x, 222, 150, 38, 0.45, p ? XMIX('#2a6fd8', '#b8401c', k) : '#2a6fd8', 0.85, p ? 0.1 * k : 0, '#b8401c') + `<text x="${x}" y="422" font-size="13" fill="#dfe6f5" text-anchor="middle">${n}</text>`; }).join(''); };
          ctx.add({ tick(dt) { if (an && k < 1) { k = Math.min(1, k + dt / 2.5); draw(); } } });
          sbtn(ctx, 'Wasserbad heizen', b => { an = !an; if (!an) k = 0; b.textContent = an ? 'Von vorn' : 'Wasserbad heizen'; draw(); ctx.cap(an ? 'Propanal und Traubenzucker färben sich ziegelrot.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er weist auf eine reduzierende Gruppe hin.', ok: 1 }, { t: 'Er beweist, dass der untersuchte Stoff Propanal ist.', fb: 'Traubenzucker reagiert genauso.' }, { t: 'Er zeigt Zucker an.', fb: 'Propanal ist kein Zucker und reagiert trotzdem.' }],
          ok: 'Ein Test allein liefert meist nur einen Hinweis. Erst mehrere Tests zusammen, mit Blindproben, ergeben einen Nachweis.' })
      },
    ]
  },
  {
    block: 2, title: 'Verlässliche Untersuchungen', sub: 'C12 3',
    steps: [
      /*@ein*/
      { id: 'vu0e1', pts: 1, ein: 1, erst: 2,
        q: 'Ein Teststreifen für Nitrat färbt sich rosa. Man vergleicht ihn mit der Farbskala auf der Dose. Wie kommt man zu einem verlässlichen Wert?',
        how: 'Tauche den Streifen ein und vergleiche, einmal im Lampenlicht, einmal bei Tageslicht.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Teststreifen neben einer Farbskala für Nitrat'), G = sv('g', {}); s.append(G); let st = 0, licht = 0;
          const F = ['#fbe8f0', '#f6c8dc', '#ee9cc0', '#e070a0', '#c84a84'], W = [0, 10, 25, 50, 100];
          const draw = () => { G.innerHTML = ''; const t = licht ? 'sepia(.6) saturate(1.4)' : ''; F.forEach((c, i) => { G.append(sv('rect', { x: 150 + i * 50, y: 60, width: 40, height: 40, rx: 4, fill: c, style: `filter:${t}` })); tx(G, 170 + i * 50, 120, W[i], 'dim sm'); }); tx(G, 270, 140, 'Nitrat in mg/L', 'dim sm');
            G.append(sv('rect', { x: 60, y: 20, width: 20, height: 160, rx: 3, fill: '#f1f3f8' }), sv('rect', { x: 60, y: 140, width: 20, height: 20, fill: st ? '#e682b0' : '#f1f3f8', style: `filter:${t}` })); tx(G, 70, 196, licht ? 'Lampenlicht' : 'Tageslicht', 'dim sm'); };
          sbtn(ctx, 'Eintauchen', b => { st = 1 - st; b.textContent = st ? 'Neuer Streifen' : 'Eintauchen'; draw(); ctx.cap(st ? 'Das Feld liegt zwischen zwei Stufen der Skala.' : ''); }); sbtn(ctx, 'Licht wechseln', () => { licht ^= 1; draw(); ctx.cap(licht ? 'Im gelblichen Lampenlicht sehen alle Farben anders aus.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Bei gutem Licht ablesen, mehrmals messen und die Werte vergleichen', ok: 1 }, { t: 'Einmal ablesen reicht, die Skala ist ja da.', fb: 'Das Feld liegt zwischen zwei Stufen, und das Licht verändert den Eindruck.' }, { t: 'Den höchsten Wert der Skala nehmen, sicher ist sicher.', fb: 'Damit wäre der Wert falsch, nur eben zu hoch.' }],
          ok: 'Jede Messung ist unsicher. Wiederholen, vergleichen und unter gleichen Bedingungen arbeiten macht ein Ergebnis verlässlich.' })
      },
      /*@/ein*/
      {
        id: 'vur', pts: 2, erst: { n: 5, oft: 1 },
        q: 'Dieselbe Wasserprobe wird fünfmal auf Nitrat gemessen. Wie groß ist der Mittelwert?',
        how: 'Miss fünfmal.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Fünf Messwerte als Punkte auf einer Skala'), G = sv('g', {}); s.append(G); const M = [24, 27, 23, 26, 25], X = v => 60 + (v - 18) * 22; let n = 0;
          s.append(sv('path', { d: 'M60 140H390', stroke: '#9fb0d8' })); for (let v = 18; v <= 32; v += 2) { s.append(sv('path', { d: `M${X(v)} 136V144`, stroke: '#9fb0d8' })); tx(s, X(v), 162, v, 'dim sm'); } tx(s, 390, 184, 'Nitrat in mg/L', 'dim sm', 'end');
          const draw = () => { G.innerHTML = ''; M.slice(0, n).forEach((v, i) => { G.append(sv('circle', { cx: X(v), cy: 120 - i * 18, r: 7, fill: '#7fb0ff' })); tx(G, X(v) + 14, 124 - i * 18, `${i + 1}. Messung: ${v}`, 'sm', 'start'); }); };
          sbtn(ctx, 'Messen', () => { n = n >= 5 ? 1 : n + 1; draw(); }); draw(); return s;
        },
        ui: Task.num({ sym: 'Mittelwert', post: 'mg/L', v: 25, tol: 0.01, nopm: true, diag: v => v === 125 ? 'Das ist die Summe. Teile durch die Anzahl der Messungen.' : null,
          ok: `${Z(`${FR('24 + 27 + 23 + 26 + 25', '5')} = ${FR('125', '5')} = 25`)} mg/L. Die Werte streuen um etwa 2 mg/L. Diese Streuung gehört zum Ergebnis dazu: 25 mg/L, plus oder minus 2 mg/L.` })
      },
      {
        id: 'vun', pts: 2, erst: 1,
        q: 'Für Trinkwasser gilt ein Grenzwert von 50 mg Nitrat je Liter. Ein Brunnen liefert 45 mg/L, die Messung ist auf 10 mg/L genau. Ist sicher, dass der Grenzwert eingehalten ist?',
        how: 'Zeige den Messwert mit seiner Unsicherheit.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Messwert mit Fehlerbalken neben dem Grenzwert'), X = v => 40 + v * 5.2, G = sv('g', {}); s.append(sv('path', { d: 'M40 120H392', stroke: '#9fb0d8' }), G);
          for (let v = 0; v <= 70; v += 10) tx(s, X(v), 140, v, 'dim sm'); tx(s, 392, 160, 'Nitrat in mg/L', 'dim sm', 'end'); s.append(sv('line', { x1: X(50), y1: 30, x2: X(50), y2: 120, stroke: '#ff8a80', 'stroke-width': 2.4 })); tx(s, X(50) + 6, 34, 'Grenzwert', 'r sm', 'start');
          let u = 0; const draw = () => { G.innerHTML = ''; if (u) G.append(sv('rect', { x: X(35), y: 66, width: X(55) - X(35), height: 28, fill: '#7fb0ff', opacity: 0.3 }), sv('path', { d: `M${X(35)} 72V88M${X(55)} 72V88M${X(35)} 80H${X(55)}`, stroke: '#7fb0ff', 'stroke-width': 2 })); G.append(sv('circle', { cx: X(45), cy: 80, r: 7, fill: '#7fb0ff' })); tx(G, X(45), 60, '45', 'sm'); };
          sbtn(ctx, 'Unsicherheit zeigen', b => { u ^= 1; b.textContent = u ? 'Unsicherheit ausblenden' : 'Unsicherheit zeigen'; draw(); ctx.cap(u ? 'Der Balken zeigt, wo der wahre Wert liegen kann. Vergleiche ihn mit dem Grenzwert.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein, der wahre Wert kann bis 55 mg/L reichen.', ok: 1 }, { t: 'Ja, 45 ist kleiner als 50.', fb: 'Der Messwert schon, aber die Unsicherheit reicht über die Grenze.' }, { t: 'Ja, weil 10 mg/L eine kleine Abweichung ist.', fb: 'Hier entscheidet gerade diese Abweichung.' }],
          ok: 'Ein Messwert ohne Unsicherheit sagt wenig. Hier braucht es ein genaueres Verfahren, bevor man entscheidet.' })
      },
      {
        id: 'vub', pts: 2, erst: 1,
        q: 'Eine Wasserprobe bleibt mit Silbernitrat klar. Doch auch die positive Blindprobe mit Kochsalzlösung bleibt klar. Was folgt?',
        how: 'Prüfe alle drei Gläser.',
        scene: ctx => reihe(ctx, 'Drei Reagenzgläser: Wasserprobe, Kochsalzlösung, destilliertes Wasser, geprüft mit einer alten Silbernitratlösung', [['Wasserprobe', 'Probe'], ['Kochsalzlösung', 'positive Blindprobe'], ['dest. Wasser', 'negative Blindprobe']],
          [['Altes Silbernitrat zutropfen', () => ['#cfe3ff', 0.3], 'Alle drei Gläser bleiben klar.']]),
        ui: Task.mc({ opts: [{ t: 'Das Reagenz taugt nicht, der Test ist ungültig.', ok: 1 }, { t: 'Die Wasserprobe enthält mit Sicherheit kein Chlorid.', fb: 'Auch die Kochsalzlösung zeigt nichts, obwohl sie viel Chlorid enthält.' }, { t: 'Kochsalz enthält kein Chlorid.', fb: 'Natriumchlorid besteht aus Natrium- und Chlorid-Ionen.' }],
          ok: 'Versagt die positive Blindprobe, ist der ganze Test ungültig. Mit frischem Reagenz wird er wiederholt.' })
      },
      {
        id: 'vuf', pts: 2, erst: 4,
        q: 'Ein Test kann falsch positiv ausfallen (er zeigt etwas, das nicht da ist) oder falsch negativ (er übersieht etwas). Ordne zu.',
        how: 'Tippe die Fälle an.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Vier-Felder-Tafel: Stoff vorhanden oder nicht, Test positiv oder negativ'), M = sv('rect', { width: 150, height: 60, rx: 8, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4, opacity: 0 });
          tx(s, 175, 30, 'Stoff vorhanden', 'dim sm'); tx(s, 335, 30, 'Stoff nicht da', 'dim sm'); tx(s, 86, 76, 'Test positiv', 'dim sm', 'end'); tx(s, 86, 146, 'Test negativ', 'dim sm', 'end');
          [['richtig positiv', 0, 0, '#5fd17a'], ['falsch positiv', 1, 0, '#ff8a80'], ['falsch negativ', 0, 1, '#ff8a80'], ['richtig negativ', 1, 1, '#5fd17a']].forEach(([n, i, j, c]) => { const x = 100 + i * 160, y = 44 + j * 70, g = sv('g', {}); g.append(sv('rect', { x, y, width: 150, height: 60, rx: 8, fill: c, opacity: 0.2, stroke: c })); tx(g, x + 75, y + 36, n, 'sm'); s.append(g);
            tap(g, () => { M.setAttribute('x', x); M.setAttribute('y', y); M.setAttribute('opacity', 1); ctx.cap(n + (j ? (i ? ': Nichts da, nichts angezeigt.' : ': Der Stoff ist da, der Test schweigt.') : (i ? ': Der Test schlägt an, obwohl nichts da ist.' : ': Der Stoff ist da und wird angezeigt.'))); }, n); });
          s.append(M); return s;
        },
        ui: Task.classify({ cats: ['falsch positiv', 'falsch negativ'],
          items: [{ t: 'Chlorid-Test nach Ansäuern mit Salzsäure', a: 0 }, { t: 'Fruchtzucker hat keine Aldehydgruppe, färbt Fehling-Lösung aber trotzdem ziegelrot. Das Ergebnis wird als Aldehydgruppe gedeutet.', a: 0 }, { t: 'Chlorid unterhalb der Nachweisgrenze', a: 1 }, { t: 'Reagenz zu alt, es reagiert nicht mehr', a: 1 }],
          ok: 'Falsch positiv: Das Reagenz oder ein anderer Stoff täuscht einen Treffer vor. Falsch negativ: Der Test ist zu unempfindlich oder unbrauchbar. Blindproben decken nur Fehler am Reagenz auf, keine störenden Stoffe und keine zu kleinen Mengen in der Probe.' })
      },
      {
        id: 'vuq', pts: 2, erst: { max: 1 },
        q: 'Ein Hersteller wirbt: „Unser Wasser ist frei von Nitrat. Getestet mit Teststreifen.“ Welche Angabe fehlt, damit man die Aussage prüfen kann?',
        how: 'Stelle die Empfindlichkeit des Teststreifens ein.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Skala der Nitratkonzentration mit dem Bereich, den der Teststreifen erkennt'), X = v => 40 + v * 3.4, G = sv('g', {}); s.append(sv('path', { d: 'M40 110H380', stroke: '#9fb0d8' }), G);
          for (let v = 0; v <= 100; v += 20) tx(s, X(v), 130, v, 'dim sm'); tx(s, 380, 150, 'Nitrat in mg/L', 'dim sm', 'end');
          const set = g => { G.innerHTML = ''; G.append(sv('rect', { x: X(0), y: 80, width: X(g) - X(0), height: 24, fill: '#ff8a80', opacity: 0.35 }), sv('rect', { x: X(g), y: 80, width: X(100) - X(g), height: 24, fill: '#5fd17a', opacity: 0.35 })); tx(G, (X(0) + X(g)) / 2, 72, 'unsichtbar', 'r sm'); tx(G, (X(g) + X(100)) / 2, 72, 'wird angezeigt', 'sm'); };
          slider(ctx, { label: 'Nachweisgrenze', min: 10, max: 40, step: 10, value: 10, fmt: v => v + ' mg/L', on: set }); set(10); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Nachweisgrenze des Teststreifens', ok: 1 }, { t: 'Die Farbe des Teststreifens', fb: 'Entscheidend ist, ab welcher Menge der Streifen überhaupt etwas zeigt.' }, { t: 'Der Preis des Wassers', fb: 'Für die Prüfung der Aussage zählt, wie empfindlich der Test ist.' }],
          ok: '„Frei von“ heißt im Labor: unter der Nachweisgrenze. Ohne diese Zahl ist die Aussage nicht überprüfbar.' })
      },
      {
        id: 'vus', pts: 2, erst: 1,
        q: 'Ein Bach soll auf Nitrat untersucht werden. Neben einem Feld wurde gedüngt. Wie nimmt man die Proben?',
        how: 'Setze Probestellen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Bach, der an einem Feld vorbeifließt, mit Probestellen'), G = sv('g', {}); s.append(sv('rect', { x: 150, y: 20, width: 140, height: 90, fill: '#7fae4a', opacity: 0.6 }), sv('path', { d: 'M0 150Q100 120 210 140T420 130', stroke: '#3a7fe0', 'stroke-width': 18, fill: 'none', opacity: 0.8 }), G);
          tx(s, 220, 66, 'Feld', 'sm'); tx(s, 30, 196, 'Fließrichtung →', 'dim sm', 'start'); const P = [];
          const draw = () => { G.innerHTML = ''; P.forEach(([x, y], i) => { G.append(sv('circle', { cx: x, cy: y, r: 8, fill: '#ffc52e' })); tx(G, x, y + 4, i + 1, 'sm').style.fill = '#0b1022'; }); };
          const hit = sv('path', { d: 'M0 150Q100 120 210 140T420 130', stroke: 'transparent', 'stroke-width': 30, fill: 'none' }); s.append(hit);
          hit.addEventListener('click', e => { const r = s.getBoundingClientRect(), x = (e.clientX - r.left) * 420 / r.width; if (P.length < 6) P.push([x, x < 210 ? 150 - 30 * Math.sin(Math.PI * x / 210) * 0.7 : 140 - 10 * Math.sin(Math.PI * (x - 210) / 210)]); draw(); ctx.cap(P.length > 1 ? 'Vergleiche: Was erfährt man an mehreren Stellen, was an einer allein?' : 'Eine Stelle allein sagt wenig.'); });
          sbtn(ctx, 'Vor, am und hinter dem Feld', () => { P.length = 0; [[60, 136], [220, 140], [370, 132]].forEach(p => P.push(p)); draw(); ctx.cap('Vergleiche: Was erfährt man an mehreren Stellen, was an einer allein?'); });
          sbtn(ctx, 'Löschen', () => { P.length = 0; draw(); ctx.cap(''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'An mehreren Stellen vor und hinter dem Feld, mehrmals.', ok: 1 }, { t: 'Eine einzige Probe direkt neben dem Feld genügt völlig.', fb: 'Ohne Vergleich weiß man nicht, ob das Nitrat vom Feld stammt.' }, { t: 'Nur nach einem Regen, dann ist am meisten drin.', fb: 'Dann sieht man nur einen Ausnahmewert. Vergleichen braucht mehrere Zeitpunkte.' }],
          ok: 'Eine gute Untersuchung vergleicht: oberhalb und unterhalb, vorher und nachher. Nur dann lässt sich eine Ursache zuordnen.' })
      },
    ]
  },
  /* ================= Lernbereich 4: Chemische Bindung ================= */
  {
    block: 3, title: 'Elektronen als Wellen', sub: 'C12 4',
    steps: [
      /*@ein*/
      { id: 'bd1e1', pts: 1, ein: 1, erst: 1,
        q: 'Elektronen werden einzeln auf eine Platte mit zwei schmalen Spalten geschossen. Dahinter steht ein Schirm, der jeden Treffer als Punkt anzeigt. Welches Bild entsteht nach vielen Elektronen?',
        how: 'Schalte die Elektronenquelle ein.',
        scene: ctx => dspalt(ctx, false),
        ui: Task.mc({ opts: [{ t: 'Helle und dunkle Streifen wie bei Licht am Doppelspalt', ok: 1 }, { t: 'Zwei helle Flecken, jeweils genau hinter den beiden Spalten', fb: 'So würden sich Kügelchen verhalten. Die Elektronen landen auch zwischen den Spalten, aber nur in Streifen.' }, { t: 'Eine gleichmäßig gesprenkelte Fläche', fb: 'Achte auf die Lücken: An manchen Stellen landet fast nie ein Elektron.' }],
          ok: 'Jedes Elektron landet an einem einzelnen Punkt. Viele zusammen ergeben ein Interferenzmuster. Elektronen haben also Welleneigenschaften.' })
      },
      /*@/ein*/
      {
        id: 'bd1', pts: 2, erst: 2,
        q: 'Lässt sich vorhersagen, wo das nächste einzelne Elektron auf dem Schirm landet?',
        how: 'Schieße einzelne Elektronen und vergleiche mit dem Muster.',
        scene: ctx => dspalt(ctx, true),
        ui: Task.mc({ opts: [{ t: 'Nein, für jede Stelle kennt man nur die Wahrscheinlichkeit.', ok: 1 }, { t: 'Ja, es landet immer in der Mitte.', fb: 'Schieße ein paar einzelne Elektronen: Sie landen mal hier, mal dort.' }, { t: 'Ja, sobald man den Spalt kennt, durch den es gerade fliegt.', fb: 'Würde man das messen, verschwände das Streifenmuster.' }],
          ok: 'Die Wahrscheinlichkeit ist dort groß, wo die Welle stark ist. Man berechnet sie aus dem Quadrat der Wellenfunktion, |ψ|².' })
      },
      {
        id: 'bd2', pts: 2, erst: { max: 1 },
        q: 'Elektronen fliegen durch einen einzelnen Spalt. Je schmaler der Spalt, desto genauer ist bekannt, wo ein Elektron durchkommt. Was geschieht mit dem Bild auf dem Schirm?',
        how: 'Verändere die Spaltbreite.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Elektronen durch einen Einzelspalt; rechts die Verteilung der Treffer'), G = sv('g', {}); s.append(G);
          s.append(sv('rect', { x: 20, y: 100, width: 40, height: 20, rx: 3, fill: '#8a93a6' })); tx(s, 40, 140, 'Quelle', 'dim sm'); s.append(sv('path', { d: 'M60 110H150', stroke: '#7fb0ff', 'stroke-width': 3, opacity: 0.5 }));
          s.append(sv('line', { x1: 330, y1: 10, x2: 330, y2: 210, stroke: '#d4dcf0', 'stroke-width': 2 })); tx(s, 330, 218, 'Schirm', 'dim sm');
          const set = a => { G.innerHTML = ''; const w = a * 6; G.append(sv('rect', { x: 148, y: 10, width: 6, height: 110 - w / 2 - 10, fill: '#8a93a6' }), sv('rect', { x: 148, y: 110 + w / 2, width: 6, height: 100 - w / 2, fill: '#8a93a6' }));
            const P = []; for (let y = 10; y <= 210; y += 2) { const u = (y - 110) * a / 40, I = u === 0 ? 1 : Math.pow(Math.sin(Math.PI * u) / (Math.PI * u), 2); P.push(`${332 + 70 * I},${y}`); }
            G.append(sv('polygon', { points: `332,10 ${P.join(' ')} 332,210`, fill: '#7fb0ff', opacity: 0.5 })); const b = 40 / a; G.append(sv('path', { d: `M155 110L330 ${110 - b}M155 110L330 ${110 + b}`, stroke: '#ffc52e', 'stroke-dasharray': '4 4' }));
            ctx.cap(a <= 2 ? 'Schmaler Spalt: Die Treffer streuen weit.' : 'Breiter Spalt: Die Treffer liegen enger beisammen.'); };
          slider(ctx, { label: 'Spaltbreite', min: 1, max: 6, step: 1, value: 4, fmt: v => v * 10 + ' nm', on: set }); set(4); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es wird breiter, weil der Querimpuls unbestimmter ist.', ok: 1 }, { t: 'Es wird schmaler, weil auch der Spalt schmaler ist.', fb: 'Verringere die Spaltbreite und beobachte die Verteilung.' }, { t: 'Es bleibt gleich, weil die Elektronen gleich schnell sind.', fb: 'Vergleiche 10 nm mit 60 nm.' }],
          ok: 'Ort und Impuls lassen sich nicht zugleich beliebig genau festlegen: Heisenbergsche Unbestimmtheitsrelation. Darum hat ein Elektron im Atom keine Bahn, nur Aufenthaltswahrscheinlichkeiten.' })
      },
      {
        id: 'bd3', pts: 2, erst: 2,
        q: 'Für das Elektron im Wasserstoffatom liefert die Wellenfunktion ψ zu jedem Ort eine Zahl. |ψ|² gibt an, wie wahrscheinlich das Elektron dort angetroffen wird. Ein Orbital zeichnet man als Grenzfläche. Was umschließt sie?',
        how: 'Miss oft, wo das Elektron ist.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Punktwolke der Aufenthaltsorte des Elektrons im Wasserstoffatom'), G = sv('g', {}); s.append(G); const a = 22, cx = 210, cy = 120;
          s.append(sv('circle', { cx, cy, r: 4, fill: '#ff8a80' })); const ring = sv('circle', { cx, cy, r: 2.66 * a, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2, opacity: 0 }); s.append(ring); let n = 0;
          sbtn(ctx, 'Ort 150-mal messen', () => { for (let i = 0; i < 150; i++) { const r = -a / 2 * Math.log(Math.random() * Math.random() * Math.random() + 1e-9), z = 2 * Math.random() - 1, f = 2 * Math.PI * Math.random(), q = Math.sqrt(1 - z * z) * r;
            if (Math.abs(q) < 115) G.append(sv('circle', { cx: cx + q * Math.cos(f), cy: cy + q * Math.sin(f), r: 1.3, fill: '#7fb0ff', opacity: 0.8 })); } n += 150; ctx.cap(`${n} Messungen: Nahe am Kern ist die Wolke dicht, nach außen wird sie dünner.`); });
          sbtn(ctx, 'Grenzfläche', b => { const on = ring.getAttribute('opacity') === '0'; ring.setAttribute('opacity', on ? 1 : 0); b.textContent = on ? 'Grenzfläche aus' : 'Grenzfläche'; ctx.cap(on ? 'Schätze: Welcher Anteil der Punkte liegt innerhalb der Linie?' : ''); });
          sbtn(ctx, 'Löschen', () => { G.innerHTML = ''; n = 0; ctx.cap(''); }); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Den Raum, in dem das Elektron zu 90 % anzutreffen ist', ok: 1 }, { t: 'Die feste Bahn, auf der das Elektron um den Kern kreist', fb: 'Eine Bahn gibt es nach der Unbestimmtheitsrelation nicht.' }, { t: 'Alle Orte, an denen das Elektron je sein kann', fb: 'Die Wolke endet nicht, sie wird nur dünner. Darum legt man eine Grenze fest.' }],
          ok: 'Orbitale sind die Wellenfunktionen des Elektrons im Atom. Gezeichnet wird der Bereich, in dem sich das Elektron mit hoher Wahrscheinlichkeit aufhält; beim 1s-Orbital ist das eine Kugel.' })
      },
      {
        id: 'bd4', pts: 2, erst: 4,
        q: 'Neben dem kugelförmigen s-Orbital gibt es hantelförmige p-Orbitale. Wie liegen die drei p-Orbitale einer Unterstufe zueinander?',
        how: 'Blende die Orbitale einzeln ein.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Ein s-Orbital und die drei p-Orbitale an einem Koordinatenkreuz'), cx = 210, cy = 120, L = {};
          const ax = (x2, y2, t) => { s.append(sv('line', { x1: cx - (x2 - cx), y1: cy - (y2 - cy), x2, y2, stroke: '#9fb0d8', 'stroke-dasharray': '3 4' })); tx(s, x2 + (x2 - cx) * 0.08, y2 + (y2 - cy) * 0.08 + 4, t, 'dim sm'); };
          ax(370, cy, 'x'); ax(cx, 12, 'z'); ax(cx + 110, cy - 80, 'y'); /* rechtshändig: y zeigt nach hinten */
          const lobe = (k, ang, col) => { const g = L[k]; [0, Math.PI].forEach((d, i) => { const w = ang + d, r = 44; g.append(sv('ellipse', { cx: cx + r * Math.cos(w), cy: cy + r * Math.sin(w), rx: 42, ry: 20, transform: `rotate(${w * 180 / Math.PI} ${cx + r * Math.cos(w)} ${cy + r * Math.sin(w)})`, fill: i ? '#ff8a80' : col, opacity: 0.45, stroke: '#eef2fb', 'stroke-width': 1 })); }); };
          ['s', 'x', 'y', 'z'].forEach(k => { L[k] = sv('g', { opacity: 0, style: 'transition:opacity .4s' }); s.append(L[k]); });
          L.s.append(sv('circle', { cx, cy, r: 34, fill: '#5fd17a', opacity: 0.45, stroke: '#eef2fb' })); lobe('x', 0, '#7fb0ff'); lobe('z', -Math.PI / 2, '#7fb0ff'); lobe('y', Math.atan2(-80, 110), '#7fb0ff');
          [['s', 's-Orbital'], ['x', 'p-Orbital x'], ['y', 'p-Orbital y'], ['z', 'p-Orbital z']].forEach(([k, t]) => sbtn(ctx, t, () => { const on = L[k].getAttribute('opacity') === '0'; L[k].setAttribute('opacity', on ? 1 : 0); ctx.cap(on ? (k === 's' ? 'Das s-Orbital ist kugelförmig.' : `Das p-Orbital liegt entlang der ${k}-Achse; die beiden Hälften haben entgegengesetztes Vorzeichen von ψ.`) : ''); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Entlang der drei Raumachsen, senkrecht zueinander', ok: 1 }, { t: 'Alle drei direkt hintereinander in dieselbe Richtung', fb: 'Blende alle drei ein: Sie zeigen in verschiedene Richtungen.' }, { t: 'Ineinander wie Kugelschalen', fb: 'So liegen s-Orbitale verschiedener Schalen.' }],
          ok: 'Drei Werte der Magnetquantenzahl, drei Ausrichtungen. Jedes p-Orbital bietet Platz für zwei Elektronen.' })
      },
      {
        id: 'bdi', pts: 2, erst: { max: 1 },
        q: 'Zwei Wellen überlagern sich. Was geschieht, wenn Berg auf Tal trifft?',
        how: 'Verschiebe die zweite Welle gegen die erste.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Zwei Wellen und ihre Summe'), G = sv('g', {}); s.append(G); tx(s, 14, 46, 'Welle 1', 'dim sm', 'start'); tx(s, 14, 106, 'Welle 2', 'dim sm', 'start'); tx(s, 14, 176, 'Summe', 'y sm', 'start');
          const w = (y0, A, ph, c, k) => { const P = []; for (let x = 0; x <= 320; x += 4) P.push(`${80 + x},${y0 - A * Math.sin(x / 320 * 4 * Math.PI + ph)}`); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: c, 'stroke-width': k })); };
          const set = d => { G.innerHTML = ''; const ph = d * Math.PI / 180; w(46, 18, 0, '#7fb0ff', 2); w(106, 18, ph, '#ff8a80', 2); const P = []; for (let x = 0; x <= 320; x += 4) P.push(`${80 + x},${176 - 18 * (Math.sin(x / 320 * 4 * Math.PI) + Math.sin(x / 320 * 4 * Math.PI + ph))}`); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.6 })); };
          slider(ctx, { label: 'Verschiebung', min: 0, max: 180, step: 45, value: 0, fmt: v => v === 0 ? 'Berg auf Berg' : v === 180 ? 'Berg auf Tal' : v + '°', on: set }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie löschen sich aus.', ok: 1 }, { t: 'Sie verstärken sich.', fb: 'Das geschieht, wenn Berg auf Berg trifft.' }, { t: 'Es entsteht eine Welle doppelter Länge.', fb: 'Die Wellenlänge bleibt gleich. Achte auf die Höhe der Summe.' }],
          ok: 'Elektronen verhalten sich wie Wellen. Überlagern sich ihre Orbitale gleichphasig, wird die Elektronendichte zwischen den Kernen größer. Gegenphasig entsteht dort eine Knotenfläche ohne Elektronendichte.' })
      },
    ]
  },
  {
    block: 3, title: 'Molekülorbitale', sub: 'C12 4',
    steps: [
      /*@ein*/
      { id: 'mo0e1', pts: 1, ein: 1, erst: 2,
        q: 'Zwei Kugeln hängen an einer Feder. Man drückt sie zusammen oder zieht sie auseinander und lässt los. Wo kommen sie schließlich zur Ruhe?',
        how: 'Drücke oder ziehe und lass los.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Kugeln, durch eine Feder verbunden'), G = sv('g', {}); s.append(G); let d = 140, v = 0;
          const draw = () => { G.innerHTML = ''; const x1 = 210 - d / 2, x2 = 210 + d / 2; let p = `M${x1 + 22} 80`; for (let i = 1; i < 12; i++) p += `L${x1 + 22 + (d - 44) * i / 12} ${i % 2 ? 66 : 94}`; p += `L${x2 - 22} 80`;
            G.append(sv('path', { d: p, stroke: '#9fb0d8', 'stroke-width': 2, fill: 'none' }), sv('circle', { cx: x1, cy: 80, r: 22, fill: '#7fb0ff' }), sv('circle', { cx: x2, cy: 80, r: 22, fill: '#7fb0ff' }), sv('line', { x1: 140, y1: 130, x2: 280, y2: 130, stroke: '#ffc52e', 'stroke-dasharray': '4 3' })); tx(G, 210, 150, 'Ruhelage', 'dim sm'); };
          ctx.add({ tick(dt) { dt = Math.min(dt, 0.04); v += -(d - 140) * 30 * dt - v * 1.2 * dt; d += v * dt; draw(); } });
          sbtn(ctx, 'Zusammendrücken', () => { d = 80; v = 0; }); sbtn(ctx, 'Auseinanderziehen', () => { d = 220; v = 0; }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beim Abstand, an dem die Feder weder drückt noch zieht', ok: 1 }, { t: 'Ganz dicht beieinander, weil die Feder sie zusammenzieht', fb: 'Zusammengedrückt schiebt die Feder sie auseinander.' }, { t: 'Möglichst weit auseinander', fb: 'Auseinandergezogen zieht die Feder sie zurück.' }],
          ok: 'Auch zwei gebundene Atome haben einen Abstand, an dem ihre Energie am kleinsten ist: die Bindungslänge. Wie Orbitale dabei zusammenwirken, zeigen die nächsten Folien.' })
      },
      /*@/ein*/
      {
        id: 'mo1', pts: 2, erst: { max: 1 },
        q: 'Zwei Wasserstoffatome nähern sich, ihre 1s-Orbitale überlappen. Dabei entstehen zwei Molekülorbitale: ein energieärmeres bindendes σ und ein energiereicheres antibindendes σ*. Warum ist ein H₂-Molekül stabiler als zwei getrennte Atome?',
        how: 'Verringere den Abstand der Atome.',
        scene: ctx => {
          const s = board(ctx, 420, 300, 'Zwei Wasserstoffatome nähern sich; darunter das Energieschema der Molekülorbitale'), A = sv('g', {}), D = sv('g', {}); s.append(A, D);
          const AB = [300, 150, 100, 74, 50, 30], EN = r => Math.round(436 * (1 - Math.exp(-0.0194 * (r - 74))) ** 2 - 436);
          /* Abstand in pm, 0,36 px je pm; Orbitalkugel r = 50 px, etwa 140 pm (90-%-Grenzfläche wie in bd3): Überlappung ab etwa 280 pm; Energie nach dem Morse-Potential (Bindungslänge 74 pm, Bindungsenergie 436 kJ/mol) */
          const set = i => { A.innerHTML = ''; D.innerHTML = ''; const d = AB[i], x1 = 210 - d * 0.18, x2 = 210 + d * 0.18, nah = d <= 150, hh = Math.sqrt(Math.max(0, 2500 - (d * 0.18) ** 2));
            [x1, x2].forEach(x => A.append(sv('circle', { cx: x, cy: 66, r: 50, fill: '#7fb0ff', opacity: 0.35 })));
            if (hh > 0) A.append(sv('path', { d: `M210 ${66 - hh}A50 50 0 0 1 210 ${66 + hh}A50 50 0 0 1 210 ${66 - hh}Z`, fill: '#ffc52e', opacity: 0.45 }));
            [x1, x2].forEach(x => A.append(sv('circle', { cx: x, cy: 66, r: 3, fill: '#ff8a80' })));
            tx(A, 210, 134, 'Energie: ' + (EN(d) > 0 ? '+' : '−') + Math.abs(EN(d)) + ' kJ/mol', EN(d) > 0 ? 'r sm' : 'sm');
            tx(D, 40, 150, 'E', 'dim sm'); D.append(sv('path', { d: 'M46 286V146', stroke: '#9fb0d8', 'stroke-width': 1.4 }));
            kast(D, 70, 210, 1, nah ? 0 : 1, 'H'); kast(D, 324, 210, 1, nah ? 0 : 1); tx(D, 380, 228, 'H', 'sm');
            kast(D, 197, 250, 1, nah ? 2 : 0, ''); kast(D, 197, 166, 1, 0, ''); tx(D, 240, 268, 'σ', 'sm', 'start'); tx(D, 240, 184, 'σ*', 'sm', 'start');
            [[96, 223, 197, 263], [324, 223, 223, 263], [96, 223, 197, 179], [324, 223, 223, 179]].forEach(([a, b, c, e]) => D.append(sv('line', { x1: a, y1: b, x2: c, y2: e, stroke: '#9fb0d8', 'stroke-dasharray': '3 3' })));
            ctx.cap(d === 300 ? 'Die Orbitale überlappen noch kaum: je ein Elektron im 1s-Orbital jedes Atoms.' : d === 150 ? 'Die Orbitale überlappen. Achte auf die Energie und auf die Plätze der Elektronen.' : d === 100 ? 'Die Orbitale überlappen stark, die Energie sinkt weiter.' : d === 74 ? '74 pm: Vergleiche die Energie mit den anderen Abständen.' : d === 50 ? 'Noch näher: Die Kerne stoßen sich stärker ab, die Energie steigt wieder.' : 'Viel zu nah: Die Abstoßung der Kerne überwiegt, die Energie liegt über der getrennter Atome.'); };
          slider(ctx, { label: 'Abstand', min: 0, max: 5, step: 1, value: 0, fmt: i => AB[i] + ' pm', on: v => set(v) }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beide Elektronen haben im bindenden Orbital weniger Energie als vorher.', ok: 1 }, { t: 'Die Elektronen sitzen im energiereicheren antibindenden Orbital.', fb: 'σ* liegt höher und bleibt bei H₂ leer.' }, { t: 'Die beiden Kerne ziehen sich an.', fb: 'Kerne stoßen sich ab. Zusammengehalten werden sie von den Elektronen zwischen ihnen.' }],
          ok: 'Das besetzte Orbital mit der höchsten Energie heißt HOMO, das unbesetzte mit der niedrigsten LUMO. Beim H₂ ist σ das HOMO und σ* das LUMO.' })
      },
      {
        id: 'mo2', pts: 2, erst: 3,
        q: `Für die Bindungsordnung gilt ${Z(`BO = ${FR('<i>n</i><sub>b</sub> − <i>n</i><sub>a</sub>', '2')}`)}, dabei ist <i>n</i><sub>b</sub> die Zahl der bindenden und <i>n</i><sub>a</sub> die der antibindenden Elektronen. Welche Bindungsordnung hätte ein He₂-Molekül?`,
        how: 'Besetze das Schema für H₂, He₂⁺ und He₂.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Energieschema der Molekülorbitale aus zwei 1s-Orbitalen'), G = sv('g', {}); s.append(G);
          const set = (nm, a, b) => { G.innerHTML = ''; kast(G, 197, 170, 1, a, ''); kast(G, 197, 70, 1, b, ''); tx(G, 240, 188, 'σ', 'sm', 'start'); tx(G, 240, 88, 'σ*', 'sm', 'start'); tx(G, 90, 120, nm, 'y big');
            tx(G, 330, 120, `BO = ${FRT(a - b)}`, 'sm'); ctx.cap(`${nm}: ${a} bindende, ${b} antibindende Elektronen.`); };
          const FRT = n => n % 2 ? (n === 1 ? '½' : `${(n - 1) / 2}½`) : String(n / 2);
          sbtn(ctx, 'H₂', () => set('H₂', 2, 0)); sbtn(ctx, 'He₂⁺', () => set('He₂⁺', 2, 1)); sbtn(ctx, 'He₂', () => set('He₂', 2, 2)); set('H₂', 2, 0); return s;
        },
        ui: Task.num({ sym: 'Bindungsordnung', v: 0, tol: 0, nopm: true, diag: v => v === 1 ? 'Bei He₂ sind vier Elektronen unterzubringen: zwei davon antibindend.' : v === 2 ? 'Zähle die antibindenden Elektronen ab.' : null,
          ok: `${Z(`${FR('2 − 2', '2')} = 0`)}: Die antibindenden Elektronen heben die Bindung auf. He₂ gibt es nicht, Helium bleibt einatomig.` })
      },
      {
        id: 'mo3', pts: 2, erst: 3,
        q: 'p-Orbitale können sich in Richtung der Kernverbindungsachse überlappen (σ-Bindung) oder seitlich (π-Bindung). Das N₂-Molekül hat eine Dreifachbindung. Wie viele π-Bindungen enthält sie?',
        how: 'Lass die p-Orbitale der beiden Atome überlappen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Zwei Stickstoffatome; ihre p-Orbitale überlappen in Achsenrichtung oder seitlich'), x1 = 160, x2 = 260, cy = 115, L = {};
          s.append(sv('line', { x1: 40, y1: cy, x2: 380, y2: cy, stroke: '#9fb0d8', 'stroke-dasharray': '3 4' }));
          const el = (x, y, rx, ry, rot, col) => sv('ellipse', { cx: x, cy: y, rx, ry, transform: `rotate(${rot} ${x} ${y})`, fill: col, opacity: 0.4, stroke: '#eef2fb', 'stroke-width': 0.8 });
          ['x', 'z', 'y'].forEach(k => { L[k] = sv('g', { opacity: 0, style: 'transition:opacity .4s' }); s.append(L[k]); });
          L.x.append(el(x1 - 36, cy, 30, 15, 0, '#ff8a80'), el(x2 + 36, cy, 30, 15, 0, '#ff8a80'), el(210, cy, 34, 18, 0, '#ffc52e'));
          L.z.append(el(210, cy - 42, 82, 16, 0, '#7fb0ff'), el(210, cy + 42, 82, 16, 0, '#ff8a80'));
          L.y.append(el(196, cy + 24, 80, 10, 0, '#5fd17a'), el(224, cy - 24, 80, 10, 0, '#c39bff')); /* vor und hinter der Achse: parallel zur Achse, schräg versetzt */
          [x1, x2].forEach(x => { s.append(sv('circle', { cx: x, cy, r: 13, fill: '#7fb0ff' })); tx(s, x, cy + 5, 'N', 'sm'); });
          const T = { x: 'σ-Bindung: Überlappung auf der Kernverbindungsachse.', z: 'π-Bindung: seitliche Überlappung ober- und unterhalb der Achse.', y: 'Noch eine π-Bindung: seitliche Überlappung vor und hinter der Achse.' };
          [['x', 'in Achsenrichtung'], ['z', 'seitlich, oben und unten'], ['y', 'seitlich, vorn und hinten']].forEach(([k, t]) => sbtn(ctx, t, () => { const on = L[k].getAttribute('opacity') === '0'; L[k].setAttribute('opacity', on ? 1 : 0); ctx.cap(on ? T[k] : ''); }));
          return s;
        },
        ui: Task.num({ sym: 'Anzahl', post: 'π-Bindungen', v: 2, tol: 0, nopm: true, diag: v => v === 3 ? 'Eine der drei Bindungen liegt auf der Achse: Sie ist eine σ-Bindung.' : v === 1 ? 'Es gibt zwei Richtungen für die seitliche Überlappung.' : null,
          ok: 'Eine σ-Bindung auf der Achse, zwei π-Bindungen seitlich, senkrecht zueinander. Die π-Elektronen liegen außerhalb der Kernverbindungsachse.' })
      },
      {
        id: 'mol', pts: 2, erst: 3,
        q: 'N₂ hat eine Dreifachbindung, O₂ eine Doppelbindung, F₂ eine Einfachbindung. Ordne die Bindungslängen zu.' + HW('Je mehr bindende Elektronenpaare, desto fester und kürzer die Bindung.'),
        how: 'Tippe die Moleküle an.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Drei zweiatomige Moleküle: N₂, O₂ und F₂'), out = tx(s, 210, 184, 'Tippe ein Molekül an.', 'sm');
          [['N₂', '#7fb0ff', 3, 945], ['O₂', '#ff7a7a', 2, 498], ['F₂', '#c8e07a', 1, 159]].forEach(([n, c, b, e], i) => { const y = 40 + i * 48, g = sv('g', {}); [-1, 1].forEach(k => g.append(sv('circle', { cx: 210 + k * 34, cy: y, r: 18, fill: c, opacity: 0.85 })));
            for (let j = 0; j < b; j++) g.append(sv('line', { x1: 192, y1: y - (b - 1) * 4 + j * 8, x2: 228, y2: y - (b - 1) * 4 + j * 8, stroke: '#eef2fb', 'stroke-width': 2 })); tx(g, 120, y + 5, n, 'sm', 'end'); s.append(g);
            tap(g, () => { out.textContent = `${n}: Bindungsordnung ${b}, Bindungsenergie ${e} kJ/mol`; }, n); });
          return s;
        },
        ui: Task.match({ pairs: [['N₂, Dreifachbindung', '110 pm'], ['O₂, Doppelbindung', '121 pm'], ['F₂, Einfachbindung', '142 pm']],
          ok: 'Höhere Bindungsordnung: kürzere und festere Bindung. Darum ist N₂ so reaktionsträge. Seine Dreifachbindung ist eine der stärksten Bindungen überhaupt.' })
      },
      {
        id: 'moo', pts: 2, erst: 2,
        q: 'Im O₂-Molekül besetzen die beiden letzten Elektronen zwei gleich energiereiche antibindende π*-Orbitale, nach der Hund\'schen Regel einzeln. Flüssiger Sauerstoff bleibt zwischen den Polen eines Magneten hängen, flüssiger Stickstoff fließt hindurch. Warum?' + HW('Stoffe mit ungepaarten Elektronen werden von einem Magneten angezogen.'),
        how: 'Gieße die beiden Flüssigkeiten zwischen die Pole.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Hufeisenmagnet; flüssiger Sauerstoff oder Stickstoff fließt zwischen den Polen hindurch'), G = sv('g', {}); s.append(sv('path', { d: 'M150 40H190V150H150ZM230 40H270V150H230Z', fill: '#c8ccd6' }), sv('rect', { x: 150, y: 120, width: 40, height: 30, fill: '#e0463b' }), sv('rect', { x: 230, y: 120, width: 40, height: 30, fill: '#2f6fd6' }), sv('path', { d: 'M150 40Q150 10 210 10Q270 10 270 40H230Q230 30 210 30Q190 30 190 40Z', fill: '#c8ccd6' }), G);
          tx(s, 170, 142, 'N', 'sm').style.fill = '#fff'; tx(s, 250, 142, 'S', 'sm').style.fill = '#fff'; let k = '', p = -1;
          ctx.add({ tick(dt) { if (p < 0) return; p += dt; G.innerHTML = ''; const c = k === 'O' ? '#7fc0ff' : '#e8eef8';
            if (k === 'O') { const h = Math.min(30, p * 30); G.append(sv('rect', { x: 192, y: 130 - h / 2, width: 36, height: h, rx: 8, fill: c, opacity: 0.8 })); for (let i = 0; i < 6; i++) G.append(sv('circle', { cx: 210 + (Math.random() - 0.5) * 6, cy: 70 + ((p * 120 + i * 10) % 50), r: 2.6, fill: c })); }
            else for (let i = 0; i < 12; i++) G.append(sv('circle', { cx: 210 + (Math.random() - 0.5) * 6, cy: 70 + ((p * 160 + i * 14) % 160), r: 2.6, fill: c })); if (p > 3) p = -1; } });
          sbtn(ctx, 'Flüssiger Sauerstoff', () => { k = 'O'; p = 0; ctx.cap('Hellblau: Sauerstoff sammelt sich zwischen den Polen.'); }); sbtn(ctx, 'Flüssiger Stickstoff', () => { k = 'N'; p = 0; ctx.cap('Der Stickstoff fließt einfach hindurch.'); }); return s;
        },
        ui: Task.mc({ opts: [{ t: 'O₂ hat zwei ungepaarte Elektronen, N₂ hat keine.', ok: 1 }, { t: 'Sauerstoff ist schwerer.', fb: 'Die Schwerkraft zieht beide nach unten. Der Magnet hält nur einen fest.' }, { t: 'Sauerstoff enthält Eisen.', fb: 'Reiner Sauerstoff enthält nur O-Atome.' }],
          ok: 'Die Valenzstrichformel O=O zeigt alle Elektronen gepaart und kann das nicht erklären. Erst das Molekülorbitalmodell sagt die zwei ungepaarten Elektronen voraus.' })
      },
    ]
  },
  {
    block: 3, title: 'Hybridisierung', sub: 'C12 4',
    steps: [
      /*@ein*/
      { id: 'hy0e1', pts: 1, ein: 1, erst: { max: 1 },
        q: 'Gleich große Luftballons werden in der Mitte zusammengebunden. Sie drücken sich gegenseitig so weit wie möglich auseinander. Wie richten sich vier Ballons aus?',
        how: 'Binde zwei, drei oder vier Ballons zusammen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Zusammengebundene Luftballons'), G = sv('g', {}); s.append(G);
          /* [Winkel, Tiefe (positiv = hinten), Abstand, Halbachse längs, Halbachse quer]; der vordere Ballon zeigt auf den Betrachter: kurz, aber voll groß */
          const set = n => { G.innerHTML = ''; const R = { 2: [[0, 0, 70, 50, 34], [180, 0, 70, 50, 34]], 3: [[-90, 0, 64, 50, 34], [30, 0, 64, 50, 34], [150, 0, 64, 50, 34]], 4: [[-90, 0, 60, 48, 33], [30, 25, 56, 44, 31], [150, 25, 56, 44, 31], [90, -40, 30, 38, 37]] }[n];
            R.slice().sort((a, b) => b[1] - a[1]).forEach(([w, z, L, rx, ry]) => { const a = w * Math.PI / 180, x = 210 + L * Math.cos(a), y = 124 + L * Math.sin(a); G.append(sv('ellipse', { cx: x, cy: y, rx, ry, transform: `rotate(${w} ${x} ${y})`, fill: ['#ff8a80', '#7fb0ff', '#5fd17a', '#ffc52e'][R.findIndex(r => r[0] === w)], opacity: 0.85, stroke: '#0b1022' })); });
            G.append(sv('circle', { cx: 210, cy: 124, r: 5, fill: '#eef2fb' })); ctx.cap(n === 4 ? 'Ein Ballon zeigt nach vorn aus dem Bild heraus.' : ''); };
          slider(ctx, { label: 'Ballons', min: 2, max: 4, step: 1, value: 2, on: set }); set(2); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Räumlich, zu den Ecken eines Tetraeders', ok: 1 }, { t: 'Flach, wie ein Kreuz in einer Ebene', fb: 'Im Raum kommen sie noch weiter auseinander als in einer Ebene.' }, { t: 'Alle nebeneinander in eine Richtung', fb: 'Sie stoßen sich ab und verteilen sich.' }],
          ok: 'Vier Ballons: 109,5°, drei: 120° in einer Ebene, zwei: 180°. Genau diese Winkel findet man bei den Bindungen des Kohlenstoffs.' })
      },
      /*@/ein*/
      {
        id: 'hy1', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Kohlenstoff hat im Grundzustand die Konfiguration 2s² 2p², also nur zwei ungepaarte Elektronen. Im Methan bildet er aber vier gleichwertige Bindungen im Winkel von 109,5°. Wie viele gleichwertige Hybridorbitale entstehen aus dem 2s- und den drei 2p-Orbitalen?',
        how: 'Rege das C-Atom an und mische die Orbitale.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Kästchenschema der Valenzelektronen des Kohlenstoffatoms'), G = sv('g', {}); s.append(G); let st = 0;
          const N = ['Grundzustand', 'angeregt', 'hybridisiert'];
          const draw = () => { G.innerHTML = ''; tx(G, 210, 24, N[st], 'y'); s.append(G); G.append(sv('path', { d: 'M40 180V40', stroke: '#9fb0d8', 'stroke-width': 1.4 })); tx(G, 40, 34, 'E', 'dim sm');
            if (st < 2) { kast(G, 120, 140, 1, st ? 1 : 2, '2s'); kast(G, 200, 80, 3, st ? 3 : 2, '2p'); } else kast(G, 160, 110, 4, 4, 'sp³', '#5fd17a');
            ctx.cap(['Zwei ungepaarte Elektronen: zu wenig für vier Bindungen.', 'Ein 2s-Elektron wechselt nach 2p: jetzt vier ungepaarte, aber ungleiche Orbitale.', 'Vier gleiche Orbitale mit derselben Energie, je einfach besetzt.'][st]); };
          sbtn(ctx, 'Anregen', b => { st = (st + 1) % 3; b.textContent = ['Anregen', 'Hybridisieren', 'Zum Grundzustand'][st]; draw(); }); draw(); return s;
        },
        ui: Task.num({ sym: 'Anzahl', post: 'Hybridorbitale', v: 4, tol: 0, nopm: true, diag: v => v === 2 ? 'Zwei ungepaarte gibt es im Grundzustand. Gemischt werden aber vier Orbitale.' : v === 3 ? 'Mitgemischt wird auch das 2s-Orbital.' : null,
          ok: 'Ein s- und drei p-Orbitale ergeben vier sp³-Hybridorbitale. Sie zeigen in die Ecken eines Tetraeders; jedes bildet mit einem H-Atom eine σ-Bindung.' })
      },
      {
        id: 'hy2', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Im Ethen mischt jedes C-Atom das 2s-Orbital nur mit zwei der drei 2p-Orbitale zu drei sp²-Hybridorbitalen. Was geschieht mit dem dritten p-Orbital?',
        how: 'Zeige die p-Orbitale und lass sie überlappen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Ethenmolekül in einer flach liegenden Ebene, schräg von oben gesehen; senkrecht dazu je ein p-Orbital an den C-Atomen'), G = sv('g', {}); s.append(G); let st = 0;
          /* Molekülebene liegt flach (Blick schräg von oben): P(x, z) projiziert, H im 120°-Winkel; p-Orbitale stehen senkrecht auf der Ebene */
          const P = (x, z) => [x + 0.3 * z, 128 - 0.4 * z];
          const A = [[...P(170, 0), 'C'], [...P(250, 0), 'C'], [...P(125, 78), 'H'], [...P(125, -78), 'H'], [...P(295, 78), 'H'], [...P(295, -78), 'H']];
          const ebene = () => G.append(sv('path', { d: 'M' + [P(90, -100), P(330, -100), P(330, 100), P(90, 100)].map(q => q.join(' ')).join('L') + 'Z', fill: '#5aa2ff', opacity: 0.1, stroke: '#5aa2ff', 'stroke-opacity': 0.4, 'stroke-dasharray': '4 3' }));
          const keule = (cx, cy, rx, ry, d) => G.append(sv('ellipse', { cx, cy: cy + d * (ry + 4), rx, ry, fill: d < 0 ? '#7fb0ff' : '#ff8a80', opacity: 0.5, stroke: '#eef2fb', 'stroke-width': 0.8 }));
          const draw = () => { G.innerHTML = ''; ebene();
            if (st === 1) [170, 250].forEach(x => keule(x, 128, 9, 30, 1));
            if (st === 2) keule(210, 128, 58, 22, 1);
            strukt(G, A, [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5]]);
            if (st === 1) [170, 250].forEach(x => keule(x, 128, 9, 30, -1));
            if (st === 2) keule(210, 128, 58, 22, -1); tx(G, 210, 210, ['σ-Gerüst: alle Atome in einer Ebene, Winkel 120°', 'An jedem C-Atom ein p-Orbital senkrecht zur Ebene', 'Seitliche Überlappung: π-Bindung'][st], 'sm');
            ctx.cap(st === 2 ? 'σ und π zusammen ergeben die C=C-Doppelbindung.' : ''); };
          sbtn(ctx, 'p-Orbitale zeigen', b => { st = (st + 1) % 3; b.textContent = ['p-Orbitale zeigen', 'π-Bindung bilden', 'nur σ-Gerüst'][st]; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es bildet mit dem p-Orbital des Nachbaratoms eine π-Bindung.', ok: 1 }, { t: 'Es verschwindet, sobald sich die Hybridorbitale bilden.', fb: 'Orbitale verschwinden nicht. Aus vier Atomorbitalen werden drei Hybridorbitale und ein p-Orbital.' }, { t: 'Es bindet ein drittes H-Atom.', fb: 'Jedes C-Atom im Ethen trägt nur zwei H-Atome.' }],
          ok: 'sp²: drei Hybridorbitale in einer Ebene im Winkel von 120°, dazu ein p-Orbital senkrecht. Im Ethin ist C sp-hybridisiert: zwei p-Orbitale bleiben, zwei π-Bindungen, das Molekül ist linear.' })
      },
      {
        id: 'hyw', pts: 2, erst: 3,
        q: 'Ordne der Hybridisierung den Bindungswinkel zu.',
        how: 'Wähle ein Molekül.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Strukturformeln von Methan, Ethen und Ethin mit Bindungswinkel'), G = sv('g', {}); s.append(G);
          const D = { Methan: [[[210, 96, 'C', 'y'], [161, 61, 'H'], [259, 61, 'H'], [182, 152, 'H'], [244, 150, 'H']], [[0, 1, 1], [0, 2, 1]], 'räumlich, Tetraeder: Keil nach vorn, gestrichelt nach hinten'],
            Ethen: [[[180, 100, 'C', 'y'], [240, 100, 'C', 'y'], [150, 48, 'H'], [150, 152, 'H'], [270, 48, 'H'], [270, 152, 'H']], [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]], 'alle Atome in einer Ebene'],
            Ethin: [[[180, 100, 'C', 'y'], [240, 100, 'C', 'y'], [120, 100, 'H'], [300, 100, 'H']], [[0, 1, 3], [0, 2, 1], [1, 3, 1]], 'alle Atome auf einer Geraden'] };
          const keil = () => { G.append(sv('path', { d: 'M213 104L247 142L239 146Z', fill: '#d4dcf0' }));
            for (let i = 1; i <= 6; i++) { const t = i / 7, x = 207 - 22 * t, y = 104 + 40 * t, w = 1 + 5 * t; G.append(sv('line', { x1: x - w, y1: y - w * 0.5, x2: x + w, y2: y + w * 0.5, stroke: '#d4dcf0', 'stroke-width': 1.4 })); } };
          const zeig = k => { G.innerHTML = ''; strukt(G, D[k][0], D[k][1]); if (k === 'Methan') keil(); tx(G, 210, 188, D[k][2], 'dim sm'); };
          Object.keys(D).forEach(k => sbtn(ctx, k, () => zeig(k))); zeig('Methan'); return s;
        },
        ui: Task.match({ pairs: [['sp³, wie im Methan', '109,5°'], ['sp², wie im Ethen', '120°'], ['sp, wie im Ethin', '180°']],
          ok: 'Die Hybridorbitale weichen einander so weit wie möglich aus, genau wie die Ballons. Die nicht hybridisierten p-Orbitale stehen senkrecht dazu und bilden die π-Bindungen.' })
      },
      {
        id: 'hy3', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Ordne die C-Atome ihrer Hybridisierung zu.' + HW('Vier σ-Bindungspartner: sp³. Drei σ-Partner und eine π-Bindung: sp². Zwei σ-Partner und zwei π-Bindungen: sp.'),
        how: 'Stelle die Zahl der Bindungspartner ein.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Räumliche Anordnung um ein C-Atom bei zwei, drei oder vier Bindungspartnern'), G = sv('g', {}); s.append(G);
          const set = n => { G.innerHTML = ''; const c = [210, 110]; const P = n === 4 ? [[210, 30], [140, 150], [280, 150], [232, 168]] : n === 3 ? [[210, 30], [141, 150], [279, 150]] : [[90, 110], [330, 110]];
            P.forEach(([x, y], i) => { G.append(sv('line', { x1: c[0], y1: c[1], x2: x, y2: y, stroke: '#d4dcf0', 'stroke-width': n === 4 && i === 3 ? 4 : 2 })); G.append(sv('circle', { cx: x, cy: y, r: 11, fill: '#5b6788' })); });
            G.append(sv('circle', { cx: c[0], cy: c[1], r: 14, fill: '#5b6788', stroke: '#ffc52e', 'stroke-width': 2 })); tx(G, c[0], c[1] + 5, 'C', 'sm');
            tx(G, 360, 40, n === 4 ? 'sp³' : n === 3 ? 'sp²' : 'sp', 'y big'); tx(G, 360, 66, n === 4 ? '109,5°' : n === 3 ? '120°' : '180°', 'sm'); tx(G, 360, 86, n === 4 ? 'Tetraeder' : n === 3 ? 'eben, Dreieck' : 'linear', 'dim sm'); };
          slider(ctx, { label: 'σ-Bindungspartner', min: 2, max: 4, step: 1, value: 4, on: set }); set(4); return s;
        },
        ui: Task.classify({ cats: ['sp³', 'sp²', 'sp'],
          items: [{ t: 'C-Atom im Methan, CH₄', a: 0 }, { t: 'C-Atom im Ethen, C₂H₄', a: 1 }, { t: 'C-Atom im Ethin, C₂H₂', a: 2 }, { t: 'C-Atom im Kohlenstoffdioxid, O=C=O', a: 2, fb: 'Zwei Bindungspartner, zwei Doppelbindungen: sp, linear.' }, { t: 'C-Atom der C=O-Gruppe im Propanon', a: 1 }],
          ok: 'Die Hybridisierung sagt die Geometrie voraus. Kurz: Die Zahl der σ-Bindungspartner bestimmt die Gestalt um das Atom.' })
      },
      {
        id: 'hyd', pts: 2, erst: { max: 1 },
        q: 'But-2-en gibt es als zwei verschiedene Stoffe, cis und trans. Bei Butan gibt es das nicht. Woran liegt das?',
        how: 'Drehe eine Molekülhälfte gegen die andere.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zwei C-Atome mit p-Orbitalen; eine Hälfte wird gedreht'), G = sv('g', {}); s.append(G); let dop = true, w = 0;
          const draw = () => { G.innerHTML = ''; const c = Math.cos(w * Math.PI / 180); G.append(sv('line', { x1: 160, y1: 110, x2: 260, y2: 110, stroke: '#d4dcf0', 'stroke-width': 3 }), sv('circle', { cx: 160, cy: 110, r: 12, fill: '#5a5e68' }), sv('circle', { cx: 260, cy: 110, r: 12, fill: '#5a5e68' }));
            if (dop) { G.append(sv('ellipse', { cx: 160, cy: 72, rx: 12, ry: 30, fill: '#7fb0ff', opacity: 0.5 }), sv('ellipse', { cx: 160, cy: 148, rx: 12, ry: 30, fill: '#7fb0ff', opacity: 0.5 }), sv('ellipse', { cx: 260, cy: 110 - 38 * c, rx: 12, ry: Math.max(12, 30 * Math.abs(c)), fill: '#7fb0ff', opacity: 0.5 }), sv('ellipse', { cx: 260, cy: 110 + 38 * c, rx: 12, ry: Math.max(12, 30 * Math.abs(c)), fill: '#7fb0ff', opacity: 0.5 }));
              if (w < 90) G.append(sv('path', { d: `M160 ${72 - 20}C200 ${60 - 10 * c} 220 ${60 - 10 * c} 260 ${110 - 58 * c}M160 ${148 + 20}C200 ${160 + 10 * c} 220 ${160 + 10 * c} 260 ${110 + 58 * c}`, stroke: '#ffc52e', 'stroke-width': 2, fill: 'none', opacity: Math.abs(c) })); }
            tx(G, 210, 206, dop ? (w === 0 ? 'π-Bindung: die p-Orbitale überlappen seitlich' : w < 90 ? 'weniger Überlappung: π-Bindung wird schwächer' : 'keine Überlappung: π-Bindung gebrochen') : 'Einfachbindung: Drehung ohne Hindernis', dop && w >= 90 ? 'r sm' : 'sm'); };
          slider(ctx, { label: 'Drehung', min: 0, max: 90, step: 15, value: 0, fmt: v => v + '°', on: v => { w = v; draw(); } });
          sbtn(ctx, 'Einfachbindung', b => { dop = !dop; b.textContent = dop ? 'Einfachbindung' : 'Doppelbindung'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Um die Doppelbindung kann sich das Molekül nicht frei drehen.', ok: 1 }, { t: 'But-2-en hat mehr Atome als Butan und damit mehr Formen.', fb: 'But-2-en hat sogar zwei H-Atome weniger.' }, { t: 'Die Doppelbindung ist länger.', fb: 'Sie ist kürzer. Entscheidend ist, ob man drehen kann.' }],
          ok: 'Bei cis-But-2-en stehen die beiden CH₃-Gruppen auf derselben Seite, bei trans auf verschiedenen. Ohne Drehung gehen die Formen nicht ineinander über.' })
      },
      {
        id: 'hy4', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Im Benzol C₆H₆ sind alle sechs C–C-Bindungen 139 pm lang. Eine Einfachbindung ist 154 pm lang, eine Doppelbindung 134 pm. Wie erklärt man das?',
        how: 'Wechsle die Schreibweisen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Benzolring in zwei Grenzformeln und mit verteilten π-Elektronen'), G = sv('g', {}); s.append(G); let st = 0;
          const P = [...Array(6)].map((_, i) => [210 + 70 * Math.cos(Math.PI / 6 + i * Math.PI / 3), 110 + 70 * Math.sin(Math.PI / 6 + i * Math.PI / 3)]);
          const draw = () => { G.innerHTML = ''; P.forEach(([x, y], i) => { const [u, v] = P[(i + 1) % 6]; G.append(sv('line', { x1: x, y1: y, x2: u, y2: v, stroke: '#d4dcf0', 'stroke-width': 2 }));
              if (st < 2 && (i + st) % 2 === 0) { const mx = (x + u) / 2, my = (y + v) / 2, k = 0.82; G.append(sv('line', { x1: 210 + (x - 210) * k + (mx - 210) * 0.0, y1: 110 + (y - 110) * k, x2: 210 + (u - 210) * k, y2: 110 + (v - 110) * k, stroke: '#ffc52e', 'stroke-width': 2 })); } });
            if (st === 2) G.append(sv('circle', { cx: 210, cy: 110, r: 44, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2 }));
            tx(G, 360, 110, ['Grenzformel 1', 'Grenzformel 2', 'delokalisiert'][st], 'y sm'); };
          sbtn(ctx, 'Andere Grenzformel', b => { st = (st + 1) % 3; b.textContent = st === 1 ? 'π-Elektronen verteilen' : st === 2 ? 'Grenzformel 1' : 'Andere Grenzformel'; draw();
            ctx.cap(st === 2 ? 'Vergleiche die sechs Bindungen in dieser Schreibweise.' : 'In jeder Grenzformel hätte der Ring drei kurze und drei lange Bindungen.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die sechs π-Elektronen sind über den ganzen Ring verteilt.', ok: 1 }, { t: 'Die drei Doppelbindungen springen ständig im Ring hin und her.', fb: 'Grenzformeln sind nur Schreibweisen. Das Molekül entspricht keiner von beiden.' }, { t: 'Benzol hat nur Einfachbindungen.', fb: 'Dann wären alle Bindungen 154 pm lang.' }],
          ok: 'Der tatsächliche Zustand liegt zwischen den Grenzformeln. Die delokalisierten Elektronen machen alle Bindungen gleich lang und das Molekül besonders energiearm.' })
      },
      {
        id: 'hy5', pts: 2, erst: 1,
        q: 'Doppelbindungen heißen konjugiert, wenn sie mit Einfachbindungen abwechseln, isoliert, wenn mindestens zwei Einfachbindungen dazwischen liegen, und kumuliert, wenn sie direkt aneinander grenzen. Ordne zu.',
        how: 'Zeige die p-Orbitale an den Ketten.',
        scene: ctx => {
          const s = board(ctx, 420, 260, 'Drei Kohlenstoffketten mit Doppelbindungen'), G = sv('g', {}); s.append(G); let on = false;
          const M = [['Buta-1,3-dien', 4, [0, 2], []], ['Penta-1,4-dien', 5, [0, 3], []], ['Propadien', 3, [0, 1], [1]]];
          const draw = () => { G.innerHTML = ''; M.forEach(([n, k, d, sp], r) => { const y0 = 50 + r * 80, P = [...Array(k)].map((_, i) => [140 + i * 44, y0 + (sp.length ? 0 : i % 2 ? -12 : 12)]); /* Propadien: mittleres C sp-hybridisiert, C=C=C linear (180°) */
              for (let i = 0; i < k - 1; i++) strukt(G, [[...P[i], ''], [...P[i + 1], '']], [[0, 1, d.includes(i) ? 2 : 1]]);
              P.forEach(([x, y], i) => { G.append(sv('circle', { cx: x, cy: y, r: 3.5, fill: '#d4dcf0' })); const p2 = d.includes(i) || d.includes(i - 1);
                if (on && p2) { if (sp.includes(i)) G.append(sv('ellipse', { cx: x, cy: y - 16, rx: 6, ry: 12, fill: '#7fb0ff', opacity: 0.5 }), sv('ellipse', { cx: x, cy: y + 16, rx: 6, ry: 12, fill: '#ff8a80', opacity: 0.5 }), sv('circle', { cx: x + 2, cy: y + 2, r: 8, fill: '#5fd17a', opacity: 0.5 }));
                  else if (sp.length && i === k - 1) G.append(sv('circle', { cx: x, cy: y, r: 8, fill: '#5fd17a', opacity: 0.5 }));
                  else G.append(sv('ellipse', { cx: x, cy: y - 16, rx: 6, ry: 12, fill: '#7fb0ff', opacity: 0.5 }), sv('ellipse', { cx: x, cy: y + 16, rx: 6, ry: 12, fill: '#ff8a80', opacity: 0.5 })); } });
              tx(G, 20, y0 + 4, n, 'sm', 'start'); }); };
          sbtn(ctx, 'p-Orbitale zeigen', b => { on = !on; b.textContent = on ? 'p-Orbitale aus' : 'p-Orbitale zeigen'; draw(); ctx.cap(on ? 'Butadien: vier p-Orbitale nebeneinander. Pentadien: Lücke am mittleren C. Propadien: Die beiden π-Bindungen stehen senkrecht zueinander (grün: nach vorn).' : ''); }); draw(); return s;
        },
        ui: Task.classify({ cats: ['konjugiert', 'isoliert', 'kumuliert'],
          items: [{ t: 'Buta-1,3-dien, CH₂=CH–CH=CH₂', a: 0 }, { t: 'Penta-1,4-dien, CH₂=CH–CH₂–CH=CH₂', a: 1 }, { t: 'Propadien, CH₂=C=CH₂', a: 2 }, { t: 'Hexa-1,3,5-trien, CH₂=CH–CH=CH–CH=CH₂', a: 0 }],
          ok: 'Nur in konjugierten Systemen liegen die p-Orbitale lückenlos nebeneinander. Dort sind die π-Elektronen über mehrere Atome delokalisiert.' })
      },
      {
        id: 'hyg', pts: 2, erst: 1,
        q: 'Diamant und Graphit bestehen beide nur aus Kohlenstoff. Ordne die Eigenschaften zu.' + HW('Im Diamant ist jedes C-Atom sp³-hybridisiert, im Graphit sp².'),
        how: 'Schalte zwischen den beiden Strukturen um.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Ausschnitt aus der Struktur von Graphit und Diamant'), G = sv('g', {}); s.append(G); let gr = true;
          const net = (P, B, yaw, pit, S, cy) => { const cY = Math.cos(yaw), sY = Math.sin(yaw), cP = Math.cos(pit), sP = Math.sin(pit);
            const Q = P.map(([x, y, z]) => { const x1 = x * cY - z * sY, z1 = x * sY + z * cY, y1 = y * cP - z1 * sP, d = y * sP + z1 * cP; return [210 + x1 * S, cy - y1 * S, d]; });
            B.forEach(([i, j]) => G.append(sv('line', { x1: Q[i][0], y1: Q[i][1], x2: Q[j][0], y2: Q[j][1], stroke: '#d4dcf0', 'stroke-width': 1.6 })));
            Q.map((q, i) => [q, i]).sort((a, b) => a[0][2] - b[0][2]).forEach(([q]) => G.append(sv('circle', { cx: q[0], cy: q[1], r: 5, fill: '#5a5e68', stroke: '#0b1022' }))); };
          const bonds = (P, d) => { const B = []; P.forEach((a, i) => P.forEach((b, j) => { if (j > i && Math.abs(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) - d) < 0.02) B.push([i, j]); })); return B; };
          const DIA = (() => { const V = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], P = [[0, 0, 0]], T = [0]; let f = [0];
            for (let d = 0; d < 3; d++) { const nf = []; f.forEach(k => V.forEach(v => { const sg = T[k] ? -1 : 1, p = P[k].map((c, m) => c + sg * v[m] / 4); if (!P.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 0.01)) { P.push(p); T.push(1 - T[k]); nf.push(P.length - 1); } })); f = nf; } return P; })();
          const GRA = (() => { const P = []; [0, 1].forEach(L => { for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) [0, 1].forEach(b => { const p = [1.5 * (i + j) + b + L - 0.5, L * 2.36 - 1.18, Math.sqrt(3) / 2 * (i - j)]; if (Math.hypot(p[0], p[2]) < 2.7) P.push(p); }); }); return P; })();
          const draw = () => { G.innerHTML = ''; if (gr) { net(GRA, bonds(GRA, 1), 0.3, 0.35, 36, 108); tx(G, 210, 222, 'Graphit: ebene Schichten aus Sechsecken', 'dim sm'); }
            else { net(DIA, bonds(DIA, Math.sqrt(3) / 4), 0.45, 0.35, 95, 110); tx(G, 210, 222, 'Diamant: jedes C-Atom mit vier Nachbarn im Tetraeder', 'dim sm'); } };
          sbtn(ctx, 'Diamant', b => { gr = !gr; b.textContent = gr ? 'Diamant' : 'Graphit'; draw(); }); draw(); return s;
        },
        ui: Task.classify({ cats: ['Graphit', 'Diamant'],
          items: [{ t: 'leitet den elektrischen Strom', a: 0 }, { t: 'härtester natürlicher Stoff', a: 1 }, { t: 'Schichten gleiten aufeinander, Bleistiftmine', a: 0 }, { t: 'jedes C-Atom bildet vier σ-Bindungen', a: 1 }, { t: 'π-Elektronen über die ganze Schicht verteilt', a: 0 }],
          ok: 'Graphit: sp², bewegliche π-Elektronen, darum leitfähig, und schwache Kräfte zwischen den Schichten. Diamant: sp³, ein starres Netz aus σ-Bindungen, darum hart und nicht leitend.' })
      },
    ]
  },
  {
    block: 3, title: 'Bindung und Eigenschaften', sub: 'C12 4',
    steps: [
      /*@ein*/
      {
        id: 'be0e1', pts: 1, ein: 1, erst: 2,
        q: 'Speiseöl wird mit Wasser und mit Benzin kräftig geschüttelt. Mit Benzin mischt es sich, mit Wasser liegen bald wieder zwei Schichten übereinander. Warum mischen sich Öl und Wasser nicht?',
        how: 'Schüttle beide Gläser und warte.',
        scene: ctx => VERGL(ctx, 'Zwei verschlossene Reagenzgläser: Öl und Wasser, Öl und Benzin', 130, 310, 'Nach dem Schütteln', [['Öl und Wasser', 'Öl und Wasser schütteln', 'Tröpfchen steigen auf, wieder zwei Schichten'], ['Öl und Benzin', 'Öl und Benzin schütteln', 'eine einzige klare Flüssigkeit']], (i, f) => { const x = 150 + i * 220, r = RND(5), un = i ? '#eef2fb' : '#7fb0ff', m = f === 0 ? 0 : i ? 1 : f < 0.2 ? 1 : 1 - (f - 0.2) / 0.8; let g = XRG(x, 160, 230, 64, 0.001, '#cfe3ff', 0.1) + `<rect x="${x - 22}" y="146" width="44" height="26" rx="5" fill="#4a5168"/>`;
            const lage = (y1, y2, c, o) => `<path d="M${x - 29} ${y1}H${x + 29}V${y2}${y2 > 350 ? `Q${x + 29} 386 ${x} 386Q${x - 29} 386 ${x - 29} ${y2}` : `H${x - 29}`}Z" fill="${c}" opacity="${o}"/>`;
            if (i && f) return g + lage(230, 358, XMIX('#eef2fb', '#e8c440', 0.55), 0.5) + `<text x="${x}" y="426" font-size="14" fill="#dfe6f5" text-anchor="middle">Öl und Benzin</text>`;
            const oben = i ? un : '#e8c440', unten = i ? '#e8c440' : un, yg = 296 - 62 * (i ? 0 : m);
            g += lage(230, yg, oben, i ? 0.3 : 0.65) + lage(yg, 358, unten, i ? 0.65 : 0.42);
            if (!i && m) for (let k = 0; k < 44 * m; k++) { const a = r(), b = r(); g += `<circle cx="${(x - 24 + a * 48).toFixed(1)}" cy="${(236 + b * (40 + 96 * m)).toFixed(1)}" r="${(2.4 + r() * 3).toFixed(1)}" fill="#e8c440" opacity=".8"/>`; }
            return g + `<text x="${x + 44}" y="262" font-size="12" fill="#aeb8d0">${i ? 'Benzin' : 'Öl'}</text><text x="${x + 44}" y="340" font-size="12" fill="#aeb8d0">${i ? 'Öl' : 'Wasser'}</text><text x="${x}" y="426" font-size="14" fill="#dfe6f5" text-anchor="middle">Öl und ${i ? 'Benzin' : 'Wasser'}</text>`; }),
        ui: Task.mc({ opts: [{ t: 'Wassermoleküle ziehen einander stärker an, als sie Ölmoleküle anziehen.', ok: 1 }, { t: 'Öl ist schwerer als Wasser.', fb: 'Öl schwimmt oben, es hat die kleinere Dichte. Das erklärt aber nicht, warum es sich nicht mischt.' }, { t: 'Zwischen den einzelnen Ölmolekülen gibt es gar keine Anziehung.', fb: 'Sonst wäre Öl ein Gas.' }],
          ok: 'Polare Wassermoleküle halten über Wasserstoffbrücken fest zusammen und drängen die unpolaren Ölmoleküle hinaus. Welche Kräfte zwischen Teilchen wirken, zeigen die nächsten Folien.' })
      },
      /*@/ein*/
      {
        id: 'be1', pts: 2, erst: { n: 6, oft: 1 },
        q: 'Drei Stoffe werden fest und als Schmelze auf elektrische Leitfähigkeit geprüft. Ordne sie ihrem Bindungstyp zu.',
        how: 'Prüfe die Stoffe mit dem Leitfähigkeitsprüfer.',
        scene: ctx => {
          const s = XBILD(ctx, 'Leitfähigkeitsprüfer: Netzgerät, Lämpchen und zwei Elektroden in einem Tiegel im Tiegelofen', 120, 324), G = xg(s, '');
          const ST = { Cu: ['Kupfer', 1, 1, '#c8743a'], NaCl: ['Kochsalz', 0, 1, '#f1f3f8'], Z: ['Zucker', 0, 0, '#f6efe0'] }; let k = 'Cu', fl = false;
          const draw = () => { const [n, f, sch, col] = ST[k], an = fl ? sch : f;
            G.innerHTML = XNETZ(20, 270, '6,0', an ? '0,30' : '0,00', 1) + XKABEL('M60 362V388H190V280H240V292', '#3a6fd8') + XKABEL('M130 362V250H254', '#d83a3a') + XKABEL('M286 250H360V292', '#d83a3a')
              + `<circle cx="270" cy="250" r="16" fill="${an ? '#ffe680' : '#2a3048'}" stroke="#d6e6ff" stroke-width="1.5"/><path d="M262 254q8 -12 16 0" stroke="${an ? '#fff2b0' : '#8a93a6'}" fill="none" stroke-width="1.5"/>` + (an ? `<circle cx="270" cy="250" r="30" fill="#ffe680" opacity=".25"/>` : '')
              + `<path d="M200 330h200l-12 56H212Z" fill="#e8e1d6" stroke="#b9b0a0"/>` + (fl ? `<path d="M212 340h176l-8 40H220Z" fill="${col}" opacity=".85"/><path d="M216 340h168" stroke="#ff9a3a" stroke-width="3" opacity=".7"/>` : `<rect x="250" y="346" width="100" height="30" rx="3" fill="${col}"/>`)
              + XELEK(240, 292, 368) + XELEK(360, 292, 368)
              + `<path d="M188 366h224v34H188Z" fill="#6b5a4a" stroke="#8a93a6"/><path d="M196 392h208" stroke="${fl ? '#ff6a2a' : '#4a3a30'}" stroke-width="4" stroke-dasharray="10 4"/>` + (fl ? `<path d="M196 392h208" stroke="#ffb060" stroke-width="10" opacity=".25"/>` : '')
              + XL(430, 310, 'Tiegel', 392, 340) + XL(330, 200, 'Lämpchen', 282, 240, '', 1) + XL(450, 400, 'Tiegelofen', 412, 384, 'bis 1200 °C')
              + `<text x="300" y="424" font-size="13" fill="#dfe6f5" text-anchor="middle">${n}${fl ? ', geschmolzen' : ', fest'}</text>`;
            ctx.cap(`${n} ${fl ? 'als Schmelze' : 'fest'}: Das Lämpchen ${an ? 'leuchtet' : 'bleibt dunkel'}.` + (fl ? ` Der Tiegelofen heizt über die Schmelztemperatur (${{ Cu: '1085', NaCl: '801', Z: 'Zucker zersetzt sich ab 186' }[k]} °C).` : '')); };
          Object.keys(ST).forEach(c => sbtn(ctx, ST[c][0], () => { k = c; draw(); }));
          sbtn(ctx, 'Schmelzen', b => { fl = !fl; b.textContent = fl ? 'Fest' : 'Schmelzen'; draw(); }); draw(); return s;
        },
        ui: Task.classify({ cats: ['Metallbindung', 'Ionenbindung', 'Elektronenpaarbindung'],
          items: [{ t: 'Kupfer: leitet fest und geschmolzen', a: 0 }, { t: 'Kochsalz: leitet nur geschmolzen', a: 1 }, { t: 'Zucker: leitet weder fest noch geschmolzen', a: 2 }],
          ok: 'Im Metall leiten frei bewegliche Elektronen (Elektronengasmodell). Im Salz leiten Ionen, sobald sie beweglich sind. Molekülverbindungen enthalten weder freie Elektronen noch Ionen.' })
      },
      {
        id: 'bed', pts: 2, erst: { max: 1 },
        q: 'Je größer der Unterschied der Elektronegativität ΔEN zweier Atome, desto ungleicher sind die Bindungselektronen verteilt. Ordne die Bindungen zu.' + HW('Faustregel: ΔEN unter 0,5 unpolar, 0,5 bis 1,7 polar, über 1,7 ionisch. EN-Werte: Na 0,9; H 2,2; C 2,6; Cl 3,2; O 3,4.'),
        how: 'Vergrößere ΔEN und beobachte die Elektronenwolke.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Zwei Atome mit der Elektronenwolke der Bindung'), G = sv('g', {}); s.append(G);
          const set = d => { G.innerHTML = ''; const sh = Math.min(1, d / 2.2); G.append(sv('ellipse', { cx: 210 + 50 * sh, cy: 90, rx: 80 - 30 * sh, ry: 40 - 8 * sh, fill: '#7fb0ff', opacity: 0.35 }), sv('circle', { cx: 160, cy: 90, r: 16, fill: '#eef2fb' }), sv('circle', { cx: 260, cy: 90, r: 16, fill: '#ff7a7a' }));
            if (d >= 0.5) { tx(G, 160, 60 - (d > 1.7 ? 6 : 0), d > 1.7 ? '+' : 'δ+', 'sm'); tx(G, 260, 60 - (d > 1.7 ? 6 : 0), d > 1.7 ? '−' : 'δ−', 'sm'); }
            tx(G, 210, 170, d < 0.5 ? 'unpolar' : d <= 1.7 ? 'polar' : 'ionisch', 'y sm'); tx(G, 210, 190, `ΔEN = ${d.toFixed(1).replace('.', ',')}`, 'dim sm'); };
          slider(ctx, { label: 'ΔEN', min: 0, max: 2.4, step: 0.3, value: 0, fmt: v => v.toFixed(1).replace('.', ','), on: set }); set(0); return s;
        },
        ui: Task.classify({ cats: ['unpolar', 'polar', 'ionisch'],
          items: [{ t: 'H–H', a: 0 }, { t: 'C–H', a: 0 }, { t: 'H–Cl', a: 1 }, { t: 'O–H', a: 1 }, { t: 'Na–Cl', a: 2 }],
          ok: 'H–H 0, C–H 0,4: praktisch unpolar. H–Cl 1,0 und O–H 1,2: polar. Na–Cl 2,3: Elektronen gehen ganz über, es entstehen Ionen. Die Grenzen sind fließend.' })
      },
      {
        id: 'be2', pts: 2, erst: { max: 1 },
        q: 'Methan, Chlormethan und Methanol bestehen aus ähnlich kleinen Molekülen. Ihre Siedetemperaturen unterscheiden sich stark. Ordne jedem Stoff die Kräfte zwischen seinen Molekülen zu.',
        how: 'Verändere die Temperatur.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Drei verschlossene Kolben mit Methan, Chlormethan und Methanol bei einstellbarer Temperatur'), G = sv('g', {}); s.append(G);
          const S = [['Methan', 'CH₄', -182, -162], ['Chlormethan', 'CH₃Cl', -98, -24], ['Methanol', 'CH₃OH', -98, 65]];
          const set = T => { G.innerHTML = ''; S.forEach(([n, f, sm, sd], i) => { const x = 80 + i * 130, r = RND(i + 3); G.append(sv('circle', { cx: x, cy: 110, r: 44, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }), sv('rect', { x: x - 10, y: 46, width: 20, height: 24, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }));
              if (T < sm) G.append(sv('rect', { x: x - 28, y: 126, width: 56, height: 24, rx: 3, fill: '#c8d8ff', opacity: 0.8 }));
              else if (T < sd) G.append(sv('path', { d: `M${x - 40} 130a44 44 0 0 0 80 0Z`, fill: '#7fb0ff', opacity: 0.55 }));
              else for (let k = 0; k < 14; k++) { const a = r() * 6.28, q = r() * 36; G.append(sv('circle', { cx: x + q * Math.cos(a), cy: 110 + q * Math.sin(a), r: 2.6, fill: '#7fb0ff' })); }
              tx(G, x, 176, n, 'sm'); tx(G, x, 194, `Sdp. ${MI(sd)} °C`, 'dim sm'); tx(G, x, 30, T < sm ? 'fest' : T < sd ? 'flüssig' : 'gasförmig', 'y sm'); }); };
          slider(ctx, { label: 'Temperatur', min: -170, max: 80, step: 10, value: 20, fmt: v => MI(v) + ' °C', on: set }); set(20); return s;
        },
        ui: Task.match({ pairs: [['Methan, Sdp. −162 °C', 'nur London-Kräfte'], ['Chlormethan, Sdp. −24 °C', 'nur London- und Dipol-Dipol-Kräfte'], ['Methanol, Sdp. 65 °C', 'auch Wasserstoffbrücken']],
          ok: 'Je stärker die Anziehung zwischen den Molekülen, desto höher die Siedetemperatur. London- und Dipol-Dipol-Kräfte heißen zusammen Van-der-Waals-Kräfte. Wasserstoffbrücken bilden sich nur, wenn H an O, N oder F gebunden ist.' })
      },
      {
        id: 'bew', pts: 2, erst: 1,
        q: 'Die Siedetemperaturen von H₂Te, H₂Se und H₂S nehmen mit kleiner werdendem Molekül ab. Nach diesem Trend müsste Wasser bei etwa −80 °C sieden. Warum siedet es bei 100 °C?',
        how: 'Verlängere den Trend.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Siedetemperaturen der Wasserstoffverbindungen von O, S, Se und Te'), X = i => 90 + i * 90, Y = t => 120 - t * 0.9, G = sv('g', {});
          s.append(sv('path', { d: 'M60 20V220H400', stroke: '#9fb0d8', fill: 'none' })); tx(s, 64, 16, 'Siedetemperatur in °C', 'dim sm', 'start'); [-100, -50, 0, 50, 100].forEach(t => { tx(s, 54, Y(t) + 4, MI(t), 'dim sm', 'end'); s.append(sv('path', { d: `M60 ${Y(t)}H400`, stroke: '#2a3560', 'stroke-width': 0.6 })); });
          const D = [['H₂O', 100], ['H₂S', -60], ['H₂Se', -41], ['H₂Te', -2]]; s.append(G); let tr = false;
          const draw = () => { G.innerHTML = ''; D.forEach(([n, t], i) => { G.append(sv('circle', { cx: X(i), cy: Y(t), r: 6, fill: i ? '#7fb0ff' : '#ffc52e' })); tx(G, X(i), 236, n, 'sm'); }); G.append(sv('polyline', { points: D.slice(1).map(([, t], i) => `${X(i + 1)},${Y(t)}`).join(' '), fill: 'none', stroke: '#7fb0ff', 'stroke-width': 2 }));
            if (tr) G.append(sv('line', { x1: X(1), y1: Y(-60), x2: X(0), y2: Y(-80), stroke: '#7fb0ff', 'stroke-width': 2, 'stroke-dasharray': '5 4' }), sv('circle', { cx: X(0), cy: Y(-80), r: 6, fill: 'none', stroke: '#7fb0ff', 'stroke-width': 2 })); };
          sbtn(ctx, 'Trend verlängern', b => { tr = !tr; b.textContent = tr ? 'Trend ausblenden' : 'Trend verlängern'; draw(); ctx.cap(tr ? 'Erwartet: etwa −80 °C. Gemessen: 100 °C.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zwischen Wassermolekülen wirken Wasserstoffbrücken.', ok: 1 }, { t: 'Wasser ist das schwerste dieser Moleküle.', fb: 'Es ist das leichteste.' }, { t: 'Wasser enthält Ionen.', fb: 'Reines Wasser besteht fast nur aus Molekülen.' }],
          ok: 'O ist sehr elektronegativ und klein. Das stark positive H eines Moleküls wird vom freien Elektronenpaar des O eines Nachbarn angezogen. Diese Brücken muss man beim Sieden zusätzlich lösen.' })
      },
      {
        id: 'be3', pts: 2, erst: 1,
        q: 'Kochsalz löst sich in Wasser. Die Ionen verlassen das Gitter und bleiben in Lösung. Welche Anziehung hält sie dort?',
        how: 'Gib Wasser zum Salzgitter.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Natrium- und Chlorid-Ionen eines Salzgitters, die von Wassermolekülen umhüllt werden'), G = sv('g', {}); s.append(G); let on = false;
          const ion = (x, y, na) => { G.append(sv('circle', { cx: x, cy: y, r: na ? 10 : 15, fill: na ? '#c39bff' : '#4fd494' })); tx(G, x, y + 4, na ? 'Na⁺' : 'Cl⁻', 'sm fs-d'); };
          const draw = () => { G.innerHTML = '';
            if (!on) { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) ion(150 + i * 36, 70 + j * 36, (i + j) % 2 === 0); }
            else { [[120, 110, 1], [300, 110, 0]].forEach(([x, y, na]) => { for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, d = na ? 30 : 36; wasser(G, x + d * Math.cos(a), y + d * Math.sin(a), na ? a : a + Math.PI); } ion(x, y, na); }); }
            ctx.cap(on ? 'Welche Seite der Wassermoleküle zeigt zum Na⁺, welche zum Cl⁻?' : 'Ionengitter: Na⁺ und Cl⁻ im Wechsel.'); };
          sbtn(ctx, 'Wasser zugeben', b => { on = !on; b.textContent = on ? 'Salzgitter' : 'Wasser zugeben'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ion-Dipol-Kräfte zwischen Ion und Wasser', ok: 1 }, { t: 'Elektronenpaarbindungen zwischen Ion und Wasser', fb: 'Es entstehen keine neuen Bindungen. Die Ionen werden nur umhüllt.' }, { t: 'Van-der-Waals-Kräfte', fb: 'Die Anziehung zwischen geladenem Ion und polarem Molekül ist viel stärker.' }],
          ok: 'Jedes Ion wird von einer Hydrathülle umgeben. Die dabei frei werdende Energie gleicht die Gitterenergie fast aus, also die Energie, die das Ionengitter zusammenhält. Den Ausschlag gibt, dass sich die Ionen im Wasser verteilen: Die Entropie nimmt zu (mehr in Lernbereich 8).' })
      },
      {
        id: 'bel', pts: 2, erst: 1,
        q: 'Ordne zu: löst sich gut oder kaum?' + HW('Polare Stoffe lösen sich gut in polaren Lösemitteln wie Wasser, unpolare in unpolaren wie Heptan.'),
        how: 'Schüttle die Gläser.',
        scene: ctx => reihe(ctx, 'Vier Reagenzgläser: Iod in Wasser, Iod in Heptan, Zucker in Wasser, Speiseöl in Wasser', [['Iod', 'in Wasser'], ['Iod', 'in Heptan'], ['Zucker', 'in Wasser'], ['Speiseöl', 'in Wasser']],
          [['Schütteln', i => [['#c8a060', '#b04ad0', '#e8eef8', '#cfe3ff'][i], [0.3, 0.8, 0.3, 0.3][i], i === 0 ? '#3a2a30' : null, 0, i === 3 ? '#e8c440' : null], 'Iod färbt Heptan violett, Wasser kaum. Zucker verschwindet, Öl schwimmt oben.']]),
        ui: Task.classify({ cats: ['löst sich gut', 'löst sich kaum'],
          items: [{ t: 'Iod (unpolar) in Wasser', a: 1 }, { t: 'Iod in Heptan', a: 0 }, { t: 'Zucker (viele OH-Gruppen) in Wasser', a: 0 }, { t: 'Speiseöl in Wasser', a: 1 }, { t: 'Speiseöl in Heptan', a: 0 }],
          ok: 'Ähnliches löst sich in Ähnlichem. Beim Lösen müssen die Anziehungen zwischen den Teilchen ersetzt werden. Das gelingt nur, wenn Stoff und Lösemittel ähnliche Kräfte ausbilden.' })
      },
      {
        id: 'bem', pts: 2, erst: 2,
        q: 'Ein Schlag verschiebt in einem Kristall die obere Schicht um ein Teilchen. Warum zerspringt ein Salzkristall dabei, während sich ein Metall nur verbiegt?',
        how: 'Schlage auf den Kristall, einmal Salz, einmal Metall.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Teilchengitter: obere Schichten werden verschoben'), G = sv('g', {}); s.append(G); let met = false, v = 0;
          const draw = () => { G.innerHTML = ''; if (met) G.append(sv('rect', { x: 80, y: 46, width: 300, height: 176, rx: 8, fill: '#7fb0ff', opacity: 0.18 }));
            for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const top = j < 2, x = 110 + i * 40 + (top ? v * 40 : 0), y = 72 + j * 40 + (top && !met && v > 0.9 ? -20 * (v - 0.9) * 10 : 0), plus = met || (i + j) % 2 === 0;
              G.append(sv('circle', { cx: x, cy: y, r: met ? 13 : plus ? 11 : 15, fill: met ? '#c8ccd6' : plus ? '#ffc52e' : '#5fd17a' })); tx(G, x, y + 5, plus ? '+' : '−', 'sm').style.fill = '#0b1022'; }
            if (!met && v > 0.95) tx(G, 210, 22, 'Gleiche Ladungen nebeneinander: Abstoßung, der Kristall bricht', 'r sm'); if (met && v > 0.95) tx(G, 210, 22, 'Die Elektronen halten die Atomrümpfe weiter zusammen', 'sm'); };
          ctx.add({ tick(dt) { if (v > 0 && v < 1) { v = Math.min(1, v + dt * 1.2); draw(); } } });
          sbtn(ctx, 'Schlag', () => { v = 0.01; }); sbtn(ctx, 'Metall', b => { met = !met; v = 0; b.textContent = met ? 'Salz' : 'Metall'; draw(); ctx.cap(met ? 'Metall: positive Atomrümpfe in einem Elektronengas (blau).' : 'Salz: Kationen (gelb) und Anionen (grün) im Wechsel.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nur im Salz liegen dann gleich geladene Ionen nebeneinander und stoßen sich ab.', ok: 1 }, { t: 'Metalle sind weicher, weil ihre Atome kleiner sind.', fb: 'Entscheidend ist die Art der Bindung, nicht die Größe.' }, { t: 'Im Salz gibt es zwischen den einzelnen Schichten von Anfang an keine Anziehung.', fb: 'Vor dem Schlag ziehen sich die Schichten stark an. Erst die Verschiebung ändert das.' }],
          ok: 'Darum lassen sich Metalle schmieden, walzen und zu Draht ziehen. Salzkristalle spalten dagegen entlang glatter Flächen.' })
      },
    ]
  },
  /* ================= Lernbereich 5: Kohlenwasserstoffe ================= */
  {
    block: 4, title: 'Rohstoffe und Systeme', sub: 'C12 5',
    steps: [
      /*@ein*/
      { id: 'kw1e1', pts: 1, ein: 1, erst: { max: 1 },
        q: 'Heißer Tee steht in einem offenen Becher, in einer Tasse mit Deckel und in einer Thermoskanne. Welcher Behälter tauscht mit der Umgebung weder Stoff noch Energie aus?',
        how: 'Lass die Zeit laufen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Offener Becher, Tasse mit Deckel und Thermoskanne mit heißem Tee'), G = sv('g', {}); s.append(G);
          const set = t => { G.innerHTML = ''; [[80, 'offener Becher', 0.06, 1, 1], [210, 'Tasse mit Deckel', 0.03, 0, 1], [340, 'Thermoskanne', 0.002, 0, 0]].forEach(([x, n, k, st, w]) => { const T = Math.round(20 + 60 * Math.exp(-k * t));
              if (x === 340) G.append(sv('rect', { x: x - 26, y: 50, width: 52, height: 120, rx: 10, fill: '#5b6788', stroke: '#d4dcf0', 'stroke-width': 2 }), sv('rect', { x: x - 14, y: 38, width: 28, height: 14, rx: 3, fill: '#8a93a6' }));
              else { G.append(sv('path', { d: `M${x - 34} 90V160a8 8 0 0 0 8 8H${x + 26}a8 8 0 0 0 8 -8V90`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('rect', { x: x - 32, y: 104, width: 64, height: 62, fill: '#b0622a', opacity: 0.6 })); if (!st) G.append(sv('rect', { x: x - 38, y: 84, width: 76, height: 7, rx: 3, fill: '#8a93a6' })); }
              if (st && T > 30) [-12, 0, 12].forEach(d => G.append(sv('path', { d: `M${x + d} 82q6 -10 0 -20q-6 -10 0 -20`, fill: 'none', stroke: '#eef2fb', opacity: 0.5 })));
              if (w && T > 25) [1].forEach(d => G.append(sv('path', { d: `M${x + d * 40} 130h${d * 16}`, stroke: '#ff8a80', 'stroke-width': 2.4 }), sv('path', { d: `M${x + d * 56} 125l${d * 6} 5l${-d * 6} 5`, fill: 'none', stroke: '#ff8a80', 'stroke-width': 2 })));
              tx(G, x, 192, n, 'sm'); tx(G, x, 212, `${T} °C`, 'y sm'); }); };
          slider(ctx, { label: 'Zeit', min: 0, max: 60, step: 10, value: 0, fmt: v => v + ' min', on: set }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Thermoskanne, jedenfalls fast', ok: 1 }, { t: 'Die Tasse, wenn der Deckel daraufliegt', fb: 'Der Deckel hält den Dampf zurück, Wärme gibt die Tasse aber ab.' }, { t: 'Der offene Becher', fb: 'Er verliert Dampf und Wärme.' }],
          ok: 'Offenes System: Stoff- und Energieaustausch. Geschlossenes System: nur Energieaustausch. Isoliertes System: weder noch. Die Thermoskanne kommt dem isolierten System nahe.' })
      },
      /*@/ein*/
      {
        id: 'kw1', pts: 2, erst: 2,
        q: 'Ordne die Beispiele zu.',
        how: 'Schalte Stoff- und Energieaustausch an der Systemgrenze ein und aus.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein System mit Grenze; Pfeile für Stoff- und Energieaustausch'), G = sv('g', {}); s.append(G); let st = true, en = true;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 140, y: 40, width: 140, height: 110, rx: 16, fill: '#7fb0ff', opacity: 0.15, stroke: '#d4dcf0', 'stroke-width': 2, 'stroke-dasharray': '6 4' })); tx(G, 210, 100, 'System', 'sm');
            if (st) G.append(sv('path', { d: 'M230 44V8M222 16l8 -8l8 8', stroke: '#5fd17a', 'stroke-width': 3, fill: 'none' }), sv('path', { d: 'M190 8V40M182 32l8 8l8 -8', stroke: '#5fd17a', 'stroke-width': 3, fill: 'none' }));
            if (en) G.append(sv('path', { d: 'M284 95H340M332 87l8 8l-8 8', stroke: '#ff8a80', 'stroke-width': 3, fill: 'none' }), sv('path', { d: 'M80 95H136M128 87l8 8l-8 8', stroke: '#ff8a80', 'stroke-width': 3, fill: 'none' }));
            tx(G, 210, 186, st ? 'offenes System' : en ? 'geschlossenes System' : 'isoliertes System', 'y'); };
          sbtn(ctx, 'Stoffaustausch', b => { st = !st; if (st) en = true; draw(); }); sbtn(ctx, 'Energieaustausch', b => { en = !en; if (!en) st = false; draw(); }); draw(); return s;
        },
        ui: Task.classify({ cats: ['offen', 'geschlossen', 'isoliert'],
          items: [{ t: 'Eine Kerze brennt an der Luft.', a: 0 }, { t: 'Ein verschlossener Kolben wird im Wasserbad erwärmt.', a: 1 }, { t: 'Ein gut gedämmtes Kalorimeter mit Deckel (näherungsweise)', a: 2 }, { t: 'Eine Reaktion im offenen Becherglas', a: 0 }, { t: 'Eine zugeschmolzene Ampulle im Kühlschrank', a: 1 }],
          ok: 'Wer Energieumsätze messen will, braucht ein möglichst isoliertes System. Darum dämmt man Kalorimeter.' })
      },
      {
        id: 'kw2', pts: 2, erst: 6,
        q: 'Ordne die Rohstoffe zu.',
        how: 'Tippe auf die Rohstoffe und vergleiche, wie lange sie zum Entstehen brauchen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Entstehungsdauer verschiedener Rohstoffe auf einer logarithmischen Zeitachse'), X = j => 120 + Math.log10(j) / 9 * 280;
          s.append(sv('path', { d: 'M120 200H400', stroke: '#9fb0d8', 'stroke-width': 1.4 })); [[1, '1 Jahr'], [1e3, '1000 Jahre'], [1e6, '1 Mio.'], [1e9, '1 Mrd.']].forEach(([j, t]) => { s.append(sv('line', { x1: X(j), y1: 196, x2: X(j), y2: 204, stroke: '#9fb0d8' })); tx(s, X(j), 220, t, 'dim sm'); });
          const R = [['Rapsöl', 1, 'Raps wächst in einem Jahr.'], ['Biogas', 1, 'Aus Gülle und Pflanzenresten, in Wochen bis Monaten.'], ['Holz', 50, 'Ein Baum wächst einige Jahrzehnte.'], ['Erdgas', 1e8, 'Entstand über viele Millionen Jahre aus Meeresorganismen.'], ['Erdöl', 1e8, 'Entstand über viele Millionen Jahre aus Plankton.'], ['Kohle', 3e8, 'Entstand vor etwa 300 Millionen Jahren aus Pflanzen.']];
          R.forEach(([n, j, t], i) => { const y = 22 + i * 29, b = sv('rect', { x: 120, y: y - 12, width: Math.max(6, X(j) - 120), height: 16, rx: 3, fill: j > 1e5 ? '#5b6788' : '#5fd17a', opacity: 0.75 }); s.append(b); tx(s, 112, y + 1, n, 'sm', 'end'); const z = sv('rect', { x: 0, y: y - 14, width: 420, height: 28, fill: 'transparent' }); s.append(z); tap(z, () => ctx.cap(t), n); }); /* ganze Zeile antippbar */
          return s;
        },
        ui: Task.classify({ cats: ['fossil', 'nachwachsend'],
          items: [{ t: 'Erdöl', a: 0 }, { t: 'Erdgas', a: 0 }, { t: 'Kohle', a: 0 }, { t: 'Rapsöl', a: 1 }, { t: 'Holz', a: 1 }, { t: 'Biogas', a: 1 }],
          ok: 'Fossile Rohstoffe entstanden über Jahrmillionen und sind begrenzt. Nachwachsende wachsen in Jahren oder Jahrzehnten nach. Beide liefern Energie und Grundstoffe für die Chemie.' })
      },
      {
        id: 'kwd', pts: 2, erst: 5,
        q: 'Erdöl ist ein Gemisch. In einem Destillationsturm trennt man es nach Siedetemperaturen auf. Oben ist es kühl, unten heiß. Ordne zu.',
        how: 'Tippe die Böden des Turms an.',
        scene: ctx => {
          const s = XBILD(ctx, 'Destillationsturm mit Böden, darunter der Röhrenofen', 0, 440), G = xg(s, ''), M = sv('rect', { x: 190, width: 140, height: 50, rx: 6, fill: 'none', stroke: '#ffc52e', 'stroke-width': 3, opacity: 0 });
          const F = [['Gas', 'unter 30 °C', 'Heizgas, Flüssiggas'], ['Benzin', '30 bis 180 °C', 'Kraftstoff, Rohstoff für Kunststoffe'], ['Kerosin', '180 bis 250 °C', 'Flugzeugtreibstoff'], ['Diesel und Heizöl', '250 bis 350 °C', 'Kraftstoff, Heizung'], ['Rückstand', 'über 350 °C', 'Schmieröl, Bitumen für Straßen']];
          const Y = i => i < 4 ? 66 + i * 56 : 372; /* Abzug der Fraktionen; der Rückstand wird unten aus dem Sumpf abgezogen */
          G.innerHTML = `<rect x="200" y="30" width="120" height="364" rx="20" fill="url(#x-ru)" stroke="#8a93a6"/><path d="M190 394H330" stroke="#8a93a6" stroke-width="4"/>` + F.map((f, i) => (i < 4 ? `<path d="M206 ${80 + i * 56}H314" stroke="#6b7590" stroke-width="3"/>` : '') + `<path d="M320 ${Y(i)}H372" stroke="#8a93a6" stroke-width="6"/><text x="380" y="${Y(i) + 4}" font-size="12.5" fill="#dfe6f5">${f[0]}</text>`).join('')
            + `<rect x="60" y="300" width="90" height="70" rx="6" fill="#5a3a30" stroke="#8a93a6"/><path d="M150 330H175V300H200" stroke="#8a93a6" stroke-width="8" fill="none"/><path d="M80 370q10 -24 20 0q10 -24 20 0" fill="#ff9a3a"/><text x="105" y="292" font-size="12" fill="#aeb8d0" text-anchor="middle">Röhrenofen</text><text x="105" y="390" font-size="12" fill="#aeb8d0" text-anchor="middle">Erdöl, etwa 400 °C</text>`
            + `<text x="260" y="22" font-size="12" fill="#aeb8d0" text-anchor="middle">kühl</text><text x="260" y="340" font-size="12" fill="#b34700" font-weight="700" text-anchor="middle">heiß</text>`;
          s.append(M); F.forEach((f, i) => { const h = sv('rect', { x: 196, y: Y(i) - 14, width: 250, height: 50, fill: 'transparent' }); s.append(h); tap(h, () => { M.setAttribute('y', Y(i) - 14); M.setAttribute('opacity', 1); ctx.cap(`${f[0]}: siedet ${f[1]}. Verwendung: ${f[2]}.`); }, f[0]); });
          return s;
        },
        ui: Task.match({ pairs: [['ganz oben, kühl', 'Gas aus kurzen Molekülen'], ['Mitte oben', 'Benzin'], ['Mitte unten', 'Diesel und Heizöl'], ['ganz unten, heiß', 'Rückstand aus sehr langen Molekülen']],
          ok: 'Je länger die Moleküle, desto höher die Siedetemperatur: Lange Ketten bleiben unten, kurze steigen bis nach oben. Die Fraktionen sind wieder Gemische, nur mit engerem Siedebereich.' })
      },
      {
        id: 'kwh', pts: 2, erst: { max: 1 },
        q: 'Ab welcher Zahl von C-Atomen ist ein unverzweigtes Alkan bei 20 °C flüssig?',
        how: 'Verlängere die Kette.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Siedetemperaturen der Alkane mit 1 bis 8 C-Atomen'), D = [-162, -89, -42, -1, 36, 69, 98, 126], X = n => 50 + n * 42, Y = t => 120 - t * 0.55, G = sv('g', {});
          s.append(sv('path', { d: 'M60 20V215H400', stroke: '#9fb0d8', fill: 'none' })); tx(s, 64, 16, 'Siedetemperatur in °C', 'dim sm', 'start'); [-150, -100, -50, 0, 50, 100].forEach(t => { tx(s, 54, Y(t) + 4, MI(t), 'dim sm', 'end'); s.append(sv('path', { d: `M60 ${Y(t)}H400`, stroke: '#2a3560', 'stroke-width': 0.6 })); });
          s.append(sv('line', { x1: 60, y1: Y(20), x2: 400, y2: Y(20), stroke: '#ffc52e', 'stroke-dasharray': '5 4' })); tx(s, 398, Y(20) - 6, '20 °C', 'y sm', 'end'); s.append(G);
          const set = k => { G.innerHTML = ''; for (let n = 1; n <= k; n++) G.append(sv('circle', { cx: X(n), cy: Y(D[n - 1]), r: 6, fill: '#7fb0ff' })); for (let n = 1; n <= 8; n++) tx(G, X(n), 233, n, n <= k ? 'sm' : 'dim sm'); ctx.cap(`${k} C-Atome: siedet bei ${MI(D[k - 1])} °C`); };
          slider(ctx, { label: 'C-Atome', min: 1, max: 8, step: 1, value: 1, on: set }); set(1); return s;
        },
        ui: Task.num({ sym: 'C-Atome', v: 5, tol: 0, nopm: true, diag: v => v === 4 ? 'Butan siedet bei −1 °C. Bei 20 °C ist es also gasförmig.' : v === 6 ? 'Schon eines weniger reicht.' : null,
          ok: 'Pentan siedet bei 36 °C, ist also bei 20 °C flüssig. Längere Ketten haben mehr Berührungsfläche, die Van-der-Waals-Kräfte werden stärker.' })
      },
      {
        id: 'kwc', pts: 2, erst: 1,
        q: 'Aus Erdöl fällt mehr schweres Heizöl an, als man braucht, aber zu wenig Benzin. Beim Cracken werden lange Moleküle bei hoher Temperatur gespalten. Was entsteht?',
        how: 'Crack eine lange Kette.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Kohlenstoffkette mit 16 C-Atomen wird in zwei Teile gespalten'), G = sv('g', {}); s.append(G); let c = false;
          const draw = () => { G.innerHTML = ''; const P = Array.from({ length: 16 }, (_, i) => [30 + i * 24 + (c && i >= 8 ? 20 : 0), 90 + (i % 2 ? -12 : 0)]);
            for (let i = 0; i < 15; i++) if (!(c && i === 7)) G.append(sv('line', { x1: P[i][0], y1: P[i][1], x2: P[i + 1][0], y2: P[i + 1][1], stroke: '#d4dcf0', 'stroke-width': 2 }));
            if (c) G.append(sv('line', { x1: P[8][0] + 3, y1: P[8][1] + 4, x2: P[9][0] + 3, y2: P[9][1] + 4, stroke: '#d4dcf0', 'stroke-width': 2 }));
            P.forEach(([x, y]) => G.append(sv('circle', { cx: x, cy: y, r: 6, fill: '#5a5e68' })));
            tx(G, 210, 160, c ? 'C₈H₁₈ (Alkan) + C₈H₁₆ (Alken mit einer Doppelbindung)' : 'C₁₆H₃₄', 'sm'); };
          sbtn(ctx, 'Cracken', b => { c = !c; b.textContent = c ? 'Von vorn' : 'Cracken'; draw(); ctx.cap(c ? 'Zähle in beiden Stücken die C- und H-Atome.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Kürzere Alkane und Alkene', ok: 1 }, { t: 'Nur Wasserstoff und Kohlenstoff', fb: 'Die Kette zerbricht in größere Stücke, nicht in Atome.' }, { t: 'Ein noch längeres Alkan', fb: 'Beim Cracken werden Ketten gespalten.' }],
          ok: `${Z('C₁₆H₃₄ → C₈H₁₈ + C₈H₁₆')}. Die kurzen Alkane sind Benzin, die Alkene sind Ausgangsstoffe für Kunststoffe.` })
      },
      {
        id: 'kw3', pts: 2, erst: { max: 1 },
        q: 'Die Erdoberfläche strahlt Wärme als Infrarotstrahlung ab. CO₂-Moleküle nehmen diese Strahlung auf und geben sie in alle Richtungen wieder ab. Was folgt aus mehr CO₂ in der Atmosphäre?',
        how: 'Verändere den CO₂-Gehalt.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Erdoberfläche, Atmosphäre und Wärmestrahlung bei verschiedenem CO₂-Gehalt'), G = sv('g', {}); s.append(sv('rect', { x: 0, y: 180, width: 420, height: 40, fill: '#3a6a3a' }), sv('rect', { x: 0, y: 40, width: 420, height: 60, fill: '#7fb0ff', opacity: 0.12 })); tx(s, 404, 56, 'Atmosphäre', 'dim sm', 'end'); s.append(G);
          const set = c => { G.innerHTML = ''; const k = (c - 200) / 600, r = RND(c);
            for (let i = 0; i < 8; i++) { const x = 40 + i * 48, back = r() < 0.15 + k * 0.6; G.append(sv('path', { d: back ? `M${x} 178L${x + 10} 80L${x + 20} 176` : `M${x} 178L${x + 14} 12`, stroke: '#ff8a80', 'stroke-width': 2, fill: 'none', 'stroke-dasharray': '5 3' })); }
            for (let i = 0; i < Math.round(c / 40); i++) G.append(sv('circle', { cx: 20 + r() * 380, cy: 46 + r() * 50, r: 3, fill: '#d4dcf0' }));
            tx(G, 60, 206, `CO₂: ${c} ppm`, 'y sm'); tx(G, 300, 206, `Modell: mittlere Temperatur ${(14 + 3 * Math.log2(c / 280)).toFixed(1).replace('.', ',')} °C`, 'sm'); };
          slider(ctx, { label: 'CO₂-Gehalt', min: 280, max: 560, step: 140, value: 280, fmt: v => v + ' ppm', on: set }); set(280); ctx.cap('Grau: CO₂-Moleküle. Rot gestrichelt: Wärmestrahlung.'); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Mehr Wärmestrahlung kommt zurück, die Temperatur steigt.', ok: 1 }, { t: 'Das CO₂ hält mehr Sonnenlicht ab, und die Temperatur sinkt.', fb: 'Sichtbares Sonnenlicht geht fast ungehindert durch.' }, { t: 'Nichts, CO₂ ist durchsichtig.', fb: 'Für sichtbares Licht ja, für Infrarot nicht.' }],
          ok: 'Vor der Industrialisierung lag der CO₂-Gehalt bei etwa 280 ppm, heute über 420 ppm. Die Verbrennung fossiler Rohstoffe setzt Kohlenstoff frei, der Jahrmillionen gebunden war.' })
      },
      {
        id: 'kw4', pts: 2, erst: 1,
        q: 'An sonnigen, windigen Tagen gibt es mehr Ökostrom, als gebraucht wird. Beim Power-to-Gas-Verfahren zerlegt man damit Wasser. Der Wasserstoff reagiert mit CO₂ zu Methan. Wozu dient das?',
        how: 'Schicke Überschussstrom durch die Anlage.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Power-to-Gas: Strom, Elektrolyse, Methanisierung, Gasnetz'), B = [[20, 'Ökostrom'], [120, 'Elektrolyse'], [220, 'Methanisierung'], [320, 'Gasnetz']], P = [];
          B.forEach(([x, n], i) => { s.append(sv('rect', { x: x - 4, y: 70, width: 84, height: 50, rx: 8, fill: '#1c2850', stroke: '#7fb0ff' })); tx(s, x + 38, 100, n, 'sm').style.fontSize = '10.5px'; if (i) { const a = sv('path', { d: `M${x - 19} 95H${x - 8}M${x - 12} 90l5 5l-5 5`, stroke: '#9fb0d8', 'stroke-width': 2, fill: 'none' }); s.append(a); } });
          tx(s, 162, 150, '2 H₂O → 2 H₂ + O₂', 'dim sm'); tx(s, 262, 54, '+ CO₂', 'dim sm'); tx(s, 262, 170, '4 H₂ + CO₂ → CH₄ + 2 H₂O', 'dim sm');
          const lab = [tx(s, 113, 64, '', 'y sm'), tx(s, 213, 64, '', 'y sm'), tx(s, 313, 64, '', 'y sm')]; let on = false, t = 0;
          ctx.add({ tick(dt) { if (!on) return; t += dt; const k = Math.floor(t * 1.2) % 4; lab.forEach((l, i) => l.textContent = i < k ? ['Strom', 'H₂', 'CH₄'][i] : ''); } });
          sbtn(ctx, 'Überschussstrom', b => { on = !on; b.textContent = on ? 'Anlage aus' : 'Überschussstrom'; if (!on) lab.forEach(l => l.textContent = ''); ctx.cap(on ? 'Verfolge die Energie vom Strom bis zum Methan.' : ''); }); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Überschüssiger Strom wird als chemische Energie gespeichert.', ok: 1 }, { t: 'Am Ende entsteht mehr Energie, als man vorher hineingesteckt hat.', fb: 'Bei jeder Umwandlung geht ein Teil als Wärme verloren.' }, { t: 'Es entfernt CO₂ dauerhaft aus der Luft.', fb: 'Beim Verbrennen des Methans wird das CO₂ wieder frei.' }],
          ok: 'Methan lässt sich im vorhandenen Erdgasnetz speichern und verteilen. Der Preis: Ein großer Teil der Energie geht bei Elektrolyse und Methanisierung als Wärme verloren.' })
      },
    ]
  },
  {
    block: 4, title: 'Reaktionsenthalpie', sub: 'C12 5',
    steps: [
      /*@ein*/
      {
        id: 'en0e1', pts: 1, ein: 1, erst: 2,
        q: 'Ein Kältepack für Sportverletzungen enthält ein Salz und einen Beutel Wasser. Knickt man den Beutel, wird der Pack eiskalt. Woher kommt die Kälte?',
        how: 'Knicke zum Vergleich auch einen Pack ohne Salz.',
        scene: ctx => VERGL(ctx, 'Zwei Kältepacks mit Thermometer: links nur Wasserbeutel, rechts Salz und Wasserbeutel', 130, 310, 'Temperatur', [['nur Wasser', 'Pack ohne Salz knicken', '20 °C → 20 °C'], ['Salz und Wasser', 'Pack mit Salz knicken', '20 °C → 2 °C']], (i, f) => { const x = 20 + i * 250, T = 20 - (i ? 18 * f : 0), r = RND(8); let g = `<rect x="${x}" y="324" width="150" height="68" rx="16" fill="#cfe3ff" opacity=".5" stroke="#d6e6ff"/>` + (f ? `<rect x="${x + 8}" y="352" width="134" height="34" rx="12" fill="#7fb0ff" opacity=".55"/>` : `<rect x="${x + 36}" y="340" width="78" height="36" rx="10" fill="#5a8ad8" opacity=".8"/>`);
            if (i) for (let k = 0; k < 34 * (1 - f); k++) g += `<rect x="${(x + 10 + r() * 126).toFixed(1)}" y="${(376 + r() * 10).toFixed(1)}" width="4" height="4" fill="#fff"/>`;
            return g + XTHERMO(x + 186, 150, 392, 0, 40, T) + `<text x="${x + 78}" y="300" font-size="20" font-weight="700" fill="#ffc52e" text-anchor="middle">${Math.round(T)} °C</text><text x="${x + 100}" y="426" font-size="14" fill="#dfe6f5" text-anchor="middle">${i ? 'Salz und Wasserbeutel' : 'nur Wasserbeutel'}</text>`; }),
        ui: Task.mc({ opts: [{ t: 'Beim Lösen nimmt das System Wärme aus der Umgebung auf.', ok: 1 }, { t: 'Das Wasser im Beutel war vorher schon eiskalt.', fb: 'Es hatte Raumtemperatur, wie das Thermometer zeigt.' }, { t: 'Der Beutel enthält Eis.', fb: 'Er enthält Wasser bei Raumtemperatur.' }],
          ok: 'Vorgänge, die Wärme aufnehmen, heißen endotherm. Ein Taschenwärmer macht es umgekehrt: Er gibt Wärme ab, er ist exotherm.' })
      },
      /*@/ein*/
      {
        id: 'en1', pts: 2, erst: 1,
        q: 'Magnesium reagiert mit Salzsäure, dabei entsteht Wasserstoff. In einem Kolben mit beweglichem Stempel (gleicher Druck) schiebt das Gas den Stempel hinaus. Woher stammt die Energie dafür?',
        how: 'Starte die Reaktion in beiden Gefäßen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Links ein starres Gefäß mit Manometer, rechts ein Zylinder mit beweglichem Stempel'), G = sv('g', {}); s.append(G); let k = 0, on = false;
          const draw = () => { G.innerHTML = '';
            G.append(sv('rect', { x: 50, y: 70, width: 110, height: 110, rx: 6, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 3 }), sv('rect', { x: 54, y: 150, width: 102, height: 26, fill: '#7fb0ff', opacity: 0.35 }), sv('circle', { cx: 105, cy: 48, r: 20, fill: '#1c2850', stroke: '#d4dcf0', 'stroke-width': 2 }), sv('path', { d: 'M105 68V70', stroke: '#d4dcf0', 'stroke-width': 3 }));
            const w = -2.4 + k * 1.6; G.append(sv('path', { d: `M105 48L${105 + 15 * Math.cos(w)} ${48 + 15 * Math.sin(w)}`, stroke: '#ff8a80', 'stroke-width': 2 })); tx(G, 105, 204, 'Volumen gleich', 'sm');
            const yp = 70 - k * 40; G.append(sv('path', { d: 'M260 20V180H370V20', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 3 }), sv('rect', { x: 263, y: yp, width: 104, height: 12, fill: '#8a93a6' }), sv('rect', { x: 309, y: yp - 40, width: 12, height: 40, fill: '#8a93a6' }), sv('rect', { x: 264, y: 150, width: 102, height: 26, fill: '#7fb0ff', opacity: 0.35 })); tx(G, 315, 204, 'Druck gleich', 'sm');
            if (k > 0) [80, 290].forEach(x => { for (let i = 0; i < 6; i++) G.append(sv('circle', { cx: x + i * 9, cy: 120 + (i % 2) * 14, r: 3, fill: '#eef2fb' })); }); };
          ctx.add({ tick(dt) { if (on && k < 1) { k = Math.min(1, k + dt / 2); draw(); } } });
          sbtn(ctx, 'Magnesium zugeben', b => { on = !on; if (!on) k = 0; b.textContent = on ? 'Von vorn' : 'Magnesium zugeben'; draw(); ctx.cap(on ? 'Links steigt der Druck. Rechts schiebt das Gas den Stempel gegen den Luftdruck hinaus.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Aus der Reaktion, es wird deshalb weniger Wärme frei.', ok: 1 }, { t: 'Aus der Luft der Umgebung, die den Stempel nach außen zieht', fb: 'Die Luft wird weggeschoben, sie liefert keine Energie.' }, { t: 'Das Verschieben kostet keine Energie.', fb: 'Der Stempel wird gegen den Luftdruck bewegt. Das ist Volumenarbeit.' }],
          ok: `Bei gleichem Volumen misst man die Reaktionsenergie ΔU, bei gleichem Druck die Reaktionsenthalpie ΔH. Es gilt ${Z('ΔH = ΔU + p · ΔV')}. Die meisten Reaktionen laufen bei Luftdruck, darum rechnet man mit ΔH.` })
      },
      {
        id: 'en2', pts: 2, erst: 1,
        q: 'Eine Ethanolflamme erwärmt in einem Kalorimeter 100 g Wasser um 20 K. Um 1 g Wasser um 1 K zu erwärmen, braucht man 4,19 J. Wie viel Wärme hat das Wasser aufgenommen?',
        how: 'Zünde den Brenner an.',
        scene: ctx => {
          const s = XBILD(ctx, 'Kalorimeter: Dose mit Wasser und Thermometer über einem Spiritusbrenner, umgeben von einem Windschutz', 60, 380), G = xg(s, ''); let T = 20, an = false;
          xg(s, XSTATIV(110) + XMUFFE(110, 150, 220) + `<path d="M170 150v-4h40v4" stroke="#8a93a6" stroke-width="3" fill="none"/>`);
          const draw = () => { G.innerHTML = `<rect x="200" y="150" width="120" height="110" rx="6" fill="#9aa3b5" stroke="#6b7590"/><rect x="204" y="180" width="112" height="76" fill="#7fb0ff" opacity=".45"/><path d="M160 130V384M360 130V384" stroke="#7a82a0" stroke-width="4" opacity=".7"/>`
            + XTHERMO(260, 70, 240, 0, 60, T) + `<rect x="232" y="352" width="56" height="32" rx="6" fill="#c8ccd6" stroke="#6b7590"/><rect x="256" y="340" width="8" height="14" fill="#5b6788"/>`
            + (an ? `<path d="M260 340c-12 -20 -6 -44 0 -70c6 26 12 50 0 70z" fill="#6f8fff" opacity=".7"/><path d="M260 340c-5 -10 -3 -22 0 -34c3 12 5 24 0 34z" fill="#ffc52e" opacity=".8"/>` : '')
            + XL(400, 120, 'Thermometer', 266, 110) + XL(400, 200, 'Dose', 318, 210, '100 g Wasser') + XL(390, 330, 'Spiritusbrenner', 290, 368, 'mit Ethanol') + XL(40, 260, 'Windschutz', 160, 280, '', 1)
            + `<text x="80" y="110" font-size="22" fill="#ffc52e" text-anchor="middle">${T.toFixed(0)} °C</text>`; };
          ctx.add({ tick(dt) { if (an && T < 40) { T = Math.min(40, T + dt * 5); if (T >= 40) { an = false; ctx.cap('Von 20 °C auf 40 °C: ΔT = 20 K. Dann wurde gelöscht.'); } draw(); } } });
          sbtn(ctx, 'Brenner anzünden', b => { if (T >= 40) { T = 20; an = false; b.textContent = 'Brenner anzünden'; draw(); ctx.cap(''); return; } an = !an; b.textContent = an ? 'Löschen' : 'Brenner anzünden'; draw(); ctx.later(() => { if (T >= 40) b.textContent = 'Von vorn'; }, 4200); }); draw(); return s;
        },
        ui: Task.num({ sym: '<i>Q</i>', post: 'kJ', v: 8.38, tol: 0.05, nopm: true, diag: v => Math.abs(v - 8380) < 10 ? 'Gefragt ist der Wert in Kilojoule.' : Math.abs(v - 0.419) < 0.01 || Math.abs(v - 4.19) < 0.01 ? 'Rechne mit Masse und Temperaturänderung.' : null,
          ok: `${Z('Q = c · m · ΔT = 4,19 J/(g · K) · 100 g · 20 K = 8380 J ≈ 8,4 kJ')}. Teilt man durch die verbrannte Stoffmenge Ethanol, erhält man die molare Verbrennungswärme.` })
      },
      {
        id: 'enk', pts: 2, erst: 3,
        q: 'Im Kalorimeter nahm das Wasser 8,4 kJ auf. Dabei verbrannten 0,35 g Ethanol. Wie viel Wärme liefert 1 g Ethanol?',
        how: 'Wiege den Brenner vorher und nachher.',
        scene: ctx => {
          const s = XBILD(ctx, 'Spiritusbrenner auf einer Waage', 150, 290), G = xg(s, ''); let st = 0;
          const draw = () => { G.innerHTML = XWAAGE(200, 0, st === 2 ? '52,05' : st === 1 ? '– –,– –' : '52,40') + `<path d="M170 366V330h60v36z" fill="#cfe3ff" opacity=".4" stroke="#d6e6ff"/><rect x="194" y="316" width="12" height="16" fill="#8a93a6"/>` + (st === 1 ? `<path d="${flamePath(200, 316, 14, 46)}" fill="#6f8fff" opacity=".7"/>` : '') + XL(330, 280, 'Spiritusbrenner', 228, 340, 'mit Ethanol') + XL(330, 380, 'Waage', 260, 380, ''); };
          sbtn(ctx, 'Vorher wiegen', () => { st = 0; draw(); ctx.cap('Vorher: 52,40 g'); }); sbtn(ctx, 'Brennen lassen', () => { st = 1; draw(); ctx.cap('Der Brenner erwärmt das Kalorimeter. Gewogen wird erst danach.'); }); sbtn(ctx, 'Nachher wiegen', () => { st = 2; draw(); ctx.cap('Nachher: 52,05 g'); }); draw(); return s;
        },
        ui: Task.num({ sym: '<i>Q</i>', post: 'kJ/g', v: 24, tol: 0.5, nopm: true, diag: v => Math.abs(v - 0.042) < 0.005 ? 'Wärme durch Masse, nicht Masse durch Wärme.' : Math.abs(v - 8.4) < 0.1 ? 'Teile noch durch die verbrannte Masse.' : null,
          ok: `${Z(`${FR('8,4 kJ', '0,35 g')} = 24 kJ/g`)}. Ein Teil der Wärme geht an die Luft und an das Gefäß verloren, darum liegt der Messwert unter dem Tabellenwert von etwa 30 kJ/g.` })
      },
      {
        id: 'enm', pts: 2, erst: { max: 1 },
        q: 'Ethanol C₂H₅OH hat die molare Masse 46 g/mol. Wie viel Wärme wird bei der Verbrennung von 1 mol Ethanol frei, wenn 1 g nach der Messung 24 kJ liefert?',
        how: 'Fülle 1 mol Ethanol ab.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Gramm für Gramm wird Ethanol abgewogen'), G = sv('g', {}); s.append(G);
          const set = m => { G.innerHTML = ''; G.append(sv('rect', { x: 40, y: 70, width: 340, height: 30, fill: '#2a3560' }), sv('rect', { x: 40, y: 70, width: 340 * m / 46, height: 30, fill: '#7fb0ff' })); tx(G, 210, 56, `${m} g Ethanol`, 'sm'); tx(G, 380, 124, '46 g = 1 mol', 'dim sm', 'end'); ctx.cap(m < 46 ? `${m} g liefern ${m * 24} kJ.` : 'Rechne selbst.'); };
          slider(ctx, { label: 'Masse', min: 1, max: 46, step: 5, value: 1, fmt: v => v + ' g', on: set }); set(1); return s;
        },
        ui: Task.num({ sym: '|Δ<i>H</i>|', post: 'kJ/mol', v: 1104, tol: 5, nopm: true, diag: v => Math.abs(v - 1.92) < 0.1 ? 'Malnehmen, nicht teilen: 46 g mal 24 kJ/g.' : null,
          ok: `${Z('24 kJ/g · 46 g/mol = 1104 kJ/mol')}, also ΔH ≈ −1100 kJ/mol; negativ, weil die Verbrennung Wärme abgibt. Der Tabellenwert ist −1367 kJ/mol: Rund ein Fünftel der Wärme ging bei der einfachen Messung verloren.` })
      },
      {
        id: 'en3', pts: 2, erst: 1,
        q: 'Gibt ein System bei konstantem Druck Wärme ab, ist ΔH negativ: Die Reaktion ist exotherm. Nimmt es Wärme auf, ist ΔH positiv: endotherm. Ordne zu.',
        how: 'Wechsle zwischen den beiden Diagrammen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Energiediagramm mit Edukten und Produkten'), G = sv('g', {}); s.append(G); let ex = true;
          const draw = () => { G.innerHTML = ''; G.append(sv('path', { d: 'M50 200V20', stroke: '#9fb0d8', 'stroke-width': 1.4 })); tx(G, 44, 16, 'H', 'dim sm');
            const yE = ex ? 70 : 150, yP = ex ? 150 : 70; G.append(sv('line', { x1: 80, y1: yE, x2: 180, y2: yE, stroke: '#d4dcf0', 'stroke-width': 3 }), sv('line', { x1: 260, y1: yP, x2: 360, y2: yP, stroke: '#d4dcf0', 'stroke-width': 3 }));
            tx(G, 130, yE - 10, 'Edukte', 'sm'); tx(G, 310, yP - 10, 'Produkte', 'sm');
            G.append(sv('path', { d: `M220 ${yE}V${yP + (ex ? -8 : 8)}M214 ${yP + (ex ? -14 : 14)}L220 ${yP}L226 ${yP + (ex ? -14 : 14)}`, stroke: ex ? '#ff8a80' : '#7fb0ff', 'stroke-width': 2.4, fill: 'none' }));
            tx(G, 232, 114, ex ? 'ΔH < 0' : 'ΔH > 0', ex ? 'r sm' : 'b sm', 'start'); tx(G, 210, 210, ex ? 'exotherm: Wärme wird abgegeben' : 'endotherm: Wärme wird aufgenommen', 'y sm'); };
          sbtn(ctx, 'endotherm', b => { ex = !ex; b.textContent = ex ? 'endotherm' : 'exotherm'; draw(); }); draw(); return s;
        },
        ui: Task.classify({ cats: ['exotherm, ΔH < 0', 'endotherm, ΔH > 0'],
          items: [{ t: 'Erdgas verbrennt in der Heizung.', a: 0 }, { t: 'Kalk zerfällt nur unter ständigem starkem Erhitzen zu Branntkalk.', a: 1 }, { t: 'Wasserstoff und Sauerstoff reagieren mit einem Knall.', a: 0 }, { t: 'Ein Kühlpack wird kalt, während sich ein Salz darin löst.', a: 1 }],
          ok: 'Bei exothermen Vorgängen liegen die Produkte energetisch tiefer als die Edukte, bei endothermen höher. ΔH gibt man in kJ/mol an.' })
      },
      {
        id: 'en4', pts: 2, erst: 2,
        q: 'Kohlenstoff verbrennt direkt zu CO₂ (ΔH = −393,5 kJ/mol) oder auf einem Umweg: erst zu CO (ΔH = −110,5 kJ/mol), dann zu CO₂. Wie groß ist ΔH für CO + ½ O₂ → CO₂?' + HW('Satz von Hess: Die Reaktionsenthalpie hängt nur vom Anfangs- und Endzustand ab, nicht vom Weg.'),
        how: 'Vergleiche beide Wege.',
        scene: ctx => {
          const s = board(ctx, 420, 250, 'Energiediagramm: C + O₂, CO + ½ O₂ und CO₂'), Y = h => 30 + (-h) / 393.5 * 180, G = sv('g', {}); s.append(G);
          [[0, 'C + O₂', 60, 300], [-110.5, 'CO + ½ O₂', 220, 140], [-393.5, 'CO₂', 60, 300]].forEach(([h, n, x, w]) => { s.append(sv('line', { x1: x, y1: Y(h), x2: x + w, y2: Y(h), stroke: '#d4dcf0', 'stroke-width': 3 })); tx(s, x + 70, h ? Y(h) + 20 : Y(h) - 8, n, 'sm'); });
          const ar = (x, h1, h2, col, t) => { G.append(sv('path', { d: `M${x} ${Y(h1) + 2}V${Y(h2) - 8}M${x - 6} ${Y(h2) - 14}L${x} ${Y(h2) - 2}L${x + 6} ${Y(h2) - 14}`, stroke: col, 'stroke-width': 2.4, fill: 'none' })); tx(G, x + 8, (Y(h1) + Y(h2)) / 2, t, 'sm', 'start'); };
          sbtn(ctx, 'direkter Weg', () => { G.innerHTML = ''; ar(90, 0, -393.5, '#ff8a80', '−393,5'); ctx.cap('Direkt: ΔH = −393,5 kJ/mol.'); });
          sbtn(ctx, 'Umweg', () => { G.innerHTML = ''; ar(90, 0, -393.5, '#ff8a80', '−393,5'); ar(250, 0, -110.5, '#7fb0ff', '−110,5'); ar(330, -110.5, -393.5, '#ffc52e', '?'); ctx.cap('Beide Wege führen vom selben Anfang zum selben Ende.'); });
          return s;
        },
        ui: Task.num({ sym: 'Δ<i>H</i>', post: 'kJ/mol', v: -283, tol: 0.6, diag: v => Math.abs(v - 283) < 1 ? 'Auch dieser Schritt gibt Energie ab: Das Vorzeichen ist negativ.' : Math.abs(v + 504) < 1 ? 'Die −110,5 sind schon ein Teil der −393,5: abziehen, nicht addieren.' : null,
          ok: `${Z('ΔH = −393,5 kJ/mol − (−110,5 kJ/mol) = −283,0 kJ/mol')}. So lassen sich Enthalpien von Reaktionen berechnen, die man schlecht direkt messen kann.` })
      },
      {
        id: 'en5', pts: 2, erst: 4,
        q: 'Die Standardbildungsenthalpie ist die Enthalpie für die Bildung von 1 mol eines Stoffes aus den Elementen. Mit ihr berechnet man ΔH einer Reaktion: Summe der Produkte minus Summe der Edukte, jeweils mal Koeffizient. Elemente haben den Wert 0. Berechne ΔH für CH₄ + 2 O₂ → CO₂ + 2 H₂O(l).',
        how: 'Tippe die Stoffe der Gleichung an.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Reaktionsgleichung der Methanverbrennung mit Standardbildungsenthalpien'), F = [['CH₄', 1, -75, 0], ['2 O₂', 2, 0, 0], ['CO₂', 1, -394, 1], ['2 H₂O(l)', 2, -286, 1]], used = new Set();
          tx(s, 210, 24, 'Bildungsenthalpien in kJ/mol', 'dim sm'); const sum = tx(s, 210, 176, 'ΔH = ?', 'y');
          const xs = [60, 150, 270, 360]; tx(s, 105, 80, '+', 'sm'); tx(s, 210, 80, '→', 'sm'); tx(s, 315, 80, '+', 'sm');
          F.forEach(([f, k, h, p], i) => { const t = tx(s, xs[i], 80, f, 'sm'); tx(s, xs[i], 110, MI(h), 'dim sm'); const r = sv('rect', { x: xs[i] - 40, y: 60, width: 80, height: 60, fill: 'transparent' }); s.append(r);
            tap(r, () => { used.has(i) ? used.delete(i) : used.add(i); t.setAttribute('class', 't sm' + (used.has(i) ? ' y' : '')); const P = [...used].filter(j => F[j][3]), E = [...used].filter(j => !F[j][3]);
              const v = P.reduce((a, j) => a + F[j][1] * F[j][2], 0) - E.reduce((a, j) => a + F[j][1] * F[j][2], 0);
              sum.textContent = used.size === 4 ? `ΔH = ${MI(v)} kJ/mol` : `bisher: ${MI(v)} kJ/mol`; ctx.cap(F[i][1] > 1 ? `${f}: Der Koeffizient 2 verdoppelt den Wert.` : ''); }, f); });
          return s;
        },
        ui: Task.num({ sym: 'Δ<i>H</i>', post: 'kJ/mol', v: -891, tol: 1, diag: v => Math.abs(v + 605) < 2 ? 'Beim Wasser fehlt der Koeffizient 2.' : Math.abs(v + 1041) < 2 ? 'Die Edukte werden abgezogen: minus (−75) ergibt plus 75.' : null,
          ok: `${Z('ΔH = (−394 + 2 · (−286)) − (−75) = −891 kJ/mol')}. Methan ist ein ergiebiger Brennstoff.` })
      },
      {
        id: 'en6', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Bei der Verbrennung von Methan werden Bindungen gespalten und neue gebildet. Spalten kostet Energie, Bilden setzt Energie frei. Warum wird insgesamt so viel Energie frei?',
        how: 'Spalte die Bindungen und bilde die neuen.',
        scene: ctx => {
          const s = board(ctx, 420, 262, 'Energiebilanz: Spalten der Bindungen in Methan und Sauerstoff, Bilden der Bindungen in CO₂ und Wasser'), G = sv('g', {}); s.append(G); let st = 0;
          const Y = e => 196 - e / 3500 * 150;
          const draw = () => { G.innerHTML = ''; G.append(sv('path', { d: 'M40 240V20', stroke: '#9fb0d8', 'stroke-width': 1.4 })); tx(G, 34, 16, 'E', 'dim sm');
            const L = (x, e, t, u) => { G.append(sv('line', { x1: x, y1: Y(e), x2: x + 100, y2: Y(e), stroke: '#d4dcf0', 'stroke-width': 3 })); tx(G, x + 50, u ? Y(e) + 18 : Y(e) - 8, t, 'sm'); };
            L(60, 0, 'CH₄ + 2 O₂'); if (st >= 1) { L(160, 2648, 'einzelne Atome'); G.append(sv('path', { d: `M140 ${Y(0) - 4}L180 ${Y(2648) + 6}`, stroke: '#7fb0ff', 'stroke-width': 2.4 })); spitze(G, 182, Y(2648) + 2, Math.atan2(Y(2648) - Y(0), 40), '#7fb0ff'); tx(G, 120, Y(1400), '+2648 kJ', 'b sm', 'end'); }
            if (st >= 2) { L(280, -802, 'CO₂ + 2 H₂O(g)', 1); G.append(sv('path', { d: `M260 ${Y(2648) + 4}L298 ${Y(-802) - 6}`, stroke: '#ff8a80', 'stroke-width': 2.4 })); spitze(G, 300, Y(-802) - 2, Math.atan2(Y(-802) - Y(2648), 40), '#ff8a80'); tx(G, 300, Y(1000), '−3450 kJ', 'r sm', 'start');
              G.append(sv('path', { d: `M396 ${Y(0)}V${Y(-802) - 8}`, stroke: '#ffc52e', 'stroke-width': 2, 'stroke-dasharray': '4 3' }), sv('path', { d: `M160 ${Y(0)}H396`, stroke: '#9fb0d8', 'stroke-dasharray': '2 4' })); spitze(G, 396, Y(-802) - 1, Math.PI / 2, '#ffc52e'); tx(G, 390, Y(-400), 'ΔH', 'y sm', 'end'); tx(G, 140, 244, 'ΔH ≈ −802 kJ/mol', 'y sm'); } };
          sbtn(ctx, 'Bindungen spalten', b => { st = (st + 1) % 3; b.textContent = ['Bindungen spalten', 'Neue Bindungen bilden', 'Von vorn'][st]; draw();
            ctx.cap(['', 'Vier C–H- und zwei O=O-Bindungen spalten kostet 2648 kJ.', 'Zwei C=O- und vier O–H-Bindungen bilden setzt 3450 kJ frei. Kondensiert das Wasser noch, kommen 2 · 44 kJ hinzu: −890 kJ/mol, fast genau wie mit den Bildungsenthalpien (−891 kJ/mol).'][st]); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die neuen Bindungen sind stärker, ihr Bilden liefert mehr Energie.', ok: 1 }, { t: 'Schon beim Spalten der alten Bindungen wird die meiste Energie frei.', fb: 'Spalten kostet immer Energie.' }, { t: 'Die Flamme liefert die Energie.', fb: 'Die Flamme ist die Folge der frei werdenden Energie, nicht ihre Quelle.' }],
          ok: 'CO₂ und H₂O sind energiearme Stoffe, Methan und Sauerstoff zusammen energiereich. Mittlere Bindungsenthalpien liefern so eine Abschätzung von ΔH.' })
      },
      {
        id: 'enx', pts: 2, erst: 2,
        q: 'Wasserstoff und Chlor reagieren: H₂ + Cl₂ → 2 HCl. Spalten kostet je mol H–H 436 kJ und Cl–Cl 242 kJ. Bilden setzt je mol H–Cl 431 kJ frei. Berechne ΔH.',
        how: 'Spalte und bilde die Bindungen.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Energietreppe: Bindungen spalten und bilden'), Y = e => 170 - e * 0.2, G = sv('g', {}); s.append(G); let st = 0;
          const draw = () => { G.innerHTML = ''; G.append(sv('path', { d: 'M40 220V20', stroke: '#9fb0d8' })); tx(G, 44, 16, 'Energie', 'dim sm', 'start');
            G.append(sv('line', { x1: 60, y1: Y(0), x2: 140, y2: Y(0), stroke: '#d4dcf0', 'stroke-width': 3 })); tx(G, 100, Y(0) + 18, 'H₂ + Cl₂', 'sm');
            if (st >= 1) { G.append(sv('line', { x1: 160, y1: Y(678), x2: 260, y2: Y(678), stroke: '#d4dcf0', 'stroke-width': 3 }), sv('path', { d: `M150 ${Y(0)}V${Y(678) + 8}M144 ${Y(678) + 14}L150 ${Y(678) + 4}L156 ${Y(678) + 14}`, stroke: '#ff8a80', 'stroke-width': 2.4, fill: 'none' })); tx(G, 210, Y(678) - 8, '2 H + 2 Cl', 'sm'); tx(G, 146, (Y(0) + Y(678)) / 2, '+436 +242', 'r sm', 'end'); }
            if (st >= 2) { G.append(sv('line', { x1: 290, y1: Y(-184), x2: 380, y2: Y(-184), stroke: '#d4dcf0', 'stroke-width': 3 }), sv('path', { d: `M275 ${Y(678)}V${Y(-184) - 8}M269 ${Y(-184) - 14}L275 ${Y(-184) - 4}L281 ${Y(-184) - 14}`, stroke: '#5fd17a', 'stroke-width': 2.4, fill: 'none' })); tx(G, 335, Y(-184) + 18, '2 HCl', 'sm'); tx(G, 282, (Y(678) + Y(-184)) / 2, '−2 · 431', 'sm', 'start').style.fill = '#5fd17a'; } };
          sbtn(ctx, 'Bindungen spalten', () => { st = 1; draw(); }); sbtn(ctx, 'Bindungen bilden', () => { st = 2; draw(); }); sbtn(ctx, 'Von vorn', () => { st = 0; draw(); }); draw(); return s;
        },
        ui: Task.num({ sym: 'Δ<i>H</i>', post: 'kJ/mol', v: -184, tol: 1, diag: v => v === 184 ? 'Es wird mehr frei, als aufgewendet wurde: ΔH ist negativ.' : v === 247 ? 'Es entstehen zwei H–Cl-Bindungen.' : null,
          ok: `${Z('ΔH = 436 + 242 − 2 · 431 = −184 kJ/mol')}. Die neuen Bindungen sind zusammen stärker als die alten: Die Reaktion ist exotherm.` })
      },
      {
        id: 'enb', pts: 2, erst: { max: 1 },
        q: 'Welcher fossile Energieträger setzt pro Energieeinheit am wenigsten Kohlenstoffdioxid frei?',
        how: 'Vergleiche Energie pro Gramm und CO₂ pro Energie.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Balkendiagramm zu Energieträgern'), G = sv('g', {}); s.append(G);
          const D = [['Wasserstoff', 120, 0, '#eef2fb'], ['Methan', 50, 55, '#7fb0ff'], ['Benzin', 43, 73, '#ffc52e'], ['Kohle', 30, 95, '#8a8a8a']];
          const set = k => { G.innerHTML = ''; const m = k ? 100 : 120; D.forEach(([n, e, c, f], i) => { const v = k ? c : e, h = v / m * 150, x = 50 + i * 90; G.append(sv('rect', { x, y: 190 - h, width: 60, height: h, fill: f, opacity: 0.85 })); tx(G, x + 30, 182 - h, v, 'sm'); tx(G, x + 30, 210, n, 'sm'); });
            tx(G, 210, 20, k ? 'CO₂ in g je MJ Energie' : 'Energie in kJ je g', 'dim sm'); };
          slider(ctx, { label: 'Anzeige', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? 'CO₂ pro Energie' : 'Energie pro Gramm', on: set }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Methan (Erdgas)', ok: 1 }, { t: 'Kohle', fb: 'Kohle ist fast reiner Kohlenstoff: viel CO₂ für wenig Energie.' }, { t: 'Benzin', fb: 'Vergleiche den CO₂-Balken mit dem von Methan.' }],
          ok: 'Methan CH₄ hat viele H-Atome pro C-Atom. Ihre Verbrennung zu Wasser liefert Energie ohne CO₂. Wasserstoff verbrennt ganz ohne CO₂, muss aber erst hergestellt werden.' })
      },
    ]
  },
  {
    block: 4, title: 'Reaktionsmechanismen', sub: 'C12 5',
    steps: [
      /*@ein*/
      { id: 'rm0e1', pts: 1, ein: 1, erst: 1,
        q: 'Zwei Gläser enthalten Heptan mit etwas Brom. Eines steht im Dunkeln, eines im Licht. Nur im Licht verschwindet die braune Farbe. Was zeigt das?',
        how: 'Stelle ein Glas ins Licht.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Reagenzgläser mit braunem Gemisch, eines unter einer Lampe, eines in einer dunklen Schachtel', 120, 320), G = xg(s, ''); let k = 0, an = false;
          const draw = () => { G.innerHTML = XRGST(150, 2, 220) + XRG(150, 220, 172, 40, 0.45, '#b07030', 0.8) + XRG(370, 220, 172, 40, 0.45, XMIX('#b07030', '#e8eef8', k), 0.8 - 0.5 * k)
              + `<rect x="96" y="200" width="108" height="194" rx="6" fill="#0b1022" opacity=".85"/><text x="150" y="190" font-size="12" fill="#aeb8d0" text-anchor="middle">dunkle Schachtel</text>`
              + `<rect x="440" y="384" width="76" height="10" rx="2" fill="url(#x-sth)"/><rect x="466" y="120" width="8" height="266" rx="3" fill="url(#x-st)"/><rect x="462" y="120" width="16" height="16" rx="2" fill="#3b4256" stroke="#8a93a6"/><rect x="368" y="125" width="96" height="6" rx="2" fill="url(#x-sth)"/>` + `<path d="M340 140h60l-10 -14h-40z" fill="#8a93a6"/>` + (an ? `<path d="M340 140L320 300H420L400 140Z" fill="#fff3b0" opacity=".08"/><circle cx="370" cy="144" r="8" fill="#fff8c0"/>` : '') + `<text x="320" y="136" font-size="12" fill="#aeb8d0" text-anchor="end">Lampe</text>`
              + [150, 370].map(x => `<rect x="${x - 13}" y="208" width="26" height="18" rx="3" fill="#8a5a3a" stroke="#5a3a20"/>`).join(''); };
          ctx.add({ tick(dt) { if (an && k < 1) { k = Math.min(1, k + dt / 4); draw(); } } });
          sbtn(ctx, 'Lampe an', b => { an = !an; if (!an) k = 0; b.textContent = an ? 'Lampe aus, neu füllen' : 'Lampe an'; draw(); ctx.cap(an ? 'Im Licht wird die Lösung langsam heller.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Reaktion braucht Licht als Anstoß.', ok: 1 }, { t: 'Brom verdunstet im Licht.', fb: 'Das Glas ist verschlossen, und mit etwas Indikatorpapier lässt sich HBr nachweisen: Es ist eine Reaktion.' }, { t: 'Im Dunkeln läuft die Reaktion schneller.', fb: 'Im Dunkeln bleibt die Farbe.' }],
          ok: 'Licht spaltet Brommoleküle in Atome mit einem einzelnen Elektron. Diese reaktiven Teilchen starten eine Kette von Reaktionen.' })
      },
      /*@/ein*/
      {
        id: 'rm1', pts: 2, erst: 1,
        q: 'Licht spaltet ein Chlormolekül. Jedes Chloratom behält eines der beiden Bindungselektronen. Was kennzeichnet die entstehenden Teilchen?',
        how: 'Belichte das Molekül, vergleiche mit der anderen Spaltung.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Chlormolekül mit bindendem Elektronenpaar wird gespalten'), G = sv('g', {}); s.append(G); let st = 0;
          const draw = () => { G.innerHTML = ''; const d = st ? 70 : 26; [210 - d, 210 + d].forEach((x, i) => { G.append(sv('circle', { cx: x, cy: 100, r: 24, fill: '#4fd494', opacity: 0.8 })); tx(G, x, 106, 'Cl', 'sm'); });
            const e = st === 0 ? [[206, 100], [214, 100]] : st === 1 ? [[210 - d + 30, 100], [210 + d - 30, 100]] : [[210 + d - 34, 100], [210 + d - 26, 100]];
            e.forEach(([x, y]) => G.append(sv('circle', { cx: x, cy: y, r: 3.5, fill: '#ffc52e' })));
            if (st === 1) { tx(G, 210 - d, 150, 'Cl·', 'y'); tx(G, 210 + d, 150, 'Cl·', 'y'); } if (st === 2) { tx(G, 210 - d, 150, 'Cl⁺', 'y'); tx(G, 210 + d, 150, 'Cl⁻', 'y'); }
            if (st === 1) G.append(sv('path', { d: 'M150 20l20 30M200 14l4 34M260 20l-20 30', stroke: '#ffe680', 'stroke-width': 2 }));
            tx(G, 210, 190, ['Cl–Cl: ein gemeinsames Elektronenpaar', 'Homolyse: symmetrische Spaltung', 'Heterolyse: ein Atom erhält beide Elektronen'][st], 'sm'); };
          sbtn(ctx, 'Belichten', b => { st = (st + 1) % 3; b.textContent = ['Belichten', 'Heterolyse zeigen', 'Von vorn'][st]; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie sind ungeladen und haben ein ungepaartes Elektron.', ok: 1 }, { t: 'Sie sind Ionen, eines positiv und eines negativ geladen.', fb: 'Ionen entstehen bei der Heterolyse, wenn ein Atom beide Elektronen erhält.' }, { t: 'Sie sind wieder Moleküle.', fb: 'Einzelne Chloratome sind keine Moleküle.' }],
          ok: 'Teilchen mit einem ungepaarten Elektron heißen Radikale, geschrieben Cl·. Die Homolyse liefert Radikale. Sie sind sehr reaktionsfreudig.' })
      },
      {
        id: 'rm2', pts: 2, erst: { n: 4, oft: 1 },
        q: 'Methan reagiert im Licht mit Chlor zu Chlormethan und Chlorwasserstoff. Bringe die Schritte in die richtige Reihenfolge.',
        how: 'Spiele die Reaktion in Teilschritten ab.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Teilschritte der Reaktion von Methan mit Chlor'), G = sv('g', {}); s.append(G); let k = -1;
          const ST = [['Start', 'Cl₂ → Cl· + Cl·', 'Licht spaltet Chlormoleküle.'], ['Kette 1', 'Cl· + CH₄ → HCl + ·CH₃', 'Das Chlorradikal entreißt dem Methan ein H-Atom.'], ['Kette 2', '·CH₃ + Cl₂ → CH₃Cl + Cl·', 'Das Methylradikal reagiert mit Cl₂; ein neues Cl· entsteht.'], ['Abbruch', 'Cl· + Cl· → Cl₂', 'Zwei Radikale treffen sich, die Kette endet.']];
          const draw = () => { G.innerHTML = ''; ST.forEach(([n, f], i) => { const on = i <= k; tx(G, 20, 34 + i * 36, n, on ? 'y sm' : 'dim sm', 'start'); tx(G, 110, 34 + i * 36, on ? f : '…', on ? 'sm' : 'dim sm', 'start'); }); if (k === 2) G.append(sv('path', { d: 'M400 106C420 90 420 60 400 52M404 60l-6 -8l10 -2', stroke: '#5fd17a', 'stroke-width': 2, fill: 'none' })); ctx.cap(k >= 0 ? ST[k][2] + (k === 2 ? ' Grün: Es startet wieder Kette 1.' : '') : ''); };
          sbtn(ctx, 'Nächster Schritt', b => { k = k >= 3 ? -1 : k + 1; b.textContent = k >= 3 ? 'Von vorn' : 'Nächster Schritt'; draw(); }); draw(); return s;
        },
        ui: Task.slots({ sym: false, html: 'Start: [[0]]<br>Kette: [[1]]<br>Kette: [[2]]<br>Abbruch: [[3]]', chips: [C('Cl₂ → 2 Cl·', 'Cl₂ → 2 Cl·'), C('Cl· + CH₄ → HCl + ·CH₃', 'Cl· + CH₄ → HCl + ·CH₃'), C('·CH₃ + Cl₂ → CH₃Cl + Cl·', '·CH₃ + Cl₂ → CH₃Cl + Cl·'), C('2 Cl· → Cl₂', '2 Cl· → Cl₂')],
          want: ['Cl₂ → 2 Cl·', 'Cl· + CH₄ → HCl + ·CH₃', '·CH₃ + Cl₂ → CH₃Cl + Cl·', '2 Cl· → Cl₂'],
          ok: 'Jedes Cl· aus dem zweiten Kettenschritt startet den ersten erneut. Ein H-Atom wird durch ein Cl-Atom ersetzt: radikalische Substitution.' })
      },
      {
        id: 'rmp', pts: 2, erst: { n: 4, oft: 1 },
        q: 'Lässt man Methan lange mit viel Chlor im Licht reagieren, findet man außer Chlormethan auch CH₂Cl₂, CHCl₃ und CCl₄. Wie kommt das?',
        how: 'Lass die Chlorradikale immer weiter angreifen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Methanmolekül, dessen H-Atome nacheinander durch Cl ersetzt werden'), G = sv('g', {}); s.append(G); let n = 0;
          const draw = () => { G.innerHTML = ''; const A = [[210, 100, 'C', 'y'], [210, 44, n > 3 ? 'Cl' : 'H'], [152, 112, n > 0 ? 'Cl' : 'H'], [268, 112, n > 1 ? 'Cl' : 'H'], [210, 156, n > 2 ? 'Cl' : 'H']]; strukt(G, A, [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]); tx(G, 210, 192, ['CH₄', 'CH₃Cl', 'CH₂Cl₂', 'CHCl₃', 'CCl₄'][n], 'sm'); };
          sbtn(ctx, 'Nächster Angriff', () => { n = (n + 1) % 5; draw(); ctx.cap(n ? 'Vergleiche das Molekül mit vorher.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Auch im Chlormethan greifen Radikale H-Atome an.', ok: 1 }, { t: 'Das überschüssige Chlor reagiert mit sich selbst.', fb: 'Dabei entsteht nur Cl₂ zurück.' }, { t: 'Methan zerfällt im Licht.', fb: 'Licht spaltet hier nur das Chlor.' }],
          ok: 'Radikalische Substitution ist wenig wählerisch: Es entsteht ein Gemisch. Mit viel Methan im Überschuss erhält man vor allem Chlormethan.' })
      },
      {
        id: 'rm3', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Ein Brommolekül nähert sich der Doppelbindung des Ethens. Die π-Elektronen stoßen die Elektronen im Br₂ ab: Das zugewandte Br-Atom wird positiv polarisiert. Welche Rolle spielt dieses Br-Atom?' + HW('Ein Elektrophil sucht Elektronen, ein Nukleophil bietet ein Elektronenpaar an.'),
        how: 'Spiele den Ablauf der Reihe nach ab.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Elektrophile Addition von Brom an Ethen in drei Schritten'), G = sv('g', {}); s.append(G); let k = 0;
          const C1 = [180, 130], C2 = [240, 130];
          const draw = () => { G.innerHTML = ''; const A = [[...C1, 'C'], [...C2, 'C'], [160, 96, 'H'], [160, 164, 'H'], [260, 96, 'H'], [260, 164, 'H']], B = [[0, 1, k === 0 ? 2 : 1], [0, 2], [0, 3], [1, 4], [1, 5]];
            if (k === 0) { A.push([210, 66, 'Br', 'r'], [210, 26, 'Br', 'r']); B.push([6, 7]); tx(G, 236, 70, 'δ+', 'y sm', 'start'); tx(G, 236, 30, 'δ−', 'b sm', 'start'); }
            if (k === 1) { A.push([210, 82, 'Br', 'r']); B.push([0, 6], [1, 6]); tx(G, 236, 82, '+', 'y sm', 'start'); tx(G, 344, 196, 'Br⁻', 'b'); G.append(sv('path', { d: 'M326 190C290 204 236 200 213 166', stroke: '#7fb0ff', 'stroke-width': 1.6, fill: 'none', 'stroke-dasharray': '4 3' })); spitze(G, 211, 162, Math.atan2(-34, -23), '#7fb0ff'); }
            if (k === 2) { A.push([180, 92, 'Br', 'r'], [240, 170, 'Br', 'r']); B.push([0, 6], [1, 7]); A[2] = [150, 130, 'H']; A[3] = [180, 168, 'H']; A[4] = [240, 92, 'H']; A[5] = [270, 130, 'H']; }
            strukt(G, A, B); tx(G, 210, 212, ['Annäherung: Br₂ wird polarisiert', 'Bromonium-Ion und Bromid-Ion', 'Produkt der Addition'][k], 'sm'); };
          sbtn(ctx, 'Nächster Schritt', b => { k = (k + 1) % 3; b.textContent = k === 2 ? 'Von vorn' : 'Nächster Schritt'; draw(); ctx.cap(['', 'Verfolge die Elektronenpaare: Woher kommen sie, wohin gehen sie?', 'Die Doppelbindung ist verschwunden, das Brom ist angelagert.'][k]); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es ist ein Elektrophil: Es wird von den π-Elektronen angezogen.', ok: 1 }, { t: 'Es ist ein Nukleophil.', fb: 'Ein Nukleophil bietet Elektronen an. Das δ+-Br-Atom sucht welche.' }, { t: 'Es ist ein Radikal.', fb: 'Die Br–Br-Bindung bricht hier heterolytisch: Es entstehen Ionen, keine Radikale.' }],
          ok: 'Elektrophile Addition: Erst bindet Br⁺ an die π-Elektronen, dann greift Br⁻ als Nukleophil an. Darum entfärbt Ethen Bromwasser.' })
      },
      {
        id: 'rma', pts: 2, erst: 1,
        q: 'Brom lagert sich an die Doppelbindung von Ethen an. Welches Produkt entsteht?',
        how: 'Lass die Addition ablaufen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ethen und Brom vor und nach der Reaktion'), G = sv('g', {}); s.append(G); let st = 0;
          const draw = () => { G.innerHTML = ''; if (!st) { strukt(G, [[110, 100, 'C', 'y'], [170, 100, 'C', 'y'], [80, 52, 'H'], [80, 148, 'H'], [200, 52, 'H'], [200, 148, 'H']], [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]]); tx(G, 240, 106, '+', 'sm'); strukt(G, [[290, 100, 'Br', 'r sm'], [350, 100, 'Br', 'r sm']], [[0, 1, 1]]); }
            else strukt(G, [[180, 100, 'C', 'y'], [240, 100, 'C', 'y'], [180, 44, 'Br', 'r sm'], [240, 44, 'Br', 'r sm'], [128, 100, 'H'], [180, 156, 'H'], [292, 100, 'H'], [240, 156, 'H']], [[0, 1, 1], [0, 2, 1], [1, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1]]);
            tx(G, 210, 190, st ? 'kein Nebenprodukt' : 'braunes Brom', 'dim sm'); };
          sbtn(ctx, 'Addition', b => { st ^= 1; b.textContent = st ? 'Von vorn' : 'Addition'; draw(); }); draw(); return s;
        },
        ui: Task.slots({ html: 'CH₂=CH₂ + Br₂ → [[0]]', chips: [C('CH₂Br–CH₂Br', 'CH₂Br–CH₂Br'), C('CH₃–CHBr₂', 'CH₃–CHBr₂'), C('CH₂=CHBr + HBr', 'CH₂=CHBr + HBr')], want: ['CH₂Br–CH₂Br'],
          ok: 'Je ein Br-Atom bindet an jedes C-Atom der Doppelbindung: 1,2-Dibromethan. Bei einer Addition entsteht aus zwei Molekülen eines, ohne Nebenprodukt.' })
      },
      {
        id: 'rmu', pts: 2, erst: 1,
        q: 'Substitution oder Addition? Ordne zu.' + HW('Substitution: Ein Atom wird gegen ein anderes ausgetauscht, es entsteht ein Nebenprodukt. Addition: Ein Molekül lagert sich an eine Mehrfachbindung an.'),
        how: 'Vergleiche die beiden Reaktionstypen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Schema: Substitution tauscht ein Atom, Addition hängt zwei Atome an eine Doppelbindung'), G = sv('g', {}); s.append(G); let a = 0;
          const draw = () => { G.innerHTML = ''; if (!a) { tx(G, 210, 30, 'Substitution', 'y sm'); tx(G, 210, 100, 'R–H  +  X–X   →   R–X  +  H–X', 'big'); tx(G, 210, 150, 'ein Atom ersetzt ein anderes', 'dim sm'); } else { tx(G, 210, 30, 'Addition', 'y sm'); tx(G, 210, 100, 'C=C  +  X–X   →   X–C–C–X', 'big'); tx(G, 210, 150, 'aus zwei Molekülen wird eines', 'dim sm'); } };
          sbtn(ctx, 'Addition zeigen', b => { a ^= 1; b.textContent = a ? 'Substitution zeigen' : 'Addition zeigen'; draw(); }); draw(); return s;
        },
        ui: Task.classify({ cats: ['Substitution', 'Addition'],
          items: [{ t: 'Methan + Chlor im Licht', a: 0 }, { t: 'Ethen + Brom', a: 1 }, { t: 'Ethan + Brom im Licht', a: 0 }, { t: 'Ethen + Wasserstoff am Katalysator', a: 1 }, { t: 'Ethen + Wasser → Ethanol', a: 1 }],
          ok: 'Alkane haben nur Einfachbindungen und reagieren durch Substitution. Alkene addieren an ihre Doppelbindung. Daher sind Alkene viel reaktionsfreudiger.' })
      },
      {
        id: 'rm4', pts: 2, erst: 1,
        q: 'Fluorchlorkohlenwasserstoffe (FCKW) sind sehr beständig und steigen bis in die Stratosphäre. Dort spaltet UV-Licht Chlorradikale ab. Warum zerstört schon wenig FCKW sehr viel Ozon?',
        how: 'Lass den Zyklus laufen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Kreislauf: Chlorradikal zerstört Ozon und wird zurückgebildet'), cnt = tx(s, 210, 210, 'zerstörte Ozonmoleküle: 0', 'y sm'), dot = sv('circle', { r: 9, fill: '#4fd494' }); let on = false, t = 0, n = 0, last = 0;
          s.append(sv('ellipse', { cx: 210, cy: 105, rx: 120, ry: 70, fill: 'none', stroke: '#9fb0d8', 'stroke-dasharray': '5 4' }));
          tx(s, 210, 26, 'Cl· + O₃ → ClO· + O₂', 'sm'); tx(s, 210, 196 - 10, 'ClO· + O → Cl· + O₂', 'sm'); tx(s, 70, 110, 'Cl·', 'y', 'end'); tx(s, 350, 110, 'ClO·', 'y', 'start'); s.append(dot);
          const pos = () => { dot.setAttribute('cx', 210 + 120 * Math.cos(t * 2.4 + Math.PI)); dot.setAttribute('cy', 105 + 70 * Math.sin(t * 2.4 + Math.PI)); };
          ctx.add({ tick(dt) { if (!on) return; t += dt; pos(); const r = Math.floor(t * 2.4 / (2 * Math.PI)); if (r > last) { last = r; n++; cnt.textContent = `zerstörte Ozonmoleküle: ${n}`; } } });
          sbtn(ctx, 'Zyklus starten', b => { on = !on; b.textContent = on ? 'Anhalten' : 'Zyklus starten'; ctx.cap(on ? 'Achte auf das Cl· und auf den Zähler.' : ''); });
          sbtn(ctx, 'Zähler auf 0', () => { n = 0; cnt.textContent = 'zerstörte Ozonmoleküle: 0'; }); pos(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Chlorradikal wird im Zyklus zurückgebildet und zerstört immer wieder Ozon.', ok: 1 }, { t: 'Jedes FCKW-Molekül reagiert mit sehr vielen Ozonmolekülen auf einmal.', fb: 'Jeder Schritt betrifft nur ein Ozonmolekül. Entscheidend ist der Kreislauf.' }, { t: 'FCKW verdrängen das Ozon nach oben.', fb: 'Das Ozon wird chemisch umgesetzt.' }],
          ok: 'Das Cl· wirkt wie ein Katalysator: Ein einzelnes Chloratom kann bis zu 100 000 Ozonmoleküle zerstören. FCKW waren Kühlmittel und Treibgase; seit dem Montrealer Protokoll von 1987 sind sie weltweit weitgehend verboten.' })
      },
      {
        id: 'rmo', pts: 2, erst: { max: 1 },
        q: 'Seit 1987 ist die Herstellung von FCKW nach und nach verboten. Der Chlorgehalt der Stratosphäre sinkt aber nur langsam. Warum?',
        how: 'Verschiebe das Jahr.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Schematischer Verlauf des Chlorgehalts der Stratosphäre von 1960 bis 2060'), X = y => 50 + (y - 1960) * 3.4, C = y => y < 1997 ? Math.max(0.6, 0.6 + 2.8 * Math.pow((y - 1960) / 37, 1.6)) : 3.4 - 1.6 * (1 - Math.exp(-(y - 1997) / 40)), Y = c => 200 - c * 50, G = sv('g', {});
          s.append(sv('path', { d: 'M50 20V200H400', stroke: '#9fb0d8', fill: 'none' })); tx(s, 54, 16, 'Chlor in der Stratosphäre (schematisch)', 'dim sm', 'start'); [1960, 1980, 2000, 2020, 2040, 2060].forEach(y => tx(s, X(y), 218, y, 'dim sm'));
          const P = []; for (let y = 1960; y <= 2060; y++) P.push(`${X(y)},${Y(C(y))}`); s.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4 }), sv('line', { x1: X(1987), y1: 20, x2: X(1987), y2: 200, stroke: '#ff8a80', 'stroke-dasharray': '4 4' })); tx(s, X(1987) + 4, 190, 'Verbot', 'r sm', 'start'); s.append(G);
          const set = y => { G.innerHTML = ''; G.append(sv('circle', { cx: X(y), cy: Y(C(y)), r: 6, fill: '#7fb0ff' })); };
          slider(ctx, { label: 'Jahr', min: 1960, max: 2060, step: 10, value: 1980, on: set }); set(1980); return s;
        },
        ui: Task.mc({ opts: [{ t: 'FCKW bleiben jahrzehntelang in der Atmosphäre.', ok: 1 }, { t: 'Das Verbot wird in vielen Ländern nicht eingehalten.', fb: 'Weltweit wird es weitgehend eingehalten. Die Ursache liegt in den Stoffen selbst.' }, { t: 'Ozon erzeugt neue FCKW.', fb: 'FCKW entstehen nur in der Industrie.' }],
          ok: 'Die Moleküle, die vor dem Verbot freigesetzt wurden, steigen noch immer auf und zerfallen langsam. Fachleute erwarten, dass sich die Ozonschicht etwa bis zur Mitte des Jahrhunderts erholt.' })
      },
    ]
  },
  /* ================= Lernbereich 6: Reaktionsgeschwindigkeit ================= */
  {
    block: 5, title: 'Geschwindigkeit messen', sub: 'C12 6',
    steps: [
      /*@ein*/
      { id: 'rg1e1', pts: 1, ein: 1, erst: 1, vor: { q: 'Welche Brausetablette ist zuerst aufgelöst: die ganze oder die zerkleinerte?', o: ['die ganze', 'die zerkleinerte', 'beide gleichzeitig'] },
        q: 'Eine ganze und eine zerkleinerte Brausetablette kommen gleichzeitig in je ein Glas Wasser. Welche ist zuerst aufgelöst?',
        how: 'Wirf beide Tabletten ins Wasser.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zwei Gläser Wasser: links eine ganze, rechts eine zerkleinerte Brausetablette'), G = sv('g', {}), B = []; s.append(G); let t = -1;
          const draw = () => { G.innerHTML = ''; [[120, 'ganz', 7], [300, 'zerkleinert', 2.2]].forEach(([x, n, d]) => { const k = t < 0 ? 0 : Math.min(1, t / d);
              G.append(sv('path', { d: `M${x - 50} 50V184H${x + 50}V50`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('rect', { x: x - 48, y: 70, width: 96, height: 112, fill: '#7fb0ff', opacity: 0.2 }));
              if (t < 0) { if (x < 200) G.append(sv('rect', { x: x - 22, y: 20, width: 44, height: 10, rx: 4, fill: '#f1f3f8' })); else for (let i = 0; i < 8; i++) G.append(sv('rect', { x: x - 26 + (i % 4) * 14, y: 14 + Math.floor(i / 4) * 12, width: 9, height: 7, rx: 2, fill: '#f1f3f8' })); }
              else if (k < 1) { if (x < 200) G.append(sv('rect', { x: x - 22 * (1 - k), y: 172, width: 44 * (1 - k), height: 10 * (1 - k * 0.5), rx: 4, fill: '#f1f3f8' })); else for (let i = 0; i < 8; i++) G.append(sv('rect', { x: x - 30 + i * 8, y: 175, width: 6 * (1 - k), height: 5 * (1 - k), fill: '#f1f3f8' })); }
              tx(G, x, 204, `${n}: ${k >= 1 ? 'aufgelöst' : t < 0 ? 'bereit' : 'sprudelt'}`, 'sm'); }); };
          ctx.add({ tick(dt) { if (t < 0) return; t += dt; draw(); [[120, 7], [300, 2.2]].forEach(([x, d]) => { if (t < d && Math.random() < dt * (x > 200 ? 40 : 8)) { const b = sv('circle', { cx: x - 40 + Math.random() * 80, cy: 178, r: 2, fill: 'none', stroke: '#eef2fb' }); s.append(b); B.push(b); } });
            B.forEach(b => b.setAttribute('cy', +b.getAttribute('cy') - dt * 60)); while (B.length && +B[0].getAttribute('cy') < 72) B.shift().remove(); } });
          sbtn(ctx, 'Tabletten hineinwerfen', b => { b.disabled = true; t = 0; }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die zerkleinerte', ok: 1 }, { t: 'Die ganze', fb: 'Beobachte, welche zuerst verschwunden ist.' }, { t: 'Beide gleich schnell, es ist ja dieselbe Menge', fb: 'Gleiche Menge, aber verschieden große Oberfläche.' }],
          ok: 'Zerkleinern vergrößert die Oberfläche: Mehr Teilchen können gleichzeitig reagieren. Wie man die Geschwindigkeit einer Reaktion misst, zeigen die nächsten Folien.' })
      },
      /*@/ein*/
      {
        id: 'rgk', pts: 2, erst: { max: 1 },
        q: 'Geschwindigkeit heißt im Alltag: Strecke geteilt durch Zeit. Bei einer Reaktion ändert sich dagegen die Menge eines Stoffs. Eine brennende Kerze steht auf einer Waage. Wie viel Wachs verbrennt im Mittel pro Minute?',
        how: 'Lass die Zeit laufen und lies die Waage ab.',
        scene: ctx => {
          const s = XBILD(ctx, 'Brennende Kerze auf einer digitalen Waage, daneben eine Uhr', 150, 290), G = xg(s, ''); let t = 0;
          const draw = () => { const m = 40 - 0.1 * t, h = 96 - 3 * t;
            G.innerHTML = `<g transform="translate(0 -28)">${XKERZE(200, h, 1)}</g>` + XWAAGE(200, 0, m.toFixed(1).replace('.', ','))
              + `<circle cx="400" cy="250" r="44" fill="#eef2fb" stroke="#8a93a6" stroke-width="3"/>` + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${400 + 38 * Math.sin(a)} ${250 - 38 * Math.cos(a)}L${400 + 33 * Math.sin(a)} ${250 - 33 * Math.cos(a)}" stroke="#3b4256" stroke-width="2"/>`; }).join('')
              + `<path d="M400 250L${400 + 34 * Math.sin(t * Math.PI / 30)} ${250 - 34 * Math.cos(t * Math.PI / 30)}" stroke="#d0342c" stroke-width="2.4" stroke-linecap="round"/><circle cx="400" cy="250" r="3" fill="#3b4256"/><text x="400" y="320" font-size="14" fill="#dfe6f5" text-anchor="middle">${t} min</text>`
              + XL(60, 330, 'Waage', 140, 376, 'Anzeige in g', 1); };
          slider(ctx, { label: 'Zeit', min: 0, max: 10, step: 2, value: 0, fmt: v => v + ' min', on: v => { t = v; draw(); ctx.cap(`Nach ${t} min zeigt die Waage ${(40 - 0.1 * t).toFixed(1).replace('.', ',')} g.`); } }); draw(); return s;
        },
        ui: Task.num({ sym: '<i>v</i>', post: 'g/min', v: 0.1, tol: 0.001, nopm: true, diag: v => v === 1 ? 'Das ist die Abnahme in 10 Minuten. Teile noch durch die Zeit.' : v === 10 ? 'Masse durch Zeit, nicht Zeit durch Masse.' : v === 39 ? 'Gesucht ist die Abnahme pro Minute, nicht die Anzeige.' : null,
          ok: `${Z(`v = ${FR('Δm', 'Δt')} = ${FR('1 g', '10 min')} = 0,1 g/min`)}. Genauso misst man, wie schnell eine Reaktion läuft: die Änderung einer Größe geteilt durch die Zeitspanne. Das Zeichen Δ steht für „Änderung“.` })
      },
      {
        id: 'rg1', pts: 2, erst: 1,
        q: 'Magnesium reagiert mit Salzsäure. Ein Kolbenprober fängt den Wasserstoff auf, daneben entsteht das Zeit-Volumen-Diagramm. Wann ist die Reaktion am schnellsten?',
        how: 'Starte die Reaktion.',
        scene: ctx => kolben(ctx, [1]),
        ui: Task.mc({ opts: [{ t: 'Am Anfang, dort ist die Kurve am steilsten', ok: 1 }, { t: 'Am Ende, dort ist am meisten Gas da', fb: 'Am Ende ist die Kurve flach: Es kommt kaum noch Gas dazu.' }, { t: 'Immer gleich schnell', fb: 'Dann wäre die Kurve eine Gerade.' }],
          ok: 'Am Anfang ist am meisten Magnesium da, an dessen Oberfläche die Säureteilchen angreifen können. Je mehr Magnesium verbraucht ist, desto langsamer wird die Reaktion.' })
      },
      {
        id: 'rg2', pts: 2, erst: { max: 1 },
        q: 'Die mittlere Reaktionsgeschwindigkeit ist die Änderung einer Größe geteilt durch die Zeitspanne. Wie groß ist sie für das Wasserstoffvolumen in den ersten 10 Sekunden?',
        how: 'Wähle Zeitspannen und vergleiche die Steigungen.',
        scene: ctx => {
          const s = board(ctx, 420, 238, 'Messwerte Volumen gegen Zeit mit einer Sekante über eine Zeitspanne'), D = [0, 30, 45, 53, 57, 59, 60], X = t => 60 + t * 5.6, Y = v => 196 - v * 2.6, G = sv('g', {});
          s.append(sv('path', { d: 'M60 20V196H410', stroke: '#9fb0d8', 'stroke-width': 1.4, fill: 'none' })); tx(s, 412, 232, 't in s', 'dim sm', 'end'); tx(s, 64, 16, 'V in mL', 'dim sm', 'start');
          for (let t = 0; t <= 60; t += 10) tx(s, X(t), 212, t, 'dim sm'); [20, 40, 60].forEach(v => tx(s, 54, Y(v) + 4, v, 'dim sm', 'end'));
          s.append(sv('polyline', { points: D.map((v, i) => `${X(i * 10)},${Y(v)}`).join(' '), fill: 'none', stroke: '#7fb0ff', 'stroke-width': 2 })); D.forEach((v, i) => s.append(sv('circle', { cx: X(i * 10), cy: Y(v), r: 3.5, fill: '#7fb0ff' }))); s.append(G);
          const set = a => { G.innerHTML = ''; const i = a / 10, v0 = D[i], v1 = D[i + 1]; G.append(sv('line', { x1: X(a), y1: Y(v0), x2: X(a + 10), y2: Y(v1), stroke: '#ffc52e', 'stroke-width': 3 }), sv('path', { d: `M${X(a)} ${Y(v0)}H${X(a + 10)}V${Y(v1)}`, stroke: '#ffc52e', 'stroke-dasharray': '3 3', fill: 'none' }));
            ctx.cap(`Von ${a} s bis ${a + 10} s: ΔV = ${v1 - v0} mL in Δt = 10 s.`); };
          slider(ctx, { label: 'Zeitspanne ab', min: 0, max: 50, step: 10, value: 30, fmt: v => v + ' s', on: set }); set(30); return s;
        },
        ui: Task.num({ sym: '<i>v</i>', post: 'mL/s', v: 3, tol: 0.01, nopm: true, diag: v => v === 30 ? 'Teile durch die Zeitspanne von 10 s.' : Math.abs(v - 1 / 3) < 0.01 ? 'Volumen durch Zeit, nicht Zeit durch Volumen.' : null,
          ok: `${Z(`v = ${FR('ΔV', 'Δt')} = ${FR('30 mL', '10 s')} = 3 mL/s`)}. Über das Gasvolumen lässt sich die Stoffmenge berechnen, also auch Δn geteilt durch Δt. Die momentane Geschwindigkeit ist die Steigung der Tangente an einer Stelle.` })
      },
      {
        id: 'rgc', pts: 2, erst: { max: 1 },
        q: 'Statt des Volumens kann man die Konzentration messen. Das Edukt A wird zum Produkt B. Weil A abnimmt, rechnet man mit dem Betrag der Abnahme. Wie groß ist die mittlere Reaktionsgeschwindigkeit in den ersten 20 Sekunden?' + HW('Konzentration c: Stoffmenge pro Volumen, in mol/L.'),
        how: 'Verschiebe die Messzeit und lies beide Kurven ab.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Konzentrations-Zeit-Diagramm: Edukt A nimmt ab, Produkt B nimmt zu'), X = t => 60 + t * 5.4, Y = c => 200 - c * 170, A = t => Math.pow(0.6, t / 20), G = sv('g', {});
          s.append(sv('path', { d: 'M60 20V200H400', stroke: '#9fb0d8', 'stroke-width': 1.4, fill: 'none' })); tx(s, 400, 234, 't in s', 'dim sm', 'end'); tx(s, 64, 16, 'c in mol/L', 'dim sm', 'start');
          for (let t = 0; t <= 60; t += 20) tx(s, X(t), 216, t, 'dim sm'); [0.5, 1].forEach(c => tx(s, 54, Y(c) + 4, String(c).replace('.', ','), 'dim sm', 'end'));
          const P = [], Q = []; for (let t = 0; t <= 60; t += 1) { P.push(`${X(t)},${Y(A(t))}`); Q.push(`${X(t)},${Y(1 - A(t))}`); }
          s.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#7fb0ff', 'stroke-width': 2.6 }), sv('polyline', { points: Q.join(' '), fill: 'none', stroke: '#ff8a80', 'stroke-width': 2.6 }), G);
          tx(s, X(60) + 4, Y(A(60)) - 8, 'A', 'sm', 'end'); tx(s, X(60) + 4, Y(1 - A(60)) - 8, 'B', 'r sm', 'end');
          const set = t => { G.innerHTML = ''; const a = A(t); G.append(sv('line', { x1: X(t), y1: 20, x2: X(t), y2: 200, stroke: '#ffc52e', 'stroke-dasharray': '4 4' }), sv('circle', { cx: X(t), cy: Y(a), r: 5, fill: '#7fb0ff' }), sv('circle', { cx: X(t), cy: Y(1 - a), r: 5, fill: '#ff8a80' }));
            ctx.cap(`t = ${t} s: c(A) = ${a.toFixed(2).replace('.', ',')} mol/L, c(B) = ${(1 - a).toFixed(2).replace('.', ',')} mol/L`); };
          slider(ctx, { label: 'Messzeit', min: 0, max: 60, step: 20, value: 0, fmt: v => v + ' s', on: set }); set(0); return s;
        },
        ui: Task.num({ sym: '<i>v</i>', post: 'mol/(L·s)', v: 0.02, tol: 0.0005, diag: v => Math.abs(v - 0.4) < 0.01 ? 'Das ist die Abnahme in 20 s. Teile noch durch 20 s.' : Math.abs(v + 0.02) < 0.001 ? 'Die Geschwindigkeit gibt man als positive Zahl an.' : Math.abs(v - 0.03) < 0.001 ? 'Nimm die Werte bei 0 s und bei 20 s.' : null,
          ok: `${Z(`v = −${FR('Δc(A)', 'Δt')} = ${FR('0,40 mol/L', '20 s')} = 0,02 mol/(L·s)`)}. Mit dem Produkt B kommt dasselbe heraus: Es nimmt in derselben Zeit um 0,40 mol/L zu.` })
      },
      {
        id: 'rgt', pts: 2, erst: { max: 1 },
        q: 'Die momentane Geschwindigkeit zu einem Zeitpunkt ist der Betrag der Steigung der Tangente an die Kurve. Wie groß ist sie zu Beginn, bei t = 0?',
        how: 'Setze die Tangente an verschiedene Stellen.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Konzentration des Edukts gegen die Zeit mit verschiebbarer Tangente und Steigungsdreieck'), X = t => 60 + t * 5.4, Y = c => 200 - c * 170, A = t => Math.exp(-t / 25), G = sv('g', {});
          s.append(sv('path', { d: 'M60 20V200H400', stroke: '#9fb0d8', 'stroke-width': 1.4, fill: 'none' })); tx(s, 400, 234, 't in s', 'dim sm', 'end'); tx(s, 64, 16, 'c in mol/L', 'dim sm', 'start');
          for (let t = 0; t <= 60; t += 10) tx(s, X(t), 216, t, 'dim sm'); [0.5, 1].forEach(c => tx(s, 54, Y(c) + 4, String(c).replace('.', ','), 'dim sm', 'end'));
          const P = []; for (let t = 0; t <= 60; t += 1) P.push(`${X(t)},${Y(A(t))}`); s.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#7fb0ff', 'stroke-width': 2.6 }), G);
          const set = t0 => { G.innerHTML = ''; const c0 = A(t0), t1 = t0 + 25;
            G.append(sv('line', { x1: X(Math.max(0, t0 - 8)), y1: Y(c0 + c0 * Math.min(t0, 8) / 25), x2: X(t1 + 4), y2: Y(-c0 * 4 / 25), stroke: '#ffc52e', 'stroke-width': 2 }), sv('path', { d: `M${X(t0)} ${Y(c0)}V200H${X(t1)}`, stroke: '#ffc52e', 'stroke-dasharray': '3 3', fill: 'none' }), sv('circle', { cx: X(t0), cy: Y(c0), r: 5, fill: '#ffc52e' }));
            ctx.cap(`Tangente bei t = ${t0} s: Sie fällt um ${c0.toFixed(2).replace('.', ',')} mol/L in 25 s.`); };
          slider(ctx, { label: 'Tangente bei', min: 0, max: 40, step: 10, value: 20, fmt: v => v + ' s', on: set }); set(20); return s;
        },
        ui: Task.num({ sym: '<i>v</i>', post: 'mol/(L·s)', v: 0.04, tol: 0.001, nopm: true, diag: v => Math.abs(v + 0.04) < 0.001 ? 'Die Geschwindigkeit gibt man als positive Zahl an.' : Math.abs(v - 1) < 0.01 ? 'Teile die Abnahme noch durch 25 s.' : Math.abs(v - 25) < 0.1 ? 'Konzentration durch Zeit, nicht umgekehrt.' : null,
          ok: `${Z(`v = ${FR('1,00 mol/L', '25 s')} = 0,04 mol/(L·s)`)}. Später wird die Tangente flacher: Die Reaktion wird langsamer, weil weniger Edukt übrig ist.` })
      },
      {
        id: 'rg3', pts: 2, erst: 2,
        q: 'Magnesium ist im Unterschuss. Man wiederholt den Versuch mit doppelt so konzentrierter Salzsäure. Wie ändert sich die Kurve?',
        how: 'Starte beide Versuche.',
        scene: ctx => kolben(ctx, [1, 2]),
        ui: Task.mc({ opts: [{ t: 'Sie steigt anfangs steiler; das Endvolumen bleibt gleich.', ok: 1 }, { t: 'Sie steigt steiler und endet doppelt so hoch.', fb: 'Das Magnesium ist im Unterschuss. Es liefert nur eine bestimmte Menge Wasserstoff.' }, { t: 'Sie bleibt gleich.', fb: 'Vergleiche die beiden Kurven am Anfang.' }],
          ok: 'Höhere Konzentration: schnellere Reaktion. Die Menge des Produkts legt der Stoff im Unterschuss fest.' })
      },
      {
        id: 'rgw', pts: 2, erst: { max: 1 },
        q: 'Ein Marmorwürfel mit 4 cm Kantenlänge wird in Würfel mit 2 cm Kantenlänge zersägt. Wie groß ist die Oberfläche aller kleinen Würfel zusammen?' + HW('Ein Würfel hat 6 quadratische Flächen. Der ganze Würfel hat 6 · (4 cm)² = 96 cm².'),
        how: 'Zerteile den Würfel.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Würfel, in kleinere Würfel zerteilt und auseinandergezogen'), G = sv('g', {}); s.append(G); const c = Math.cos(Math.PI / 6), u = 17;
          const P = (x, y, z) => `${(210 + (x - y) * c * u).toFixed(1)},${(122 + (x + y) * 0.35 * u - z * 0.9 * u).toFixed(1)}`;
          const set = i => { const k = [1, 2, 4][i], a = 4 / k, g = k === 2 ? 1 : k === 4 ? 0.5 : 0, L = []; G.innerHTML = '';
            for (let p = 0; p < k; p++) for (let q = 0; q < k; q++) for (let r = 0; r < k; r++) L.push([p * (a + g) - 2 - g * (k - 1) / 2, q * (a + g) - 2 - g * (k - 1) / 2, r * (a + g) - 2 - g * (k - 1) / 2]);
            L.sort((m, n) => (m[0] + m[1] + 0.78 * m[2]) - (n[0] + n[1] + 0.78 * n[2])).forEach(([x, y, z]) => {
              G.append(sv('polygon', { points: [P(x, y, z + a), P(x + a, y, z + a), P(x + a, y + a, z + a), P(x, y + a, z + a)].join(' '), fill: '#eef2fb', stroke: '#5a6278', 'stroke-width': 0.8 }),
                sv('polygon', { points: [P(x + a, y, z), P(x + a, y + a, z), P(x + a, y + a, z + a), P(x + a, y, z + a)].join(' '), fill: '#c8ccd6', stroke: '#5a6278', 'stroke-width': 0.8 }),
                sv('polygon', { points: [P(x, y + a, z), P(x + a, y + a, z), P(x + a, y + a, z + a), P(x, y + a, z + a)].join(' '), fill: '#9aa3b4', stroke: '#5a6278', 'stroke-width': 0.8 })); });
            ctx.cap(`${k * k * k} ${k > 1 ? 'Würfel' : 'Würfel'}, Kantenlänge ${a} cm`); };
          slider(ctx, { label: 'Zerteilen', min: 0, max: 2, step: 1, value: 0, fmt: v => ['ganz', 'halbe Kante', 'Viertelkante'][v], on: set }); set(0); return s;
        },
        ui: Task.num({ sym: '<i>A</i>', post: 'cm²', v: 192, tol: 0, nopm: true, diag: v => v === 96 ? 'So groß ist die Oberfläche des ganzen Würfels. Jetzt zählen alle 8 kleinen Würfel.' : v === 24 ? 'Das ist ein kleiner Würfel. Es sind 8.' : v === 32 ? 'Ein kleiner Würfel hat 6 Flächen zu je 4 cm².' : null,
          ok: `${Z('8 · 6 · (2 cm)² = 192 cm²')}, doppelt so viel wie vorher. Bei Würfeln mit 1 cm Kantenlänge sind es schon 384 cm². Je feiner ein Feststoff zerteilt ist, desto mehr Teilchen liegen an der Oberfläche und können getroffen werden.` })
      },
      {
        id: 'rgm', pts: 2, erst: 2,
        q: 'Marmor reagiert mit Salzsäure, das Kohlenstoffdioxid entweicht. Die Waage zeigt, wie viel Masse verloren geht. Gleiche Masse Marmor, einmal als Stücke, einmal als Pulver. Was zeigen die Kurven?' + HW('Marmor ist Calciumcarbonat: CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂. Die Säure ist im Überschuss.'),
        how: 'Starte beide Versuche.',
        scene: ctx => {
          const s = XBILD(ctx, 'Erlenmeyerkolben mit Salzsäure und Marmor auf einer Waage, mit Watte verschlossen; daneben das Diagramm Massenverlust gegen Zeit', 70, 370), D = XDIAG(0, 120, 30, 0, 2.5, 0.5, 't in s', 'Δm in g');
          xg(s, `<g transform="translate(214 120)">${D.g}</g>`); const K = xg(s, ''), A = xg(s, ''), B = [], run = {}, TAU = { s: 25, p: 8 }, COL = { s: '#7fb0ff', p: '#ffc52e' }, NAM = { s: 'Stücke', p: 'Pulver' }; let cur = '', t = 0;
          const M = (k, x) => 2.2 * (1 - Math.exp(-x / TAU[k]));
          const draw = () => { const dm = cur ? M(cur, t) : 0, rest = cur ? 1 - dm / 2.2 : 1;
            A.innerHTML = XWAAGE(110, 0, (150 - dm).toFixed(1).replace('.', ',')) + XERLEN(110, 226, 140, 110, 0.32, '#cfe3ff', 0.5) + `<rect x="100" y="216" width="20" height="16" rx="4" fill="#f4f1ea"/>`
              + (cur === 's' ? [[-22, 0], [-4, -2], [14, 0], [4, 2]].map(([dx, dy]) => `<rect x="${110 + dx - 7 * rest}" y="${358 + dy - 10 * rest}" width="${14 * rest}" height="${10 * rest}" rx="2" fill="#e8e4dc" stroke="#a8a49c"/>`).join('') : cur === 'p' ? `<rect x="${110 - 40 * rest}" y="${362 - 3 * rest}" width="${80 * rest}" height="${3 * rest}" fill="#e8e4dc"/>` : '')
              + XL(20, 170, 'Watte', 102, 222, 'lässt CO₂ hinaus', 1) + XL(20, 296, 'Salzsäure', 70, 330, 'mit Marmor', 1);
            K.innerHTML = `<g transform="translate(214 120)">` + Object.entries(run).map(([k, T]) => { const P = []; for (let x = 0; x <= T; x += 1) P.push(`${D.X(x).toFixed(1)},${D.Y(M(k, x)).toFixed(1)}`); return `<polyline points="${P.join(' ')}" fill="none" stroke="${COL[k]}" stroke-width="2.4"/>` + (T >= 120 ? `<text x="${D.X(k === 's' ? 66 : 22)}" y="${D.Y(M(k, k === 's' ? 66 : 22)) + (k === 's' ? 18 : -8)}" font-size="11" fill="${COL[k]}">${NAM[k]}</text>` : ''); }).join('') + '</g>'; };
          ctx.add({ tick(dt) { if (cur && t < 120) { t = Math.min(120, t + dt * 20); run[cur] = t; draw(); const r = Math.exp(-t / TAU[cur]) / TAU[cur] * 40; if (Math.random() < dt * 25 * r) { const b = sv('circle', { cx: 80 + Math.random() * 60, cy: 356, r: 2, fill: 'none', stroke: '#eef2fb' }); s.append(b); B.push(b); } }
            B.forEach(b => b.setAttribute('cy', +b.getAttribute('cy') - dt * 50)); while (B.length && +B[0].getAttribute('cy') < 318) B.shift().remove(); } });
          ['s', 'p'].forEach(k => sbtn(ctx, 'Marmor' + NAM[k].toLowerCase(), () => { cur = k; t = 0; run[k] = 0; draw(); ctx.cap(''); }));
          sbtn(ctx, 'Diagramm leeren', () => { Object.keys(run).forEach(k => delete run[k]); cur = ''; t = 0; draw(); ctx.cap(''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Mit Pulver steigt die Kurve anfangs viel steiler; am Ende ist der Massenverlust gleich.', ok: 1 }, { t: 'Mit Pulver entweicht am Ende mehr Kohlenstoffdioxid.', fb: 'Es ist dieselbe Masse Marmor. Vergleiche die Endwerte.' }, { t: 'Beide Kurven verlaufen gleich, Pulver und Stücke sind derselbe Stoff.', fb: 'Vergleiche, wie steil die Kurven am Anfang ansteigen.' }],
          ok: 'Je feiner zerteilt, desto größer die Oberfläche und desto schneller die Reaktion. Die Menge des Produkts bleibt gleich: 2,2 g CO₂ aus 5 g Marmor.' })
      },
      {
        id: 'rgf', pts: 2, erst: 4,
        q: 'Welche Messgröße passt zu welcher Reaktion? Man misst immer etwas, das sich während der Reaktion stetig ändert.' + HW('Ein Fotometer misst, wie viel Licht eine gefärbte Lösung durchlässt.'),
        how: 'Tippe die Messgeräte an.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Vier Messgeräte: Kolbenprober, Waage, Fotometer, Leitfähigkeitsmessgerät'), M = sv('rect', { width: 196, height: 106, rx: 10, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4, opacity: 0 });
          const T = [['Kolbenprober', 'Er fängt ein entstehendes Gas auf. Man liest das Volumen ab.', g => { g.append(sv('rect', { x: 30, y: 36, width: 120, height: 24, rx: 4, fill: 'none', stroke: '#d6e6ff', 'stroke-width': 1.6 }), sv('rect', { x: 92, y: 38, width: 6, height: 20, fill: '#8a93a6' }), sv('rect', { x: 98, y: 46, width: 66, height: 4, fill: '#8a93a6' })); for (let i = 0; i < 6; i++) g.append(sv('path', { d: `M${40 + i * 10} 36v6`, stroke: '#eef3ff', opacity: 0.7 })); }],
            ['Waage', 'Sie zeigt, wie viel Masse ein entweichendes Gas mitnimmt.', g => { g.append(sv('rect', { x: 50, y: 56, width: 100, height: 18, rx: 4, fill: '#c8ccd6' }), sv('rect', { x: 60, y: 48, width: 80, height: 8, fill: '#dfe3ea' }), sv('rect', { x: 74, y: 60, width: 52, height: 11, fill: '#1b2414' })); tx(g, 122, 69, '149,2', 'sm', 'end').style.fill = '#7dff9a'; }],
            ['Fotometer', 'Licht geht durch die Küvette. Verschwindet eine Farbe, kommt mehr Licht an.', g => { g.append(sv('circle', { cx: 40, cy: 50, r: 10, fill: '#ffe680' }), sv('path', { d: 'M52 50H86M110 50H150', stroke: '#ffe680', 'stroke-width': 3, opacity: 0.7 }), sv('rect', { x: 86, y: 30, width: 24, height: 40, fill: '#a06a2a', opacity: 0.6, stroke: '#d6e6ff' }), sv('rect', { x: 150, y: 38, width: 16, height: 24, rx: 3, fill: '#3b4256' })); }],
            ['Leitfähigkeit', 'Zwei Elektroden in der Lösung: Je mehr Ionen, desto besser leitet sie.', g => { g.append(sv('path', { d: 'M54 30V78H146V30', fill: 'none', stroke: '#d6e6ff', 'stroke-width': 1.6 }), sv('rect', { x: 56, y: 48, width: 88, height: 29, fill: '#7fb0ff', opacity: 0.3 }), sv('rect', { x: 82, y: 22, width: 6, height: 46, fill: '#2a2c32' }), sv('rect', { x: 112, y: 22, width: 6, height: 46, fill: '#2a2c32' })); }]];
          T.forEach(([n, c, f], i) => { const x = 10 + (i % 2) * 204, y = 10 + Math.floor(i / 2) * 116, g = sv('g', { transform: `translate(${x} ${y})` });
            g.append(sv('rect', { width: 196, height: 106, rx: 10, fill: '#1b1070', stroke: '#5058b0' })); f(g); tx(g, 98, 96, n, 'sm'); s.append(g);
            tap(g, () => { M.setAttribute('x', x); M.setAttribute('y', y); M.setAttribute('opacity', 1); ctx.cap(`${n}: ${c}`); }, n); });
          s.append(M); return s;
        },
        ui: Task.match({ pairs: [['Magnesium in Salzsäure: Wasserstoff entsteht', 'Volumen im Kolbenprober'], ['Marmor in Salzsäure, Kolben mit Watte', 'Massenverlust auf der Waage'], ['Braune Iodlösung wird entfärbt', 'Lichtdurchlässigkeit im Fotometer'], ['Aus Molekülen entstehen Ionen', 'elektrische Leitfähigkeit']],
          ok: 'Jede dieser Größen hängt von der Stoffmenge ab. Aus ihrer Änderung pro Zeit lässt sich die Reaktionsgeschwindigkeit berechnen.' })
      },
      {
        id: 'rg4', pts: 2, erst: { max: 1 },
        q: 'Eine Faustregel, die RGT-Regel, sagt: 10 K wärmer, etwa doppelt so schnell. Wie viel schneller läuft eine Reaktion bei 50 °C als bei 20 °C?',
        how: 'Verändere die Temperatur.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Balken für die relative Reaktionsgeschwindigkeit bei verschiedenen Temperaturen'), G = sv('g', {}); s.append(G);
          const set = T => { G.innerHTML = ''; for (let t = 20; t <= T; t += 10) { const f = Math.pow(2, (t - 20) / 10), x = 40 + (t - 20) * 8.5; G.append(sv('rect', { x, y: 180 - f * 9, width: 60, height: f * 9, fill: t === T ? '#ffc52e' : '#7fb0ff', opacity: 0.8 })); tx(G, x + 30, 194, t + ' °C', 'dim sm'); tx(G, x + 30, 172 - f * 9, '×' + f, 'sm'); } };
          slider(ctx, { label: 'Temperatur', min: 20, max: 50, step: 10, value: 20, fmt: v => v + ' °C', on: set }); set(20); return s;
        },
        ui: Task.num({ sym: 'Faktor', v: 8, tol: 0, nopm: true, diag: v => v === 6 ? 'Nicht addieren: Jede Stufe verdoppelt den vorigen Wert.' : v === 3 ? 'Drei Verdopplungen: 2 · 2 · 2.' : null,
          ok: `30 K sind drei Schritte zu 10 K: ${Z('2 · 2 · 2 = 8')}. Darum verderben Lebensmittel im Kühlschrank langsamer.` })
      },
    ]
  },
  {
    block: 5, title: 'Stoßtheorie', sub: 'C12 6',
    steps: [
      /*@ein*/
      { id: 'st0e1', pts: 1, ein: 1, erst: 1,
        q: 'Ein Streichholz liegt an der Luft und brennt nicht von selbst. Reißt man es an, brennt es weiter. Was liefert das Anreißen?',
        how: 'Reiß das Streichholz an.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Streichholzschachtel mit Reibfläche und ein Streichholz'), G = sv('g', {}); let p = -1;
          s.append(sv('rect', { x: 60, y: 120, width: 300, height: 60, rx: 4, fill: '#c8743a' }), sv('rect', { x: 60, y: 112, width: 300, height: 10, rx: 2, fill: '#4a2c1e' })); tx(s, 210, 196, 'Reibfläche: die dunkle Kante oben', 'dim sm'); s.append(G);
          const draw = () => { G.innerHTML = ''; const k = p < 0 ? 0 : Math.min(1, p), hx = 100 + 200 * k, hy = p > 1 ? 104 - Math.min(1, p - 1) * 40 : 104;
            G.append(sv('path', { d: `M${hx - 110} ${hy - 30}L${hx - 4} ${hy}`, stroke: '#e8d2a0', 'stroke-width': 5, 'stroke-linecap': 'round' }), sv('ellipse', { cx: hx, cy: hy + 1, rx: 8, ry: 6, fill: p > 0.7 ? '#3a2a22' : '#c0302a' }));
            if (p > 0.7) { const f = Math.min(1, (p - 0.7) * 2); G.append(sv('path', { d: flamePath(hx + 2, hy - 2, 14 * f, 34 * f), fill: '#ffc52e', opacity: 0.9 }), sv('path', { d: flamePath(hx + 2, hy - 2, 6 * f, 12 * f), fill: '#ff7a1a' })); }
            if (p > 0.3 && p < 0.8) for (let i = 0; i < 5; i++) G.append(sv('circle', { cx: hx - 6 - Math.random() * 30, cy: hy + 4 - Math.random() * 12, r: 1.4, fill: '#ffe680' })); };
          ctx.add({ tick(dt) { if (p < 0 || p > 2) return; p += dt * 0.9; draw(); } });
          sbtn(ctx, 'Anreißen', b => { b.disabled = true; p = 0; ctx.cap('Reibung erwärmt den Zündkopf.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Energie für den Start der Reaktion', ok: 1 }, { t: 'Den Sauerstoff für die Verbrennung', fb: 'Sauerstoff ist auch vorher schon in der Luft.' }, { t: 'Den Brennstoff für die Flamme', fb: 'Der Zündkopf ist schon vorher da.' }],
          ok: 'Viele Reaktionen brauchen einen Anstoß, die Aktivierungsenergie. Danach liefert die Reaktion selbst genug Energie zum Weiterbrennen.' })
      },
      /*@/ein*/
      {
        id: 'st1', pts: 2, erst: { max: 1 },
        q: 'Teilchen reagieren nur, wenn sie zusammenstoßen, und zwar mit genügend Energie und passender Ausrichtung. Warum reagiert eine konzentriertere Lösung schneller?',
        how: 'Verändere Teilchenzahl und Temperatur.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Teilchen A und B bewegen sich in einem Gefäß und stoßen zusammen'), G = sv('g', {}); s.append(sv('rect', { x: 10, y: 10, width: 260, height: 220, rx: 6, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }), G);
          const o1 = tx(s, 345, 70, '', 'sm'), o2 = tx(s, 345, 110, '', 'y sm'); tx(s, 345, 40, 'je Sekunde', 'dim sm'); s.append(sv('circle', { cx: 300, cy: 160, r: 6, fill: '#7fb0ff' }), sv('circle', { cx: 300, cy: 184, r: 6, fill: '#ff8a80' }), sv('circle', { cx: 300, cy: 208, r: 6, fill: '#5fd17a' })); tx(s, 312, 164, 'Teilchen A', 'sm', 'start'); tx(s, 312, 188, 'Teilchen B', 'sm', 'start'); tx(s, 312, 212, 'reagiert', 'sm', 'start'); let P = [], N = 12, T = 1, st = 0, ok = 0, acc = 0;
          const mk = () => { G.innerHTML = ''; P = []; for (let i = 0; i < 2 * N; i++) { const c = sv('circle', { r: 6, fill: i % 2 ? '#ff8a80' : '#7fb0ff' }); G.append(c); const a = Math.random() * 6.28, v = (40 + Math.random() * 60) * T; P.push({ x: 20 + Math.random() * 240, y: 20 + Math.random() * 200, vx: v * Math.cos(a), vy: v * Math.sin(a), k: i % 2, c, cd: 0, rx: 0 }); } };
          ctx.add({ tick(dt) { dt = Math.min(dt, 0.05); acc += dt; P.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < 18 || p.x > 262) p.vx *= -1; if (p.y < 18 || p.y > 222) p.vy *= -1; p.x = Math.max(18, Math.min(262, p.x)); p.y = Math.max(18, Math.min(222, p.y)); if (p.cd > 0) p.cd -= dt; if (p.rx > 0) { p.rx -= dt; if (p.rx <= 0) p.c.setAttribute('fill', p.k ? '#ff8a80' : '#7fb0ff'); } });
              for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j]; if (a.cd > 0 || b.cd > 0) continue; const dx = b.x - a.x, dy = b.y - a.y; if (dx * dx + dy * dy < 144) { [a.vx, b.vx] = [b.vx, a.vx]; [a.vy, b.vy] = [b.vy, a.vy]; a.cd = b.cd = 0.15;
                if (a.k !== b.k) { st++; const e = Math.hypot(a.vx - b.vx, a.vy - b.vy); if (Math.random() < 0.5 && e > 170) { /* feste Mindestenergie, Ausrichtung passt in der Hälfte der Fälle */ ok++; a.rx = b.rx = 0.6; a.c.setAttribute('fill', '#5fd17a'); b.c.setAttribute('fill', '#5fd17a'); } } } }
              P.forEach(p => { p.c.setAttribute('cx', p.x); p.c.setAttribute('cy', p.y); });
              if (acc > 2) { o1.textContent = `Stöße A mit B: ${(st / acc).toFixed(1).replace('.', ',')}`; o2.textContent = `erfolgreich: ${(ok / acc).toFixed(1).replace('.', ',')}`; acc = st = ok = 0; } } });
          slider(ctx, { label: 'Teilchen je Sorte', min: 4, max: 20, step: 4, value: 12, on: v => { N = v; mk(); } });
          slider(ctx, { label: 'Temperatur', min: 1, max: 3, step: 1, value: 1, fmt: v => ['kühl', 'warm', 'heiß'][v - 1], on: v => { T = 0.7 + 0.3 * v; mk(); } });
          T = 1; mk(); ctx.cap('Grün: erfolgreicher Stoß, die Teilchen reagieren.'); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Teilchen stoßen häufiger zusammen.', ok: 1 }, { t: 'Die Teilchen bewegen sich schneller.', fb: 'Die Geschwindigkeit hängt von der Temperatur ab, nicht von der Konzentration.' }, { t: 'Dann führt jeder Stoß zur Reaktion.', fb: 'Auch dann sind nur Stöße mit genug Energie und passender Ausrichtung erfolgreich.' }],
          ok: 'Mehr Teilchen im selben Volumen: mehr Stöße pro Sekunde, also mehr erfolgreiche. Höhere Temperatur erhöht vor allem den Anteil der energiereichen Stöße.' })
      },
      {
        id: 'sta', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Das Teilchen C reagiert nur mit dem Atom B des Moleküls A–B. Beide Stöße haben genug Energie. Warum ist nur einer erfolgreich?',
        how: 'Stelle die Ausrichtung ein und lass die Teilchen zusammenstoßen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Teilchen C fliegt auf ein Molekül A–B zu'), G = sv('g', {}); s.append(G); let o = 1, p = -1;
          const at = (x, y, c, t) => { G.append(sv('circle', { cx: x, cy: y, r: 16, fill: c })); tx(G, x, y + 5, t, 'sm').style.fill = '#0b1022'; };
          const draw = () => { G.innerHTML = ''; const k = p < 0 ? 0 : Math.min(1, p), q = p > 1 ? p - 1 : 0, ok = o === 1, cx = 40 + 170 * k - (ok ? -20 * q : 170 * q);
            const L = ok ? ['B', '#ff8a80'] : ['A', '#7fb0ff'], R = ok ? ['A', '#7fb0ff'] : ['B', '#ff8a80'], mx = 242 + (q ? 20 * q : 0), rx = ok && q ? 274 + 150 * q : 274 + 20 * q;
            if (!(ok && q)) G.append(sv('line', { x1: mx, y1: 100, x2: rx, y2: 100, stroke: '#d4dcf0', 'stroke-width': 4 })); else G.append(sv('line', { x1: cx, y1: 100, x2: mx, y2: 100, stroke: '#d4dcf0', 'stroke-width': 4 }));
            at(mx, 100, L[1], L[0]); at(rx, 100, R[1], R[0]); at(cx, 100, '#5fd17a', 'C');
            if (p > 1.9) ctx.cap(ok ? 'Erfolgreich: C bindet an B, A wird frei.' : 'Kein Erfolg: C prallt an A ab, das Molekül bleibt ganz.'); };
          ctx.add({ tick(dt) { if (p < 0 || p > 2) return; p = Math.min(2.01, p + dt * 0.9); draw(); } });
          slider(ctx, { label: 'Ausrichtung', min: 0, max: 1, step: 1, value: 1, fmt: v => v ? 'B zeigt zu C' : 'A zeigt zu C', on: v => { o = v; p = -1; draw(); ctx.cap(''); } });
          sbtn(ctx, 'Zusammenstoßen', () => { p = 0; ctx.cap(''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Teilchen müssen passend ausgerichtet sein.', ok: 1 }, { t: 'Beim zweiten Stoß ist das Teilchen C zu langsam.', fb: 'Beide Stöße haben laut Angabe genug Energie.' }, { t: 'C und A stoßen sich elektrisch ab.', fb: 'Entscheidend ist hier, welches Atom C trifft.' }],
          ok: 'Ein Stoß ist nur erfolgreich, wenn die Energie reicht und die Teilchen passend ausgerichtet sind. Darum führt nur ein kleiner Teil aller Stöße zur Reaktion.' })
      },
      {
        id: 'st2', pts: 2, erst: { max: 1 },
        q: 'Die Teilchen eines Stoffs haben verschieden viel Energie. Reagieren können nur die, deren Energie mindestens die Aktivierungsenergie E<sub>A</sub> erreicht. Warum wirkt schon eine kleine Erwärmung so stark?',
        how: 'Erhöhe die Temperatur.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Energieverteilung der Teilchen bei zwei Temperaturen mit Aktivierungsenergie'), G = sv('g', {}); s.append(G); const EA = 5, X = e => 50 + e * 46, Y = f => 196 - f * 330;
          const f = (e, T) => 2 * Math.sqrt(e / Math.PI) * Math.pow(T, -1.5) * Math.exp(-e / T);
          s.append(sv('path', { d: 'M50 20V196H410', stroke: '#9fb0d8', 'stroke-width': 1.4, fill: 'none' })); tx(s, 410, 214, 'Energie', 'dim sm', 'end'); tx(s, 54, 16, 'Anteil der Teilchen', 'dim sm', 'start');
          s.append(sv('line', { x1: X(EA), y1: 30, x2: X(EA), y2: 196, stroke: '#ffc52e', 'stroke-dasharray': '5 4' })); tx(s, X(EA) + 6, 40, 'E', 'y sm', 'start'); tx(s, X(EA) + 14, 44, 'A', 'y sm', 'start').style.fontSize = '9px';
          const cur = (T, col, fill) => { const P = [], F = [`${X(EA)},196`]; let A = 0; for (let e = 0; e <= 7.8; e += 0.06) { const v = f(e, T); P.push(`${X(e)},${Y(v)}`); if (e >= EA) { F.push(`${X(e)},${Y(v)}`); A += v * 0.06; } } F.push(`${X(7.8)},196`);
            if (fill) G.append(sv('polygon', { points: F.join(' '), fill: col, opacity: 0.35 })); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: col, 'stroke-width': 2 })); return A; };
          const set = k => { G.innerHTML = ''; const a0 = cur(1, '#7fb0ff', k === 0), T = 1 + k * 0.12; if (k) { const a1 = cur(T, '#ff8a80', true); ctx.cap(`${k === 1 ? 'Etwas' : 'Deutlich'} wärmer: Die Fläche rechts von E<sub>A</sub> ist ${(a1 / a0).toFixed(1).replace('.', ',')}-mal so groß (schematisch).`); } else ctx.cap('Blau: Ausgangstemperatur. Nur die Teilchen rechts von E<sub>A</sub> können reagieren.'); };
          slider(ctx, { label: 'Erwärmung', min: 0, max: 2, step: 1, value: 0, fmt: v => ['keine', 'etwas', 'mehr'][v], on: set }); set(0); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Viel mehr Teilchen haben genug Energie für die Reaktion.', ok: 1 }, { t: 'Die Aktivierungsenergie sinkt.', fb: 'E<sub>A</sub> bleibt gleich; die Kurve verschiebt sich.' }, { t: 'Alle Teilchen haben jetzt genug Energie für die Reaktion.', fb: 'Die meisten liegen immer noch links von E<sub>A</sub>.' }],
          ok: 'Die Verteilung (Maxwell-Boltzmann-Verteilung) wird breiter und flacher. Am Rand rechts von E<sub>A</sub> wächst der Anteil sehr stark. Daher die RGT-Regel.' })
      },
      {
        id: 'ste', pts: 2, erst: 3,
        q: 'Lies aus dem Energiediagramm ab: Wie groß ist die Aktivierungsenergie der Reaktion?' + HW('Im Energiediagramm ist die Aktivierungsenergie der Abstand von den Edukten bis zum Gipfel. Der Gipfel heißt Übergangszustand.'),
        how: 'Tippe die drei Punkte an.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Energiediagramm mit Edukten, Übergangszustand und Produkten'), Y = h => 214 - h * 0.92, G = sv('g', {});
          s.append(sv('path', { d: 'M60 214V20', stroke: '#9fb0d8', 'stroke-width': 1.4 })); tx(s, 64, 16, 'H in kJ/mol', 'dim sm', 'start');
          [0, 50, 100, 150, 200].forEach(h => { s.append(sv('path', { d: `M56 ${Y(h)}H62`, stroke: '#9fb0d8' })); tx(s, 52, Y(h) + 4, h, 'dim sm', 'end'); });
          s.append(sv('path', { d: ecurve(70, 330, Y(100), Y(40), Y(180)), fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.6 }), G);
          [[110, 100, 'Edukte'], [235, 180, 'Übergangszustand'], [370, 40, 'Produkte']].forEach(([x, h, n]) => { const g = sv('g', {}), lab = sv('g', { opacity: 0 }), c = sv('circle', { cx: x, cy: Y(h), r: 9, fill: '#ffc52e', opacity: 0.85 });
            lab.append(sv('path', { d: `M${x} ${Y(h)}H60`, stroke: '#ffc52e', 'stroke-dasharray': '4 4' })); tx(lab, Math.min(x, 350), Y(h) - 14, `${n}: ${h} kJ/mol`, 'y sm'); const hit = sv('circle', { cx: x, cy: Y(h), r: 22, fill: 'transparent' }); g.append(lab, c, hit); G.append(g);
            tap(hit, () => { const v = lab.getAttribute('opacity') === '1'; lab.setAttribute('opacity', v ? 0 : 1); }, n); });
          ctx.cap('Gelbe Punkte antippen: Wert ein- und ausblenden.'); return s;
        },
        ui: Task.num({ sym: '<i>E</i><sub>A</sub>', post: 'kJ/mol', v: 80, tol: 0, nopm: true, diag: v => v === 180 ? 'Das ist die Lage des Gipfels. Gesucht ist der Abstand von den Edukten bis dorthin.' : v === 140 ? 'Das ist der Abstand von den Produkten bis zum Gipfel.' : v === 60 ? 'Das ist der Unterschied zwischen Edukten und Produkten, also ΔH.' : null,
          ok: `${Z('E<sub>A</sub> = 180 kJ/mol − 100 kJ/mol = 80 kJ/mol')}. Die Reaktionsenthalpie ist ${Z('ΔH = 40 kJ/mol − 100 kJ/mol = −60 kJ/mol')}: Die Reaktion ist exotherm.` })
      },
      {
        id: 'stk', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Milch steht in der Küche bei 25 °C oder im Kühlschrank bei 5 °C. Um welchen Faktor laufen die Reaktionen, durch die sie verdirbt, im Kühlschrank langsamer? Nutze die RGT-Regel.',
        how: 'Kühle die Milch ab.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Balken für die Geschwindigkeit der Verderbnisreaktionen bei 25, 15 und 5 °C'), G = sv('g', {}); s.append(G); tx(s, 210, 18, 'Geschwindigkeit der Verderbnisreaktionen', 'dim sm');
          const set = T => { G.innerHTML = ''; [25, 15, 5].forEach((t, i) => { const h = 160 / Math.pow(2, (25 - t) / 10), x = 70 + i * 110; if (t >= T) { G.append(sv('rect', { x, y: 190 - h, width: 70, height: h, fill: t === T ? '#7fb0ff' : '#5058b0' })); } tx(G, x + 35, 208, t + ' °C', t === T ? 'sm' : 'dim sm'); }); };
          slider(ctx, { label: 'Temperatur', min: 5, max: 25, step: 10, value: 25, fmt: v => v + ' °C', on: set }); set(25); return s;
        },
        ui: Task.num({ sym: 'Faktor', v: 4, tol: 0, nopm: true, diag: v => v === 2 ? 'Es sind 20 K weniger, also zwei Schritte zu 10 K.' : v === 20 ? 'Die Regel geht in Schritten zu 10 K: jeder Schritt halbiert.' : null,
          ok: `20 K kälter sind zwei Schritte zu 10 K: ${Z('2 · 2 = 4')}. Die Milch hält im Kühlschrank etwa viermal so lange.` })
      },
      {
        id: 'sts', pts: 2, erst: 2,
        q: 'Ein Häufchen Mehl brennt kaum. Wird das Mehl in einer Dose über einer Kerze aufgewirbelt, verbrennt es explosionsartig. Warum?',
        how: 'Zünde das Häufchen an, dann wirble das Mehl auf.',
        scene: ctx => {
          const s = XBILD(ctx, 'Blechdose mit Deckel, darin eine Kerze und ein Trichter mit Mehl, angeschlossen an einen Gummiball', 120, 320), G = xg(s, ''), F = xg(s, ''); let p = -1, heap = 0;
          const draw = () => { const q = p < 0 ? 0 : p, lid = q > 1 ? Math.min(140, (q - 1) * 260) : 0;
            G.innerHTML = `<rect x="150" y="220" width="200" height="172" rx="4" fill="#9aa3b4" opacity=".25" stroke="#c8ccd6" stroke-width="3"/><rect x="${144}" y="${210 - lid}" width="212" height="12" rx="3" fill="#c8ccd6" stroke="#8a93a6" transform="rotate(${-lid / 6} 250 ${216 - lid})"/>`
              + XKERZE(310, 60, 1) + `<path d="M200 392V350L184 330H232L216 350V392" fill="#c8ccd6" stroke="#8a93a6"/><ellipse cx="208" cy="333" rx="18" ry="4" fill="#f4f1ea"/><path d="M208 392V406H60" stroke="#3b4256" stroke-width="5" fill="none"/><ellipse cx="44" cy="400" rx="22" ry="16" fill="#a83a2a"/>`
              + (heap ? `<path d="M240 392q14 -16 28 0z" fill="${heap > 1 ? '#5a3a20' : '#f4f1ea'}"/>` : '') + XL(380, 260, 'Blechdose', 348, 280, '', 1) + XL(40, 300, 'Mehl im Trichter', 196, 334, '', 1) + XL(10, 360, 'Gummiball', 40, 384, '', 1);
            F.innerHTML = ''; if (q > 0 && q < 1.4) { const n = Math.floor(120 * Math.min(1, q * 2)); let m = ''; for (let i = 0; i < n; i++) { const h = v => { const z = Math.sin(v) * 43758.5453; return z - Math.floor(z); }; m += `<circle cx="${(158 + 184 * h(i * 12.99)).toFixed(1)}" cy="${(226 + 160 * h(i * 78.23)).toFixed(1)}" r="1.6" fill="#f4f1ea"/>`; } F.innerHTML = m + (q > 0.8 ? `<rect x="152" y="222" width="196" height="168" fill="url(#x-hell)" opacity="${Math.min(1, (q - 0.8) * 3)}"/>` : ''); } };
          ctx.add({ tick(dt) { if (p < 0 || p > 1.6) return; p += dt * 0.8; draw(); if (p > 1.6) ctx.cap('Der Staub verbrennt in einem Augenblick. Der Druck schleudert den Deckel weg.'); } });
          sbtn(ctx, 'Häufchen anzünden', () => { p = -1; heap = 1; draw(); ctx.cap('Das Häufchen liegt vor der Kerze und verkohlt langsam an der Oberfläche.'); ctx.later(() => { heap = 2; draw(); }, REDUCED ? 0 : 1500); });
          sbtn(ctx, 'Mehl aufwirbeln', () => { heap = 0; p = 0; draw(); ctx.cap(''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Jedes Staubkorn ist rundum von Luft umgeben.', ok: 1 }, { t: 'Beim Aufwirbeln wird das Mehl wärmer.', fb: 'Das Aufwirbeln verteilt das Mehl, es erwärmt es kaum.' }, { t: 'Aufgewirbeltes Mehl wird zu einem anderen Stoff.', fb: 'Es ist derselbe Stoff, nur fein verteilt.' }],
          ok: 'Fein verteilt trifft der Sauerstoff überall auf Mehl: Unzählige Stöße gleichzeitig, die Reaktion läuft in einem Augenblick ab. Darum sind Funken und offenes Feuer in Mühlen und Getreidesilos verboten.' })
      },
    ]
  },
  {
    block: 5, title: 'Katalyse', sub: 'C12 6',
    steps: [
      /*@ein*/
      { id: 'ka0e1', pts: 1, ein: 1, erst: 2,
        q: 'Ein Zuckerwürfel lässt sich mit einer Flamme nicht anzünden, er schmilzt nur. Mit etwas Asche darauf brennt er mit blauer Flamme. Was bewirkt die Asche?',
        how: 'Halte die Flamme an den Zucker, einmal ohne, einmal mit Asche.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Zuckerwürfel auf einer Porzellanschale, daneben eine Flamme'), G = sv('g', {}); s.append(G); let m = 0, p = 0;
          const draw = () => { G.innerHTML = ''; G.append(sv('path', { d: 'M110 160a100 26 0 0 0 200 0z', fill: '#f1f3f8', stroke: '#b9c0cc' }));
            const melt = m === 1 ? Math.min(1, p) : 0, h = 40 - 14 * melt; { const q = sv('g', {}), f = (a, b) => XMIX(a, b, melt), y = 158 - h; q.innerHTML = `<rect x="184" y="${y}" width="40" height="${h}" fill="${f('#f8f8f2', '#b8743a')}"/><path d="M184 ${y}l12 -9h40l-12 9z" fill="${f('#ffffff', '#d09050')}"/><path d="M224 ${y}l12 -9v${h}l-12 9z" fill="${f('#c8ccd8', '#8a4e20')}"/>` + [...Array(14)].map((_, i) => `<circle cx="${188 + (i * 11) % 34}" cy="${(y + 5 + (i * 7) % (h - 8)).toFixed(1)}" r="1" fill="#b9c0cc" opacity="${(0.9 * (1 - melt)).toFixed(2)}"/>`).join(''); G.append(q); }
            if (m === 2) { for (let i = 0; i < 9; i++) G.append(sv('circle', { cx: 192 + (i * 13) % 36, cy: 122 + (i * 7) % 6, r: 2, fill: '#6a6e78' })); if (p > 0.4) G.append(sv('path', { d: flamePath(210, 118, 22, 40), fill: '#6f8fff', opacity: 0.75 })); }
            if (m && p < 1) G.append(sv('path', { d: flamePath(160, 150, 12, 34), fill: '#ffc52e', opacity: 0.9 })); };
          ctx.add({ tick(dt) { if (m && p < 2) { p += dt * 0.6; draw(); } } });
          sbtn(ctx, 'Ohne Asche', () => { m = 1; p = 0; draw(); ctx.cap('Der Zucker schmilzt und wird braun, eine Flamme entsteht nicht.'); });
          sbtn(ctx, 'Mit Asche', () => { m = 2; p = 0; draw(); ctx.cap('Der Zucker brennt weiter. Die Asche bleibt übrig.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie beschleunigt die Verbrennung, ohne zu verbrennen.', ok: 1 }, { t: 'Sie brennt selbst und entzündet dadurch den Zucker.', fb: 'Asche ist schon verbrannt, sie bleibt nach dem Versuch übrig.' }, { t: 'Sie liefert den Sauerstoff.', fb: 'Der Sauerstoff kommt aus der Luft.' }],
          ok: 'Ein Stoff, der eine Reaktion beschleunigt und danach unverändert vorliegt, heißt Katalysator.' })
      },
      /*@/ein*/
      {
        id: 'st3', pts: 2, erst: 1,
        q: 'Ein Katalysator beschleunigt eine Reaktion und liegt danach unverändert vor. Was verändert er nicht?',
        how: 'Vergleiche den Weg mit und ohne Katalysator.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Energiediagramm einer Reaktion mit und ohne Katalysator'), G = sv('g', {}); s.append(G); let kat = false;
          const draw = () => { G.innerHTML = ''; G.append(sv('path', { d: 'M40 200V20', stroke: '#9fb0d8', 'stroke-width': 1.4 })); tx(G, 34, 16, 'H', 'dim sm');
            G.append(sv('path', { d: ecurve(60, 330, 120, 170, 40), fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 })); if (kat) G.append(sv('path', { d: ecurve(60, 330, 120, 170, 90), fill: 'none', stroke: '#5fd17a', 'stroke-width': 2.4 }));
            G.append(sv('path', { d: `M110 120V${kat ? 96 : 46}M104 ${kat ? 102 : 52}L110 ${kat ? 92 : 42}L116 ${kat ? 102 : 52}`, stroke: '#ffc52e', 'stroke-width': 2, fill: 'none' }), sv('path', { d: `M104 ${kat ? 90 : 40}H225M126 120H376`, stroke: '#9fb0d8', 'stroke-dasharray': '3 4', fill: 'none' })); tx(G, 100, 84, 'E', 'y sm', 'end'); tx(G, 101, 88, 'A', 'y sm', 'start').style.fontSize = '9px';
            G.append(sv('path', { d: 'M370 120V162M364 156L370 166L376 156', stroke: '#ff8a80', 'stroke-width': 2, fill: 'none' })); tx(G, 380, 146, 'ΔH', 'r sm', 'start'); tx(G, 62, 142, 'Edukte', 'dim sm', 'start'); tx(G, 390, 190, 'Produkte', 'dim sm', 'end'); };
          sbtn(ctx, 'mit Katalysator', b => { kat = !kat; b.textContent = kat ? 'ohne Katalysator' : 'mit Katalysator'; draw(); ctx.cap(kat ? 'Grün: der Weg über den Katalysator. Die Schwelle ist niedriger.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Reaktionsenthalpie ΔH', ok: 1 }, { t: 'Die Aktivierungsenergie', fb: 'Sie wird gerade gesenkt.' }, { t: 'Den Reaktionsweg', fb: 'Der Katalysator eröffnet einen anderen Weg mit niedrigerer Schwelle.' }],
          ok: 'Anfang und Ende bleiben gleich, also auch ΔH. Der Katalysator senkt die Aktivierungsenergie, dadurch reagiert ein größerer Teil der Teilchen.' })
      },
      {
        id: 'kaw', pts: 2, erst: 3, done: REV,
        q: 'Braunstein zersetzt Wasserstoffperoxid zu Wasser und Sauerstoff. Vorher wiegt der Braunstein 0,50 g. Was zeigt die Waage, wenn man ihn danach abfiltriert, trocknet und wiegt?',
        how: 'Führe den Versuch durch.',
        scene: ctx => {
          const s = XBILD(ctx, 'Waage mit Wägeschiffchen, Standzylinder mit Wasserstoffperoxid-Lösung', 120, 320), G = xg(s, ''); let st = 0, f = 0, gel = false;
          const pr = ctx.reveal; ctx.reveal = () => { if (pr) pr(); gel = true; draw(); };
          const draw = () => { const anz = st === 0 ? '0,00' : st === 1 ? '0,50' : st === 2 ? '0,00' : gel ? '0,50' : '?,??';
            G.innerHTML = XWAAGE(130, 0, anz) + ((st === 1 || st === 3) ? `<path d="M100 364h60l-6 -8h-48z" fill="#e8e4dc"/><path d="M110 358q20 -10 40 0z" fill="#2f2622"/>` : `<path d="M100 364h60l-6 -8h-48z" fill="#e8e4dc"/>`)
              + XZYL(340, 200, 80, 192, 0.35, '#cfe3ff') + (st === 2 ? `<rect x="342" y="${325 - 120 * f}" width="76" height="${120 * f}" fill="#f1f3f8" opacity=".85"/><rect x="346" y="384" width="68" height="6" fill="#2f2622"/>` : '')
              + XL(20, 260, 'Waage', 90, 376, 'Anzeige in g', 1) + XL(330, 170, st === 3 ? 'Wasser' : 'Wasserstoffperoxid', 360, 360, st === 3 ? 'nach dem Filtrieren' : 'Lösung, 3 %') ; };
          ctx.add({ tick(dt) { if (st === 2 && f < 1) { f = Math.min(1, f + dt / 2.5); draw(); } } });
          sbtn(ctx, 'Braunstein wiegen', () => { st = 1; f = 0; draw(); ctx.cap('0,50 g Braunstein liegen auf dem Wägeschiffchen.'); });
          sbtn(ctx, 'In die Lösung geben', () => { st = 2; f = 0; draw(); ctx.cap('Die Lösung schäumt: Sauerstoff entweicht.'); });
          sbtn(ctx, 'Abfiltrieren, trocknen, wiegen', () => { st = 3; draw(); ctx.cap('Der Braunstein liegt wieder auf der Waage.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: '0,50 g, genauso viel wie vorher', ok: 1 }, { t: 'Weniger, ein Teil wurde verbraucht', fb: 'Der Braunstein wird nicht verbraucht. Er hat nur die Zersetzung beschleunigt.' }, { t: 'Mehr, er hat Sauerstoff aufgenommen', fb: 'Der Sauerstoff entweicht als Gas.' }],
          ok: `Der Braunstein ist ein Katalysator: Er wird nicht verbraucht und lässt sich wieder verwenden. ${Z('2 H₂O₂ → 2 H₂O + O₂')}` })
      },
      {
        id: 'st4', pts: 2, erst: 2,
        q: 'Liegen Katalysator und Edukte in derselben Phase vor, spricht man von homogener Katalyse, sonst von heterogener. Ordne zu.' + HW('Phase: ein einheitlicher Bereich eines Stoffgemischs, zum Beispiel ein Feststoff, eine Lösung oder ein Gas.'),
        how: 'Gib die beiden Katalysatoren zu Wasserstoffperoxid-Lösung.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Standzylinder mit Wasserstoffperoxid-Lösung; Braunstein-Pulver und Kaliumiodid-Lösung als Katalysatoren', 120, 320), G = xg(s, ''); let k = [0, 0];
          const draw = () => { G.innerHTML = [[150, 'Braunstein', '#3a2f2a'], [370, 'Kaliumiodid-Lösung', '#c8a040']].map(([x, n, c], i) => XZYL(x - 36, 200, 72, 192, 0.35, '#cfe3ff') + (k[i] ? `<rect x="${x - 34}" y="${392 - 67 - 100 * k[i]}" width="68" height="${100 * k[i]}" fill="${i ? '#f3e3a0' : '#f1f3f8'}" opacity=".85"/>` : '') + (i === 0 && k[0] ? `<rect x="${x - 30}" y="380" width="60" height="8" fill="${c}"/>` : '') + `<text x="${x}" y="416" font-size="13" fill="#dfe6f5" text-anchor="middle">${n}</text>`).join(''); };
          ctx.add({ tick(dt) { let ch = false; k.forEach((v, i) => { if (v > 0 && v < 1) { k[i] = Math.min(1, v + dt / 2); ch = true; } }); if (ch) draw(); } });
          sbtn(ctx, 'Braunstein zugeben', b => { b.disabled = true; k[0] = 0.01; ctx.cap('Das schwarze Pulver liegt fest am Boden. Die Lösung schäumt: Sauerstoff entsteht.'); });
          sbtn(ctx, 'Kaliumiodid zugeben', b => { b.disabled = true; k[1] = 0.01; ctx.cap('Die gelöste Iodid-Lösung mischt sich ein, auch hier schäumt es.'); }); draw(); return s;
        },
        ui: Task.classify({ cats: ['homogen', 'heterogen'],
          items: [{ t: 'Braunstein-Pulver in Wasserstoffperoxid-Lösung', a: 1 }, { t: 'Iodid-Ionen in Wasserstoffperoxid-Lösung', a: 0 }, { t: 'Platin im Autoabgaskatalysator, die Abgase strömen vorbei', a: 1 }, { t: 'Schwefelsäure in einem flüssigen Gemisch aus Säure und Alkohol', a: 0 }],
          ok: 'Der Autoabgaskatalysator wandelt CO, unverbrannte Kohlenwasserstoffe und Stickoxide an der Oberfläche von Platinmetallen in CO₂, H₂O und N₂ um. Die Metalle sind selten; ihr Abbau belastet die Umwelt, darum werden sie recycelt.' })
      },
      {
        id: 'kaz', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Iodid-Ionen beschleunigen den Zerfall von Wasserstoffperoxid. Dabei entsteht kurz ein Zwischenstoff, das Hypoiodit-Ion IO⁻. Ergänze die beiden Schritte.',
        how: 'Lass die Reaktion in Teilschritten ablaufen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Teilchenbild: Wasserstoffperoxid-Moleküle und ein Iodid-Ion reagieren in zwei Teilschritten'), G = sv('g', {}); s.append(G); let st = 0;
          const A = (x, y, r, c, t) => { G.append(sv('circle', { cx: x, cy: y, r, fill: c })); if (t) tx(G, x, y + 4, t, 'sm').style.fill = '#0b1022'; };
          const per = (x, y) => { G.append(sv('line', { x1: x - 10, y1: y, x2: x + 10, y2: y, stroke: '#d4dcf0', 'stroke-width': 3 })); A(x - 10, y, 9, '#ff7a7a', 'O'); A(x + 10, y, 9, '#ff7a7a', 'O'); A(x - 22, y - 9, 6, '#eef2fb'); A(x + 22, y + 9, 6, '#eef2fb'); };
          const was = (x, y) => { A(x - 11, y + 8, 6, '#eef2fb'); A(x + 11, y + 8, 6, '#eef2fb'); A(x, y, 9, '#ff7a7a', 'O'); };
          const jod = (x, y) => { A(x, y, 14, '#b07cff', 'I'); lad(G, x, y, '−', -45, 20, 'sm'); };
          const hyp = (x, y) => { A(x - 8, y, 14, '#b07cff', 'I'); A(x + 14, y, 9, '#ff7a7a', 'O'); lad(G, x + 14, y, '−', -45, 15, 'sm'); };
          const sau = (x, y) => { A(x - 9, y, 9, '#ff7a7a', 'O'); A(x + 9, y, 9, '#ff7a7a', 'O'); };
          const T = ['Ausgangslage: zwei H₂O₂-Moleküle und ein Iodid-Ion.', '1. Teilschritt: Das Iodid-Ion holt sich ein O-Atom. Wasser und der Zwischenstoff entstehen.', '2. Teilschritt: Der Zwischenstoff reagiert mit dem zweiten H₂O₂. Das Iodid-Ion ist wieder frei.'];
          const draw = () => { G.innerHTML = ''; tx(G, 210, 196, ['vorher', 'nach dem 1. Teilschritt', 'nach dem 2. Teilschritt'][st], 'dim sm');
            if (st === 0) { per(90, 90); jod(190, 90); per(320, 90); }
            if (st === 1) { was(80, 90); hyp(185, 90); per(320, 90); }
            if (st === 2) { was(80, 90); was(150, 90); sau(240, 90); jod(330, 90); } ctx.cap(T[st]); };
          sbtn(ctx, 'Nächster Teilschritt', () => { st = (st + 1) % 3; draw(); }); draw(); return s;
        },
        ui: Task.slots({ reuse: true, html: 'H₂O₂ + I⁻ → H₂O + [[0]]<br>H₂O₂ + [[1]] → H₂O + O₂ + [[2]]', chips: [C('IO⁻', 'IO⁻'), C('I⁻', 'I⁻'), C('I₂', 'I₂'), C('O₂', 'O₂')], want: ['IO⁻', 'IO⁻', 'I⁻'],
          ok: 'Der Katalysator bildet mit einem Edukt einen Zwischenstoff und wird im zweiten Teilschritt zurückgebildet. Zusammen: 2 H₂O₂ → 2 H₂O + O₂. Das Iodid-Ion steht auf keiner Seite der Gesamtgleichung.' })
      },
      {
        id: 'kae', pts: 2, erst: 2,
        q: 'Mit Katalysator zeigt das Energiediagramm zwei niedrige Berge statt eines hohen. Was liegt im Tal zwischen den beiden Bergen vor?',
        how: 'Lass die Reaktion mit und ohne Katalysator ablaufen.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Energiediagramm: ein hoher Berg ohne Katalysator, zwei niedrige Berge mit Katalysator'), K = 'M60 150H110C130 150 135 92 150 92C165 92 180 126 200 126C220 126 235 98 250 98C265 98 280 190 300 190H400';
          s.append(sv('path', { d: 'M40 214V20', stroke: '#9fb0d8', 'stroke-width': 1.4 })); tx(s, 44, 16, 'H', 'dim sm', 'start');
          const p0 = sv('path', { d: ecurve(60, 340, 150, 190, 40), fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), p1 = sv('path', { d: K, fill: 'none', stroke: '#5fd17a', 'stroke-width': 2.6, opacity: 0 }), ball = sv('circle', { r: 8, fill: '#ffc52e', cx: 60, cy: 142 });
          s.append(p0, p1, ball); tx(s, 62, 172, 'Edukte', 'dim sm', 'start'); tx(s, 400, 208, 'Produkte', 'dim sm', 'end'); let kat = false, p = -1, L = 0, lv = 0;
          const prep = () => { const P = kat ? p1 : p0; L = P.getTotalLength(); lv = 0; let best = 1e9; for (let i = 0; i <= 200; i++) { const q = P.getPointAtLength(L * i / 200); if (q.x > 170 && q.x < 230 && Math.abs(q.x - 200) < best) { best = Math.abs(q.x - 200); lv = L * i / 200; } } };
          const at = l => { const q = (kat ? p1 : p0).getPointAtLength(l); ball.setAttribute('cx', q.x); ball.setAttribute('cy', q.y - 8); };
          ctx.add({ tick(dt) { if (p < 0 || p > 1.4) return; p += dt * 0.35; const l = !kat ? L * Math.min(1, p / 1.4) : p < 0.5 ? lv * p / 0.5 : p < 0.9 ? lv : lv + (L - lv) * Math.min(1, (p - 0.9) / 0.5); at(l); } });
          sbtn(ctx, 'mit Katalysator', b => { kat = !kat; b.textContent = kat ? 'ohne Katalysator' : 'mit Katalysator'; p1.setAttribute('opacity', kat ? 1 : 0); p0.setAttribute('opacity', kat ? 0.35 : 1); p = -1; prep(); at(0); ctx.cap(kat ? 'Grün: der Weg über den Katalysator.' : ''); });
          sbtn(ctx, 'Reaktion ablaufen lassen', () => { prep(); p = 0; at(0); }); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Zwischenstoff aus Edukt und Katalysator', ok: 1 }, { t: 'Die fertigen Produkte der Reaktion', fb: 'Die Produkte liegen ganz rechts, am Ende des Weges.' }, { t: 'Der Übergangszustand mit der höchsten Energie', fb: 'Übergangszustände sind die Gipfel, nicht das Tal.' }],
          ok: 'Jeder Teilschritt hat seinen eigenen, niedrigen Berg. Im Tal liegt der Zwischenstoff, beim Iodid-Ion das Hypoiodit-Ion. Anfang und Ende bleiben gleich, also auch ΔH.' })
      },
      {
        id: 'kao', pts: 2, erst: { max: 1 },
        q: 'Im Autoabgaskatalysator strömt das Abgas durch tausende feine Kanäle. Ihre Wände sind mit wenig Platin beschichtet. Warum diese Bauweise?',
        how: 'Starte den Motor und verändere die Temperatur.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Längsschnitt durch einen Autoabgaskatalysator mit vielen feinen Kanälen, daneben der Querschnitt'), W = sv('g', {}), D = sv('g', {}); let an = false, T = 0; const P = [];
          s.append(sv('rect', { x: 20, y: 102, width: 100, height: 26, fill: '#5a6278' }), sv('rect', { x: 300, y: 102, width: 100, height: 26, fill: '#5a6278' }), sv('rect', { x: 110, y: 58, width: 200, height: 114, rx: 14, fill: '#8a93a6' }), sv('rect', { x: 120, y: 66, width: 180, height: 98, fill: '#e8dcc0' }));
          for (let y = 70; y <= 160; y += 10) s.append(sv('rect', { x: 120, y: y - 2, width: 180, height: 4, fill: '#cbb894' }));
          for (let i = 0; i < 60; i++) s.append(sv('circle', { cx: 124 + (i * 37) % 172, cy: 70 + 10 * (i % 10) + (i % 2 ? 2.4 : -2.4), r: 1.1, fill: '#4a4e58' }));
          s.append(sv('circle', { cx: 372, cy: 44, r: 30, fill: '#e8dcc0', stroke: '#8a93a6', 'stroke-width': 4 })); for (let k = -24; k <= 24; k += 8) s.append(sv('path', { d: `M${372 + k} ${44 - Math.sqrt(900 - k * k)}V${44 + Math.sqrt(900 - k * k)}M${372 - Math.sqrt(900 - k * k)} ${44 + k}H${372 + Math.sqrt(900 - k * k)}`, stroke: '#cbb894', 'stroke-width': 1.6 })); tx(s, 372, 92, 'Querschnitt', 'dim sm');
          s.append(D); tx(s, 210, 190, 'Rot: CO, NO, Kohlenwasserstoffe', 'dim sm'); tx(s, 210, 206, 'Grün: CO₂, N₂, H₂O', 'dim sm'); tx(s, 70, 96, 'Abgas', 'dim sm'); tx(s, 360, 146, 'zum Auspuff', 'dim sm');
          for (let i = 0; i < 28; i++) { const c = sv('circle', { r: 3, fill: '#ff8a80' }); D.append(c); P.push({ x: 20 + (i * 53) % 380, y: 0, c, ok: false }); }
          const lane = p => { p.y = p.x < 120 || p.x > 300 ? 106 + Math.random() * 18 : 75 + 10 * Math.floor(Math.random() * 9); };
          P.forEach(p => { lane(p); p.ok = p.x > 220 && T; });
          ctx.add({ tick(dt) { if (!an) return; P.forEach(p => { const ox = p.x; p.x += dt * 90; if ((ox < 120 && p.x >= 120) || (ox < 300 && p.x >= 300)) lane(p); if (p.x > 400) { p.x = 20; p.ok = false; lane(p); } if (T && p.x > 160 && p.x < 300 && !p.ok && Math.random() < dt * 3) p.ok = true;
              p.c.setAttribute('cx', p.x); p.c.setAttribute('cy', p.y); p.c.setAttribute('fill', p.ok ? '#5fd17a' : '#ff8a80'); }); } });
          P.forEach(p => { p.c.setAttribute('cx', p.x); p.c.setAttribute('cy', p.y); });
          sbtn(ctx, 'Motor an', b => { an = !an; b.textContent = an ? 'Motor aus' : 'Motor an'; });
          slider(ctx, { label: 'Temperatur', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? 'betriebswarm, 400 °C' : 'kalt, 20 °C', on: v => { T = v; ctx.cap(v ? 'Warm: An den Platin-Teilchen werden die Schadstoffe umgesetzt.' : 'Kalt: Das Abgas strömt fast unverändert hindurch.'); } }); return s;
        },
        ui: Task.mc({ opts: [{ t: 'So treffen viele Abgasteilchen auf das Platin.', ok: 1 }, { t: 'Die Kanäle bremsen das Abgas, damit es abkühlt.', fb: 'Der Katalysator braucht Wärme. Er wirkt erst, wenn er heiß ist.' }, { t: 'Das Platin soll mit dem Abgas verbrennen.', fb: 'Ein Katalysator wird nicht verbraucht.' }],
          ok: 'Die Kanalwände bieten eine riesige Fläche, auf der sehr wenig Platin verteilt ist. Wirksam wird der Katalysator erst bei Betriebstemperatur, ab etwa 300 °C. Kurzstrecken mit kaltem Motor belasten die Luft daher besonders.' })
      },
      {
        id: 'kaa', pts: 2, erst: 2,
        q: 'Im Katalysator reagieren Kohlenstoffmonooxid und Stickstoffmonooxid zu ungiftigen Gasen. Ergänze die Gleichungen. Auf beiden Seiten müssen gleich viele Atome jeder Sorte stehen.',
        how: 'Lass beide Reaktionen im Teilchenbild ablaufen und zähle die Atome.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Teilchenbild: Kohlenstoff-, Sauerstoff- und Stickstoffatome vor und nach den Reaktionen'), G = sv('g', {}); s.append(G); const st = [0, 0];
          const A = (x, y, k) => { const [r, c] = { C: [10, '#5a5e68'], O: [9, '#ff7a7a'], N: [9, '#7fb0ff'] }[k]; G.append(sv('circle', { cx: x, cy: y, r, fill: c, stroke: '#0b1022' })); };
          const M = (x, y, ks) => ks.split('').forEach((k, i) => A(x + i * 16, y, k));
          const draw = () => { G.innerHTML = ''; tx(G, 14, 24, 'Reaktion 1', 'dim sm', 'start'); tx(G, 14, 124, 'Reaktion 2', 'dim sm', 'start');
            if (!st[0]) { M(60, 64, 'CO'); M(130, 64, 'CO'); M(210, 64, 'OO'); } else { M(80, 64, 'OCO'); M(190, 64, 'OCO'); }
            if (!st[1]) { M(40, 164, 'NO'); M(100, 164, 'NO'); M(170, 164, 'CO'); M(230, 164, 'CO'); } else { M(60, 164, 'NN'); M(130, 164, 'OCO'); M(220, 164, 'OCO'); }
            [['C', 'Kohlenstoff'], ['O', 'Sauerstoff'], ['N', 'Stickstoff']].forEach(([k, n], i) => { A(330, 60 + i * 30, k); tx(G, 346, 65 + i * 30, n, 'dim sm', 'start'); }); };
          ['Reaktion 1', 'Reaktion 2'].forEach((n, i) => sbtn(ctx, n, () => { st[i] ^= 1; draw(); ctx.cap(st[i] ? `${n}: nachher` : `${n}: vorher`); })); draw(); return s;
        },
        ui: Task.slots({ reuse: true, html: '[[0]] CO + O₂ → [[1]] CO₂<br>2 NO + 2 CO → [[2]] + 2 CO₂', chips: [C('1', '1'), C('2', '2'), C('3', '3'), C('N₂', 'N₂'), C('NO₂', 'NO₂'), C('O₂', 'O₂')], want: ['2', '2', 'N₂'],
          ok: 'Aus giftigem CO wird CO₂, aus NO wird Stickstoff N₂, der Hauptbestandteil der Luft. Unverbrannte Kohlenwasserstoffe werden zu CO₂ und H₂O.' })
      },
      {
        id: 'kab', pts: 2, erst: 2,
        q: 'Kartoffeln enthalten das Enzym Katalase, einen Katalysator aus der Natur. Es zersetzt Wasserstoffperoxid. Warum schäumt es mit gekochter Kartoffel nicht?' + HW('Enzyme sind Eiweißstoffe (Proteine). Hitze verändert ihre Gestalt dauerhaft.'),
        how: 'Gib je ein Kartoffelstück in die Lösung.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Reagenzgläser mit Wasserstoffperoxid-Lösung im Ständer', 150, 290), G = xg(s, ''); const k = [0, 0], f = [0, 0];
          xg(s, XRGST(190, 2, 140) + XL(360, 190, 'Wasserstoffperoxid', 340, 330, 'Lösung, 3 %'));
          const draw = () => { G.innerHTML = [190, 330].map((x, i) => XRG(x, 220, 172, 40, 0.45, '#cfe3ff', 0.4) + (k[i] ? `<rect x="${x - 10}" y="374" width="20" height="10" rx="3" fill="${i ? '#d9c08a' : '#efe2b8'}" stroke="#a8925c"/>` : '') + (f[i] > 0 ? `<rect x="${x - 17}" y="${315 - 80 * f[i]}" width="34" height="${80 * f[i]}" fill="#f1f3f8" opacity=".85"/>` : '') + `<text x="${x}" y="416" font-size="13" fill="#dfe6f5" text-anchor="middle">${k[i] ? (i ? 'gekocht' : 'roh') : 'ohne Kartoffel'}</text>`).join(''); };
          ctx.add({ tick(dt) { if (k[0] && f[0] < 1) { f[0] = Math.min(1, f[0] + dt / 3); draw(); } } });
          sbtn(ctx, 'Rohe Kartoffel', () => { k[0] = 1; f[0] = 0; draw(); ctx.cap('Es schäumt kräftig: Sauerstoff entsteht.'); });
          sbtn(ctx, 'Gekochte Kartoffel', () => { k[1] = 1; draw(); ctx.cap('Nichts geschieht.'); });
          sbtn(ctx, 'Gläser leeren', () => { k[0] = k[1] = 0; f[0] = 0; draw(); ctx.cap(''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beim Kochen wurde das Enzym zerstört.', ok: 1 }, { t: 'Die gekochte Kartoffel ist zu weich.', fb: 'Entscheidend ist nicht die Festigkeit, sondern das Enzym.' }, { t: 'Das Enzym wurde beim Kochen verbraucht.', fb: 'Ein Katalysator wird nicht verbraucht. Hitze verändert aber die Gestalt des Enzyms.' }],
          ok: 'Enzyme arbeiten nur in ihrer richtigen Gestalt. Katalase schützt Zellen: Sie zerlegt das giftige Wasserstoffperoxid, das im Stoffwechsel entsteht.' })
      },
      {
        id: 'stz', pts: 2, erst: 5,
        q: 'Was bewirkt jede Maßnahme vor allem? Ordne zu.',
        how: 'Probiere jede Maßnahme aus und vergleiche die Balken mit vorher.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Links Teilchen im Gefäß, rechts Balken für Zahl der Stöße, Wucht der Stöße und Aktivierungsenergie'), G = sv('g', {}), R = sv('g', {}), r = RND(5); s.append(G, R); let P = [], B = [14, 14, 134, 180], v = 45;
          // Balken: Zahl der Stöße, Anteil energiereicher Stöße, Aktivierungsenergie; vorher je 1
          const bal = W => { R.innerHTML = ''; [['Stöße pro Sekunde', '#7fb0ff'], ['Anteil heftiger Stöße', '#ff8a80'], ['Aktivierungsenergie', '#5fd17a']].forEach(([n, c], i) => { const y = 34 + i * 58; tx(R, 176, y - 8, n, 'sm', 'start'); R.append(sv('rect', { x: 176, y, width: 226, height: 22, rx: 4, fill: '#0c0640' }), sv('rect', { x: 176, y, width: 90 * W[i], height: 22, rx: 4, fill: c }), sv('path', { d: `M266 ${y - 4}V${y + 26}`, stroke: '#ffc52e', 'stroke-width': 2, 'stroke-dasharray': '4 3' })); }); tx(R, 266, 200, 'gelb: vorher', 'y sm'); };
          const bau = (n, box, extra) => { G.innerHTML = ''; P = []; B = box; G.append(sv('rect', { x: B[0], y: B[1], width: B[2], height: B[3], rx: 6, fill: '#0c0640', stroke: '#d4dcf0', 'stroke-width': 1.8 })); (extra || []).forEach(([x, y, w, h, c]) => G.append(sv('rect', { x, y, width: w, height: h, fill: c, stroke: '#0d1630' }))); for (let i = 0; i < n; i++) { const e = sv('circle', { r: 5, fill: i % 2 ? '#ff8a80' : '#7fb0ff' }), a = r() * 6.28; G.append(e); P.push({ e, x: B[0] + 8 + r() * (B[2] - 16), y: B[1] + 8 + r() * (B[3] - 16), vx: Math.cos(a), vy: Math.sin(a) }); } step(0); };
          const step = dt => P.forEach(p => { p.x += p.vx * v * dt; p.y += p.vy * v * dt; if (p.x < B[0] + 6 || p.x > B[0] + B[2] - 6) { p.vx *= -1; p.x = clamp(p.x, B[0] + 6, B[0] + B[2] - 6); } if (p.y < B[1] + 6 || p.y > B[1] + B[3] - 6) { p.vy *= -1; p.y = clamp(p.y, B[1] + 6, B[1] + B[3] - 6); } p.e.setAttribute('cx', p.x.toFixed(1)); p.e.setAttribute('cy', p.y.toFixed(1)); });
          const voll = [14, 14, 134, 180], wuerfel = [...Array(9)].map((_, i) => [32 + (i % 3) * 40, 74 + Math.floor(i / 3) * 40, 16, 16, '#a7b0c4']);
          const M = (n, W, k, box, ex, tempo, c) => sbtn(ctx, n, () => { v = tempo; bau(k, box, ex); bal(W); ctx.cap(c); });
          bau(10, voll); bal([1, 1, 1]); if (!REDUCED) ctx.add({ tick: step });
          M('Konzentration erhöhen', [2, 1, 1], 22, voll, 0, 45, 'Doppelt so viele Teilchen im gleichen Raum, gleiches Tempo.');
          M('Feststoff zerkleinern', [2.2, 1, 1], 10, voll, wuerfel, 45, 'Neun kleine Stücke statt eines großen Blocks: mehr Oberfläche zum Treffen.');
          M('Gas zusammendrücken', [2, 1, 1], 10, [14, 104, 134, 90], 0, 45, 'Gleich viele Teilchen im halben Raum, gleiches Tempo.');
          M('Erwärmen', [1.05, 2.2, 1], 10, voll, 0, 95, 'Schnellere Teilchen: kaum mehr Stöße, aber viel mehr davon sind heftig genug.');
          M('Katalysator zugeben', [1, 1, 0.55], 10, voll, [[16, 176, 130, 16, '#c9a227']], 45, 'Gleiche Stöße wie vorher, aber der Weg über den Katalysator braucht weniger Energie.');
          return s;
        },
        ui: Task.classify({ cats: ['häufigere Stöße', 'heftigere Stöße', 'niedrigere Aktivierungsenergie'],
          items: [{ t: 'Konzentration erhöhen', a: 0 }, { t: 'Feststoff zerkleinern', a: 0 }, { t: 'Gas zusammendrücken', a: 0 }, { t: 'Erwärmen', a: 1, fb: 'Vergleiche die Balken: Die Zahl der Stöße ändert sich kaum.' }, { t: 'Katalysator zugeben', a: 2 }],
          ok: 'Konzentration, Druck und Zerteilung erhöhen die Zahl der Stöße. Wärme erhöht vor allem den Anteil der Teilchen mit genug Energie. Ein Katalysator senkt die Schwelle selbst.' })
      },
    ]
  },
  /* ================= Lernbereich 7: Chemisches Gleichgewicht ================= */
  {
    block: 6, title: 'Dynamisches Gleichgewicht', sub: 'C12 7',
    steps: [
      /*@ein*/
      { id: 'gg1e1', pts: 1, ein: 1, erst: 2,
        q: 'Zylinder A ist voll Wasser, B ist leer. Ein dickes Rohr trägt Wasser von A nach B, ein dünnes zugleich von B nach A. Jedes Rohr wird bis zum Boden eingetaucht und oben zugehalten. Was geschieht nach vielen Durchgängen?',
        how: 'Lass die Rohre immer wieder übertragen.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Zwei Messzylinder; ein dickes Rohr überträgt von A nach B, ein dünnes von B nach A; rechts der Verlauf der Füllhöhen'), G = sv('g', {}), H = sv('g', {}); s.append(G, H); let A = 100, B = 0, n = 0, on = false, acc = 0; const LA = [[0, 100]], LB = [[0, 0]];
          const draw = () => { G.innerHTML = ''; [[70, A, 'A', 14], [180, B, 'B', 6]].forEach(([x, v, nm, w]) => { G.append(sv('rect', { x: x - 30, y: 196 - v * 1.6, width: 60, height: v * 1.6, fill: '#7fb0ff', opacity: 0.45 }), sv('path', { d: `M${x - 32} 30V198H${x + 32}V30`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('rect', { x: x + 4, y: 24, width: w, height: 172, fill: 'none', stroke: '#eef2fb', opacity: 0.7 }));
              tx(G, x, 216, nm, 'sm'); tx(G, x, 232, `${Math.round(v)} mL`, 'y sm'); });
            H.innerHTML = ''; const X = k => 250 + k * 6, Y = v => 196 - v * 1.6; H.append(sv('path', { d: 'M250 30V196H410', stroke: '#9fb0d8', fill: 'none' })); tx(H, 410, 212, 'Durchgänge', 'dim sm', 'end');
            H.append(sv('polyline', { points: LA.map(([k, v]) => `${X(k)},${Y(v)}`).join(' '), fill: 'none', stroke: '#ff8a80', 'stroke-width': 2 }), sv('polyline', { points: LB.map(([k, v]) => `${X(k)},${Y(v)}`).join(' '), fill: 'none', stroke: '#5fd17a', 'stroke-width': 2 })); tx(H, 404, 40, 'A rot, B grün', 'dim sm', 'end'); };
          ctx.add({ tick(dt) { if (!on || n >= 26) return; acc += dt; if (acc > 0.35) { acc = 0; const t1 = 0.3 * A, t2 = 0.1 * B; A += t2 - t1; B += t1 - t2; n++; LA.push([n, A]); LB.push([n, B]); draw(); if (n >= 26) ctx.cap('Pro Durchgang wandert gleich viel hin wie zurück: je etwa 7,5 mL.'); } } });
          sbtn(ctx, 'Übertragen', b => { on = !on; b.textContent = on ? 'Anhalten' : 'Übertragen'; });
          sbtn(ctx, 'Neu befüllen', () => { A = 100; B = 0; n = 0; LA.length = LB.length = 0; LA.push([0, 100]); LB.push([0, 0]); draw(); ctx.cap(''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Füllhöhen ändern sich irgendwann nicht mehr.', ok: 1 }, { t: 'Am Ende ist alles Wasser in B.', fb: 'Das dünne Rohr trägt immer etwas zurück.' }, { t: 'Am Ende sind die beiden Zylinder genau gleich voll.', fb: 'Das dicke Rohr fasst mehr. Gleich viel wandert erst, wenn B voller ist als A.' }],
          ok: 'Hin- und Rücktransport sind gleich groß: Die Füllhöhen bleiben, obwohl ständig Wasser fließt. Das ist ein Modell für ein dynamisches Gleichgewicht.' })
      },
      /*@/ein*/
      {
        id: 'gu1', pts: 2, erst: 2,
        q: 'Blaues Kupfersulfat wird beim Erhitzen weiß, Wasserdampf entweicht. Tropft man danach Wasser darauf, wird es wieder blau und warm. Was zeigt der Versuch?',
        how: 'Erhitze das Salz, dann tropfe Wasser darauf.',
        scene: ctx => {
          const s = XBILD(ctx, 'Porzellanschale mit Kupfersulfat auf einem Dreifuß über dem Gasbrenner, darüber eine Tropfpipette', 96, 344), G = xg(s, ''); let k = 0, ziel = 0, fl = '', tr = false;
          const draw = () => { G.innerHTML = XBRENNER(260, fl) + XDREIFUSS(260, 236, 130) + XSCHALE(260, 208, 52, XMIX('#3a7fe0', '#f1f3f8', k))
              + (k > 0.05 && fl ? [0, 1, 2].map(i => `<path d="M${240 + i * 20} 196q-6 -12 0 -24q6 -12 0 -24" stroke="#eef2fb" stroke-opacity="${0.5 * k}" stroke-width="2" fill="none"/>`).join('') : '')
              + XPIPETTE(330, tr ? 196 : 178, '#cfe3ff') + (tr ? `<circle cx="330" cy="204" r="3" fill="#cfe3ff"/>` : '') + XL(400, 270, 'Dreifuß', 318, 300, 'mit Drahtnetz') + XL(120, 180, 'Kupfersulfat', 230, 214, '', 1); };
          ctx.add({ tick(dt) { if (Math.abs(k - ziel) > 0.001) { k += Math.sign(ziel - k) * Math.min(Math.abs(ziel - k), dt / 2.5); draw(); } } });
          sbtn(ctx, 'Erhitzen', () => { ziel = 1; fl = 'r'; tr = false; draw(); ctx.cap('Das Salz wird hell, Wasserdampf steigt auf.'); });
          sbtn(ctx, 'Wasser zutropfen', () => { fl = ''; tr = true; ziel = 0; draw(); ctx.cap('Das Salz wird wieder blau und erwärmt sich deutlich.'); ctx.later(() => { tr = false; draw(); }, REDUCED ? 0 : 900); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Reaktion lässt sich umkehren.', ok: 1 }, { t: 'Beim Erhitzen entsteht ein ganz neuer Stoff, der bleibt.', fb: 'Mit Wasser kommt der blaue Stoff zurück.' }, { t: 'Das Salz verbrennt.', fb: 'Dann käme das Blau mit Wasser nicht zurück.' }],
          ok: `Umkehrbare Reaktionen schreibt man mit dem Doppelpfeil: ${Z('CuSO₄ · 5 H₂O ⇌ CuSO₄ + 5 H₂O')}. Die Hinreaktion nimmt Wärme auf, die Rückreaktion gibt sie wieder ab.` })
      },
      {
        id: 'gg1', pts: 2, erst: 2,
        q: 'Ein Stoff A wandelt sich in einen Stoff B um, und B wandelt sich zugleich wieder in A zurück: A ⇌ B. Was gilt, wenn sich nichts mehr ändert?',
        how: 'Starte mit A allein, dann mit B allein.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Geschwindigkeit von Hin- und Rückreaktion A ⇌ B im Lauf der Zeit'), G = sv('g', {}); s.append(G); const X = t => 50 + t * 70; let m = 1; const Y = v => 196 - v / m * 160;
          s.append(sv('path', { d: 'M50 24V196H410', stroke: '#9fb0d8', fill: 'none' })); tx(s, 410, 214, 'Zeit', 'dim sm', 'end'); tx(s, 54, 18, 'Geschwindigkeit', 'dim sm', 'start');
          const run = (h, hi) => { G.innerHTML = ''; let a = h, c = hi; m = Math.max(h, hi / 2); const P1 = [], P2 = [], dt = 0.01; for (let t = 0; t <= 5; t += dt) { const v1 = a, v2 = c / 2; P1.push(`${X(t)},${Y(v1)}`); P2.push(`${X(t)},${Y(v2)}`); a += (v2 - v1) * dt * 1.5; c += (v1 - v2) * dt * 1.5; } /* v(hin) = 1 · c(A), v(rück) = 0,5 · c(B) */
            const p1 = sv('polyline', { points: P1.join(' '), fill: 'none', stroke: '#ff8a80', 'stroke-width': 2.4 }), p2 = sv('polyline', { points: P2.join(' '), fill: 'none', stroke: '#7fb0ff', 'stroke-width': 2.4 }); G.append(p1, p2);
            [p1, p2].forEach(p => { const L = 2000; p.style.strokeDasharray = L; p.style.strokeDashoffset = REDUCED ? 0 : L; p.style.transition = 'stroke-dashoffset 2.5s linear'; requestAnimationFrame(() => requestAnimationFrame(() => p.style.strokeDashoffset = 0)); });
            tx(G, 400, Y(1 / 3) - 10, 'Hin = Rück', 'y sm', 'end'); tx(G, 60, h ? 50 : 50, h ? 'Hinreaktion' : 'Rückreaktion', h ? 'r sm' : 'b sm', 'start');
            ctx.cap(`Am Ende: c(A) = ${a.toFixed(2).replace('.', ',')} mol/L, c(B) = ${c.toFixed(2).replace('.', ',')} mol/L.`); };
          sbtn(ctx, 'Start mit A', () => run(1, 0)); sbtn(ctx, 'Start mit B', () => run(0, 1)); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Hin- und Rückreaktion laufen jetzt gleich schnell ab.', ok: 1 }, { t: 'Beide Reaktionen sind zum Stillstand gekommen.', fb: 'Die Kurven enden nicht bei null: Beide Reaktionen laufen weiter.' }, { t: 'Es liegen gleich viele Edukt- und Produktteilchen vor.', fb: 'Konstant heißt nicht gleich. Hier liegt doppelt so viel B wie A vor.' }],
          ok: 'Dynamisches Gleichgewicht: v(hin) = v(rück). Von beiden Seiten aus stellt sich dieselbe Zusammensetzung ein.' })
      },
      {
        id: 'gm', pts: 2, erst: 2,
        q: 'Ein Modell: Von 100 Teilchen sind anfangs alle A. In jeder Runde werden 20 % der A zu B und 5 % der B zu A. Wie viele A sind es, wenn sich nichts mehr ändert?' + HW('Im Gleichgewicht werden in einer Runde gleich viele A zu B wie B zu A. Zusammen sind es immer 100 Teilchen.'),
        how: 'Spiele Runden durch.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Hundert Teilchen, blau A und rot B, in einem Raster'), G = sv('g', {}); s.append(G); let A = 100, n = 0, last = [0, 0];
          const draw = () => { G.innerHTML = ''; const a = Math.round(A); for (let i = 0; i < 100; i++) G.append(sv('circle', { cx: 30 + (i % 10) * 20, cy: 26 + Math.floor(i / 10) * 20, r: 7, fill: i < a ? '#7fb0ff' : '#ff8a80' }));
            tx(G, 320, 50, `Runde ${n}`, 'sm'); tx(G, 320, 90, `A: ${a}`, 'b sm'); tx(G, 320, 116, `B: ${100 - a}`, 'r sm'); if (n) { tx(G, 320, 160, `A → B: ${last[0]}`, 'dim sm'); tx(G, 320, 184, `B → A: ${last[1]}`, 'dim sm'); } };
          const runde = k => { for (let i = 0; i < k; i++) { const h = 0.2 * A, r = 0.05 * (100 - A); last = [Math.round(h), Math.round(r)]; A = A - h + r; n++; } draw(); };
          sbtn(ctx, '1 Runde', () => runde(1)); sbtn(ctx, '10 Runden', () => runde(10)); sbtn(ctx, 'Neu: 100 A', () => { A = 100; n = 0; draw(); }); draw(); return s;
        },
        ui: Task.num({ sym: 'Teilchen A', v: 20, tol: 0.5, nopm: true, diag: v => v === 50 ? 'Gleich viele A und B wären es nur, wenn beide Richtungen gleich wahrscheinlich wären.' : v === 80 ? 'Das ist die Zahl der B.' : null,
          ok: `Im Gleichgewicht gilt ${Z('0,2 · A = 0,05 · B')}, also ist B viermal so groß wie A: A = 20, B = 80. Es laufen weiter Umwandlungen ab, je 4 Teilchen in jede Richtung.` })
      },
      {
        id: 'gz', pts: 2, erst: { max: 1 },
        q: 'Das Diagramm zeigt die Konzentrationen von Edukt und Produkt. Ab welchem Zeitpunkt liegt das Gleichgewicht vor?',
        how: 'Verschiebe die Messzeit und vergleiche die Werte.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Konzentrationen von Edukt und Produkt gegen die Zeit'), X = t => 60 + t * 5.4, Y = c => 200 - c * 170, A = t => t < 40 ? 0.3 + 0.7 * Math.pow(1 - t / 40, 2) : 0.3, G = sv('g', {});
          s.append(sv('path', { d: 'M60 20V200H400', stroke: '#9fb0d8', 'stroke-width': 1.4, fill: 'none' })); tx(s, 400, 234, 't in s', 'dim sm', 'end'); tx(s, 64, 16, 'c in mol/L', 'dim sm', 'start');
          for (let t = 0; t <= 60; t += 10) tx(s, X(t), 216, t, 'dim sm'); [0.5, 1].forEach(c => tx(s, 54, Y(c) + 4, String(c).replace('.', ','), 'dim sm', 'end'));
          const P = [], Q = []; for (let t = 0; t <= 60; t += 1) { P.push(`${X(t)},${Y(A(t))}`); Q.push(`${X(t)},${Y(1 - A(t))}`); }
          s.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#7fb0ff', 'stroke-width': 2.6 }), sv('polyline', { points: Q.join(' '), fill: 'none', stroke: '#ff8a80', 'stroke-width': 2.6 }), G);
          tx(s, X(60), Y(0.3) + 18, 'Edukt', 'b sm', 'end'); tx(s, X(60), Y(0.7) - 8, 'Produkt', 'r sm', 'end');
          const set = t => { G.innerHTML = ''; const a = A(t); G.append(sv('line', { x1: X(t), y1: 20, x2: X(t), y2: 200, stroke: '#ffc52e', 'stroke-dasharray': '4 4' }));
            ctx.cap(`t = ${t} s: Edukt ${a.toFixed(2).replace('.', ',')} mol/L, Produkt ${(1 - a).toFixed(2).replace('.', ',')} mol/L`); };
          slider(ctx, { label: 'Messzeit', min: 0, max: 60, step: 10, value: 0, fmt: v => v + ' s', on: set }); set(0); return s;
        },
        ui: Task.num({ sym: '<i>t</i>', post: 's', v: 40, tol: 0, nopm: true, diag: v => v === 60 ? 'Schon früher ändern sich die Werte nicht mehr.' : v < 40 ? 'Hier ändern sich die Konzentrationen noch.' : null,
          ok: 'Ab 40 s bleiben beide Konzentrationen konstant. Sie sind nicht gleich groß: Gleichgewicht heißt gleich schnell, nicht gleich viel.' })
      },
      {
        id: 'gd', pts: 2, erst: 2,
        q: 'Über ungelöstem Kochsalz steht gesättigte Salzlösung. Man gibt etwas Lösung dazu, deren Natrium-Ionen markiert sind: Man erkennt sie an ihrer Strahlung. Bald sind markierte Ionen auch im festen Salz am Boden, obwohl seine Menge gleich bleibt. Was zeigt das?',
        how: 'Gib markierte Ionen zu und warte.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Becherglas mit gesättigter Lösung und festem Salz am Boden'), G = sv('g', {}); s.append(sv('path', { d: 'M100 30V200H320V30', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('rect', { x: 102, y: 60, width: 216, height: 138, fill: '#7fb0ff', opacity: 0.15 }), G);
          const K = [], L = []; let on = false, acc = 0;
          /* Ionengitter aus Na⁺ (klein, hell) und Cl⁻ (groß, grün) im Wechsel; in der Lösung beide Ionensorten */
          for (let i = 0; i < 40; i++) K.push({ x: 130 + (i % 10) * 16, y: 190 - Math.floor(i / 10) * 14, m: 0, cl: (i % 10 + Math.floor(i / 10)) % 2 });
          const r = RND(7); for (let i = 0; i < 24; i++) L.push({ x: 110 + r() * 200, y: 70 + r() * 70, m: 0, cl: i % 2 });
          const ion = (o, cx, cy) => G.append(o.cl ? sv('circle', { cx, cy, r: 7, fill: '#5fd17a', opacity: 0.85 }) : sv('circle', { cx, cy, r: 4.5, fill: o.m ? '#ffc52e' : '#eef2fb' }));
          const draw = () => { G.innerHTML = ''; K.forEach(k => ion(k, k.x, k.y)); L.forEach(l => ion(l, l.x, l.y));
            tx(G, 210, 222, `festes Salz: ${K.filter(k => !k.cl).length} Na⁺, davon markiert: ${K.filter(k => k.m).length}`, 'dim sm'); tx(G, 330, 60, 'hell: Na⁺', 'sm', 'start'); tx(G, 330, 80, 'grün: Cl⁻', 'sm', 'start'); tx(G, 330, 100, 'gelb: markiert', 'y sm', 'start'); };
          ctx.add({ tick(dt) { if (!on) return; acc += dt; L.forEach(l => { l.x = Math.max(108, Math.min(312, l.x + (Math.random() - 0.5) * 60 * dt)); l.y = Math.max(66, Math.min(150, l.y + (Math.random() - 0.5) * 60 * dt)); });
              if (acc > 0.5) { acc = 0; const top = K.filter(k => k.y < 160 && !k.cl), na = L.filter(l => !l.cl), a = top[Math.floor(Math.random() * top.length)], b = na[Math.floor(Math.random() * na.length)]; [a.m, b.m] = [b.m, a.m]; } draw(); } });
          sbtn(ctx, 'Markierte Ionen zugeben', () => { K.forEach(k => k.m = 0); L.forEach((l, i) => l.m = !l.cl && i < 16 ? 1 : 0); on = true; draw(); ctx.cap('Gelb: markierte Natrium-Ionen.'); });
          sbtn(ctx, 'Anhalten', b => { on = !on; b.textContent = on ? 'Anhalten' : 'Weiter'; }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Auch im Gleichgewicht werden ständig Ionen ausgetauscht.', ok: 1 }, { t: 'Es löst sich mehr Salz als vorher.', fb: 'Die Menge des festen Salzes bleibt gleich.' }, { t: 'Die markierten Ionen sind schwerer und sinken deshalb ab.', fb: 'Sie werden im Kristall eingebaut, während gleich viele andere in Lösung gehen.' }],
          ok: 'Das Gleichgewicht ist dynamisch: Lösen und Auskristallisieren laufen gleich schnell. Nach außen ändert sich nichts.' })
      },
      {
        id: 'gg2', pts: 2, erst: 1,
        q: 'Kalk zerfällt beim Erhitzen: CaCO₃ ⇌ CaO + CO₂. In einem verschlossenen Gefäß stellt sich ein Gleichgewicht ein. Im offenen Kalkofen zerfällt der Kalk dagegen vollständig. Warum?',
        how: 'Erhitze beide Gefäße.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Kalk im geschlossenen und im offenen Gefäß, erhitzt'), G = sv('g', {}); s.append(G); let t = 0, on = false;
          const draw = () => { G.innerHTML = ''; [[110, 1], [310, 0]].forEach(([x, zu]) => { const k = zu ? Math.min(0.35, t * 0.1) : Math.min(1, t * 0.1);
              G.append(sv('path', { d: `M${x - 60} ${zu ? 40 : 50}V170H${x + 60}V${zu ? 40 : 50}${zu ? 'Z' : ''}`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }));
              G.append(sv('rect', { x: x - 50, y: 140, width: 100 * (1 - k), height: 26, fill: '#f1f3f8' }), sv('rect', { x: x - 50 + 100 * (1 - k), y: 140, width: 100 * k, height: 26, fill: '#c9c2b0' }));
              const r = RND(x); for (let i = 0; i < Math.round(k * 30); i++) { const y = zu ? 50 + r() * 84 : 130 - ((r() * 200 + t * 50) % 160); if (y > 44 || zu) G.append(sv('circle', { cx: x - 50 + r() * 100, cy: y, r: 2.6, fill: '#9aa6c4' })); }
              if (on) G.append(sv('path', { d: `M${x - 40} 196q10 -16 20 0q10 -16 20 0q10 -16 20 0q10 -16 20 0`, fill: 'none', stroke: '#ff9a3a', 'stroke-width': 3 }));
              tx(G, x, 214, zu ? 'geschlossen' : 'offen', 'sm'); tx(G, x, 230 - 2, `CaCO₃ übrig: ${Math.round(100 * (1 - k))} %`, 'y sm'); }); };
          ctx.add({ tick(dt) { if (on && t < 10) { t += dt * 2; draw(); } } });
          sbtn(ctx, 'Erhitzen', b => { on = !on; if (!on) t = 0; b.textContent = on ? 'Von vorn' : 'Erhitzen'; draw(); ctx.cap(on ? 'Grau: CO₂. Weiß: Kalk, beige: Branntkalk.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das CO₂ entweicht, die Rückreaktion bleibt aus.', ok: 1 }, { t: 'Im offenen Ofen wird der Kalk viel heißer.', fb: 'Beide Gefäße werden gleich erhitzt.' }, { t: 'Branntkalk reagiert grundsätzlich nicht mit CO₂.', fb: 'Im geschlossenen Gefäß tut er es: Darum bleibt dort Kalk übrig.' }],
          ok: 'Ein Gleichgewicht stellt sich nur im geschlossenen System ein. Entfernt man ein Produkt, läuft die Hinreaktion bis zum Ende.' })
      },
    ]
  },
  {
    block: 6, title: 'Gleichgewichte verschieben', sub: 'C12 7',
    steps: [
      /*@ein*/
      { id: 'lc0e1', pts: 1, ein: 1, erst: 1,
        q: 'In einer verschlossenen Sprudelflasche sieht man kaum Bläschen. Öffnet man sie, perlt es stark. Was hat sich geändert?',
        how: 'Öffne und schließe die Flasche.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Sprudelflasche mit Deckel'), G = sv('g', {}); s.append(sv('path', { d: 'M180 214V90Q180 70 196 60V30H224V60Q240 70 240 90V214Z', fill: '#cfe3ff', opacity: 0.2, stroke: '#d6e6ff', 'stroke-width': 2 }), sv('rect', { x: 182, y: 80, width: 56, height: 132, fill: '#cfe3ff', opacity: 0.3 }), G);
          const cap = sv('rect', { x: 192, y: 18, width: 36, height: 14, rx: 2, fill: '#3a7fe0' }); s.append(cap); let auf = false; const B = [];
          ctx.add({ tick(dt) { if (Math.random() < dt * (auf ? 40 : 1)) { const b = sv('circle', { cx: 186 + Math.random() * 48, cy: 210, r: 2, fill: 'none', stroke: '#eef2fb' }); G.append(b); B.push(b); }
            B.forEach(b => b.setAttribute('cy', +b.getAttribute('cy') - dt * 70)); while (B.length && +B[0].getAttribute('cy') < 84) B.shift().remove(); } });
          sbtn(ctx, 'Öffnen', b => { auf = !auf; b.textContent = auf ? 'Schließen' : 'Öffnen'; cap.setAttribute('y', auf ? -40 : 18); ctx.cap(auf ? 'Zischen: Gas entweicht, es perlt kräftig.' : 'Nach dem Schließen perlt es bald kaum noch.'); }); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Druck über dem Wasser ist gesunken.', ok: 1 }, { t: 'Das Wasser ist wärmer geworden.', fb: 'Die Temperatur bleibt beim Öffnen gleich.' }, { t: 'Luft dringt ein und treibt das Gas hinaus.', fb: 'Entscheidend ist, dass der Druck in der Flasche sinkt.' }],
          ok: 'Gelöstes und gasförmiges Kohlenstoffdioxid stehen im Gleichgewicht: CO₂(g) ⇌ CO₂(aq). Sinkt der Druck, weicht das Gleichgewicht aus: Gas entweicht.' })
      },
      /*@/ein*/
      {
        id: 'lc1', pts: 2, erst: { max: 1 },
        q: 'Braunes Stickstoffdioxid steht mit farblosem Distickstofftetraoxid im Gleichgewicht: 2 NO₂ ⇌ N₂O₄. Die Hinreaktion ist exotherm. Ein Kolben mit dem Gemisch kommt in Eiswasser. Was geschieht?',
        how: 'Stelle das Wasserbad auf verschiedene Temperaturen.',
        scene: ctx => {
          const s = XBILD(ctx, 'Verschlossener Rundkolben mit braunem Gas in einem Wasserbad', 100, 340), G = xg(s, '');
          const set = k => { const [T, a, n, p, bc] = [[0, 0.22, 4, 7, '#d8ecff'], [25, 0.5, 8, 5, '#7fb0ff'], [80, 0.85, 14, 2, '#ff9a7a']][k]; /* immer 18 NO₂-Einheiten: n + 2p = 18 */
            const gf = XMIX('#f6e7c8', '#7a2e0e', a); /* viel NO₂: dunkelbraun, wenig: blass */
            let m = XBECHER(150, 250, 220, 144, 0.6, bc, 0.3) + `<rect x="253" y="154" width="14" height="44" fill="${gf}"/>` + XRUND(260, 260, 64, 150, 1, gf, 1, 'nk') + `<rect x="248" y="150" width="24" height="56" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8"/><rect x="246" y="140" width="28" height="14" rx="2" fill="#7a4a3a"/>`;
            const r = RND(5), pos = []; let t = 0; while (pos.length < n + p && t++ < 4000) { const x = 216 + r() * 88, y = 222 + r() * 82; if (Math.hypot(x - 260, y - 260) < 56 && pos.every(([u, v]) => Math.hypot(u - x, v - y) > 17)) pos.push([x, y]); }
            pos.forEach(([x, y], i) => { m += i < n ? `<circle cx="${x}" cy="${y}" r="4" fill="#ff9a3a" stroke="#3a1a0a"/>` : `<circle cx="${x - 4}" cy="${y}" r="4" fill="#ffffff" stroke="#3a1a0a"/><circle cx="${x + 4}" cy="${y}" r="4" fill="#ffffff" stroke="#3a1a0a"/>`; });
            G.innerHTML = m + `<text x="80" y="200" font-size="22" fill="#ffc52e" text-anchor="middle">${T} °C</text>` + XL(420, 180, 'Rundkolben', 316, 230, 'NO₂ und N₂O₄') + XL(420, 330, 'Wasserbad', 368, 340);
            ctx.cap(`Orange: NO₂, weiße Paare: N₂O₄ (${n} NO₂ und ${p} N₂O₄). ${T === 0 ? 'Im Eiswasser wird das Gas heller.' : T === 80 ? 'Im heißen Wasser wird es dunkler.' : ''}`); };
          slider(ctx, { label: 'Wasserbad', min: 0, max: 2, step: 1, value: 1, fmt: k => ['Eiswasser, 0 °C', 'Raumtemperatur', 'heiß, 80 °C'][k], on: set }); set(1); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Gas wird heller, weil mehr N₂O₄ entsteht.', ok: 1 }, { t: 'Das Gas wird dunkler, weil Kälte NO₂ bildet.', fb: 'Dunkler wird es im heißen Wasser.' }, { t: 'Nichts, die Teilchen sind ja im Kolben eingeschlossen.', fb: 'Die Zusammensetzung im Kolben ändert sich sehr wohl.' }],
          ok: 'Prinzip von Le Chatelier: Ein Gleichgewicht weicht einem äußeren Zwang aus. Kühlen begünstigt die exotherme Richtung, Erwärmen die endotherme.' })
      },
      {
        id: 'lc2', pts: 2, erst: 1,
        q: 'Das Gemisch aus NO₂ und N₂O₄ steckt in einer Spritze. Der Kolben wird schnell hineingedrückt. Erst wird das Gas dunkler, dann wieder etwas heller. In welche Richtung verschiebt sich das Gleichgewicht?',
        how: 'Drücke den Kolben hinein und lass ihn wieder los.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Kunststoffspritze mit braunem Gasgemisch und beweglichem Kolben'), hell = sv('rect', { x: 60, y: 60, height: 60, fill: '#f6e7c8' }), gas = sv('rect', { x: 60, y: 60, height: 60, fill: '#7a2e0e' }), P = sv('g', {}), lab = tx(s, 210, 160, '', 'y sm'); s.append(hell, gas, P); /* heller Grund: mehr NO₂ wirkt dunkler */ let L = 240, a = 0.4, ziel = 0.4, druck = false;
          s.append(sv('path', { d: 'M40 76H60V56H330M40 104H60V124H330', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('rect', { x: 24, y: 72, width: 18, height: 36, rx: 4, fill: '#c0392b', stroke: '#7a2a20' })); tx(s, 33, 136, 'Kappe', 'dim sm'); /* Spritze vorn dicht verschlossen */
          const draw = () => { hell.setAttribute('width', L); gas.setAttribute('width', L); gas.setAttribute('opacity', a.toFixed(2)); P.innerHTML = ''; P.append(sv('rect', { x: 60 + L, y: 58, width: 8, height: 64, fill: '#8a93a6' }), sv('rect', { x: 68 + L, y: 86, width: 400 - L, height: 8, fill: '#8a93a6' })); };
          ctx.add({ tick(dt) { const Lz = druck ? 120 : 240; if (Math.abs(L - Lz) > 1) { const f = L; L += (Lz - L) * Math.min(1, dt * 8); a *= f / L; } else if (Math.abs(a - ziel) > 0.003) a += (ziel - a) * Math.min(1, dt * 1.2); draw(); } });
          sbtn(ctx, 'Hineindrücken', b => { druck = !druck; ziel = druck ? 0.62 : 0.4; b.textContent = druck ? 'Loslassen' : 'Hineindrücken'; lab.textContent = druck ? 'halbes Volumen' : 'Ausgangsvolumen'; ctx.cap(druck ? 'Erst dunkler, weil dieselben Teilchen enger stehen. Dann etwas heller.' : 'Beim Loslassen: erst heller, dann wieder etwas dunkler.'); });
          lab.textContent = 'Ausgangsvolumen'; draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zum N₂O₄, weil dabei aus zwei Gasteilchen eines wird', ok: 1 }, { t: 'Zum NO₂, weil das Gas zuerst dunkler wird', fb: 'Das erste Dunkelwerden kommt vom Zusammendrücken allein.' }, { t: 'Gar nicht, Druck wirkt nur auf Flüssigkeiten', fb: 'Gerade auf Gase wirkt Druck stark.' }],
          ok: 'Druckerhöhung verschiebt ein Gasgleichgewicht zur Seite mit weniger Gasteilchen.' })
      },
      {
        id: 'lcd', pts: 2, erst: 1,
        q: 'Im Gleichgewicht H₂ + I₂ ⇌ 2 HI wird der Druck erhöht. Verschiebt sich das Gleichgewicht?',
        how: 'Drücke den Kolben hinein und zähle die Gasteilchen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Gasspritze mit Wasserstoff, Iod und Iodwasserstoff'), G = sv('g', {}); s.append(G); let p = 0, ziel = 0; const r = RND(3), P = [];
          for (let i = 0; i < 14; i++) P.push({ x: r(), y: r(), k: i < 2 ? 'H' : i < 4 ? 'I' : 'HI' });
          const draw = () => { G.innerHTML = ''; const L = 300 - 140 * p; G.append(sv('rect', { x: 40, y: 60, width: L, height: 80, rx: 4, style: 'fill:' + XMIX('#d0baee', '#9a6ccb', p) }), sv('rect', { x: 40, y: 60, width: 330, height: 80, rx: 4, fill: 'none', stroke: '#d6e6ff' }), sv('rect', { x: 40 + L, y: 62, width: 8, height: 76, fill: '#8a93a6' }), sv('rect', { x: 48 + L, y: 94, width: 380 - L, height: 12, fill: '#8a93a6' }));
            P.forEach(q => { const x = 50 + q.x * (L - 20), y = 72 + q.y * 56; if (q.k === 'HI') { G.append(sv('circle', { cx: x - 5, cy: y, r: 4, fill: '#eef2fb' }), sv('circle', { cx: x + 5, cy: y, r: 7, fill: '#6a34b0' })); } else G.append(sv('circle', { cx: x - 5, cy: y, r: q.k === 'H' ? 4 : 7, fill: q.k === 'H' ? '#eef2fb' : '#6a34b0' }), sv('circle', { cx: x + (q.k === 'H' ? 3 : 8), cy: y, r: q.k === 'H' ? 4 : 7, fill: q.k === 'H' ? '#eef2fb' : '#6a34b0' })); });
            tx(G, 210, 168, 'links: 1 H₂ + 1 I₂ = 2 Gasteilchen', 'dim sm'); tx(G, 210, 186, 'rechts: 2 HI = 2 Gasteilchen', 'dim sm'); };
          ctx.add({ tick(dt) { if (Math.abs(p - ziel) > 0.001) { p += Math.sign(ziel - p) * Math.min(Math.abs(ziel - p), dt); draw(); } } });
          sbtn(ctx, 'Kolben hineindrücken', b => { ziel = ziel ? 0 : 1; b.textContent = ziel ? 'Kolben herausziehen' : 'Kolben hineindrücken'; ctx.cap(ziel ? 'Das Gas wird dunkler, weil das Iod dichter gepackt ist. Danach ändert sich nichts mehr.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein, auf beiden Seiten stehen gleich viele Gasteilchen.', ok: 1 }, { t: 'Ja, zum HI, weil das Gas dunkler wird.', fb: 'Dunkler wird es nur, weil alles enger zusammengedrückt ist.' }, { t: 'Ja, zu H₂ und I₂, weil das zwei verschiedene Stoffe sind.', fb: 'Es kommt auf die Zahl der Gasteilchen an, nicht auf die Zahl der Stoffe.' }],
          ok: 'Aus 2 Gasteilchen werden 2 Gasteilchen: Der Druck lässt sich durch Verschieben nicht verringern. Die Lage bleibt gleich.' })
      },
      {
        id: 'lc3', pts: 2, erst: 2,
        q: 'Eisen(III)-Ionen und Thiocyanat-Ionen bilden blutrotes Eisenthiocyanat: Fe³⁺ + 3 SCN⁻ ⇌ Fe(SCN)₃. Gibt man Eisen(III)-chlorid-Lösung dazu, wird die Lösung dunkler. Warum?',
        how: 'Gib die Lösungen in die Gläser.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei Reagenzgläser mit hellroter Eisenthiocyanat-Lösung', 150, 290), G = xg(s, ''); let k = [0, 0, 0];
          xg(s, XRGST(110, 3, 150));
          const draw = () => { G.innerHTML = [['Vergleich', 0], ['+ Fe³⁺', 1], ['+ SCN⁻', 2]].map(([n, i]) => { const x = 110 + i * 150; return XRG(x, 220, 172, 40, 0.5, XMIX('#e88a7a', '#8a0f0a', k[i]), 0.55 + 0.35 * k[i]) + `<text x="${x}" y="420" font-size="13" fill="#dfe6f5" text-anchor="middle">${n}</text>`; }).join(''); };
          sbtn(ctx, 'Eisen(III)-chlorid zugeben', () => { k[1] = k[1] ? 0 : 0.8; draw(); ctx.cap(k[1] ? 'Mittleres Glas: deutlich dunkler.' : ''); });
          sbtn(ctx, 'Kaliumthiocyanat zugeben', () => { k[2] = k[2] ? 0 : 0.8; draw(); ctx.cap(k[2] ? 'Rechtes Glas: ebenfalls dunkler.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Gleichgewicht verschiebt sich zum Produkt.', ok: 1 }, { t: 'Eisen(III)-chlorid-Lösung ist selbst schon blutrot.', fb: 'Sie ist nur blassgelb.' }, { t: 'Die Rückreaktion wird schneller.', fb: 'Mehr Fe³⁺ beschleunigt die Hinreaktion.' }],
          ok: 'Erhöht man die Konzentration eines Edukts, wird mehr Produkt gebildet. Entfernt man ein Produkt, ebenso. Das nutzt die Technik, um die Ausbeute zu steigern.' })
      },
      {
        id: 'lc4', pts: 2, erst: 1,
        q: 'Was bewirkt ein Katalysator bei einer Gleichgewichtsreaktion?',
        how: 'Vergleiche die Verläufe mit und ohne Katalysator.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Konzentration des Produkts im Lauf der Zeit, mit und ohne Katalysator'), G = sv('g', {}); s.append(G); let kat = false; const X = t => 50 + t * 36, Y = c => 190 - c * 140;
          s.append(sv('path', { d: 'M50 24V190H410', stroke: '#9fb0d8', fill: 'none' })); tx(s, 410, 208, 'Zeit', 'dim sm', 'end'); tx(s, 54, 18, 'c(Produkt)', 'dim sm', 'start');
          const cur = (k, col) => { const P = []; for (let t = 0; t <= 10; t += 0.1) P.push(`${X(t)},${Y(0.8 * (1 - Math.exp(-k * t)))}`); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: col, 'stroke-width': 2.4 })); };
          const draw = () => { G.innerHTML = ''; cur(0.35, '#7fb0ff'); if (kat) cur(1.6, '#5fd17a'); G.append(sv('line', { x1: 50, y1: Y(0.8), x2: 410, y2: Y(0.8), stroke: '#ffc52e', 'stroke-dasharray': '4 4' })); tx(G, 404, Y(0.8) - 6, 'Gleichgewichtslage', 'y sm', 'end'); };
          sbtn(ctx, 'mit Katalysator', b => { kat = !kat; b.textContent = kat ? 'ohne Katalysator' : 'mit Katalysator'; draw(); ctx.cap(kat ? 'Grün: mit Katalysator.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Gleichgewicht stellt sich nur schneller ein.', ok: 1 }, { t: 'Er verschiebt das Gleichgewicht zu den Produkten.', fb: 'Beide Kurven enden auf derselben Höhe.' }, { t: 'Er beschleunigt nur die Hinreaktion.', fb: 'Er senkt die Schwelle für Hin- und Rückreaktion gleichermaßen.' }],
          ok: 'Ein Katalysator beschleunigt Hin- und Rückreaktion gleich stark. Die Ausbeute im Gleichgewicht ändert er nicht, er verkürzt nur die Wartezeit.' })
      },
      {
        id: 'lcp', pts: 2, erst: 5,
        q: 'Schwefeltrioxid entsteht aus Schwefeldioxid und Sauerstoff: 2 SO₂ + O₂ ⇌ 2 SO₃, die Hinreaktion ist exotherm. Wie wirkt jede Maßnahme, nachdem sich das neue Gleichgewicht eingestellt hat?' + HW('Prinzip von Le Chatelier: Ein Gleichgewicht weicht einem äußeren Zwang aus.'),
        how: 'Probiere die Maßnahmen aus und zähle die Teilchen.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Reaktionsgefäß mit SO₂-, O₂- und SO₃-Molekülen'), G = sv('g', {}); s.append(G);
          const ST = { Ausgang: [6, 3, 6, 1], 'Druck erhöhen': [4, 2, 8, 0.6], 'Erwärmen': [8, 4, 4, 1], 'O₂ zugeben': [4, 6, 8, 1], 'Katalysator': [6, 3, 6, 1] };
          const draw = k => { G.innerHTML = ''; const [a, b, c, w] = ST[k], W = 260 * w, r = RND(11), M = [];
            G.append(sv('rect', { x: 20, y: 20, width: W, height: 180, rx: 6, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }));
            const spot = () => { let x, y, t = 0; do { x = 40 + r() * (W - 40); y = 40 + r() * 140; t++; } while (t < 60 && M.some(([u, v]) => Math.hypot(u - x, v - y) < 26)); M.push([x, y]); return [x, y]; };
            const O = (x, y) => G.append(sv('circle', { cx: x, cy: y, r: 5, fill: '#ff7a7a' })), S = (x, y) => G.append(sv('circle', { cx: x, cy: y, r: 7, fill: '#ffd34d' }));
            for (let i = 0; i < a; i++) { const [x, y] = spot(); O(x - 9, y + 4); O(x + 9, y + 4); S(x, y); }
            for (let i = 0; i < b; i++) { const [x, y] = spot(); O(x - 5, y); O(x + 5, y); }
            for (let i = 0; i < c; i++) { const [x, y] = spot(); O(x - 10, y + 4); O(x + 10, y + 4); O(x, y - 11); S(x, y); }
            tx(G, 360, 60, `SO₂: ${a}`, 'sm'); tx(G, 360, 90, `O₂: ${b}`, 'sm'); tx(G, 360, 120, `SO₃: ${c}`, 'y sm'); tx(G, 360, 160, k, 'dim sm');
            [['#ffd34d', 'S'], ['#ff7a7a', 'O']].forEach(([f, t], i) => { G.append(sv('circle', { cx: 330 + i * 40, cy: 200, r: 6, fill: f })); tx(G, 342 + i * 40, 205, t, 'dim sm', 'start'); }); };
          Object.keys(ST).forEach(k => sbtn(ctx, k, () => { draw(k); ctx.cap(k === 'Katalysator' ? 'Vergleiche die Teilchenzahlen mit dem Ausgang.' : ''); })); draw('Ausgang'); return s;
        },
        ui: Task.classify({ cats: ['es entsteht mehr SO₃', 'es entsteht weniger SO₃', 'keine Änderung'],
          items: [{ t: 'Druck erhöhen', a: 0 }, { t: 'Temperatur erhöhen', a: 1 }, { t: 'Sauerstoff zugeben', a: 0 }, { t: 'SO₃ laufend entfernen', a: 0 }, { t: 'Katalysator zugeben', a: 2 }],
          ok: 'Druck: zur Seite mit weniger Gasteilchen (3 → 2). Wärme: zur endothermen Rückreaktion. Mehr Edukt oder weniger Produkt: zu den Produkten. Der Katalysator ändert die Lage nicht.' })
      },
      {
        id: 'lck', pts: 2, erst: 1,
        q: 'Kalkhaltiges Wasser enthält gelöstes Kohlenstoffdioxid: CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2 HCO₃⁻. Tropft es in eine Höhle, entweicht CO₂ an die Höhlenluft. Warum wächst ein Tropfstein?',
        how: 'Lass Tropfen fallen.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Höhlendecke mit einem Tropfstein, von dem Wasser tropft'), G = sv('g', {}), D = sv('g', {}); s.append(sv('path', { d: 'M0 0H420V40Q300 56 210 44T0 50Z', fill: '#5a4a3a' }), G, D); let n = 0, p = -1;
          const draw = () => { G.innerHTML = ''; const L = 30 + n * 6, w = 10 + n * 1.2; G.append(sv('path', { d: `M${210 - w} 44L210 ${44 + L}L${210 + w} 44Z`, fill: '#e8dcc0', stroke: '#c8b890' }), sv('path', { d: `M${190 - n * 2} 240Q210 ${230 - n * 4} ${230 + n * 2} 240Z`, fill: '#e8dcc0' })); tx(G, 330, 220, `Tropfen: ${n * 1000}`, 'dim sm'); };
          ctx.add({ tick(dt) { D.innerHTML = ''; if (p < 0) return; p += dt * 0.8; const L = 30 + n * 6; if (p < 1) { D.append(sv('circle', { cx: 210, cy: 44 + L + 6, r: 6, fill: '#7fb0ff', opacity: 0.8 })); for (let i = 0; i < 3; i++) D.append(sv('circle', { cx: 200 + i * 10, cy: 40 + L - p * 30 - i * 4, r: 2.2, fill: '#9aa6c4' })); }
            else if (p < 1.6) D.append(sv('circle', { cx: 210, cy: 44 + L + 6 + (p - 1) * 300, r: 5, fill: '#7fb0ff', opacity: 0.8 })); else { p = -1; n = Math.min(14, n + 1); draw(); } } });
          sbtn(ctx, '1000 Tropfen', () => { p = 0; ctx.cap('Grau: CO₂ entweicht aus dem Tropfen. Am Rand bleibt etwas Kalk zurück.'); }); sbtn(ctx, 'Von vorn', () => { n = 0; p = -1; draw(); ctx.cap(''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Gleichgewicht verschiebt sich nach links, Kalk fällt aus.', ok: 1 }, { t: 'Das Wasser verdunstet vollständig.', fb: 'In feuchten Höhlen verdunstet kaum etwas. Entscheidend ist das entweichende CO₂.' }, { t: 'Das Gleichgewicht verschiebt sich nach rechts, Kalk löst sich.', fb: 'CO₂ ist ein Edukt. Fehlt es, läuft die Rückreaktion.' }],
          ok: 'Fehlt ein Edukt, weicht das Gleichgewicht zur Eduktseite aus. Dieselbe Reaktion löst im Gebirge Kalk, wo das Wasser viel CO₂ aus dem Boden aufnimmt.' })
      },
      {
        id: 'lch', pts: 2, erst: { max: 1 },
        q: 'Das Diagramm zeigt den Anteil an Ammoniak im Gleichgewicht bei verschiedenen Drücken und Temperaturen. Lies ab: Wie groß ist der Anteil bei 400 °C und 200 bar?',
        how: 'Wähle die Temperatur und schiebe die Ablesehilfe.',
        scene: ctx => {
          const s = board(ctx, 420, 250, 'Ammoniakanteil im Gleichgewicht gegen den Druck für 300, 400 und 500 °C'), X = p => 60 + p * 1.1, Y = v => 210 - v * 2.3, G = sv('g', {}), H = sv('g', {});
          s.append(sv('path', { d: 'M60 20V210H400', stroke: '#9fb0d8', 'stroke-width': 1.4, fill: 'none' })); tx(s, 400, 244, 'p in bar', 'dim sm', 'end'); tx(s, 64, 16, 'Anteil NH₃ in %', 'dim sm', 'start');
          [0, 100, 200, 300].forEach(p => tx(s, X(p), 226, p, 'dim sm')); for (let v = 0; v <= 80; v += 10) { s.append(sv('path', { d: `M60 ${Y(v)}H400`, stroke: '#2a3560', 'stroke-width': 0.6 })); tx(s, 54, Y(v) + 4, v, 'dim sm', 'end'); }
          const D = { 300: [52, 63, 71], 400: [25, 36, 47], 500: [11, 18, 26] }, C = { 300: '#7fb0ff', 400: '#ffc52e', 500: '#ff8a80' }; s.append(G, H); let T = 400, P = 100;
          const draw = () => { G.innerHTML = ''; Object.entries(D).forEach(([t, v]) => { const Q = [[0, 0], [100, v[0]], [200, v[1]], [300, v[2]]], h = 100, dd = [0, 1, 2].map(i => (Q[i + 1][1] - Q[i][1]) / h); /* glatte, konkave Kurve: monotone kubische Interpolation */
              const m = [(3 * dd[0] - dd[1]) / 2, 2 * dd[0] * dd[1] / (dd[0] + dd[1]), 2 * dd[1] * dd[2] / (dd[1] + dd[2]), (3 * dd[2] - dd[1]) / 2];
              let d = `M${X(0)} ${Y(0)}`; for (let i = 0; i < 3; i++) d += `C${X(Q[i][0] + h / 3)} ${Y(Q[i][1] + m[i] * h / 3)} ${X(Q[i + 1][0] - h / 3)} ${Y(Q[i + 1][1] - m[i + 1] * h / 3)} ${X(Q[i + 1][0])} ${Y(Q[i + 1][1])}`;
              G.append(sv('path', { d, fill: 'none', stroke: C[t], 'stroke-width': +t === T ? 3 : 1.2, opacity: +t === T ? 1 : 0.45 })); tx(G, X(300) - 4, Y(v[2]) - 8, t + ' °C', 'sm', 'end').style.fill = C[t]; });
            H.innerHTML = ''; H.append(sv('line', { x1: X(P), y1: 20, x2: X(P), y2: 210, stroke: '#eef2fb', 'stroke-dasharray': '4 4' })); };
          slider(ctx, { label: 'Temperatur', min: 300, max: 500, step: 100, value: 400, fmt: v => v + ' °C', on: v => { T = v; draw(); } });
          slider(ctx, { label: 'Ablesehilfe', min: 0, max: 300, step: 50, value: 100, fmt: v => v + ' bar', on: v => { P = v; draw(); } }); draw(); return s;
        },
        ui: Task.num({ sym: 'Anteil', post: '%', v: 36, tol: 1, nopm: true, diag: v => v === 25 ? 'Das ist der Wert bei 100 bar.' : v === 63 ? 'Das ist die Kurve für 300 °C.' : v === 18 ? 'Das ist die Kurve für 500 °C.' : null,
          ok: 'Bei 400 °C und 200 bar sind es etwa 36 %. Hoher Druck und niedrige Temperatur erhöhen den Anteil, wie Le Chatelier es vorhersagt.' })
      },
    ]
  },
  {
    block: 6, title: 'Massenwirkungsgesetz', sub: 'C12 7',
    steps: [
      /*@ein*/
      { id: 'mw0e1', pts: 1, ein: 1, erst: 3, frei: 1,
        q: 'Zwei Becken sind durch zwei Schöpfer verbunden. Der große bringt in jeder Runde ein Viertel des Wassers von A nach B, der kleine ein Sechzehntel des Wassers von B nach A. Wie verteilt sich das Wasser am Ende?',
        how: 'Beginne einmal mit allem Wasser in A, einmal halb und halb.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zwei Becken A und B mit Wasser'), G = sv('g', {}); s.append(G); let a = 80, n = 0;
          const draw = () => { G.innerHTML = ''; [[110, a, 'A'], [310, 80 - a, 'B']].forEach(([x, v, t]) => { G.append(sv('path', { d: `M${x - 60} 30V180H${x + 60}V30`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('rect', { x: x - 58, y: 178 - v * 1.8, width: 116, height: v * 1.8, fill: '#7fb0ff', opacity: 0.55 })); tx(G, x, 204, `${t}: ${v.toFixed(0)} L`, 'sm'); }); tx(G, 210, 20, `Runde ${n}`, 'dim sm'); };
          const run = k => { for (let i = 0; i < k; i++) { a = a - a / 4 + (80 - a) / 16; n++; } draw(); };
          sbtn(ctx, 'Alles in A', () => { a = 80; n = 0; draw(); }); sbtn(ctx, 'Halb und halb', () => { a = 40; n = 0; draw(); }); sbtn(ctx, '5 Runden', () => run(5)); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'In B ist immer viermal so viel wie in A.', ok: 1 }, { t: 'In beiden ist gleich viel.', fb: 'Der große Schöpfer schafft mehr als der kleine. Probiere es aus.' }, { t: 'Das hängt davon ab, wie viel am Anfang in A war.', fb: 'Starte einmal mit allem in A, einmal halb und halb, und vergleiche das Ende.' }],
          ok: 'Am Ende bringen beide Schöpfer gleich viel: ein Viertel von 16 L ist ein Sechzehntel von 64 L. Das Verhältnis 64 zu 16 ist fest. Genau so ein festes Verhältnis beschreibt das Massenwirkungsgesetz.' })
      },
      /*@/ein*/
      {
        id: 'mw1', pts: 2, erst: 3,
        q: 'Für a A + b B ⇌ c C + d D gilt im Gleichgewicht bei fester Temperatur: K<sub>c</sub> ist das Produkt der Produktkonzentrationen geteilt durch das Produkt der Eduktkonzentrationen, jede hoch ihrem Koeffizienten. Stelle K<sub>c</sub> für H₂ + I₂ ⇌ 2 HI auf.',
        how: 'Tippe auf die Teilchen der Gleichung.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Reaktionsgleichung H₂ + I₂ ⇌ 2 HI'), F = [['H₂', 1, 0, 90], ['I₂', 1, 0, 170], ['2 HI', 2, 1, 300]];
          tx(s, 130, 70, '+', 'sm'); tx(s, 235, 70, '⇌', 'sm'); tx(s, 210, 130, 'Produkte nach oben, Edukte nach unten', 'dim sm');
          F.forEach(([f, k, p, x]) => { const t = tx(s, x, 70, f, 'y'), r = sv('rect', { x: x - 34, y: 44, width: 68, height: 40, fill: 'transparent' }); s.append(r); tap(r, () => ctx.cap(`${f}: ${p ? 'Produkt, in den Zähler' : 'Edukt, in den Nenner'}${k > 1 ? `, Koeffizient ${k} wird zur Hochzahl` : ''}.`), f); });
          return s;
        },
        ui: Task.slots({ html: `<i>K</i><sub>c</sub> = ${FR('[[0]]', '[[1]]')}`, chips: [C('c²(HI)', 'c²(HI)'), C('c(HI)', 'c(HI)'), C('c(H₂) · c(I₂)', 'c(H₂) · c(I₂)'), C('2 · c(HI)', '2 · c(HI)')], want: ['c²(HI)', 'c(H₂) · c(I₂)'],
          ok: 'Der Koeffizient 2 wird zur Hochzahl, nicht zum Faktor. K<sub>c</sub> hängt nur von der Temperatur ab.' })
      },
      {
        id: 'mw2', pts: 2, erst: 3,
        q: 'Bei einer bestimmten Temperatur liegen im Gleichgewicht vor: c(HI) = 0,8 mol/L, c(H₂) = c(I₂) = 0,1 mol/L. Berechne K<sub>c</sub>.',
        how: 'Tippe auf die Säulen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Säulen der Gleichgewichtskonzentrationen von H₂, I₂ und HI'), D = [['H₂', 0.1, '#eef2fb'], ['I₂', 0.1, '#c39bff'], ['HI', 0.8, '#ff8a80']];
          s.append(sv('path', { d: 'M60 20V170H380', stroke: '#9fb0d8', fill: 'none' }));
          D.forEach(([n, c, col], i) => { const x = 120 + i * 100, r = sv('rect', { x: x - 26, y: 170 - c * 170, width: 52, height: c * 170, fill: col, opacity: 0.75 }); s.append(r); tx(s, x, 190, n, 'sm'); tap(r, () => ctx.cap(`c(${n}) = ${String(c).replace('.', ',')} mol/L`), n); });
          return s;
        },
        ui: Task.num({ sym: '<i>K</i><sub>c</sub>', v: 64, tol: 0.5, nopm: true, diag: v => Math.abs(v - 80) < 0.5 ? 'c(HI) muss quadriert werden: 0,8² = 0,64.' : Math.abs(v - 6.4) < 0.1 ? 'Im Nenner steht c(H₂) · c(I₂) = 0,01.' : Math.abs(v - 8) < 0.1 ? 'Quadriere c(HI), und im Nenner steht c(H₂) · c(I₂) = 0,01.' : null,
          ok: `${Z(`<i>K</i><sub>c</sub> = ${FR('0,8²', '0,1 · 0,1')} = ${FR('0,64', '0,01')} = 64`)}. Ein großes K<sub>c</sub> heißt: Das Gleichgewicht liegt auf der Seite der Produkte.` })
      },
      {
        id: 'mwc', pts: 2, erst: { max: 1 },
        q: `Für H₂ + I₂ ⇌ 2 HI gilt bei einer Temperatur K<sub>c</sub> = 64. Im Gleichgewicht sind c(H₂) = 0,4 mol/L und c(I₂) = 0,1 mol/L. Wie groß ist c(HI)?`,
        how: 'Verändere c(HI), bis der Bruch den Wert K annimmt.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Balken für die Konzentrationen von H₂, I₂ und HI mit dem Wert des Bruchs aus dem Massenwirkungsgesetz'), G = sv('g', {}); s.append(G);
          const set = v => { G.innerHTML = ''; [[0.4, '#eef2fb', 'H₂'], [0.1, '#b07cff', 'I₂'], [v, '#ffc52e', 'HI']].forEach(([c, f, n], i) => { const x = 50 + i * 90; G.append(sv('rect', { x, y: 180 - c * 80, width: 60, height: c * 80, fill: f, opacity: 0.8 })); tx(G, x + 30, 200, n, 'sm'); tx(G, x + 30, 172 - c * 80, c.toFixed(1).replace('.', ','), 'dim sm'); });
            const Q = v * v / 0.04; tx(G, 340, 80, 'Wert des Bruchs:', 'dim sm'); tx(G, 340, 110, Q.toFixed(0), Math.abs(Q - 64) < 0.5 ? 'y big' : 'big'); tx(G, 340, 140, 'K = 64', 'dim sm'); };
          slider(ctx, { label: 'c(HI) in mol/L', min: 0.4, max: 2, step: 0.2, value: 0.8, fmt: v => v.toFixed(1).replace('.', ','), on: set }); set(0.8); return s;
        },
        ui: Task.num({ sym: 'c(HI)', post: 'mol/L', v: 1.6, tol: 0.01, nopm: true, diag: v => Math.abs(v - 2.56) < 0.01 ? 'Das ist c²(HI). Ziehe noch die Wurzel.' : Math.abs(v - 0.8) < 0.01 ? 'Rechne mit c(H₂) = 0,4 mol/L, nicht 0,1 mol/L.' : null,
          ok: `${Z(`c²(HI) = K<sub>c</sub> · c(H₂) · c(I₂) = 64 · 0,4 · 0,1 = 2,56`)}, also c(HI) = 1,6 mol/L.` })
      },
      {
        id: 'mw3', pts: 2, erst: { max: 1 },
        q: 'Der Massenwirkungsquotient Q wird wie K<sub>c</sub> berechnet, aber mit den gerade vorliegenden Konzentrationen. Ein Gemisch hat Q = 16, bei dieser Temperatur gilt K<sub>c</sub> = 64. Was geschieht?',
        how: 'Verändere die Menge an HI.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Vergleich von Massenwirkungsquotient und Gleichgewichtskonstante'), G = sv('g', {}); s.append(G);
          const set = c => { G.innerHTML = ''; const Q = Math.round(c * c / 0.01); tx(G, 210, 40, `c(H₂) = c(I₂) = 0,1 mol/L, c(HI) = ${String(c).replace('.', ',')} mol/L`, 'sm'); tx(G, 210, 80, `Q = ${Q}`, 'y big'); tx(G, 210, 110, Q < 64 ? 'Q < Kc = 64' : Q > 64 ? 'Q > Kc = 64' : 'Q = Kc = 64', 'sm').innerHTML = (Q < 64 ? 'Q &lt; K' : Q > 64 ? 'Q &gt; K' : 'Q = K') + '<tspan font-size="70%" dy="4">c</tspan><tspan dy="-4"> = 64</tspan>';
            tx(G, 210, 160, Q < 64 ? 'H₂ + I₂ → 2 HI läuft bevorzugt' : Q > 64 ? '2 HI → H₂ + I₂ läuft bevorzugt' : 'Gleichgewicht', Q === 64 ? 'g' : 'r'); };
          slider(ctx, { label: 'c(HI)', min: 0.2, max: 1.2, step: 0.2, value: 0.4, fmt: v => String(Math.round(v * 10) / 10).replace('.', ',') + ' mol/L', on: v => set(Math.round(v * 10) / 10) }); set(0.4); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es bildet sich weiteres HI, bis Q = K<sub>c</sub> ist.', ok: 1 }, { t: 'HI zerfällt, bis Q = K<sub>c</sub> ist.', fb: 'Dann würde Q noch kleiner.' }, { t: 'Nichts, das Gemisch ist im Gleichgewicht.', fb: 'Im Gleichgewicht wäre Q = K<sub>c</sub> = 64.' }],
          ok: 'Q &lt; K<sub>c</sub>: Die Hinreaktion überwiegt. Q &gt; K<sub>c</sub>: Die Rückreaktion überwiegt. Q = K<sub>c</sub>: Gleichgewicht.' })
      },
      {
        id: 'mwk', pts: 2, erst: { max: 1 },
        q: 'Was verrät die Größe von K<sub>c</sub> über die Lage des Gleichgewichts? Ordne zu.',
        how: 'Verändere K und beobachte die Zusammensetzung.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Balken: Anteil von Edukt und Produkt im Gleichgewicht für verschiedene K'), G = sv('g', {}); s.append(G);
          const set = e => { G.innerHTML = ''; const K = Math.pow(10, e), f = K / (1 + K); G.append(sv('rect', { x: 40, y: 70, width: 340 * (1 - f), height: 50, fill: '#7fb0ff' }), sv('rect', { x: 40 + 340 * (1 - f), y: 70, width: 340 * f, height: 50, fill: '#ff8a80' }));
            tx(G, 40, 140, 'Edukt A', 'b sm', 'start'); tx(G, 380, 140, 'Produkt B', 'r sm', 'end'); const t = tx(G, 210, 46, 'K = 10', 'big'); if (e) { const sp = sv('tspan', { dy: '-0.6em', 'font-size': '15' }); sp.textContent = MI(e); t.append(sp); } else t.textContent = 'K = 1';
            ctx.cap(`Anteil Produkt: ${f > 0.999 ? 'fast 100' : f < 0.001 ? 'fast 0' : (100 * f).toFixed(0)} %`); };
          slider(ctx, { label: 'K für A ⇌ B', min: -10, max: 10, step: 5, value: 0, fmt: v => v ? '10' + (v < 0 ? '⁻' : '') + HOCH(Math.abs(v)) : '1', on: set }); set(0); return s;
        },
        ui: Task.classify({ cats: ['fast nur Produkte', 'beides in ähnlicher Menge', 'fast nur Edukte'],
          items: [{ t: 'K = 10¹⁰', a: 0 }, { t: 'K = 1', a: 1 }, { t: 'K = 10⁻¹⁰', a: 2 }, { t: 'Knallgas zu Wasser, K riesig', a: 0 }, { t: 'Stickstoff und Sauerstoff zu NO bei 20 °C, K winzig', a: 2 }],
          ok: 'Großes K: Das Gleichgewicht liegt auf der Seite der Produkte. Kleines K: auf der Seite der Edukte. Wie schnell es sich einstellt, sagt K nicht.' })
      },
      {
        id: 'mwe', pts: 2, erst: { max: 1 },
        q: 'Essigsäure und Ethanol reagieren zu Essigsäureethylester und Wasser, K<sub>c</sub> = 4. Man beginnt mit je 1 mol Säure und Alkohol in 1 L. Wie viel Ester liegt im Gleichgewicht vor?' + HW('Bilden sich x mol Ester, entstehen auch x mol Wasser. Von Säure und Alkohol bleiben je 1 − x mol übrig.'),
        how: 'Probiere Werte für x aus, bis Q gleich K ist.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Balken für Säure, Alkohol, Ester und Wasser mit dem Massenwirkungsquotienten Q'), G = sv('g', {}); s.append(G);
          const set = x => { G.innerHTML = ''; [[1 - x, '#7fb0ff', 'Säure'], [1 - x, '#9ad0ff', 'Ethanol'], [x, '#ff8a80', 'Ester'], [x, '#ffc0b8', 'Wasser']].forEach(([c, f, n], i) => { const X = 30 + i * 66; G.append(sv('rect', { x: X, y: 180 - c * 140, width: 48, height: c * 140, fill: f, opacity: 0.85 })); tx(G, X + 24, 200, n, 'sm'); });
            const Q = x * x / Math.pow(1 - x, 2); tx(G, 350, 80, 'Q =', 'dim sm'); tx(G, 350, 112, Q.toFixed(2).replace('.', ','), Math.abs(Q - 4) < 0.15 ? 'y big' : 'big'); tx(G, 350, 140, 'K = 4', 'dim sm'); ctx.cap(`x = ${x.toFixed(2).replace('.', ',')} mol`); };
          slider(ctx, { label: 'x in mol', min: 0.4, max: 0.9, step: 0.01, value: 0.5, fmt: v => v.toFixed(2).replace('.', ','), on: set }); set(0.5); return s;
        },
        ui: Task.num({ sym: '<i>n</i>(Ester)', post: 'mol', v: 0.67, tol: 0.015, nopm: true, diag: v => Math.abs(v - 0.5) < 0.01 ? 'Bei 0,5 mol ist Q = 1, nicht 4.' : Math.abs(v - 0.8) < 0.01 ? 'Rechne Q für 0,8 mol nach: 0,64 geteilt durch 0,04.' : null,
          ok: `${Z(`${FR('x²', '(1 − x)²')} = 4`)}, also ${Z(`${FR('x', '1 − x')} = 2`)} und x = ⅔ mol ≈ 0,67 mol. Ein Drittel der Säure bleibt übrig.` })
      },
      {
        id: 'mwu', pts: 2, erst: { max: 1 },
        q: 'Bei der Esterbildung bleibt ein Drittel der Säure ungenutzt. Wie lässt sich mehr Säure in Ester umwandeln, ohne K zu verändern?',
        how: 'Gib mehr Ethanol zu.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Umgesetzter Anteil der Essigsäure in Abhängigkeit von der Ethanolmenge'), G = sv('g', {}); s.append(G);
          const set = e => { G.innerHTML = ''; const b = 4 + 4 * e, x = (b - Math.sqrt(b * b - 48 * e)) / 6; G.append(sv('rect', { x: 40, y: 60, width: 300, height: 40, fill: '#5058b0' }), sv('rect', { x: 40, y: 60, width: 300 * x, height: 40, fill: '#ff8a80' }));
            tx(G, 190, 46, 'Essigsäure, 1 mol', 'dim sm'); tx(G, 40 + 300 * x - 4, 86, `${Math.round(100 * x)} % umgesetzt`, 'sm', 'end').style.fill = '#0b1022'; for (let i = 0; i < e; i++) G.append(sv('rect', { x: 40 + i * 52, y: 130, width: 44, height: 30, rx: 4, fill: '#9ad0ff', opacity: 0.85 })); tx(G, 40, 184, `Ethanol: ${e} mol`, 'sm', 'start'); };
          slider(ctx, { label: 'Ethanol', min: 1, max: 5, step: 1, value: 1, fmt: v => v + ' mol', on: set }); set(1); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ethanol im Überschuss einsetzen', ok: 1 }, { t: 'Das Gemisch länger reagieren lassen', fb: 'Im Gleichgewicht ändert sich nichts mehr, auch nach langer Zeit.' }, { t: 'Mehr Katalysator zugeben', fb: 'Ein Katalysator ändert die Lage des Gleichgewichts nicht.' }],
          ok: 'Mehr Edukt oder weniger Produkt verschiebt das Gleichgewicht zum Ester. Mit 3 mol Ethanol werden schon rund 90 % der Säure umgesetzt. K bleibt dabei gleich.' })
      },
      {
        id: 'mw4', pts: 2, erst: { max: 1 },
        q: 'Ammoniak wird nach Haber und Bosch hergestellt: N₂ + 3 H₂ ⇌ 2 NH₃, ΔH = −92 kJ/mol. Niedrige Temperatur und hoher Druck liefern viel Ammoniak. Warum arbeitet man trotzdem bei etwa 450 °C?',
        how: 'Stelle Temperatur und Druck ein.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Anteil Ammoniak im Gleichgewicht und Geschwindigkeit der Einstellung'), G = sv('g', {}); s.append(G); let T = 2, p = 1;
          const AUS = [[52, 63, 71], [25, 36, 47], [11, 18, 26], [5, 8, 14]], TT = [300, 400, 500, 600], PP = [100, 200, 300];
          const draw = () => { G.innerHTML = ''; const a = AUS[T][p], v = [1, 8, 40, 150][T];
            G.append(sv('rect', { x: 80, y: 180 - a * 1.8, width: 80, height: a * 1.8, fill: '#5fd17a', opacity: 0.75 })); tx(G, 120, 172 - a * 1.8, a + ' %', 'sm'); tx(G, 120, 200, 'NH₃ im Gleichgewicht', 'dim sm');
            G.append(sv('rect', { x: 260, y: 180 - Math.log10(v) * 60, width: 80, height: Math.max(4, Math.log10(v) * 60), fill: '#ffc52e', opacity: 0.75 })); tx(G, 300, 172 - Math.log10(v) * 60, '×' + v, 'sm'); tx(G, 300, 200, 'Tempo, schematisch', 'dim sm');
            ctx.cap(`${TT[T]} °C, ${PP[p]} bar: ${a} % Ammoniak.${T === 0 ? ' Die Einstellung dauert aber viel zu lange.' : ''}`); };
          slider(ctx, { label: 'Temperatur', min: 0, max: 3, step: 1, value: 2, fmt: k => TT[k] + ' °C', on: k => { T = k; draw(); } });
          slider(ctx, { label: 'Druck', min: 0, max: 2, step: 1, value: 1, fmt: k => PP[k] + ' bar', on: k => { p = k; draw(); } }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Bei niedriger Temperatur stellt sich das Gleichgewicht zu langsam ein.', ok: 1 }, { t: 'Bei hoher Temperatur liegt das Gleichgewicht weiter rechts.', fb: 'Die Hinreaktion ist exotherm: Wärme verschiebt nach links.' }, { t: 'Der Katalysator verschiebt das Gleichgewicht bei 450 °C nach rechts.', fb: 'Ein Katalysator ändert die Lage des Gleichgewichts nicht.' }],
          ok: 'Ein Kompromiss aus Ausbeute und Tempo: etwa 450 °C, hoher Druck, Eisenkatalysator. Das Ammoniak wird durch Abkühlen verflüssigt und entfernt, das Restgas strömt zurück in den Reaktor.' })
      },
      {
        id: 'mwb', pts: 2, erst: 3,
        q: 'In der Ammoniakanlage reagiert nur ein Teil des Gases im Reaktor. Danach wird das Gemisch stark gekühlt, und der Rest des Gases strömt zurück in den Reaktor. Warum?',
        how: 'Tippe die Teile der Anlage an.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Fließbild der Ammoniaksynthese mit Verdichter, Reaktor, Kühler und Rückführung'), M = sv('rect', { rx: 8, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4, opacity: 0 });
          /* Gas oben zurück zum Verdichter, flüssiges Ammoniak unten aus dem Kühler */
          s.append(sv('path', { d: 'M14 120H48M128 120H156M224 120H256', stroke: '#9fb0d8', 'stroke-width': 3, fill: 'none' }), sv('path', { d: 'M296 95V40H90V88', stroke: '#7fb0ff', 'stroke-width': 3, fill: 'none', 'stroke-dasharray': '6 4' }), sv('path', { d: 'M296 145V196', stroke: '#ffc52e', 'stroke-width': 3, fill: 'none' }));
          [[52, 120, 0], [160, 120, 0], [260, 120, 0]].forEach(([x, y]) => s.append(sv('path', { d: `M${x} ${y}l-9 -5v10z`, fill: '#9fb0d8' }))); s.append(sv('path', { d: 'M90 94l-5 -9h10z', fill: '#7fb0ff' }), sv('path', { d: 'M296 202l-5 -9h10z', fill: '#ffc52e' }));
          tx(s, 30, 104, 'N₂ + 3 H₂', 'dim sm'); tx(s, 296, 222, 'NH₃ flüssig', 'y sm'); tx(s, 190, 32, 'Rückführung: N₂ und H₂', 'b sm');
          const T = [[48, 95, 80, 50, 'Verdichter', 'Er presst das Gas auf etwa 200 bar.'], [160, 70, 64, 100, 'Reaktor', 'Bei etwa 450 °C am Eisen-Katalysator reagiert ein Teil des Gases.'], [260, 95, 72, 50, 'Kühler', 'Ammoniak wird flüssig und läuft unten ab. Stickstoff und Wasserstoff bleiben gasförmig und strömen oben zurück.']];
          T.forEach(([x, y, w, h, n, c]) => { const g = sv('g', {}); g.append(sv('rect', { x, y, width: w, height: h, rx: 6, fill: '#3b4256', stroke: '#8a93a6' })); tx(g, x + w / 2, y + h / 2 + 4, n, 'sm'); s.append(g); tap(g, () => { [['x', x - 4], ['y', y - 4], ['width', w + 8], ['height', h + 8]].forEach(([k, v]) => M.setAttribute(k, v)); M.setAttribute('opacity', 1); ctx.cap(`${n}: ${c}`); }, n); });
          s.append(M); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ammoniak wird als Flüssigkeit abgetrennt; das übrige Gas reagiert im nächsten Durchgang.', ok: 1 }, { t: 'Kälte verschiebt das Gleichgewicht im Reaktor.', fb: 'Gekühlt wird erst hinter dem Reaktor, zum Abtrennen.' }, { t: 'Das Gas soll sich im Kreis abkühlen, damit der Reaktor nicht überhitzt.', fb: 'Es geht um das Abtrennen des Produkts und um das Ausnutzen der Edukte.' }],
          ok: 'Das Produkt wird laufend entfernt, die Edukte kreisen, bis fast alles umgesetzt ist. So holt man beinahe alles heraus, obwohl pro Durchgang nur etwa 15 bis 20 % umgesetzt werden.' })
      },
      {
        id: 'mwn', pts: 2, erst: 5,
        q: 'Das Haber-Bosch-Verfahren liefert Ammoniak für Stickstoffdünger. Ordne zu: Nutzen oder Belastung?',
        how: 'Tippe auf die fünf Stationen vom Erdgas bis zum Grundwasser.',
        scene: ctx => {
          const s = board(ctx, 420, 214, 'Fünf Stationen: Erdgas, Ammoniakwerk, Feld, Brot, Grundwasser'), D = sv('g', {}), K = sv('g', {}); s.append(K, D);
          const feld = (b, o) => { D.innerHTML = ''; D.append(sv('rect', { x: 10, y: 122, width: 400, height: 84, rx: 8, fill: '#0c0640', stroke: '#5058b0' })); tx(D, 210, 140, o, 'sm'); b.forEach(([n, a, c, z], i) => { const y = 152 + i * 26; tx(D, 112, y + 14, n, 'dim sm', 'end'); D.append(sv('rect', { x: 120, y, width: Math.max(2, 210 * a), height: 18, rx: 3, fill: c })); tx(D, 126 + 210 * a, y + 14, z, 'sm', 'start'); }); };
          const ST = [
            ['Erdgas', '<path d="M36 14c-22 26 -18 48 0 50c18 -2 22 -24 0 -50z" fill="#6f8fff"/><path d="M36 38c-9 12 -8 22 0 24c8 -2 9 -12 0 -24z" fill="#a8e6ff"/>', [['Ammoniak', 0.5, '#7fb0ff', '1 t'], ['CO₂', 0.95, '#ff8a80', 'etwa 2 t']], 'Herstellung aus Erdgas', 'Der Wasserstoff für das Verfahren wird aus Erdgas gewonnen.'],
            ['Werk', '<path d="M12 64V36l14 8v-8l14 8v-8l14 8v20z" fill="#8f9cc0"/><rect x="46" y="14" width="9" height="30" fill="#8f9cc0"/>', [['alle übrigen', 0.93, '#7fb0ff', '98 %'], ['Haber-Bosch', 0.02, '#ff8a80', '1 bis 2 %']], 'Anteil am Energiebedarf der Welt', 'Etwa 200 bar und 450 °C: Druck und Wärme brauchen viel Energie.'],
            ['Feld', '<path d="M16 66V34M29 66V28M43 66V28M56 66V34" stroke="#7fae4a" stroke-width="3"/><g fill="#e3c45a"><ellipse cx="16" cy="30" rx="4" ry="10"/><ellipse cx="29" cy="24" rx="4" ry="10"/><ellipse cx="43" cy="24" rx="4" ry="10"/><ellipse cx="56" cy="30" rx="4" ry="10"/></g>', [['ohne Dünger', 0.4, '#8f9cc0', 'gering'], ['mit Dünger', 0.85, '#5fd17a', 'etwa doppelt']], 'Ernte auf derselben Fläche (vereinfacht)', 'Stickstoff fehlt den Pflanzen oft im Boden, der Dünger liefert ihn.'],
            ['Brot', '<path d="M10 58q-4 -34 26 -34t26 34z" fill="#d9a860" stroke="#8a5a2a" stroke-width="2"/><path d="M24 34l4 12M36 32l4 12M48 34l3 10" stroke="#8a5a2a" stroke-width="2"/>', [['auch ohne', 0.45, '#8f9cc0', 'etwa die Hälfte'], ['nur mit Dünger', 0.45, '#5fd17a', 'etwa die Hälfte']], 'Menschheit: Nahrung ohne oder nur mit Stickstoffdünger', 'So viele Menschen hängen von diesem Dünger ab.'],
            ['Wasser', '<path d="M8 26h56" stroke="#8a6a3a" stroke-width="8"/><rect x="8" y="44" width="56" height="22" fill="#7fb0ff" opacity=".6"/><g fill="#ff8a80"><circle cx="20" cy="38" r="3"/><circle cx="34" cy="50" r="3"/><circle cx="50" cy="42" r="3"/><circle cx="46" cy="58" r="3"/><circle cx="18" cy="56" r="3"/></g>', [['genug Dünger', 0.12, '#7fb0ff', 'wenig'], ['zu viel', 0.75, '#ff8a80', 'viel']], 'Nitrat im Grundwasser (vereinfacht)', 'Was die Pflanzen nicht aufnehmen, wäscht der Regen als Nitrat aus.']];
          ST.forEach(([n, z, b, o, c], i) => { const x = 10 + i * 82, g = sv('g', { transform: `translate(${x} 10)` }), re = sv('rect', { width: 72, height: 96, rx: 8, fill: '#1b1070', stroke: '#5058b0', 'stroke-width': 2 }), h = sv('g', {}); h.innerHTML = z; g.append(re, h); tx(g, 36, 86, n, 'sm'); K.append(g); if (i < 4) tx(K, x + 77, 60, '›', 'dim');
            tap(g, () => { K.querySelectorAll('rect[height="96"]').forEach(q => q.setAttribute('stroke', '#5058b0')); re.setAttribute('stroke', '#ffc52e'); feld(b, o); ctx.cap(c); }, n); });
          feld([], 'Tippe eine Station an.'); return s;
        },
        ui: Task.classify({ cats: ['Nutzen', 'Belastung'],
          items: [{ t: 'Etwa die Hälfte der Menschheit wird mit Hilfe von Stickstoffdünger ernährt.', a: 0 }, { t: 'Das Verfahren braucht etwa 1 bis 2 % der Energie der ganzen Welt.', a: 1 }, { t: 'Der Wasserstoff stammt meist aus Erdgas, dabei entsteht CO₂.', a: 1 }, { t: 'Zu viel Dünger bringt Nitrat ins Grundwasser.', a: 1 }, { t: 'Höhere Ernten auf derselben Fläche', a: 0 }],
          ok: 'Ein Verfahren mit großem Nutzen und großen Lasten. Wasserstoff aus Elektrolyse mit Ökostrom und sparsames Düngen verringern die Lasten.' })
      },
      {
        id: 'mw5', pts: 2, erst: { max: 1 },
        q: 'Kohlenstoffdioxid löst sich im Meerwasser: CO₂(g) ⇌ CO₂(aq). In kaltem Wasser löst sich mehr Gas als in warmem. Was folgt, wenn sich die Meere erwärmen?',
        how: 'Verändere die Wassertemperatur.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Luft über dem Meer; gelöste und gasförmige CO₂-Moleküle'), G = sv('g', {}); s.append(sv('rect', { x: 0, y: 100, width: 420, height: 120, fill: '#2a6fd8', opacity: 0.35 }), G);
          const set = T => { G.innerHTML = ''; const n = Math.round(26 - T * 0.7), r = RND(7); for (let i = 0; i < 30; i++) { const im = i < n; G.append(sv('circle', { cx: 14 + r() * 392, cy: im ? 112 + r() * 96 : 14 + r() * 76, r: 3.2, fill: '#d4dcf0' })); }
            tx(G, 410, 214, `Meer ${T} °C: ${n} gelöst, ${30 - n} in der Luft`, 'y sm', 'end'); };
          slider(ctx, { label: 'Wassertemperatur', min: 5, max: 25, step: 5, value: 5, fmt: v => v + ' °C', on: set }); set(5); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Meere nehmen weniger CO₂ auf als bisher.', ok: 1 }, { t: 'Die Meere nehmen mehr CO₂ auf als bisher.', fb: 'Warmes Wasser löst weniger Gas.' }, { t: 'Die Temperatur spielt für das Gas keine Rolle.', fb: 'Vergleiche 5 °C mit 25 °C.' }],
          ok: 'Die Meere haben einen großen Teil des vom Menschen ausgestoßenen CO₂ aufgenommen. Mehr CO₂ in der Luft treibt zwar mehr ins Wasser, wärmeres Wasser schwächt diese Aufnahme aber. Zugleich versauern die Meere.' })
      },
    ]
  },
  /* ================= Lernbereich 8: Redoxgleichgewichte ================= */
  {
    block: 7, title: 'Galvanische Zellen', sub: 'C12 8',
    steps: [
      /*@ein*/
      {
        id: 'ec1e1', pts: 1, ein: 1, erst: 2,
        q: 'In blaue Kupfersulfatlösung kommt einmal Kupferpulver, einmal Zinkpulver. Nur Zink gibt Elektronen an die Kupfer-Ionen ab. Wohin geht die Energie dieser Reaktion?',
        how: 'Gib die Pulver zu und beobachte Farbe und Thermometer.',
        scene: ctx => VERGL(ctx, 'Zwei Bechergläser mit blauer Kupfersulfatlösung und Thermometer: eines bekommt Kupferpulver, eines Zinkpulver', 130, 310, 'Beobachtung', [['Kupferpulver', 'Kupferpulver zugeben', 'bleibt blau, 20 °C → 20 °C'], ['Zinkpulver', 'Zinkpulver zugeben', 'wird hell, rotbrauner Belag, 20 °C → 32 °C']], (i, f) => { const x = 50 + i * 240, T = 20 + (i ? 12 * f : 0);
            return XBECHER(x, 254, 160, 140, 0.66, i ? XMIX('#2a6fd8', '#dfe6f2', f) : '#2a6fd8', 0.55) + (f ? `<rect x="${x + 10}" y="380" width="140" height="8" rx="3" fill="${i ? XMIX('#9aa2ae', '#a0562a', Math.min(1, f * 1.5)) : '#b8683a'}"/>` : '') + XTHERMO(x + 60, 150, 374, 0, 50, T) + `<text x="${x + 118}" y="216" font-size="20" font-weight="700" fill="#ffc52e" text-anchor="middle">${Math.round(T)} °C</text><text x="${x + 80}" y="426" font-size="14" fill="#dfe6f5" text-anchor="middle">${i ? 'Zinkpulver' : 'Kupferpulver'}</text>`; }),
        ui: Task.mc({ opts: [{ t: 'Sie wird als Wärme an die Lösung abgegeben.', ok: 1 }, { t: 'Sie wird als sichtbares Licht nach außen abgestrahlt.', fb: 'Es leuchtet nichts. Achte auf das Thermometer.' }, { t: 'Es wird keine Energie frei.', fb: 'Das Thermometer zeigt etwas anderes.' }],
          ok: 'Zn + Cu²⁺ → Zn²⁺ + Cu. Die Elektronen gehen direkt vom Zink zu den Kupfer-Ionen über, die Energie wird zu Wärme. Trennt man Oxidation und Reduktion räumlich, kann man die Elektronen durch einen Draht schicken und elektrische Arbeit gewinnen.' })
      },
      /*@/ein*/
      {
        id: 'ec1', pts: 2, erst: 1,
        q: 'Zink taucht in Zinksulfatlösung, Kupfer in Kupfersulfatlösung. Ein Messgerät verbindet die Metalle. Wozu dient die Salzbrücke?',
        how: 'Nimm die Salzbrücke heraus und setze sie wieder ein.',
        scene: ctx => zelle(ctx, 'Zn', 'Cu', { U: 1.10, brKnopf: 1 }),
        ui: Task.mc({ opts: [{ t: 'Ionen wandern hindurch und gleichen die Ladungen aus.', ok: 1 }, { t: 'Elektronen fließen hindurch und schließen den Stromkreis.', fb: 'Elektronen fließen durch den Draht. In der Lösung bewegen sich Ionen.' }, { t: 'Sie liefert die Energie.', fb: 'Die Energie stammt aus der Redoxreaktion der Metalle und Ionen.' }],
          ok: 'Eine galvanische Zelle besteht aus zwei Halbzellen. Ohne Salzbrücke würde sich eine Halbzelle positiv, die andere negativ aufladen, und der Strom käme sofort zum Erliegen.' })
      },
      {
        id: 'ec2', pts: 2, erst: 1,
        q: 'An die Zelle wird ein Motor angeschlossen. Die Elektronen fließen vom Zink durch den Draht zum Kupfer. Ordne zu.' + HW('Die Elektrode, an der oxidiert wird, heißt Anode, die mit der Reduktion Kathode.'),
        how: 'Schließe den Motor an.',
        scene: ctx => zelle(ctx, 'Zn', 'Cu', { U: 1.10, mess: 'M' }),
        ui: Task.classify({ cats: ['Zink-Halbzelle', 'Kupfer-Halbzelle'],
          items: [{ t: 'Minuspol', a: 0 }, { t: 'Pluspol', a: 1 }, { t: 'Zn → Zn²⁺ + 2 e⁻', a: 0 }, { t: 'Cu²⁺ + 2 e⁻ → Cu', a: 1 }, { t: 'Anode', a: 0 }, { t: 'Kathode', a: 1 }],
          ok: 'Am Minuspol werden Elektronen frei (Oxidation, Anode), am Pluspol werden sie aufgenommen (Reduktion, Kathode). Das Zinkblech wird dünner, auf dem Kupfer scheidet sich Kupfer ab.' })
      },
      {
        id: 'ecr', pts: 2, erst: 1,
        q: 'Ergänze die Teilgleichungen der Zink-Kupfer-Zelle.',
        how: 'Schließe den Motor an und verfolge die Elektronen.',
        scene: ctx => zelle(ctx, 'Zn', 'Cu', { U: 1.10, mess: 'M' }),
        ui: Task.slots({ reuse: true, html: 'Anode (Minuspol): Zn → Zn²⁺ + [[0]]<br>Kathode (Pluspol): Cu²⁺ + [[1]] → Cu', chips: [C('2 e⁻', '2 e⁻'), C('e⁻', 'e⁻'), C('2 H⁺', '2 H⁺')], want: ['2 e⁻', '2 e⁻'],
          ok: 'Am Zink wird oxidiert, am Kupfer reduziert. Zusammen: Zn + Cu²⁺ → Zn²⁺ + Cu. Die Elektronen nehmen den Umweg durch den Draht und treiben den Motor.' })
      },
      {
        id: 'ec3', pts: 2, erst: 3,
        q: 'Standardpotentiale misst man gegen eine Bezugshalbzelle, die Standard-Wasserstoffhalbzelle, mit E° = 0 V. Für Zink erhält man −0,76 V, für Kupfer +0,34 V. Welche Spannung liefert die Zelle aus Zink und Kupfer?' + HW('Spannung = Standardpotential am Pluspol minus Standardpotential am Minuspol.'),
        how: 'Miss die Metalle gegen die Wasserstoff-Halbzelle.',
        scene: ctx => zelle(ctx, 'H', 'Zn', { U: -0.76, wahl: [['Zn', -0.76], ['Cu', 0.34], ['Ag', 0.80]] }),
        ui: Task.num({ sym: '<i>U</i>', post: 'V', v: 1.10, tol: 0.01, nopm: true, diag: v => Math.abs(v - 0.42) < 0.01 ? 'Minus mal minus: 0,34 V − (−0,76 V).' : Math.abs(v - 0.26) < 0.01 ? 'Zieh das Potential des Minuspols ab.' : null,
          ok: `${Z('U = E°(Pluspol) − E°(Minuspol) = 0,34 V − (−0,76 V) = 1,10 V')}. Das ist genau der gemessene Wert der Zelle.` })
      },
      {
        id: 'ecs', pts: 2, erst: 1,
        q: 'Kupfer hat E° = +0,34 V, Silber E° = +0,80 V. Welche Spannung liefert eine Zelle aus einer Kupfer- und einer Silberhalbzelle? Rechne zuerst, dann miss.',
        how: 'Miss die Spannung.',
        scene: ctx => zelle(ctx, 'Cu', 'Ag', { U: 0.46, mKnopf: 1 }),
        ui: Task.num({ sym: '<i>U</i>', post: 'V', v: 0.46, tol: 0.005, nopm: true, diag: v => Math.abs(v - 1.14) < 0.01 ? 'Die Potentiale werden voneinander abgezogen, nicht addiert.' : null,
          ok: `${Z('U = E°(Pluspol) − E°(Minuspol) = 0,80 V − 0,34 V = 0,46 V')}. Hier ist Kupfer der Minuspol: Es hat das kleinere Potential und gibt Elektronen ab.` })
      },
      {
        id: 'ec4', pts: 2, erst: 3,
        q: 'Ordnet man die Redoxpaare nach ihren Standardpotentialen, erhält man die elektrochemische Spannungsreihe. Ein Metall gibt Elektronen an die Ionen eines Paares mit höherem Potential ab. Läuft die Reaktion ab?',
        how: 'Tippe zwei Paare an und vergleiche.',
        scene: ctx => {
          const s = board(ctx, 420, 260, 'Elektrochemische Spannungsreihe von Zink bis Gold'), P = [['Zn/Zn²⁺', -0.76], ['Fe/Fe²⁺', -0.44], ['Pb/Pb²⁺', -0.13], ['H₂/H⁺', 0], ['Cu/Cu²⁺', 0.34], ['Ag/Ag⁺', 0.8], ['Au/Au³⁺', 1.5]], Y = e => 220 - P.findIndex(p => p[1] === e) * 32, sel = [];
          s.append(sv('path', { d: 'M150 230V8', stroke: '#9fb0d8', 'stroke-width': 1.4 })); tx(s, 140, 18, 'E° in V', 'dim sm', 'end'); tx(s, 150, 248, 'nach steigendem Potential geordnet, nicht maßstäblich', 'dim sm').style.fontSize = '10px';
          const T = P.map(([n, e]) => { const y = Y(e); s.append(sv('circle', { cx: 150, cy: y, r: 3, fill: '#9fb0d8' })); tx(s, 138, y + 4, MI(String(e.toFixed(2)).replace('.', ',')), 'dim sm', 'end'); const t = tx(s, 168, y + 4, n, 'sm', 'start'); const r = sv('rect', { x: 120, y: y - 15, width: 150, height: 30, fill: 'transparent' }); s.append(r); return [t, r]; });
          const out = tx(s, 400, 130, '', 'y sm', 'end');
          T.forEach(([t, r], i) => tap(r, () => { if (sel.length === 2) sel.length = 0; sel.push(i); T.forEach(([u], k) => u.setAttribute('class', 't sm' + (sel.includes(k) ? ' y' : '')));
            if (sel.length === 2) { const [a, b] = sel[0] < sel[1] ? sel : [sel[1], sel[0]]; out.textContent = `${P[a][0].split('/')[0]} gibt e⁻ an ${P[b][0].split('/')[1]}`; ctx.cap(`Das Paar weiter unten (${P[a][0]}) liefert die Elektronen, das obere (${P[b][0]}) nimmt sie auf.`); } else out.textContent = ''; }, P[i][0]));
          return s;
        },
        ui: Task.classify({ cats: ['läuft ab', 'läuft nicht ab'],
          items: [{ t: 'Kupferblech in Silbernitratlösung', a: 0 }, { t: 'Kupferblech in Zinksulfatlösung', a: 1, fb: 'Zink steht tiefer: Zn²⁺ nimmt von Kupfer keine Elektronen.' }, { t: 'Zink in Salzsäure', a: 0 }, { t: 'Kupfer in Salzsäure', a: 1, fb: 'Kupfer steht über dem Wasserstoff.' }, { t: 'Eisennagel in Kupfersulfatlösung', a: 0 }],
          ok: 'Die Spannungsreihe sagt voraus, welche Redoxreaktionen freiwillig ablaufen. Metalle unterhalb des Wasserstoffs lösen sich in Salzsäure, edle Metalle darüber nicht.' })
      },
      {
        id: 'ecv', pts: 2, erst: 3,
        q: 'Läuft die Reaktion freiwillig ab? Nutze die Spannungsreihe.' + HW('Ein Metall gibt Elektronen an die Ionen eines Redoxpaars mit höherem Standardpotential ab. Säure enthält H⁺-Ionen, Paar H₂/H⁺ mit 0 V.'),
        how: 'Tippe zwei Redoxpaare an und vergleiche.',
        scene: ctx => {
          const s = board(ctx, 420, 270, 'Spannungsreihe als senkrechte Skala von Lithium bis Gold'), Y = e => 130 - e * 64, D = [['Li/Li⁺', -3.04], ['Zn/Zn²⁺', -0.76], ['Fe/Fe²⁺', -0.44], ['H₂/H⁺', 0], ['Cu/Cu²⁺', 0.34], ['Ag/Ag⁺', 0.8], ['Au/Au³⁺', 1.5]], sel = [];
          s.append(sv('path', { d: `M200 ${Y(1.7)}V${Y(-1.1)}`, stroke: '#9fb0d8', 'stroke-width': 2 }), sv('path', { d: `M200 ${Y(-1.1)}V${Y(-1.5)}`, stroke: '#9fb0d8', 'stroke-width': 2, 'stroke-dasharray': '3 4' })); tx(s, 200, 14, 'E° in V', 'dim sm');
          tx(s, 330, 36, 'edel', 'y sm'); tx(s, 330, 222, 'unedel', 'b sm');
          const G = sv('g', {}); s.append(G); const out = tx(s, 210, 262, '', 'sm');
          D.forEach(([n, e]) => { const y = e < -1 ? Y(-1.6) : Y(e), g = sv('g', {}); g.append(sv('circle', { cx: 200, cy: y, r: 7, fill: '#7fb0ff' })); tx(g, 190, y + 4, n, 'sm', 'end'); tx(g, 212, y + 4, (e > 0 ? '+' : '') + MI(e.toFixed(2).replace('.', ',')), 'dim sm', 'start'); s.append(g);
            tap(g, () => { sel.push([n, e]); if (sel.length > 2) sel.shift(); G.innerHTML = ''; sel.forEach(([, f]) => G.append(sv('circle', { cx: 200, cy: f < -1 ? Y(-1.6) : Y(f), r: 11, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2 })));
              out.textContent = sel.length === 2 ? `${sel[0][0]} und ${sel[1][0]}: Unterschied ${Math.abs(sel[0][1] - sel[1][1]).toFixed(2).replace('.', ',')} V` : n; }, n); });
          return s;
        },
        ui: Task.classify({ cats: ['läuft ab', 'läuft nicht ab'],
          items: [{ t: 'Eisen in Salzsäure', a: 0 }, { t: 'Gold in Salzsäure', a: 1 }, { t: 'Zink in Eisen(II)-sulfatlösung', a: 0 }, { t: 'Eisen in Zinksulfatlösung', a: 1, fb: 'Zink steht tiefer als Eisen: Zn²⁺ nimmt vom Eisen keine Elektronen.' }, { t: 'Silberdraht in Kupfersulfatlösung', a: 1 }],
          ok: 'Unedle Metalle mit negativem Potential lösen sich in Salzsäure, edle Metalle nicht. Jedes Metall kann nur edlere Metalle aus deren Salzlösungen abscheiden.' })
      },
      {
        id: 'ec5', pts: 2, erst: { max: 1 },
        q: 'Eine Zink-Kupfer-Zelle liefert 1,1 V und betreibt 10 Minuten lang einen Motor bei 0,2 A. Wie viel elektrische Arbeit verrichtet sie?' + HW('Elektrische Arbeit W = U · I · t'),
        how: 'Lass die Zeit laufen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Anzeigen für Spannung, Stromstärke, Zeit und Arbeit'), G = sv('g', {}); s.append(G);
          const set = m => { G.innerHTML = ''; [['U', '1,10 V'], ['I', '0,20 A'], ['t', `${m} min = ${m * 60} s`], ['W', `${String(Math.round(1.1 * 0.2 * m * 60 * 10) / 10).replace('.', ',')} J`]].forEach(([k, v], i) => { const x = 20 + i * 100; G.append(sv('rect', { x, y: 50, width: 92, height: 60, rx: 6, fill: '#1c2850', stroke: i === 3 ? '#ffc52e' : '#7fb0ff' })); tx(G, x + 46, 72, k, 'dim sm'); tx(G, x + 46, 96, v, i === 3 ? 'y sm' : 'sm'); }); };
          slider(ctx, { label: 'Zeit', min: 0, max: 10, step: 1, value: 0, fmt: v => v + ' min', on: set }); set(0); return s;
        },
        ui: Task.num({ sym: '<i>W</i>', post: 'J', v: 132, tol: 0.5, nopm: true, diag: v => Math.abs(v - 2.2) < 0.01 ? 'Die Zeit gehört in Sekunden: 10 min = 600 s.' : null,
          ok: `${Z('W = U · I · t = 1,1 V · 0,2 A · 600 s = 132 J')}. Größere Elektroden liefern bei gleicher Spannung eine größere Stromstärke, also mehr Arbeit pro Zeit.` })
      },
    ]
  },
  {
    block: 7, title: 'Batterien, Akkus, Brennstoffzelle', sub: 'C12 8',
    steps: [
      /*@ein*/
      { id: 'ba0e1', pts: 1, ein: 1, erst: 2,
        q: 'Ein Akku treibt eine Lampe, bis er leer ist. Dann hängt man ihn ans Ladegerät. Was geschieht beim Laden mit der elektrischen Energie?',
        how: 'Entlade den Akku und lade ihn wieder.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Akku mit Ladeanzeige, daneben eine Lampe und ein Ladegerät'), G = sv('g', {}); s.append(G); let q = 1, mode = 0;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 150, y: 60, width: 120, height: 60, rx: 6, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 3 }), sv('rect', { x: 270, y: 80, width: 8, height: 20, fill: '#d4dcf0' }), sv('rect', { x: 155, y: 65, width: 110 * q, height: 50, fill: q > 0.25 ? '#5fd17a' : '#ff8a80' }));
            tx(G, 210, 140, `${Math.round(100 * q)} %`, 'sm'); G.append(sv('circle', { cx: 70, cy: 90, r: 20, fill: mode === 1 && q > 0 ? '#ffe680' : '#3a4256' })); tx(G, 70, 130, 'Lampe', 'dim sm'); G.append(sv('rect', { x: 330, y: 70, width: 60, height: 40, rx: 6, fill: mode === 2 ? '#3a7fe0' : '#3a4256' })); tx(G, 360, 130, 'Ladegerät', 'dim sm'); };
          ctx.add({ tick(dt) { if (mode === 1 && q > 0) { q = Math.max(0, q - dt / 4); draw(); } if (mode === 2 && q < 1) { q = Math.min(1, q + dt / 4); draw(); } } });
          sbtn(ctx, 'Lampe an', () => { mode = 1; draw(); ctx.cap('Der Akku entlädt sich.'); }); sbtn(ctx, 'Laden', () => { mode = 2; draw(); ctx.cap('Der Akku wird geladen.'); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie wird als chemische Energie gespeichert.', ok: 1 }, { t: 'Der Akku sammelt Elektronen wie ein Eimer Wasser.', fb: 'Die Zahl der Elektronen im Akku bleibt gleich. Es ändern sich die Stoffe an den Elektroden.' }, { t: 'Sie wird als Wärme im Akku aufbewahrt.', fb: 'Wärme entsteht nur als Verlust. Gespeichert wird in den Stoffen.' }],
          ok: 'In einem Akku ist die Redoxreaktion umkehrbar. Batterien, die man nicht laden kann, heißen Primärzellen, Akkus Sekundärzellen.' })
      },
      /*@/ein*/
      {
        id: 'ba1', pts: 2, erst: 1,
        q: 'Hörgeräte-Batterien sind Zink-Luft-Zellen. Vor dem Gebrauch zieht man eine Folie von kleinen Löchern ab. Wozu dienen die Löcher?',
        how: 'Zieh die Folie ab.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Schnitt durch eine Zink-Luft-Knopfzelle'), G = sv('g', {}); s.append(G); let auf = false, t = 0;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 110, y: 60, width: 200, height: 110, rx: 18, fill: '#8a93a6' }), sv('rect', { x: 122, y: 72, width: 176, height: 56, rx: 8, fill: '#9aa6b8' }), sv('rect', { x: 122, y: 132, width: 176, height: 22, fill: '#3a3f4a' }));
            for (let i = 0; i < 4; i++) G.append(sv('circle', { cx: 160 + i * 34, cy: 166, r: 4, fill: '#0b1022' }));
            if (!auf) G.append(sv('rect', { x: 140, y: 162, width: 140, height: 12, rx: 3, fill: '#e0b52e' }));
            if (auf && !XR0()) for (let i = 0; i < 4; i++) G.append(sv('circle', { cx: 160 + i * 34, cy: 200 - ((t * 30 + i * 9) % 36), r: 3.2, fill: '#ff7a7a' }));
            tx(G, 210, 104, 'Zinkpulver (Minuspol)', 'sm fs-d'); tx(G, 210, 148, 'Luftelektrode (Pluspol)', 'sm fs-h'); tx(G, 210, 40, auf ? 'liefert dauerhaft Strom, 1,4 V' : 'liefert keinen dauerhaften Strom', 'y'); if (auf) tx(G, 340, 196, 'O₂ aus der Luft', 'r sm'); };
          ctx.add({ tick(dt) { if (auf) { t += dt; draw(); } } });
          sbtn(ctx, 'Folie abziehen', b => { auf = !auf; b.textContent = auf ? 'Folie aufkleben' : 'Folie abziehen'; draw(); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Durch sie gelangt Sauerstoff als Oxidationsmittel hinein.', ok: 1 }, { t: 'Durch sie entweicht Wasserstoff, der sich in der Zelle bildet.', fb: 'Es entsteht kein Gas. Etwas wird hineingelassen.' }, { t: 'Sie kühlen die Batterie.', fb: 'Ohne Löcher liefert die Zelle keinen dauerhaften Strom. Mit Kühlung hat das nichts zu tun.' }],
          ok: `Minuspol: ${Z('Zn → Zn²⁺ + 2 e⁻')}. Pluspol: ${Z('O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻')}. Der Sauerstoff kommt aus der Luft, darum ist die Zelle leicht und liefert viel Energie. Sie ist eine Primärzelle: nicht wieder aufladbar.` })
      },
      {
        id: 'baa', pts: 2, erst: 3,
        q: 'Die gewöhnliche Alkali-Mangan-Batterie: Ordne die Bauteile ihrer Aufgabe zu.',
        how: 'Tippe die Teile im Schnittbild an.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Schnittbild einer Alkali-Mangan-Batterie'), M = sv('rect', { rx: 6, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4, opacity: 0 });
          const T = [['Braunstein im Stahlbecher', 'Pluspol: Braunstein MnO₂ nimmt Elektronen auf und wird reduziert.', 140, 40, 140, 176, '#3a3430'], ['Separator', 'Er trennt die Elektroden, damit sie sich nicht berühren. Er ist mit Kalilauge getränkt, dem Elektrolyten: einer Lösung, die den Strom nur durch Ionen leitet.', 170, 50, 80, 160, '#e8eef8'], ['Zinkpulver-Gel', 'Minuspol: Zink gibt Elektronen ab und wird oxidiert.', 178, 56, 64, 148, '#9aa6b8'], ['Ableiter', 'Ein Messingstift führt die Elektronen vom Zink zum Minuspol unten.', 206, 60, 8, 166, '#d8b040']];
          s.append(sv('rect', { x: 196, y: 18, width: 28, height: 22, fill: '#c8ccd6' }), sv('rect', { x: 150, y: 222, width: 120, height: 8, fill: '#c8ccd6' })); tx(s, 236, 32, '+ (Becher)', 'sm', 'start'); tx(s, 280, 232, '− (Boden)', 'sm', 'start');
          /* zusätzlich große Beschriftungen links, die man antippen kann (schmale Teile sind am Handy schwer zu treffen) */
          T.forEach(([n, c, x, y, w, h, f], i) => { const r = sv('rect', { x, y, width: w, height: h, rx: 6, fill: f, opacity: 0.85, stroke: '#0b1022' }); s.append(r); if (!i) s.append(sv('path', { d: 'M196 216H146a6 6 0 0 1 -6 -6V46a6 6 0 0 1 6 -6H274a6 6 0 0 1 6 6V210a6 6 0 0 1 -6 6H224', fill: 'none', stroke: '#c8ccd6', 'stroke-width': 3, 'pointer-events': 'none' })); const ly = 60 + i * 44, ex = [155, 174, 192, 210][i], ey = y + 20 + i * 30, L = sv('g', {}); L.append(sv('rect', { x: 4, y: ly - 16, width: 126, height: 30, rx: 6, fill: '#2a3560', stroke: f })); const t = tx(L, 67, ly + 4, n.split(' ')[0], 'sm'); t.style.fontSize = '11px'; L.append(sv('path', { d: `M130 ${ly}L${ex} ${ey}`, stroke: '#9fb0d8', 'stroke-width': 1, 'stroke-dasharray': '3 3' }), sv('circle', { cx: ex, cy: ey, r: 2.5, fill: '#9fb0d8', stroke: '#0b1022' })); s.append(L);
            const wahl = () => { [['x', x - 3], ['y', y - 3], ['width', w + 6], ['height', h + 6]].forEach(([k, v]) => M.setAttribute(k, v)); M.setAttribute('opacity', 1); ctx.cap(`${n}: ${c}`); }; tap(r, wahl, n); tap(L, wahl, n); });
          s.append(M); return s;
        },
        ui: Task.match({ pairs: [['Zink', 'Minuspol, wird oxidiert'], ['Braunstein MnO₂', 'Pluspol, wird reduziert'], ['Kalilauge', 'Elektrolyt, leitet Ionen'], ['Separator', 'verhindert den direkten Kontakt der Elektroden']],
          ok: 'Jede Batterie ist eine galvanische Zelle: ein Reduktionsmittel, ein Oxidationsmittel, getrennt durch einen Elektrolyten, der nur Ionen leitet.' })
      },
      {
        id: 'bab', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Im Bleiakku eines Autos reagieren beim Entladen beide Elektroden zu Bleisulfat. Dabei wird Schwefelsäure verbraucht und Wasser gebildet. Woran erkennt man den Ladezustand?',
        how: 'Entlade den Akku.',
        scene: ctx => {
          const s = XBILD(ctx, 'Bleiakku-Zelle mit zwei Plattenelektroden in Schwefelsäure, daneben ein Aräometer, das in einer Probe der Säure schwimmt', 120, 310), G = xg(s, '');
          const set = q => { const d = 1.10 + 0.18 * q; G.innerHTML = XBECHER(80, 200, 200, 192, 0.8, XMIX('#9aa6c4', '#cfe3ff', 1 - q), 0.4) + `<rect x="120" y="160" width="28" height="210" fill="${XMIX('#e8e8e8', '#6a3a2a', q)}"/><rect x="212" y="160" width="28" height="210" fill="${XMIX('#e8e8e8', '#8a8e96', q)}"/>`
              + `<text x="134" y="152" font-size="12" fill="#dfe6f5" text-anchor="middle">PbO₂</text><text x="226" y="152" font-size="12" fill="#dfe6f5" text-anchor="middle">Pb</text>`
              + (() => { const yb = 384 - (d - 1.10) * 160, top = yb - 168; /* Aräometer schwimmt im Messzylinder mit Säure aus der Zelle: je dichter die Säure, desto höher */
                return XZYL(352, 220, 76, 172, 0.92, XMIX('#9aa6c4', '#cfe3ff', 1 - q)) + `<path d="M390 ${yb - 52}V${top}" stroke="#eef2fb" stroke-width="7" stroke-linecap="round" opacity=".9"/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M387 ${top + 10 + i * 12}h6" stroke="#2a3048" stroke-width="1.2"/>`).join('')
                  + `<ellipse cx="390" cy="${yb - 28}" rx="11" ry="26" fill="url(#x-gl)" stroke="#d6e6ff"/><ellipse cx="390" cy="${yb - 8}" rx="7" ry="7" fill="#6b7590"/>`; })()
              + `<text x="436" y="300" font-size="14" fill="#ffc52e">${d.toFixed(2).replace('.', ',')} g/mL</text>` + XL(420, 160, 'Aräometer', 396, 196, 'im Messzylinder')
              + `<text x="390" y="414" font-size="11" fill="#aeb8d0" text-anchor="middle">Säure aus der Zelle</text>`; ctx.cap(q < 0.15 ? 'Weißes Bleisulfat bedeckt beide Platten.' : ''); };
          slider(ctx, { label: 'Ladezustand', min: 0, max: 1, step: 0.25, value: 1, fmt: v => Math.round(v * 100) + ' %', on: set }); set(1); return s;
        },
        ui: Task.mc({ opts: [{ t: 'An der Dichte der Säure, die beim Entladen sinkt', ok: 1 }, { t: 'Am Gewicht des Akkus, das beim Entladen sinkt', fb: 'Die Stoffe bleiben im Akku. Das Gewicht ändert sich nicht.' }, { t: 'An der Farbe des Gehäuses', fb: 'Das Gehäuse bleibt, wie es ist.' }],
          ok: `Entladen: ${Z('Pb + PbO₂ + 2 H₂SO₄ → 2 PbSO₄ + 2 H₂O')}. Beim Laden läuft die Reaktion rückwärts, die Dichte steigt wieder auf etwa 1,28 g/mL.` })
      },
      {
        id: 'ba3', pts: 2, erst: 1,
        q: 'Beim Entladen eines Lithium-Ionen-Akkus wandern Lithium-Ionen vom Graphit zur Metalloxid-Elektrode, die Elektronen durch das Gerät. Was geschieht beim Laden?',
        how: 'Entlade und lade den Akku.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Lithium-Ionen-Akku: links Graphitschichten, rechts Metalloxid, dazwischen Elektrolyt'), G = sv('g', {}); s.append(G); let st = 0, k = 1, z = 1;
          const draw = () => { G.innerHTML = ''; for (let i = 0; i < 5; i++) G.append(sv('line', { x1: 70, y1: 70 + i * 28, x2: 150, y2: 70 + i * 28, stroke: '#5b6788', 'stroke-width': 4 })); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) G.append(sv('rect', { x: 270 + j * 30, y: 62 + i * 28, width: 18, height: 16, fill: '#8a6a9a', opacity: 0.7 }));
            for (let i = 0; i < 12; i++) { const r = (i * 7) % 5, c = i % 3, x0 = 85 + c * 25, y0 = 84 + r * 28, x1 = 279 + c * 30, y1 = 84 + r * 28; G.append(sv('circle', { cx: x0 + (x1 - x0) * (1 - k), cy: y0 + (y1 - y0) * (1 - k), r: 5, fill: '#ffc52e' })); }
            tx(G, 110, 216, 'Graphit (−)', 'sm'); tx(G, 315, 216, 'Metalloxid (+)', 'sm'); tx(G, 210, 30, ['geladen', 'entlädt sich', 'entladen', 'wird geladen'][st], 'y');
            G.append(sv('rect', { x: 170, y: 50, width: 80, height: 150, fill: '#7fb0ff', opacity: 0.08 })); };
          ctx.add({ tick(dt) { if (st === 1 || st === 3) { k += (st === 1 ? -1 : 1) * dt / 2.5; if (k <= 0) { k = 0; st = 2; z = 0; } if (k >= 1) { k = 1; st = 0; z = 1; } draw(); } } });
          sbtn(ctx, 'Entladen', b => { if (st === 0) { st = 1; b.textContent = 'Laden'; ctx.cap('Li⁺ wandert zur Metalloxid-Elektrode, das Gerät läuft.'); } else if (st === 2) { st = 3; b.textContent = 'Entladen'; ctx.cap('Das Ladegerät ist angeschlossen. Verfolge die Lithium-Ionen (gelb).'); } }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Eine Spannung treibt die Lithium-Ionen in den Graphit zurück.', ok: 1 }, { t: 'Aus dem zugeführten Strom entstehen neue Lithium-Ionen.', fb: 'Die Ionen sind die ganze Zeit da. Sie wandern nur hin und her.' }, { t: 'Der Akku bekommt frischen Elektrolyten.', fb: 'Der Elektrolyt bleibt; es ändert sich, wo das Lithium sitzt.' }],
          ok: 'Sekundärzellen (Akkus) lassen sich laden, weil ihre Elektrodenreaktionen umkehrbar sind. Primärzellen (Batterien) nicht. Der Bleiakku im Auto arbeitet ebenso, mit Blei und Bleidioxid in Schwefelsäure.' })
      },
      {
        id: 'bak', pts: 2, erst: 1,
        q: 'Ein Handy-Akku hat 3,7 V und eine Ladung von 3000 mAh. Wie viel Energie speichert er in Wattstunden?' + HW('Energie = Spannung · Ladung. 1 V · 1 Ah = 1 Wh. 1000 mAh = 1 Ah.'),
        how: 'Rechne die Ladung in Ah um.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Akku-Aufdruck mit Spannung und Ladung'), G = sv('g', {}); s.append(sv('rect', { x: 110, y: 30, width: 200, height: 110, rx: 10, fill: '#2a3560', stroke: '#8a93a6' }), G);
          tx(s, 210, 64, 'Li-Ion', 'dim sm'); tx(s, 210, 96, '3,7 V', 'big'); tx(s, 210, 126, '3000 mAh', 'big');
          const set = k => { G.innerHTML = ''; tx(G, 210, 168, k ? '3000 mAh = 3 Ah' : '1000 mAh = 1 Ah', 'y sm'); };
          sbtn(ctx, 'Umrechnen', b => { const k = b.textContent === 'Umrechnen'; set(k); b.textContent = k ? 'Zurück' : 'Umrechnen'; }); set(0); return s;
        },
        ui: Task.num({ sym: '<i>E</i>', post: 'Wh', v: 11.1, tol: 0.05, nopm: true, diag: v => Math.abs(v - 11100) < 1 ? 'Rechne erst mAh in Ah um.' : null,
          ok: `${Z('E = 3,7 V · 3 Ah = 11,1 Wh')}. Der Akku eines Elektroautos speichert mit etwa 60 kWh rund 5400-mal so viel.` })
      },
      {
        id: 'ba2', pts: 2, erst: 1,
        q: 'In einer Brennstoffzelle reagieren Wasserstoff und Sauerstoff zu Wasser, ohne Flamme. Eine Membran trennt die beiden Seiten. Wie gelangen die Elektronen vom Wasserstoff zum Sauerstoff?',
        how: 'Leite die Gase ein.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Brennstoffzelle: links Wasserstoff, Mitte Membran, rechts Sauerstoff; oben ein Verbraucher'), G = sv('g', {}); s.append(G); let on = false;
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 80, y: 90, width: 100, height: 120, fill: '#7fb0ff', opacity: 0.15, stroke: '#d4dcf0' }), sv('rect', { x: 240, y: 90, width: 100, height: 120, fill: '#ff8a80', opacity: 0.12, stroke: '#d4dcf0' }), sv('rect', { x: 196, y: 90, width: 28, height: 120, fill: '#c8a040', opacity: 0.5 }), sv('rect', { x: 180, y: 90, width: 14, height: 120, fill: '#5b6788' }), sv('rect', { x: 226, y: 90, width: 14, height: 120, fill: '#5b6788' }));
            G.append(sv('path', { d: 'M187 90V40H233V90', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('circle', { cx: 210, cy: 40, r: 12, fill: on ? '#ffe680' : '#2a3048', stroke: '#d6e6ff' }));
            tx(G, 130, 228, 'H₂', 'b'); tx(G, 290, 228, 'O₂', 'r'); tx(G, 210, 228, 'Membran', 'dim sm'); tx(G, 60, 150, '−', 'b big'); tx(G, 360, 150, '+', 'r big');
            if (on && !XR0()) { G.innerHTML += XELEKTR('M187 90V40H233V90', 5, 1.6); for (let i = 0; i < 3; i++) G.innerHTML += `<circle r="4" fill="#ffc52e"><animateMotion path="M180 ${120 + i * 30}H240" dur="1.4s" begin="${-i * 0.4}s" repeatCount="indefinite"/></circle>`; }
            if (on) { tx(G, 130, 120, 'H₂ → 2 H⁺ + 2 e⁻', 'sm'); tx(G, 290, 120, 'O₂ + 4 H⁺ + 4 e⁻', 'sm'); tx(G, 290, 138, '→ 2 H₂O', 'sm'); tx(G, 210, 80, 'H⁺', 'y sm'); } };
          sbtn(ctx, 'Gase einleiten', b => { on = !on; b.textContent = on ? 'Gase abstellen' : 'Gase einleiten'; draw(); ctx.cap(on ? 'Blau: Elektronen. Gelb: H⁺-Ionen. Verfolge beide Wege.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie fließen durch den äußeren Draht.', ok: 1 }, { t: 'Durch die Membran', fb: 'Die Membran lässt nur H⁺-Ionen durch, keine Elektronen.' }, { t: 'Sie springen in einer kleinen Flamme über.', fb: 'Gerade ohne Flamme: Die Energie wird als elektrische Arbeit genutzt.' }],
          ok: 'Die Brennstoffzelle ist eine galvanische Zelle, der die Stoffe laufend zugeführt werden. Theoretisch liefert sie 1,23 V; als einziges Produkt entsteht Wasser.' })
      },
      {
        id: 'bae', pts: 2, erst: { max: 1 },
        q: 'Eine Brennstoffzelle aus Wasserstoff und Sauerstoff liefert höchstens 1,23 V. Umgekehrt soll Wasser durch Elektrolyse zerlegt werden. Ab welcher Spannung ist das mindestens möglich?',
        how: 'Erhöhe die Spannung.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Zwei Elektroden in verdünnter Schwefelsäure, an eine regelbare Spannungsquelle angeschlossen'), G = sv('g', {}), B = []; s.append(sv('path', { d: 'M100 60V200H320V60', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('rect', { x: 102, y: 90, width: 216, height: 108, fill: '#7fb0ff', opacity: 0.2 }), sv('rect', { x: 150, y: 70, width: 12, height: 110, fill: '#c8ccd6' }), sv('rect', { x: 258, y: 70, width: 12, height: 110, fill: '#c8ccd6' }), G); let U = 0;
          /* Spannungsquelle mit Polen: links Pluspol (Sauerstoff), rechts Minuspol (Wasserstoff) */
          s.append(sv('path', { d: 'M156 70V26H176M264 70V26H244', fill: 'none', stroke: '#e0463b', 'stroke-width': 2.4 }), sv('rect', { x: 176, y: 10, width: 68, height: 34, rx: 5, fill: '#2a3048', stroke: '#8a93a6' }));
          s.lastChild.previousSibling.setAttribute('d', 'M156 70V26H176'); s.append(sv('path', { d: 'M264 70V26H244', fill: 'none', stroke: '#2f6fd6', 'stroke-width': 2.4 }));
          const anz = tx(s, 210, 33, '0,0 V', 'y sm'); tx(s, 140, 40, '+', 'r', 'end'); tx(s, 280, 40, '−', 'b', 'start');
          ctx.add({ tick(dt) { const r = U > 1.7 ? (U - 1.7) * 6 : 0; [156, 264].forEach((x, i) => { if (Math.random() < dt * r * (i ? 2 : 1)) { const b = sv('circle', { cx: x - 8 + Math.random() * 16, cy: 175, r: 2.2, fill: 'none', stroke: '#eef2fb' }); G.append(b); B.push(b); } }); B.forEach(b => b.setAttribute('cy', +b.getAttribute('cy') - dt * 50)); while (B.length && +B[0].getAttribute('cy') < 92) B.shift().remove(); } });
          slider(ctx, { label: 'Spannung', min: 0, max: 3, step: 0.5, value: 0, fmt: v => v.toFixed(1).replace('.', ',') + ' V', on: v => { U = v; anz.textContent = v.toFixed(1).replace('.', ',') + ' V'; ctx.cap(v > 1.7 ? 'Es perlt: links am Pluspol Sauerstoff, rechts am Minuspol doppelt so viel Wasserstoff.' : 'Keine Gasentwicklung zu sehen.'); } }); return s;
        },
        ui: Task.num({ sym: '<i>U</i>', post: 'V', v: 1.23, tol: 0.01, nopm: true, diag: v => Math.abs(v - 1.7) < 0.3 ? 'Ab dieser Spannung sieht man Bläschen. Gefragt ist das theoretische Minimum, das die Brennstoffzelle verrät.' : null,
          ok: 'Elektrolyse ist die Umkehrung der Brennstoffzellen-Reaktion: Mindestens 1,23 V sind nötig. In der Praxis braucht man etwa 1,7 V oder mehr. Die Differenz geht als Wärme verloren.' })
      },
      {
        id: 'bav', pts: 2, erst: 3,
        q: 'Ordne die Energiespeicher und -wandler zu.',
        how: 'Vergleiche die drei Arten.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Drei Symbole: Einwegbatterie, Akku mit Ladekreis, Brennstoffzelle mit Tank'), G = sv('g', {}); s.append(G);
          [['Primärzelle', 'einmal entladen, fertig'], ['Sekundärzelle', 'laden und entladen'], ['Brennstoffzelle', 'Brennstoff strömt laufend nach']].forEach(([n, c], i) => { const x = 70 + i * 140, g = sv('g', {}); g.append(sv('rect', { x: x - 40, y: 40, width: 80, height: 70, rx: 8, fill: '#2a3560', stroke: '#8a93a6' }));
            if (i === 1) g.append(sv('path', { d: `M${x - 20} 75a20 20 0 1 1 40 0`, stroke: '#5fd17a', 'stroke-width': 2.4, fill: 'none' }), sv('path', { d: `M${x + 20} 75l-5 -6m5 6l5 -6`, stroke: '#5fd17a', 'stroke-width': 2.4 }));
            if (i === 0) g.append(sv('rect', { x: x - 12, y: 50, width: 24, height: 46, rx: 3, fill: '#c8ccd6' }), sv('rect', { x: x - 5, y: 45, width: 10, height: 6, fill: '#c8ccd6' }), sv('rect', { x: x - 12, y: 50, width: 24, height: 14, fill: '#e0463b' })); if (i === 0) { tx(g, x + 22, 62, '+', 'r sm'); tx(g, x + 22, 98, '−', 'b sm'); }
            if (i === 2) { g.append(sv('path', { d: `M${x - 60} 75H${x - 40}`, stroke: '#7fb0ff', 'stroke-width': 4 }), sv('path', { d: `M${x + 40} 75H${x + 60}`, stroke: '#7fb0ff', 'stroke-width': 4 }), sv('rect', { x: x - 66, y: 22, width: 18, height: 40, rx: 9, fill: '#5a6a8a', stroke: '#8a93a6' }), sv('path', { d: `M${x - 57} 62V75`, stroke: '#7fb0ff', 'stroke-width': 3 }), sv('path', { d: `M${x - 20} 60h40M${x - 20} 75h40M${x - 20} 90h40`, stroke: '#8a93a6', 'stroke-width': 2 })); tx(g, x - 57, 16, 'Tank', 'dim sm').style.fontSize = '10px'; } tx(g, x, 132, n, 'sm'); s.append(g); tap(g, () => ctx.cap(`${n}: ${c}.`), n); });
          return s;
        },
        ui: Task.classify({ cats: ['Primärzelle', 'Sekundärzelle', 'Brennstoffzelle'],
          items: [{ t: 'Alkali-Mangan-Batterie', a: 0 }, { t: 'Zink-Luft-Knopfzelle', a: 0 }, { t: 'Lithium-Ionen-Akku', a: 1 }, { t: 'Bleiakku', a: 1 }, { t: 'Wasserstoff-Sauerstoff-Zelle im Bus', a: 2 }],
          ok: 'Primärzellen werden einmal entladen, Sekundärzellen lassen sich laden. Brennstoffzellen speichern nichts, sie wandeln laufend zugeführten Brennstoff um.' })
      },
    ]
  },
  {
    block: 7, title: 'Energie und Entropie', sub: 'C12 8',
    steps: [
      /*@ein*/
      { id: 'ee0e1', pts: 1, ein: 1, erst: 1,
        q: 'Ein Tropfen Tinte fällt in Wasser und verteilt sich. Hat man je gesehen, dass sich verteilte Tinte von selbst wieder zu einem Tropfen sammelt?',
        how: 'Gib den Tropfen ins Wasser.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Glas Wasser, in das ein Tropfen Tinte fällt'), G = sv('g', {}); s.append(sv('path', { d: 'M130 30V200H290V30', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('rect', { x: 132, y: 50, width: 156, height: 148, fill: '#7fb0ff', opacity: 0.15 }), G); let P = [], t = -1;
          ctx.add({ tick(dt) { if (t < 0) return; t += dt; G.innerHTML = ''; P.forEach(p => { p.x = Math.max(136, Math.min(284, p.x + (Math.random() - 0.5) * 120 * dt)); p.y = Math.max(54, Math.min(194, p.y + (Math.random() - 0.5) * 120 * dt + (t < 1 ? 60 * dt : 0))); G.append(sv('circle', { cx: p.x, cy: p.y, r: 2.2, fill: '#3a40b0' })); }); } });
          sbtn(ctx, 'Tropfen hinein', () => { P = Array.from({ length: 160 }, () => ({ x: 210 + (Math.random() - 0.5) * 6, y: 60 + (Math.random() - 0.5) * 6 })); t = 0; ctx.cap('Die Tintenteilchen verteilen sich im ganzen Glas.'); }); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein, denn verteilt gibt es viel mehr Anordnungen.', ok: 1 }, { t: 'Ja, wenn man nur lange genug wartet und nichts bewegt.', fb: 'Möglich wäre es, aber so unwahrscheinlich, dass es nie beobachtet wird.' }, { t: 'Ja, im Kühlschrank.', fb: 'Kälte verlangsamt nur das Verteilen.' }],
          ok: 'Von selbst laufen Vorgänge in Richtung größerer Verteilung. Das Maß dafür heißt Entropie.' })
      },
      /*@/ein*/
      {
        id: 'ee1', pts: 2, erst: 2,
        q: 'Ein Kohlekraftwerk wandelt etwa 40 % der chemischen Energie der Kohle in elektrische Energie um. Wo bleiben die übrigen 60 %?',
        how: 'Vergleiche Kraftwerk und Brennstoffzelle.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Energieflussbild: chemische Energie teilt sich in elektrische Energie und Wärme'), G = sv('g', {}); s.append(G);
          const draw = (n, e) => { G.innerHTML = ''; G.append(sv('rect', { x: 20, y: 40, width: 80, height: 120, fill: '#c39bff', opacity: 0.7 })); tx(G, 60, 176, 'chemisch', 'sm'); tx(G, 60, 104, '100 %', 'sm');
            G.append(sv('path', { d: `M100 40H240V${40 + 1.2 * e}H100Z`, fill: '#ffc52e', opacity: 0.6 }), sv('path', { d: `M100 ${40 + 1.2 * e}H240V160H100Z`, fill: '#ff8a80', opacity: 0.45 }));
            tx(G, 320, 40 + 0.6 * e + 4, `elektrisch ${e} %`, 'y sm'); tx(G, 320, 100 + 0.6 * e + 4, `Wärme ${100 - e} %`, 'r sm'); tx(G, 210, 20, n, 'sm'); };
          sbtn(ctx, 'Kohlekraftwerk', () => draw('Kohlekraftwerk', 40)); sbtn(ctx, 'Brennstoffzelle', () => draw('Brennstoffzelle', 55)); draw('Kohlekraftwerk', 40); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie gehen als kaum nutzbare Wärme an die Umgebung.', ok: 1 }, { t: 'Sie werden vernichtet.', fb: 'Energie bleibt erhalten (1. Hauptsatz).' }, { t: 'Sie stecken auch im Strom, werden aber nicht gemessen.', fb: 'Gemessen wird die gesamte elektrische Energie.' }],
          ok: 'Energie geht nicht verloren, sie wird entwertet. „Energieverbrauch“ heißt eigentlich: hochwertige Energie wird zu Wärme niedriger Temperatur. Wärme lässt sich nie vollständig in Arbeit umwandeln.' })
      },
      {
        id: 'ee2', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Die Entropie S beschreibt, wie weit Energie und Teilchen verteilt sind. Je mehr Möglichkeiten der Verteilung, desto größer S. Nimmt die Entropie bei diesen Vorgängen zu oder ab?',
        how: 'Wechsle den Zustand der Teilchen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Teilchen als Feststoff, Flüssigkeit und Gas'), G = sv('g', {}); s.append(G); let z = 0; const N = 20, P = [];
          /* Teilchen durchdringen sich nicht: Mindestabstand 15 px; flüssig dicht ungeordnet am Boden, gasförmig frei fliegend */
          const frei = (x, y, i) => P.every((q, k) => k === i || Math.hypot(q.x - x, q.y - y) >= 15);
          const neu = () => { P.length = 0; const r = RND(11); for (let i = 0; i < N; i++) { if (z === 0) P.push({ x: 166 + (i % 5) * 22, y: 96 + Math.floor(i / 5) * 18, vx: 0, vy: 0 }); else { let x, y, n = 0; do { x = 120 + r() * 180; y = z === 1 ? 118 + r() * 44 : 30 + r() * 130; } while (!frei(x, y, -1) && n++ < 400); const w = r() * 6.28; P.push({ x, y, vx: 70 * Math.cos(w), vy: 70 * Math.sin(w) }); } } };
          const draw = () => { G.innerHTML = ''; G.append(sv('rect', { x: 110, y: 20, width: 200, height: 150, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }));
            P.forEach(q => G.append(sv('circle', { cx: q.x, cy: q.y, r: 7, fill: '#7fb0ff' }))); tx(G, 210, 192, ['fest: S klein', 'flüssig: S größer', 'gasförmig: S sehr groß'][z], 'y sm'); };
          ctx.add({ tick(dt) { if (!z) return; dt = Math.min(dt, 0.04); P.forEach((q, i) => { let nx, ny;
              if (z === 1) { nx = q.x + (Math.random() - 0.5) * 40 * dt; ny = q.y + (Math.random() - 0.5) * 40 * dt; nx = Math.max(118, Math.min(302, nx)); ny = Math.max(112, Math.min(162, ny)); }
              else { nx = q.x + q.vx * dt; ny = q.y + q.vy * dt; if (nx < 118 || nx > 302) { q.vx *= -1; nx = Math.max(118, Math.min(302, nx)); } if (ny < 28 || ny > 162) { q.vy *= -1; ny = Math.max(28, Math.min(162, ny)); } }
              if (frei(nx, ny, i)) { q.x = nx; q.y = ny; } else if (z === 2) { q.vx *= -1; q.vy *= -1; } }); draw(); } });
          neu();
          sbtn(ctx, 'Zustand wechseln', () => { z = (z + 1) % 3; neu(); draw(); }); draw(); return s;
        },
        ui: Task.classify({ cats: ['S nimmt zu', 'S nimmt ab'],
          items: [{ t: 'Eis schmilzt.', a: 0 }, { t: 'Wasserdampf kondensiert.', a: 1 }, { t: 'Kalk zerfällt in festen Branntkalk und gasförmiges CO₂.', a: 0 }, { t: '2 H₂(g) + O₂(g) → 2 H₂O(l)', a: 1, fb: 'Aus drei Gasteilchen werden zwei Teilchen einer Flüssigkeit.' }, { t: 'Zucker löst sich in Wasser.', a: 0 }],
          ok: 'Entstehen Gase oder mehr Teilchen, wächst die Entropie meist. In einem isolierten System nimmt die Entropie nie ab (2. Hauptsatz).' })
      },
      {
        id: 'eek', pts: 2, erst: { max: 1 },
        q: 'Die freie Enthalpie ΔG = ΔH − T · ΔS verbindet Enthalpie und Entropie. Ist ΔG negativ, läuft ein Vorgang freiwillig ab. Ordne die Fälle zu.',
        how: 'Wähle die Vorzeichen von ΔH und ΔS und verändere die Temperatur.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'ΔG gegen die Temperatur für vier Vorzeichen-Fälle'), X = T => 60 + T * 3.2, Y = g => 115 - g * 0.55, G = sv('g', {}); s.append(G); let k = 0;
          const F = [[-60, 0.1, 'ΔH < 0, ΔS > 0'], [60, -0.1, 'ΔH > 0, ΔS < 0'], [60, 0.12, 'ΔH > 0, ΔS > 0'], [-60, -0.12, 'ΔH < 0, ΔS < 0']];
          const draw = () => { G.innerHTML = ''; G.append(sv('path', { d: 'M60 20V210M60 115H400', stroke: '#9fb0d8', fill: 'none' }), sv('rect', { x: 60, y: 115, width: 340, height: 95, fill: '#5fd17a', opacity: 0.08 })); tx(G, 64, 16, 'ΔG', 'dim sm', 'start'); tx(G, 400, 130, 'T', 'dim sm', 'end'); tx(G, 396, 200, 'freiwillig', 'sm', 'end').style.fill = '#5fd17a';
            const [h, sS, n] = F[k], P = []; for (let T = 0; T <= 100; T += 2) P.push(`${X(T)},${Y(h - T * 10 * sS)}`); G.append(sv('polyline', { points: P.join(' '), fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.6 })); tx(G, 230, 36, n, 'y sm'); };
          slider(ctx, { label: 'Fall', min: 0, max: 3, step: 1, value: 0, fmt: v => F[v][2], on: v => { k = v; draw(); } }); draw(); return s;
        },
        ui: Task.classify({ cats: ['immer freiwillig', 'nie freiwillig', 'nur bei hoher Temperatur', 'nur bei tiefer Temperatur'],
          items: [{ t: 'ΔH < 0, ΔS > 0', a: 0 }, { t: 'ΔH > 0, ΔS < 0', a: 1 }, { t: 'ΔH > 0, ΔS > 0', a: 2 }, { t: 'ΔH < 0, ΔS < 0', a: 3 }],
          ok: 'Haben ΔH und ΔS dasselbe Vorzeichen, entscheidet die Temperatur.' })
      },
      {
        id: 'ee3', pts: 2, erst: { max: 1 },
        q: 'Ob ein Vorgang freiwillig abläuft, entscheidet die freie Enthalpie ΔG = ΔH − T · ΔS. Ist ΔG negativ, läuft er freiwillig ab. Kalkbrennen: ΔH = +176 kJ/mol, ΔS = +0,16 kJ/(mol·K). Warum gelingt das nur bei hoher Temperatur?',
        how: 'Verändere die Temperatur.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Balken für ΔH, T·ΔS und ΔG beim Kalkbrennen'), G = sv('g', {}); s.append(G); const Y0 = 120;
          const set = T => { G.innerHTML = ''; const TS = 0.16 * T, dG = 176 - TS; G.append(sv('line', { x1: 40, y1: Y0, x2: 400, y2: Y0, stroke: '#9fb0d8' }));
            [[90, 176, 'ΔH', '#ff8a80'], [210, TS, 'T · ΔS', '#7fb0ff'], [330, dG, 'ΔG', dG < 0 ? '#5fd17a' : '#ffc52e']].forEach(([x, v, n, c]) => { const h = v * 0.38; G.append(sv('rect', { x: x - 30, y: h > 0 ? Y0 - h : Y0, width: 60, height: Math.abs(h), fill: c, opacity: 0.75 })); tx(G, x, h > 0 ? Y0 - h - 8 : Y0 - h + 16, `${MI(Math.round(v))} kJ/mol`, 'sm'); tx(G, x, 212, n, 'sm'); });
            ctx.cap(dG < 0 ? `Bei ${T} K (${T - 273} °C) ist ΔG negativ: Der Kalk zerfällt freiwillig.` : `Bei ${T} K ist ΔG positiv: kein freiwilliger Zerfall.`); };
          slider(ctx, { label: 'Temperatur', min: 300, max: 1500, step: 300, value: 300, fmt: v => v + ' K', on: set }); set(300); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Erst dann ist T · ΔS größer als ΔH und ΔG negativ.', ok: 1 }, { t: 'Bei hoher Temperatur wird ΔH negativ und damit auch ΔG.', fb: 'ΔH bleibt etwa gleich. Was wächst mit T?' }, { t: 'Hitze senkt nur die Aktivierungsenergie.', fb: 'Die Aktivierungsenergie bleibt gleich, aber mehr Teilchen erreichen sie. Das betrifft das Tempo, nicht die Frage, ob die Reaktion freiwillig läuft.' }],
          ok: 'Mit steigender Temperatur wächst T · ΔS, ΔH bleibt etwa gleich. Oberhalb einer Grenztemperatur ist ΔG negativ. Endotherme Vorgänge können freiwillig laufen, wenn die Entropie stark genug zunimmt.' })
      },
      {
        id: 'eeg', pts: 2, erst: { max: 1 },
        q: 'Kalkbrennen: ΔH = +176 kJ/mol, ΔS = +0,16 kJ/(mol·K). Ab welcher Temperatur zerfällt der Kalk freiwillig?' + HW('An der Grenze ist ΔG = 0: Die beiden Balken sind gleich lang.'),
        how: 'Erhöhe die Temperatur und beobachte ΔG.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Balken für ΔH und T · ΔS bei verschiedenen Temperaturen'), G = sv('g', {}); s.append(G);
          const set = T => { G.innerHTML = ''; const ts = T * 0.16, g = 176 - ts; G.append(sv('rect', { x: 60, y: 40, width: 176 * 1.3, height: 30, fill: '#ff8a80', opacity: 0.8 }), sv('rect', { x: 60, y: 90, width: ts * 1.3, height: 30, fill: '#7fb0ff', opacity: 0.8 }));
            tx(G, 54, 60, 'ΔH', 'sm', 'end'); tx(G, 54, 110, 'T·ΔS', 'sm', 'end'); tx(G, 210, 160, `ΔG = ${MI(g.toFixed(0))} kJ/mol`, g < 0 ? 'y sm' : 'sm'); };
          slider(ctx, { label: 'T', min: 300, max: 1500, step: 100, value: 300, fmt: v => v + ' K', on: set }); set(300); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ab etwa 1100 K, also rund 830 °C', ok: 1 }, { t: 'Schon bei Raumtemperatur, etwa 300 K', fb: 'Bei 300 K ist T · ΔS viel kleiner als ΔH: ΔG ist positiv.' }, { t: 'Erst ab etwa 2000 K', fb: 'Schieb den Regler: Schon vorher ist T · ΔS so groß wie ΔH.' }],
          ok: 'Bei 1100 K sind ΔH und T · ΔS gleich groß, darüber ist ΔG negativ. Kalköfen arbeiten deshalb bei etwa 900 bis 1000 °C.' })
      },
      {
        id: 'eef', pts: 2, erst: 1,
        q: 'Eine Zink-Kupfer-Zelle liefert ohne äußeren Antrieb eine Spannung und kann einen Motor antreiben: Die Zellreaktion läuft freiwillig ab. Welches Vorzeichen hat ΔG dieser Reaktion?',
        how: 'Miss die Spannung.',
        scene: ctx => zelle(ctx, 'Zn', 'Cu', { U: 1.10, mKnopf: 1 }),
        ui: Task.mc({ opts: [{ t: 'ΔG ist negativ: Die Reaktion liefert Arbeit.', ok: 1 }, { t: 'ΔG ist positiv: Die Zelle liefert Spannung.', fb: 'Positives ΔG heißt: läuft nicht freiwillig. Die Zelle liefert aber von selbst Strom.' }, { t: 'ΔG ist null: Die Spannung ändert sich nicht.', fb: 'Bei ΔG = 0 herrscht Gleichgewicht, die Spannung wäre 0 V. Eine leere Batterie ist in diesem Zustand.' }],
          ok: 'Eine galvanische Zelle wandelt die freie Enthalpie einer freiwilligen Redoxreaktion in elektrische Arbeit um. Je größer die Zellspannung, desto mehr Arbeit liefert die Reaktion.' })
      },
      {
        id: 'ee4', pts: 2, erst: 1,
        q: 'Die Zerlegung von Wasser in Wasserstoff und Sauerstoff ist endergon: ΔG ist positiv (bei einem exergonen Vorgang ist ΔG negativ). Bei der Elektrolyse gelingt sie trotzdem. Wie?',
        how: 'Schalte die Spannungsquelle ein.',
        scene: ctx => {
          const s = XBILD(ctx, 'Elektrolyse von Wasser in einem Hofmann-Apparat, angeschlossen an ein Netzgerät', 20, 420), G = xg(s, ''); let an = false, k = 0;
          /* Hofmann-Apparat: zwei Schenkel mit Hähnen, Mittelrohr mit Vorratskugel; die verdrängte Flüssigkeit steigt im Mittelrohr */
          const kugel = L => { if (L >= 96) return ''; const dy = L - 70, w = Math.sqrt(Math.max(0, 676 - dy * dy)); return `<path d="M${340 - w} ${L}A26 26 0 ${L < 70 ? 1 : 0} 0 ${340 + w} ${L}Z" fill="#a8c8ff" opacity=".55"/>`; };
          const draw = () => { const L = 124 - 70 * k; G.innerHTML = XNETZ(20, 270, an ? '6,0' : '0,0', an ? '0,40' : '0,00', an) + `<path d="M300 60V360M380 60V360M340 96V360" stroke="#d6e6ff" stroke-opacity=".7" stroke-width="22" stroke-linecap="round"/><path d="M300 360H380" stroke="#d6e6ff" stroke-opacity=".7" stroke-width="22"/><circle cx="340" cy="70" r="27" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8"/><path d="M340 43V30" stroke="#d6e6ff" stroke-opacity=".7" stroke-width="8"/>`
              + `<path d="M300 ${70 + 90 * k}V360H380V${70 + 45 * k}" stroke="#a8c8ff" stroke-opacity=".55" stroke-width="16" fill="none"/><path d="M340 ${Math.max(L, 96)}V360" stroke="#a8c8ff" stroke-opacity=".55" stroke-width="12"/>` + kugel(L)
              + [300, 380].map(x => `<rect x="${x - 9}" y="50" width="18" height="10" rx="2" fill="#8a93a6"/><rect x="${x - 3}" y="40" width="6" height="12" fill="#c8ccd6"/><path d="M${x - 10} 44h20" stroke="#c8ccd6" stroke-width="4" stroke-linecap="round"/>`).join('')
              + `<rect x="295" y="320" width="10" height="34" fill="#c8ccd6"/><rect x="375" y="320" width="10" height="34" fill="#c8ccd6"/>`
              + XKABEL('M60 362V400H300V354', '#2f6fd6') + XKABEL('M130 362V392H380V354', '#e0463b') + `<text x="276" y="80" font-size="13" fill="#7fb0ff" text-anchor="end">H₂</text><text x="404" y="80" font-size="13" fill="#ff8a80">O₂</text>`
              + XL(410, 210, 'Wasser', 392, 230, 'mit Natriumsulfat') + XL(410, 130, 'Vorratskugel', 368, 82) + XL(410, 30, 'Hahn', 390, 44); };
          ctx.add({ tick(dt) { if (an && k < 1) { k = Math.min(1, k + dt / 6); draw(); } } });
          sbtn(ctx, 'Spannung an', b => { an = !an; if (!an) k = 0; b.textContent = an ? 'Spannung aus, neu' : 'Spannung an'; draw(); ctx.cap(an ? 'Links doppelt so viel Wasserstoff wie rechts Sauerstoff.' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der elektrische Strom liefert die nötige Energie von außen.', ok: 1 }, { t: 'Der Strom macht ΔG der Zerlegung negativ.', fb: 'ΔG der Wasserzerlegung bleibt positiv; die Energie kommt von außen.' }, { t: 'Wasser zerfällt ganz von selbst, sobald Strom hindurchfließt.', fb: 'Ohne Spannungsquelle geschieht nichts.' }],
          ok: 'Energetische Kopplung: Ein exergoner Vorgang treibt einen endergonen an. Im Kraftwerk oder in der Solarzelle läuft der exergone Teil. Lebewesen koppeln endergone Reaktionen mit der Spaltung von ATP. Bei jeder Kopplung geht ein Teil als Wärme verloren.' })
      },
      {
        id: 'ee5', pts: 2, erst: 2,
        q: 'Ein Elektroauto nutzt etwa 70 % der Energie aus der Steckdose für den Antrieb, ein Auto mit Verbrennungsmotor etwa 25 % der Energie im Kraftstoff. Welche Aussage ist fachlich haltbar?',
        how: 'Vergleiche die Energieflüsse.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Anteile der Energie, die beim Elektroauto und beim Verbrennungsauto zum Antrieb werden'), G = sv('g', {}); s.append(G);
          const draw = (n, a) => { G.innerHTML = ''; G.append(sv('rect', { x: 60, y: 60, width: 300 * a / 100, height: 50, fill: '#5fd17a', opacity: 0.75 }), sv('rect', { x: 60 + 300 * a / 100, y: 60, width: 300 * (1 - a / 100), height: 50, fill: '#ff8a80', opacity: 0.4 }));
            tx(G, 60 + 150 * a / 100, 92, `Antrieb ${a} %`, 'sm fs-d'); tx(G, 60 + 300 * a / 100 + 150 * (1 - a / 100), 92, `Wärme ${100 - a} %`, 'sm'); tx(G, 210, 40, n, 'y sm'); tx(G, 210, 150, 'Woher der Strom kommt, zeigt dieses Bild nicht.', 'dim sm'); };
          sbtn(ctx, 'Elektroauto', () => draw('Elektroauto, ab Steckdose', 70)); sbtn(ctx, 'Verbrenner', () => draw('Verbrennungsmotor, ab Tank', 25)); draw('Elektroauto, ab Steckdose', 70); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Elektroauto nutzt Energie besser, doch die Stromquelle zählt mit.', ok: 1 }, { t: 'Ein Elektroauto verbraucht keine Energie.', fb: 'Es braucht elektrische Energie, und auch dabei entsteht Wärme.' }, { t: 'Der Wirkungsgrad allein entscheidet über die gesamte Umweltbilanz.', fb: 'Auch die Stromerzeugung und die Rohstoffe für den Akku zählen.' }],
          ok: 'Eine faire Bewertung betrachtet die ganze Kette: Stromerzeugung, Herstellung und Recycling des Akkus mit Rohstoffen wie Lithium und Cobalt, Kosten und Nutzungsdauer.' })
      },
      {
        id: 'eem', pts: 2, erst: 5,
        q: 'Elektroauto mit Lithium-Ionen-Akku: Ordne die Aussagen zu.',
        how: 'Tippe auf die fünf Stationen vom Abbau der Rohstoffe bis zum alten Akku.',
        scene: ctx => {
          const s = board(ctx, 420, 214, 'Fünf Stationen: Abbau, Laden, Motor, Stadt, alter Akku'), D = sv('g', {}), K = sv('g', {}); s.append(K, D);
          const feld = (b, o) => { D.innerHTML = ''; D.append(sv('rect', { x: 10, y: 122, width: 400, height: 84, rx: 8, fill: '#0c0640', stroke: '#5058b0' })); tx(D, 210, 140, o, 'sm'); b.forEach(([n, a, c, z], i) => { const y = 152 + i * 26; tx(D, 112, y + 14, n, 'dim sm', 'end'); D.append(sv('rect', { x: 120, y, width: Math.max(2, 210 * a), height: 18, rx: 3, fill: c })); tx(D, 126 + 210 * a, y + 14, z, 'sm', 'start'); }); };
          const ST = [
            ['Abbau', '<path d="M8 66L24 34L36 48L48 28L64 66z" fill="#8a6a3a"/><path d="M22 20l26 20" stroke="#d4dcf0" stroke-width="4"/><path d="M14 28q6 -14 20 -12" fill="none" stroke="#d4dcf0" stroke-width="5"/>', [], 'Lithium · Cobalt · Nickel', 'In manchen Minen fehlt Arbeitsschutz, und der Abbau verbraucht viel Wasser.'],
            ['Laden', '<rect x="20" y="16" width="32" height="50" rx="5" fill="#8f9cc0"/><path d="M38 22L28 42h8l-4 18l14 -24h-9z" fill="#ffc52e"/>', [['Kohlestrom', 0.75, '#ff8a80', '12 kg CO₂'], ['Benziner', 0.87, '#8f9cc0', '14 kg CO₂']], 'CO₂ je 100 km im Betrieb (gerundet)', 'Mit Strom aus Wind und Sonne ist es nur etwa 1 kg.'],
            ['Motor', '<circle cx="36" cy="40" r="24" fill="#8f9cc0"/><circle cx="36" cy="40" r="15" fill="#1b1070"/><path d="M36 25v30M21 40h30" stroke="#c9a227" stroke-width="5"/>', [['E-Auto', 0.8, '#5fd17a', '80 %'], ['Benziner', 0.2, '#ff8a80', '20 %']], 'Von der Energie im Akku oder Tank kommt am Rad an (gerundet)', 'Beim Benziner wird der größte Teil zu Abwärme.'],
            ['Stadt', '<rect x="10" y="26" width="16" height="40" fill="#5a6278"/><rect x="28" y="14" width="18" height="52" fill="#8f9cc0"/><rect x="48" y="32" width="14" height="34" fill="#5a6278"/><path d="M33 22h3M39 22h3M33 32h3M39 32h3M33 42h3M39 42h3M15 34h3M15 44h3M53 40h3M53 50h3" stroke="#ffd34d" stroke-width="4"/>', [['E-Auto', 0, '#5fd17a', 'keine'], ['Benziner', 0.7, '#ff8a80', 'CO₂, Stickoxide']], 'Abgase aus dem fahrenden Auto', 'Das E-Auto hat keinen Auspuff.'],
            ['alter Akku', '<rect x="14" y="30" width="40" height="28" rx="4" fill="#5fd17a"/><rect x="54" y="38" width="6" height="12" fill="#5fd17a"/><path d="M24 44h20l-6 -6M44 44l-6 6" fill="none" stroke="#0d1630" stroke-width="3"/>', [['Speicher', 0.75, '#5fd17a', 'noch etwa 75 %']], 'Speichervermögen nach dem Einsatz im Auto (Beispiel)', 'Das reicht für einen Speicher im Haus. Später gewinnt man die Metalle zurück.']];
          ST.forEach(([n, z, b, o, c], i) => { const x = 10 + i * 82, g = sv('g', { transform: `translate(${x} 10)` }), re = sv('rect', { width: 72, height: 96, rx: 8, fill: '#1b1070', stroke: '#5058b0', 'stroke-width': 2 }), h = sv('g', {}); h.innerHTML = z; g.append(re, h); tx(g, 36, 86, n, 'sm'); K.append(g); if (i < 4) tx(K, x + 77, 60, '›', 'dim');
            tap(g, () => { K.querySelectorAll('rect[height="96"]').forEach(q => q.setAttribute('stroke', '#5058b0')); re.setAttribute('stroke', '#ffc52e'); feld(b, o); ctx.cap(c); }, n); });
          feld([], 'Tippe eine Station an.'); return s;
        },
        ui: Task.classify({ cats: ['spricht dafür', 'gibt zu bedenken'],
          items: [{ t: 'Hoher Wirkungsgrad vom Akku bis zum Rad', a: 0 }, { t: 'Keine Abgase in der Stadt', a: 0 }, { t: 'Lithium, Cobalt und Nickel werden teils unter schlechten Bedingungen abgebaut.', a: 1 }, { t: 'Mit Kohlestrom ist der Vorteil beim CO₂ gering.', a: 1 }, { t: 'Alte Akkus lassen sich recyceln und als Stromspeicher weiternutzen.', a: 0 }],
          ok: 'Die Bilanz hängt vom Strom und von der Herstellung des Akkus ab. Mit Strom aus Wind und Sonne und gutem Recycling fällt sie deutlich günstiger aus.' })
      },
    ]
  },
];