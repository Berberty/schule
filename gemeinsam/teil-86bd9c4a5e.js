'use strict';/*teil*/

function HERO(host) { const M = {1: [9, 1], 2: [9, 4], 3: [9, 5], 4: [10, 2], 5: [10, 3], 6: [10, 4]}; const [k, b] = M[LB] || [9, 0]; return ({ 9: HERO9, 10: HERO10 })[k](host, b); }
const ALLCOURSE = [
  {
    block: 0, title: 'Formelsprache', sub: 'C10 SG 1',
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
  {
    block: 0, title: 'Konzentrationen', sub: 'C10 SG 1',
    steps: [
      {
        id: 'kz1', pts: 2, erst: { max: 1 },
        q: 'In zwei Gläsern stecken je zwei Esslöffel Sirup. Das linke ist mit Wasser auf 200 mL aufgefüllt. Füll das rechte weiter auf. Welches Getränk schmeckt süßer?',
        how: 'Füll das rechte Glas mit dem Regler auf.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zwei Gläser mit gleich viel Sirup; das rechte wird mit mehr Wasser aufgefüllt'), G = sv('g', {}); s.append(G);
          const glas = (x, V) => { const h = 160 * V / 400, y = 196 - h, op = (0.9 * 200 / V).toFixed(2); G.append(sv('rect', { x: x - 40, y, width: 80, height: h, fill: '#e0463b', opacity: op }), sv('path', { d: `M${x - 44} 30V196H${x + 44}V30`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }));
            const r = RND(x); for (let i = 0; i < 16; i++) G.append(sv('circle', { cx: x - 34 + r() * 68, cy: y + 6 + r() * (h - 12), r: 3, fill: '#ffd0c8' })); tx(G, x, 214, V + ' mL', 'sm'); };
          const set = V => { G.innerHTML = ''; glas(120, 200); glas(300, V); ctx.cap(V > 200 ? 'Zähle die Teilchen in beiden Gläsern und vergleiche die Farbe.' : 'Beide Gläser sind gleich.'); };
          slider(ctx, { label: 'rechtes Glas', min: 200, max: 400, step: 50, value: 200, fmt: v => v + ' mL', on: set }); set(200); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das linke mit 200 mL', ok: 1 }, { t: 'Das rechte mit mehr Wasser', fb: 'Gleich viel Sirup in mehr Wasser: Jeder Schluck enthält weniger Zucker.' }, { t: 'Beide gleich, es ist ja gleich viel Sirup drin', fb: 'Insgesamt ja. Aber in jedem Schluck steckt beim rechten weniger.' }],
          ok: 'Entscheidend ist, wie viel Stoff in einem bestimmten Volumen steckt. Diese Größe heißt Konzentration.' })
      },
      {
        id: 'kz2', pts: 2, erst: 1,
        q: 'In 2 L Zuckerlösung ist 1 mol Zucker gelöst. Wie viel Mol Zucker stecken in einem Liter dieser Lösung?',
        how: 'Gieß die Lösung in zwei Literflaschen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Zwei Liter Zuckerlösung werden auf zwei Literflaschen verteilt'), G = sv('g', {}); s.append(G); let auf = false;
          const draw = () => { G.innerHTML = ''; const r = RND(4);
            if (!auf) { G.append(sv('rect', { x: 150, y: 40, width: 120, height: 150, fill: '#7fb0ff', opacity: 0.3 }), sv('path', { d: 'M146 30V190H274V30', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 })); for (let i = 0; i < 20; i++) G.append(sv('circle', { cx: 158 + r() * 104, cy: 48 + r() * 134, r: 3.5, fill: '#eef2fb' })); tx(G, 210, 206, '2 L Lösung, 1 mol Zucker', 'sm'); }
            else [110, 310].forEach((x, k) => { G.append(sv('rect', { x: x - 46, y: 115, width: 92, height: 75, fill: '#7fb0ff', opacity: 0.3 }), sv('path', { d: `M${x - 50} 105V190H${x + 50}V105`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 })); for (let i = 0; i < 10; i++) G.append(sv('circle', { cx: x - 40 + r() * 80, cy: 122 + r() * 62, r: 3.5, fill: '#eef2fb' })); tx(G, x, 206, '1 L', 'sm'); }); };
          sbtn(ctx, 'Aufteilen', b => { auf = !auf; b.textContent = auf ? 'Zusammengießen' : 'Aufteilen'; draw(); ctx.cap(auf ? 'Jede Flasche hat die Hälfte der Zuckerteilchen.' : ''); }); draw(); return s;
        },
        ui: Task.num({ sym: '<i>n</i>', post: 'mol', v: 0.5, tol: 0.001, nopm: true, diag: v => v === 2 ? 'Das wäre doppelt so viel wie insgesamt drin ist.' : v === 1 ? 'Ein Mol ist in beiden Litern zusammen.' : null,
          ok: `Die Stoffmenge je Liter Lösung heißt Stoffmengenkonzentration: ${Z(`<i>c</i> = ${FR('<i>n</i>', '<i>V</i>')} = ${FR('1 mol', '2 L')} = 0,5 mol/L`)}.` })
      },
      {
        id: 'kz3', pts: 2, erst: { n: 2, oft: 1 },
        q: 'In der Formel steht das Volumen in Liter. Ein Liter sind 1000 mL. Wie viele Liter sind 250 mL?',
        how: 'Stelle den Messbecher auf 250 mL.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Messbecher mit Skala bis 1000 mL'), Y = v => 196 - v * 0.16, liq = sv('rect', { x: 132, width: 96, fill: '#7fb0ff', opacity: 0.4 }); s.append(liq);
          s.append(sv('path', { d: 'M128 30V196H232V30', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }));
          for (let v = 250; v <= 1000; v += 250) { s.append(sv('line', { x1: 232, y1: Y(v), x2: 246, y2: Y(v), stroke: '#d4dcf0' })); tx(s, 252, Y(v) + 4, v + ' mL', 'dim sm', 'start'); }
          const a = tx(s, 340, 110, '', 'y big');
          slider(ctx, { label: 'Füllung', min: 0, max: 1000, step: 125, value: 1000, fmt: v => v + ' mL', on: v => { liq.setAttribute('y', Y(v)); liq.setAttribute('height', 196 - Y(v)); a.textContent = v === 1000 ? '= 1 L' : v === 500 ? '= ½ L' : v === 250 ? '= ¼ L' : ''; ctx.cap(v === 250 ? 'Ein Viertel des Messbechers.' : ''); } }); return s;
        },
        ui: Task.num({ sym: '<i>V</i>', post: 'L', v: 0.25, tol: 0.001, nopm: true, diag: v => v === 2.5 || v === 25 ? 'Prüfe das Komma: 1000 mL sind 1 L.' : v === 250 ? 'Gefragt ist der Wert in Liter.' : null,
          ok: `${Z(`250 mL = ${FR('250', '1000')} L = 0,25 L`)}. Jetzt hast du alles für die erste Rechnung.` })
      },
      {
        id: 'a1', pts: 2, erst: { max: 1 },
        q: '0,5 mol Kochsalz sind in 250 mL Lösung gelöst. Wie groß ist die Stoffmengenkonzentration?',
        how: 'Gib Wasser zu und beobachte die Teilchen.',
        scene: ctx => { const s = board(ctx, 420, 220, 'Becherglas mit 250 mL Lösung und 0,5 mol Kochsalz'), G = sv('g', {}); s.append(G); const lab = tx(s, 210, 210, '', 'sm'); tx(s, 340, 80, '1 L = 1000 mL', 'dim sm'); tx(s, 340, 104, '250 mL = 0,25 L', 'y sm');
          const r = RND(5), P = []; for (let i = 0; i < 5000 && P.length < 36; i++) { const p = [r(), r()]; if (P.every(q => Math.hypot((q[0] - p[0]) * 104, (q[1] - p[1]) * 35) > 7.5)) P.push(p); }
          const set = V => { G.innerHTML = ''; const h = V * 0.188, y = 186 - h; beaker(G, 150, 36, 120, 150, '#7fb0ff', h / 150).setAttribute('opacity', 0.3); P.forEach(([u, v]) => G.append(sv('circle', { cx: 158 + u * 104, cy: y + 6 + v * (h - 12), r: 3.5, fill: '#eef2fb' }))); lab.textContent = `0,5 mol in ${V} mL`; ctx.cap(V > 250 ? 'Gleiche Stoffmenge in mehr Volumen: Die Lösung wird verdünnt.' : ''); };
          slider(ctx, { label: 'Volumen der Lösung', min: 250, max: 750, step: 250, value: 250, fmt: v => v + ' mL', on: set }); set(250); return s; },
        ui: Task.num({ sym: '<i>c</i>', post: 'mol/L', v: 2, tol: 0.01, nopm: true, diag: v => Math.abs(v - 0.125) < 0.01 ? 'Hier wurde malgenommen. Konzentration ist Stoffmenge durch Volumen.' : Math.abs(v - 0.002) < 0.001 ? 'Das Volumen gehört in Liter: 0,25 L.' : null,
          ok: `${Z(`<i>c</i> = ${FR('<i>n</i>', '<i>V</i>')} = ${FR('0,5 mol', '0,25 L')} = 2 mol/L`)}.` })
      },
      {
        id: 'a1b', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Wie viel Kochsalz steckt in 500 mL Kochsalzlösung mit c = 0,2 mol/L? Gib die Stoffmenge an.',
        how: 'Stelle das Volumen ein und vergleiche die Teilchen.',
        scene: ctx => { const s = board(ctx, 420, 210, 'Kochsalzlösung mit 0,2 mol je Liter; das Volumen ist einstellbar'), G = sv('g', {}); s.append(G); const lab = tx(s, 190, 202, '', 'sm');
          tx(s, 340, 64, 'c = 0,2 mol/L', 'y'); tx(s, 340, 88, 'in jedem Liter:', 'dim sm'); tx(s, 340, 106, '0,2 mol Kochsalz', 'dim sm');
          const set = V => { G.innerHTML = ''; const h = 150 * V / 1000; beaker(G, 130, 30, 120, 150, '#7fb0ff', h / 150).setAttribute('opacity', 0.3); const r = RND(3), n = Math.round(V / 25); for (let i = 0; i < n; i++) G.append(sv('circle', { cx: 140 + r() * 100, cy: 180 - h + 6 + r() * (h - 12), r: 3, fill: '#eef2fb' })); lab.textContent = `${V} mL Lösung`; };
          slider(ctx, { label: 'Volumen', min: 100, max: 1000, step: 100, value: 1000, fmt: v => v + ' mL', on: set }); set(1000); return s; },
        ui: Task.num({ sym: '<i>n</i>', post: 'mol', v: 0.1, tol: 0.001, nopm: true, diag: v => v === 100 ? 'Das Volumen gehört in Liter: 500 mL = 0,5 L.' : Math.abs(v - 2.5) < 0.01 || Math.abs(v - 0.4) < 0.001 ? 'Stoffmenge ist Konzentration mal Volumen.' : null,
          ok: `${Z('<i>n</i> = <i>c</i> · <i>V</i> = 0,2 mol/L · 0,5 L = 0,1 mol')}.` })
      },
      {
        id: 'kz4', pts: 2, erst: { max: 1 },
        q: 'Eine Lösung wird mit Wasser verdünnt. Was ändert sich dabei, was bleibt gleich?',
        how: 'Fülle mit Wasser auf und zähle die Teilchen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Becherglas mit gelösten Teilchen, das mit Wasser aufgefüllt wird'), G = sv('g', {}); s.append(G); const r0 = RND(9), P = [...Array(12)].map(() => [r0(), r0()]), lab = tx(s, 290, 90, '', 'sm', 'start'), lab2 = tx(s, 290, 116, '', 'y sm', 'start');
          const set = V => { G.innerHTML = ''; const h = 150 * V / 400; G.append(sv('rect', { x: 132, y: 186 - h, width: 116, height: h, fill: '#7fb0ff', opacity: 0.3 }), sv('path', { d: 'M128 30V186H252V30', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }));
            P.forEach(([a, b]) => G.append(sv('circle', { cx: 140 + a * 100, cy: 186 - h + 6 + b * (h - 12), r: 4, fill: '#ff8a80' }))); lab.textContent = `Volumen: ${V} mL`; lab2.textContent = 'Teilchen: 12'; };
          slider(ctx, { label: 'Volumen', min: 100, max: 400, step: 100, value: 100, fmt: v => v + ' mL', on: v => { set(v); ctx.cap(v > 100 ? 'Vergleiche Teilchenzahl und Volumen mit dem Anfang.' : ''); } }); set(100); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Stoffmenge bleibt gleich, die Konzentration wird kleiner.', ok: 1 }, { t: 'Die Stoffmenge wird kleiner, die Konzentration bleibt gleich.', fb: 'Zähle die Teilchen: Es kommt nur Wasser dazu.' }, { t: 'Stoffmenge und Konzentration bleiben beide gleich.', fb: 'Gleich viele Teilchen in mehr Volumen: In jedem Liter sind weniger.' }],
          ok: `Beim Verdünnen bleibt ${Z('<i>n</i>')} gleich, ${Z('<i>V</i>')} wächst. Also wird ${Z(`<i>c</i> = ${FR('<i>n</i>', '<i>V</i>')}`)} kleiner.` })
      },
      {
        id: 'a1c', pts: 2, erst: { max: 1 },
        q: '100 mL Salzsäure mit c = 2 mol/L werden mit Wasser auf 400 mL aufgefüllt. Welche Konzentration hat die verdünnte Lösung?',
        how: 'Fülle Wasser auf und beobachte die Teilchen.',
        scene: ctx => { const s = board(ctx, 420, 210, 'Salzsäure wird mit Wasser verdünnt; die Zahl der gelösten Teilchen bleibt gleich'), G = sv('g', {}); s.append(G); const lab = tx(s, 190, 202, '', 'sm'), r0 = RND(8), P = [...Array(24)].map(() => [r0(), r0()]);
          tx(s, 340, 70, 'vorher:', 'dim sm'); tx(s, 340, 90, '100 mL, c = 2 mol/L', 'y sm');
          const set = V => { G.innerHTML = ''; const h = 150 * V / 400; beaker(G, 130, 30, 120, 150, '#7fb0ff', h / 150).setAttribute('opacity', 0.3); P.forEach(([a, b]) => G.append(sv('circle', { cx: 140 + a * 100, cy: 180 - h + 6 + b * (h - 12), r: 3.4, fill: '#ff8a80' }))); lab.textContent = `${V} mL Lösung`; ctx.cap(V > 100 ? 'Die Zahl der Teilchen bleibt gleich, sie verteilen sich nur auf mehr Wasser.' : ''); };
          slider(ctx, { label: 'Volumen', min: 100, max: 400, step: 100, value: 100, fmt: v => v + ' mL', on: set }); set(100); return s; },
        ui: Task.num({ sym: '<i>c</i>', post: 'mol/L', v: 0.5, tol: 0.01, nopm: true, diag: v => v === 8 ? 'Beim Verdünnen wird die Konzentration kleiner, nicht größer.' : Math.abs(v - 1.5) < 0.01 ? 'Nicht abziehen: Die gleichen Teilchen verteilen sich auf das Vierfache.' : null,
          ok: `Die Stoffmenge bleibt: ${Z('<i>n</i> = 2 mol/L · 0,1 L = 0,2 mol')}. Auf 0,4 L verteilt: ${Z(`<i>c</i> = ${FR('0,2 mol', '0,4 L')} = 0,5 mol/L`)}.` })
      },
      {
        id: 'a1d', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Eine Lösung mit c = 1 mol/L wird zweimal nacheinander 1 : 10 verdünnt: 1 mL Lösung und 9 mL Wasser. Welche Konzentration hat die letzte Lösung?',
        how: 'Verdünne zweimal.',
        scene: ctx => { const s = XBILD(ctx, 'Drei Reagenzgläser im Ständer: eine blaue Lösung wird zweimal eins zu zehn verdünnt', 130, 310), T = [];
          xg(s, XRGST(100, 3, 160) + `<text x="14" y="150" font-size="12" fill="#aeb8d0">Messpipette: 1 mL in 9 mL Wasser</text>`);
          [100, 260, 420].forEach((x, i) => { const l = sv('path', { d: `M${x - 20} 296V370a20 20 0 0 0 40 0V296Z`, fill: '#2a6fd8', opacity: i ? 0.001 : 0.9, style: 'transition:opacity 1.2s' }); s.append(l); T.push(l);
            xg(s, `<path d="M${x - 20} 296V370a20 20 0 0 0 40 0V296Z" fill="#a8c8ff" opacity=".25"/>` + XRG(x, 220, 172, 44, 0, 'none') + `<text x="${x}" y="428" font-size="15" text-anchor="middle" fill="${i ? '#ffc52e' : '#dfe6f5'}">${i ? '?' : '1 mol/L'}</text>`); });
          [180, 340].forEach(x => xg(s, `<path d="M${x - 26} 260H${x + 20}" stroke="#8f9cc0" stroke-width="2.4"/><path d="M${x + 20} 254l10 6l-10 6z" fill="#8f9cc0"/><text x="${x}" y="246" font-size="13" fill="#aeb8d0" text-anchor="middle">1 : 10</text>`));
          let k = 0; const pip = sv('g', { style: 'transition:transform .9s' }); s.append(pip); xg(pip, `<path d="M96 174V300L102 316L108 300V174Z" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8"/><rect x="94" y="160" width="16" height="16" rx="4" fill="#4a6aa8"/><rect x="98" y="262" width="8" height="40" fill="#2a6fd8" opacity="0" class="pf"/>`); pip.setAttribute('opacity', 0);
          sbtn(ctx, 'Verdünnen', b => { k++; const pf = pip.querySelector('.pf'); pip.setAttribute('opacity', 1); pip.style.transform = `translate(${(k - 1) * 160 - 2}px,0)`; pf.setAttribute('opacity', 0.9 * Math.pow(0.1, (k - 1) / 1.6)); ctx.later(() => { pip.style.transform = `translate(${k * 160 - 2}px,0)`; }, REDUCED ? 0 : 1000); ctx.later(() => { pf.setAttribute('opacity', 0); pip.setAttribute('opacity', 0); }, REDUCED ? 0 : 2100); const kk = k; ctx.later(() => T[kk].setAttribute('opacity', (0.9 * Math.pow(0.1, kk / 1.6)).toFixed(3)), REDUCED ? 0 : 1300); ctx.cap(k === 1 ? '1 mL der ersten Lösung und 9 mL Wasser.' : '1 mL der zweiten Lösung und 9 mL Wasser.'); if (k === 2) b.disabled = true; }); return s; },
        ui: Task.num({ sym: '<i>c</i>', post: 'mol/L', v: 0.01, tol: 0.0005, nopm: true, diag: v => Math.abs(v - 0.1) < 0.001 ? 'Das ist die Konzentration nach der ersten Verdünnung.' : Math.abs(v - 0.05) < 0.001 ? 'Zweimal 1 : 10 ergibt 1 : 100, nicht 1 : 20.' : null,
          ok: `1 : 10 und noch einmal 1 : 10 ergibt 1 : 100: ${Z(`${FR('1 mol/L', '100')} = 0,01 mol/L`)}. So stellt man sehr verdünnte Lösungen genau her.` })
      }
    ]
  },
  {
    block: 0, title: 'Maßlösungen herstellen', sub: 'C10 SG 1',
    steps: [
      {
        id: 'ml1', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Natronlauge mit c = 0,1 mol/L enthält in jedem Liter 0,1 mol Natriumhydroxid. Wie viel Mol stecken in 0,5 L?',
        how: 'Stelle das Volumen ein.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Natronlauge mit 0,1 mol je Liter; das Volumen ist einstellbar'), G = sv('g', {}); s.append(G); const lab = tx(s, 330, 100, '', 'sm', 'start');
          const set = V => { G.innerHTML = ''; const h = 150 * V; G.append(sv('rect', { x: 132, y: 186 - h, width: 116, height: h, fill: '#7fb0ff', opacity: 0.3 }), sv('path', { d: 'M128 30V186H252V30', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 })); const r = RND(2); for (let i = 0; i < Math.round(20 * V); i++) G.append(sv('circle', { cx: 140 + r() * 100, cy: 186 - h + 6 + r() * (h - 12), r: 3.5, fill: '#eef2fb' })); lab.textContent = `${String(V).replace('.', ',')} L`; };
          slider(ctx, { label: 'Volumen', min: 0.25, max: 1, step: 0.25, value: 1, fmt: v => String(v).replace('.', ',') + ' L', on: v => { set(v); ctx.cap(v === 0.5 ? 'Halbes Volumen, halb so viele Teilchen.' : ''); } }); set(1); return s;
        },
        ui: Task.num({ sym: '<i>n</i>', post: 'mol', v: 0.05, tol: 0.0005, nopm: true, diag: v => v === 0.2 ? 'Bei 0,5 L ist es weniger als in einem Liter.' : v === 0.1 ? 'So viel steckt in einem ganzen Liter.' : null,
          ok: `Die Formel ${Z(`<i>c</i> = ${FR('<i>n</i>', '<i>V</i>')}`)} nach ${Z('<i>n</i>')} umgestellt: ${Z('<i>n</i> = <i>c</i> · <i>V</i> = 0,1 mol/L · 0,5 L = 0,05 mol')}.` })
      },
      {
        id: 'ml2', pts: 2, erst: 1,
        q: 'Natriumhydroxid hat die molare Masse M = 40 g/mol: Ein Mol wiegt 40 g. Wie viel Gramm wiegen 0,5 mol?',
        how: 'Lege Portionen auf die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Waage mit Portionen Natriumhydroxid zu je einem Viertelmol'); let k = 0;
          s.append(sv('rect', { x: 120, y: 140, width: 180, height: 44, rx: 6, fill: '#1b1070', stroke: '#5058b0' }), sv('rect', { x: 136, y: 124, width: 148, height: 14, rx: 3, fill: '#8f9cc0' }), sv('rect', { x: 166, y: 150, width: 88, height: 26, rx: 4, fill: '#0a1a10' }));
          const G = sv('g', {}), d = tx(s, 210, 170, '', 'g'), n = tx(s, 360, 80, '', 'y sm'); d.setAttribute('style', 'font:700 17px var(--f-mono)'); s.append(G);
          const draw = () => { G.innerHTML = ''; for (let i = 0; i < k; i++) G.append(sv('path', { d: `M${150 + i * 32} 124q14 -18 28 0z`, fill: '#eef2fb' })); d.textContent = (10 * k) + ' g'; n.textContent = `${String(k / 4).replace('.', ',')} mol`; };
          sbtn(ctx, '+ ¼ mol', () => { k = k >= 4 ? 0 : k + 1; draw(); ctx.cap(k === 4 ? 'Ein ganzes Mol: 40 g.' : ''); }); draw(); return s;
        },
        ui: Task.num({ sym: '<i>m</i>', post: 'g', v: 20, tol: 0.01, nopm: true, diag: v => v === 80 ? 'Ein halbes Mol ist weniger als ein Mol.' : v === 0.0125 ? 'Malnehmen, nicht teilen: Masse = Stoffmenge · molare Masse.' : null,
          ok: `${Z('<i>m</i> = <i>n</i> · <i>M</i> = 0,5 mol · 40 g/mol = 20 g')}. Mit beiden Formeln zusammen kannst du jede Maßlösung ansetzen.` })
      },
      {
        id: 'w1', pts: 2, erst: 2,
        q: 'Du stellst 500 mL Natronlauge mit c = 0,1 mol/L her. Wie viel Gramm Natriumhydroxid (M = 40 g/mol) wiegst du ab?',
        how: 'Gib mit dem Spatel Natriumhydroxid auf die Waage.',
        scene: ctx => { const s = XBILD(ctx, 'Waage mit Wägeschälchen für Natriumhydroxid und ein Messkolben mit 500 mL', 70, 370); let m = 0;
          xg(s, `<rect x="40" y="334" width="200" height="60" rx="8" fill="url(#x-ru)" stroke="#8a93a6"/><rect x="60" y="320" width="160" height="14" rx="3" fill="#c8ccd6" stroke="#8a93a6"/><rect x="80" y="346" width="120" height="34" rx="3" fill="#1b2414"/><path d="M100 320l6 -12h68l6 12z" fill="#e8ecf4" stroke="#9aa2b4"/>`
            + XL(30, 250, 'Wägeschälchen', 110, 310, 'Natriumhydroxid-Plätzchen', 1) + XL(250, 420, 'Digitalwaage', 230, 370));
          const heap = sv('g', {}), disp = tx(s, 192, 372, '', 'g', 'end'); disp.setAttribute('style', 'font:700 20px var(--f-mono)'); s.append(heap);
          kolben(s, 390, 394 - 70 - Math.sqrt(76 * 76 - 64) - 76, 76, '#7fb0ff', 0); xg(s, XL(320, 130, 'Messkolben', 380, 172, '500 mL') + XL(320, 200, 'Eichmarke', 378, 198));
          const draw = () => { const n = Math.round(m * 4); let h = ''; for (let i = 0; i < n; i++) h += `<ellipse cx="${118 + (i * 11) % 44}" cy="${304 - Math.floor(i / 4) * 5}" rx="5" ry="3" fill="#f4f6fb" stroke="#9aa2b4" stroke-width=".6"/>`; heap.innerHTML = h; disp.textContent = dn(m, 1).replace('.', ',') + ' g'; };
          sbtn(ctx, '+ 0,5 g', () => { if (m < 6) m += 0.5; draw(); }); sbtn(ctx, '− 0,5 g', () => { if (m > 0) m -= 0.5; draw(); }); draw(); return s; },
        ui: Task.num({ sym: '<i>m</i>', post: 'g', v: 2, tol: 0.01, nopm: true, diag: v => Math.abs(v - 0.05) < 0.001 ? 'Das ist die Stoffmenge in mol. Gesucht ist die Masse: n · M.' : v === 4 ? 'So viel bräuchte man für 1 L. Es sind aber 0,5 L.' : v === 2000 || v === 20 ? 'Das Volumen gehört in Liter: 500 mL = 0,5 L.' : null,
          ok: `${Z('<i>n</i> = 0,1 mol/L · 0,5 L = 0,05 mol')} und ${Z('<i>m</i> = 0,05 mol · 40 g/mol = 2 g')}. Natriumhydroxid ist ätzend: Schutzbrille und Handschuhe.` })
      },
      {
        id: 'w2', pts: 2, erst: { max: 1 },
        q: 'In welcher Reihenfolge stellst du die Maßlösung her?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Beim Lösen kann sich die Flüssigkeit erwärmen und ihr Volumen ändern. Darum löst man zuerst in wenig Wasser im Becherglas und füllt erst danach im Messkolben genau auf.</span>',
        how: 'Fülle den Messkolben mit dem Regler.',
        scene: ctx => { const s = XBILD(ctx, 'Messkolben mit Eichmarke auf dem Tisch, daneben eine Spritzflasche; der Füllstand ist einstellbar', 40, 400), r = 84;
          const k = kolben(s, 220, 394 - 70 - Math.sqrt(r * r - 64) - r, r, '#7fb0ff', 1);
          xg(s, `<path d="M410 394V300q0 -14 14 -16h40q14 2 14 16V394Z" fill="#eef3fb" opacity=".85" stroke="#9aa2b4"/><rect x="430" y="270" width="28" height="16" rx="3" fill="#2f6fd6"/><path d="M444 270V250Q444 236 420 232L380 226" stroke="#c8d0e0" stroke-width="4" fill="none"/>`
            + XL(400, 236, 'Spritzflasche', 420, 290, 'dest. Wasser') + XL(30, 170, 'Eichmarke', 208, 182, 'Unterkante des Meniskus', 1) + XL(30, 330, 'Messkolben', 150, 330, '', 1));
          slider(ctx, { label: 'Füllstand', min: 0, max: 110, step: 5, value: 60, fmt: v => v === 100 ? 'an der Marke' : v > 100 ? 'über der Marke' : 'darunter', on: v => { k.fill(v / 100); ctx.cap(v === 100 ? 'Genau bis zur Eichmarke: Jetzt stimmt das Volumen.' : v > 100 ? 'Zu viel Wasser: Die Lösung ist jetzt zu verdünnt.' : ''); } }); k.fill(0.6); return s; },
        ui: Task.slots({ keep: true, sym: false, html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]',
          chips: [C('abwiegen', 'abwiegen'), C('lösen', 'in wenig Wasser lösen'), C('spülen', 'in den Messkolben spülen'), C('auffüllen', 'bis zur Eichmarke auffüllen')], want: ['abwiegen', 'lösen', 'spülen', 'auffüllen'],
          ok: 'Erst lösen, dann auffüllen, denn beim Lösen kann sich das Volumen noch ändern. Zum Schluss den verschlossenen Kolben umschwenken.' })
      },
      {
        id: 'w3', pts: 2, erst: { max: 1 },
        q: 'Wo liest man den Flüssigkeitsstand im Messkolben ab?',
        how: 'Ändere die Blickhöhe.',
        scene: ctx => { const s = board(ctx, 420, 220, 'Hals eines Messkolbens, stark vergrößert, mit Wölbung des Wassers und Eichmarke'), y0 = 110;
          s.append(sv('rect', { x: 170, y: 120, width: 80, height: 100, fill: '#7fb0ff', opacity: 0.5 }), sv('path', { d: `M170 ${y0 - 8}Q210 ${y0 + 16} 250 ${y0 - 8}V122H170z`, fill: '#7fb0ff', opacity: 0.5 }), sv('path', { d: 'M170 10V220M250 10V220', stroke: '#d4dcf0', 'stroke-width': 2.4 }));
          const ring = sv('ellipse', { cx: 210, cy: y0 + 4, rx: 40, ry: 0, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4 }), eye = sv('g', {}); eye.append(sv('path', { d: 'M-16 0q16 -12 32 0q-16 12 -32 0z', fill: '#1b1070', stroke: '#eef2fb', 'stroke-width': 1.6 }), sv('circle', { r: 4, fill: '#7fb0ff' })); const ln = sv('line', { stroke: '#eef2fb', 'stroke-dasharray': '4 4', opacity: 0.7 }); s.append(ring, ln, eye);
          tx(s, 300, y0 + 8, 'Eichmarke', 'y sm', 'start');
          const set = d => { const ey = y0 + 4 - d * 2.6; eye.setAttribute('transform', `translate(60 ${ey})`); ln.setAttribute('x1', 76); ln.setAttribute('y1', ey); ln.setAttribute('x2', 210); ln.setAttribute('y2', y0 + 4); ring.setAttribute('ry', Math.abs(d * 0.35).toFixed(1)); ctx.cap(d === 0 ? 'Auf Augenhöhe: Die Marke erscheint als Linie.' : d > 0 ? 'Von oben: Die Marke erscheint als Ellipse.' : 'Von unten: Die Marke erscheint als Ellipse.'); };
          slider(ctx, { label: 'Blickhöhe', min: -30, max: 30, step: 5, value: 25, fmt: v => v === 0 ? 'Augenhöhe' : v > 0 ? 'von oben' : 'von unten', on: set }); set(25); return s; },
        ui: Task.mc({ opts: [{ t: 'An der Unterkante der Wölbung, auf Augenhöhe', ok: 1 }, { t: 'Am oberen Rand der Wölbung', fb: 'Bei Wasser zählt der tiefste Punkt der Wölbung.' }, { t: 'Schräg von oben, damit man die Marke gut sieht', fb: 'Von oben verschiebt sich das Bild: Die Marke erscheint als Ellipse.' }],
          ok: 'Die Wölbung heißt Meniskus. Ihr tiefster Punkt muss die Eichmarke berühren, gesehen auf Augenhöhe.' })
      }
    ]
  },
  {
    block: 0, title: 'Gefahren einschätzen', sub: 'C10 SG 1',
    steps: [
      {
        id: 'zb1', pts: 2, erst: 3,
        q: 'Welches Gefahrenzeichen trägt welcher Stoff zuerst?',
        how: 'Tippe auf eine Flasche.',
        scene: ctx => { const s = board(ctx, 420, 170, 'Drei Laborflaschen'), T = ['Salzsäure, konz.: stechender Geruch, greift Haut und Metalle an.', 'Ethanol: verdunstet leicht, die Dämpfe brennen.', 'Methanol: riecht wie Ethanol, schon wenige Milliliter schaden dem Körper schwer.'], F = ['#d8f0ff', '#eef2fb', '#eef2fb'];
          ['Salzsäure, konz.', 'Ethanol', 'Methanol'].forEach((n, i) => { const x = 70 + i * 140, g = sv('g', {}); g.append(sv('path', { d: `M${x - 16} 20h32v20c0 4 20 10 20 24v76a8 8 0 0 1 -8 8h-56a8 8 0 0 1 -8 -8v-76c0-14 20-20 20-24z`, fill: '#1b1070', stroke: '#d4dcf0', 'stroke-width': 2 })); const lq = sv('rect', { x: x - 34, y: 116, width: 68, height: 30, rx: 6, fill: F[i], opacity: 0, style: 'transition:opacity .5s' }); g.append(lq); tx(g, x, 104, n, 'sm'); s.append(g); tap(g, () => { lq.setAttribute('opacity', 0.35); ctx.cap(T[i]); }, n); }); return s; },
        ui: Task.match({ pairs: [['Salzsäure, konz.', ghs('aetzend')], ['Ethanol', ghs('flamme')], ['Methanol', ghs('gift')]],
          ok: 'Methanol ist zusätzlich entzündbar, aber schon wenige Milliliter sind giftig. Eine Gefahrstoffdatenbank nennt alle Zeichen.' })
      },
      {
        id: 'b4', pts: 2, erst: 4,
        q: 'Ein Etikett für Brennspiritus. Was leistet welcher Teil?',
        how: 'Tippe auf die Teile des Etiketts.',
        scene: ctx => { const s = board(ctx, 420, 230, 'Etikett mit Piktogramm, Signalwort, Gefahrenhinweis und Sicherheitshinweis'), R = [];
          s.append(sv('rect', { x: 20, y: 14, width: 380, height: 204, rx: 10, fill: '#eef2fb' })); tx(s, 210, 44, 'Brennspiritus', 'ink').setAttribute('style', 'font-weight:700;font-size:20px');
          const part = (x, y, w, h, lab, f) => { const g = sv('g', {}), r = sv('rect', { x, y, width: w, height: h, rx: 6, fill: 'transparent', stroke: '#ffc52e', 'stroke-width': 3, opacity: 0 }); f(g); g.append(r); s.append(g); R.push(r); tap(g, () => { R.forEach(q => q.setAttribute('opacity', q === r ? 1 : 0)); ctx.cap(lab); }, lab); };
          part(34, 58, 84, 84, 'Piktogramm', g => ghsIn(g, 'flamme', 76, 100, 78));
          part(140, 70, 120, 34, 'Signalwort', g => tx(g, 200, 94, 'GEFAHR', 'ink').setAttribute('style', 'font-weight:800;font-size:22px'));
          part(140, 116, 250, 30, 'H-Satz', g => tx(g, 146, 136, 'H: Flüssigkeit und Dampf leicht entzündbar.', 'ink sm', 'start'));
          part(34, 160, 356, 30, 'P-Satz', g => tx(g, 40, 180, 'P: Von Hitze und offenen Flammen fernhalten.', 'ink sm', 'start'));
          return s; },
        ui: Task.match({ pairs: [['Piktogramm', 'zeigt auf einen Blick die Art der Gefahr'], ['Signalwort „Gefahr“', 'warnt vor schwerwiegender Gefahr'], ['H-Satz', 'beschreibt die Gefahr'], ['P-Satz', 'nennt die Schutzmaßnahme']],
          ok: 'Das schwächere Signalwort heißt „Achtung“. H steht für das englische hazard (Gefahr), P für precaution (Vorsorge).' })
      },
      {
        id: 'zb3', pts: 2, erst: 3,
        q: 'Wohin kommen die Reste nach dem Praktikum?',
        how: 'Tippe auf einen Behälter.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Drei Entsorgungswege: Ausguss nach dem Neutralisieren, Behälter für Schwermetalle, Behälter für organische Lösemittel'), T = ['Verdünnte Säuren und Laugen: erst neutralisieren, dann ist es nur noch Salzwasser.', 'Für Lösungen mit Ionen von Kupfer, Silber, Blei und anderen Schwermetallen.', 'Für Benzin, Heptan, Ester und andere organische Flüssigkeiten.'];
          [['Ausguss', '#7fb0ff'], ['Schwermetalle', '#dc8f50'], ['organische', '#c39bff']].forEach(([n, c], i) => { const x = 70 + i * 140, g = sv('g', {}); g.append(sv('path', { d: `M${x - 44} 50h88l-8 110h-72z`, fill: '#1b1070', stroke: c, 'stroke-width': 3 }), sv('rect', { x: x - 50, y: 40, width: 100, height: 12, rx: 3, fill: c })); tx(g, x, 112, n, 'sm'); if (i === 2) tx(g, x, 130, 'Lösemittel', 'sm'); s.append(g); tap(g, () => ctx.cap(T[i]), n); });
          tx(s, 210, 190, 'Tippe auf einen Behälter.', 'dim sm'); return s; },
        ui: Task.classify({ cats: ['neutralisieren, dann Ausguss', 'Schwermetalle', 'organische Lösemittel'],
          items: [{ t: 'verdünnte Salzsäure', a: 0 }, { t: 'Kupfersulfatlösung', a: 1 }, { t: 'Heptan', a: 2 }, { t: 'verdünnte Natronlauge', a: 0 }, { t: 'Silbernitratlösung', a: 1 }, { t: 'Reste von Fruchtester', a: 2 }],
          ok: 'Schwermetall-Ionen und Lösemittel schaden Gewässern und Kläranlagen. Verdünnte Säuren und Laugen ergeben nach dem Neutralisieren nur noch Salzlösungen.' })
      },
      {
        id: 'zb2', pts: 2, erst: { max: 1 },
        q: 'Biodiesel aus Raps? Ordne die Gesichtspunkte.',
        scene: ctx => { const s = board(ctx, 420, 180, 'Rapsfeld und Zapfsäule'), P = []; s.setAttribute('viewBox', '0 44 420 134'); for (let i = 0; i < 40; i++) { const c = sv('circle', { cx: 30 + (i % 10) * 18, cy: 60 + Math.floor(i / 10) * 20, r: 7, fill: '#f5e33a', style: 'transition:fill .4s' }); s.append(c); P.push(c); }
          s.append(sv('rect', { x: 290, y: 50, width: 60, height: 100, rx: 6, fill: '#2f8f5a' }), sv('rect', { x: 300, y: 62, width: 40, height: 24, rx: 3, fill: '#0d1630' })); const bd = tx(s, 320, 80, '', 'g sm'); tx(s, 320, 170, 'Biodiesel', 'sm'); const lb = tx(s, 110, 160, '', 'sm');
          const set = v => { P.forEach((c, i) => c.setAttribute('fill', i < v * 4 ? '#f5e33a' : '#8fbf5a')); bd.textContent = v * 10 + ' %'; lb.textContent = `Raps ${v * 10} % · Getreide ${100 - v * 10} %`; ctx.cap(v >= 7 ? 'Mehr Raps für Treibstoff heißt weniger Fläche für Nahrungsmittel.' : ''); };
          slider(ctx, { label: 'Rapsanteil', min: 0, max: 10, step: 1, value: 3, fmt: v => v * 10 + ' %', on: set }); set(3); return s; },
        ui: Task.classify({ cats: ['ökologisch', 'ökonomisch', 'sozial'],
          items: [{ t: 'CO₂-Bilanz', a: 0 }, { t: 'Preis pro Liter', a: 1 }, { t: 'Konkurrenz zu Nahrungsmitteln', a: 2 }, { t: 'Artenvielfalt auf dem Acker', a: 0 }],
          ok: 'Eine begründete Entscheidung wägt alle drei Seiten ab und legt offen, welche sie höher gewichtet.' })
      }
    ]
  },
  {
    block: 1, title: 'Valenzstrichformeln', sub: 'C10 SG 2',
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
    block: 1, title: 'Ladungen in Molekülen', sub: 'C10 SG 2',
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
    block: 1, title: 'Orbitale', sub: 'C10 SG 2',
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
    block: 1, title: 'Gestalt der Moleküle', sub: 'C10 SG 2',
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
    block: 1, title: 'Kohlenwasserstoffe', sub: 'C10 SG 2',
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
  {
    block: 2, title: 'Polare Bindungen', sub: 'C10 SG 3',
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
    block: 2, title: 'Funktionelle Gruppen', sub: 'C10 SG 3',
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
    block: 2, title: 'Kräfte zwischen Molekülen', sub: 'C10 SG 3',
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
    block: 2, title: 'Wasser und Lösungen', sub: 'C10 SG 3',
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
  },
  {
    block: 3, title: 'pH-Wert', sub: 'C10 SG 4',
    steps: [
      /*@ein*/
      {
        id: 'c1e1', pts: 1, ein: 1, erst: 2,
        q: 'Im Wasserkocher sitzt ein weißer Kalkrand. Zitronensaft soll helfen. Was geschieht?',
        how: 'Gib auf den Kalk erst Wasser, dann Zitronensaft.',
        scene: ctx => VERGL(ctx, 'Zwei Bechergläser mit weißem Kalkbelag am Boden: eines bekommt Wasser, eines Zitronensaft', 170, 270, 'Beobachtung', [['Wasser', 'Wasser auf den Kalk', 'nichts zu sehen, der Belag bleibt'], ['Zitronensaft', 'Zitronensaft auf den Kalk', 'es sprudelt, der Belag wird dünner']], (i, f) => { const x = 60 + i * 230, h = i ? 20 - 15 * f : 20; let g = XBECHER(x, 224, 170, 170, f ? 0.5 : 0, i ? '#f0e070' : '#a8c8ff', 0.5) + `<rect x="${x + 6}" y="${390 - h}" width="158" height="${h}" rx="3" fill="#f4f2ea"/>`;
            if (i && f) { const r = RND(9); for (let k = 0; k < 26; k++) { const y = 372 - ((r() + f * 1.6) % 1) * 62; g += `<circle cx="${(x + 14 + r() * 142).toFixed(1)}" cy="${y.toFixed(1)}" r="${(2 + r() * 2.4).toFixed(1)}" fill="none" stroke="#eef2fb"/>`; } }
            return g + `<text x="${x + 85}" y="428" font-size="14" fill="#dfe6f5" text-anchor="middle">${i ? 'mit Zitronensaft' : 'mit Wasser'}</text>`; }),
        ui: Task.mc({ opts: [{ t: 'Die Säure löst den Kalk auf.', ok: 1 }, { t: 'Der Saft färbt den Kalk nur gelb.', fb: 'Schau genau: Der Belag wird dünner, und es sprudelt.' }, { t: 'Nichts, Kalk ist unlöslich.', fb: 'In Wasser schon, aber nicht in Säure.' }],
          ok: 'Kalk ist Calciumcarbonat. Säuren lösen ihn auf, dabei entsteht Kohlenstoffdioxid. Darum entkalkt man mit Zitronensäure oder Essig.' })
      },
      /*@/ein*/
      {
        id: 'ph1', pts: 2, erst: 1,
        q: 'Chlorwasserstoff HCl löst sich in Wasser zu Salzsäure. Dabei gibt jedes HCl-Molekül sein H-Atom ohne Elektron, ein H⁺, an ein Wassermolekül ab. Welches Teilchen entsteht dabei aus dem Wassermolekül?',
        how: 'Lass das H⁺ wechseln.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Chlorwasserstoff-Molekül und ein Wassermolekül');
          atom(s, 110, 90, 26, 'Cl'); const h = sv('g', { style: 'transition:transform 1.4s' }); atom(h, 146, 90, 13, 'H'); s.append(h);
          atom(s, 300, 90, 22, 'O'); atom(s, 272, 112, 13, 'H'); atom(s, 328, 112, 13, 'H');
          const a = tx(s, 110, 160, 'HCl', 'sm'), b = tx(s, 300, 160, 'H₂O', 'sm'); let on = false;
          sbtn(ctx, 'H⁺ übergeben', bt => { on = !on; h.style.transform = on ? 'translate(154px,-28px)' : ''; bt.textContent = on ? 'Zurück auf Anfang' : 'H⁺ übergeben';
            ctx.later(() => { a.textContent = on ? 'Cl⁻: Das Elektron bleibt beim Chlor.' : 'HCl'; b.textContent = on ? 'neues Teilchen, Ladung +' : 'H₂O'; ctx.cap(on ? 'Zähle die H-Atome am neuen Teilchen und lies seine Ladung ab.' : ''); }, on && !REDUCED ? 1400 : 0); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'H₃O⁺', ok: 1 }, { t: 'OH⁻', fb: 'Das Wassermolekül bekommt ein H dazu, es verliert keines.' }, { t: 'H₂', fb: 'Es entsteht kein Gas: Das H⁺ hängt sich an das Wassermolekül.' }],
          ok: 'Das Ion H₃O⁺ heißt Oxonium-Ion. Oxonium-Ionen machen eine Lösung sauer: Je mehr davon, desto saurer.' })
      },
      {
        id: 'ph2', pts: 2, erst: { max: 1 },
        q: 'In jeder wässrigen Lösung gibt es Oxonium-Ionen H₃O⁺ und Hydroxid-Ionen OH⁻. Was gilt in einer neutralen Lösung?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Der pH-Wert misst, wie sauer eine Lösung ist: unter 7 sauer, 7 neutral, über 7 basisch.</span>',
        how: 'Verschiebe den pH-Wert und vergleiche die Ionen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ausschnitt aus einer Lösung mit Oxonium- und Hydroxid-Ionen; der pH-Wert ist einstellbar'), G = sv('g', {}); s.append(G);
          s.append(sv('rect', { x: 40, y: 20, width: 340, height: 140, rx: 10, fill: 'none', stroke: '#5058b0' })); const lab = tx(s, 210, 190, '', 'sm');
          const set = p => { G.innerHTML = ''; const nH = Math.max(0, Math.min(26, Math.round(4 * Math.pow(1.6, 7 - p)))), nO = Math.max(0, Math.min(26, Math.round(4 * Math.pow(1.6, p - 7)))), r = RND(7);
            const P = [...Array(40).keys()].map(k => [(k * 17) % 40, k]).sort((u, v) => u[0] - v[0]).map(u => u[1]), xy = k => [62 + (k % 10) * 33 + (Math.floor(k / 10) % 2) * 8, 40 + Math.floor(k / 10) * 33];
            for (let i = 0; i < nH + nO; i++) { const [x, y] = xy(P[(i * 13) % 40]), h = i < nH; G.append(sv('circle', { cx: x, cy: y, r: 10, fill: h ? '#ff8a80' : '#7fb0ff' })); tx(G, x, y + 4, h ? '+' : '−', 'ink sm'); }
            lab.textContent = `pH ${p}: ${p < 7 ? 'mehr H₃O⁺ (rot) als OH⁻ (blau)' : p > 7 ? 'mehr OH⁻ (blau) als H₃O⁺ (rot)' : 'gleich viele H₃O⁺ und OH⁻'} · stark vereinfacht`; ctx.cap(p < 7 ? 'sauer' : p > 7 ? 'basisch' : 'neutral'); };
          slider(ctx, { label: 'pH-Wert', min: 3, max: 11, step: 1, value: 3, fmt: v => 'pH ' + v, on: set }); set(3); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es gibt von beiden gleich viele.', ok: 1 }, { t: 'Es gibt von beiden gar keine.', fb: 'Auch reines Wasser enthält einige Ionen beider Sorten.' }, { t: 'Es gibt nur OH⁻-Ionen.', fb: 'Auch eine stark basische Lösung enthält noch einige H₃O⁺-Ionen.' }],
          ok: 'Neutral: gleich viele. Sauer: mehr H₃O⁺. Basisch: mehr OH⁻. Je kleiner der pH-Wert, desto mehr Oxonium-Ionen.' })
      },
      {
        id: 'c1', pts: 2, erst: { max: 1 },
        q: 'Sauer, neutral oder basisch?',
        how: 'Schiebe den Zeiger über die Skala.',
        scene: ctx => { const s = board(ctx, 420, 170, 'pH-Skala mit Universalindikatorfarben von 0 bis 14'); phScale(s, 90); const pt = sv('path', { d: 'M0 0l-8 14h16z', fill: '#ffffff' }); s.append(pt);
          const set = v => { pt.setAttribute('transform', `translate(${(30.8 + v * 25.6).toFixed(1)} 142)`); ctx.cap(`pH ${dn(v, 1)}: ${v < 7 ? 'sauer' : v === 7 ? 'neutral' : 'basisch'}`); };
          slider(ctx, { label: 'pH-Wert', min: 0, max: 14, step: 0.5, value: 7, fmt: v => dn(v, 1), on: set }); set(7); return s; },
        ui: Task.classify({ cats: ['sauer', 'neutral', 'basisch'],
          items: [{ t: 'Magensaft, pH 1', a: 0 }, { t: 'Regen, pH 5,6', a: 0 }, { t: 'reines Wasser, pH 7', a: 1 }, { t: 'Blut, pH 7,4', a: 2, fb: 'Knapp über 7: schwach basisch.' }, { t: 'Seifenlauge, pH 10', a: 2 }],
          ok: 'Unter 7 sauer, 7 neutral, über 7 basisch. Universalindikator zeigt den Wert mit seiner Farbe.' })
      },
      {
        id: 'c2', pts: 2, erst: 3,
        q: 'Ein pH-Schritt bedeutet zehnmal so viele Oxonium-Ionen. Wie viel mal mehr Oxonium-Ionen hat eine Lösung mit pH 3 als eine mit pH 5?',
        how: 'Tippe auf ein Feld der Skala.',
        scene: ctx => { const s = board(ctx, 420, 170, 'Zwei Stufen auf der pH-Skala, jede Stufe mal zehn'); phScale(s, 100); [[5, 4], [4, 3]].forEach(([a, b]) => { const x1 = 30.8 + a * 25.6, x2 = 30.8 + b * 25.6; s.append(sv('path', { d: `M${x1} 92Q${(x1 + x2) / 2} 60 ${x2} 92`, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2 })); tx(s, (x1 + x2) / 2, 60, '· 10', 'y sm'); });
          const mk = sv('rect', { y: 100, width: 25.6, height: 30, fill: 'none', stroke: '#ffffff', 'stroke-width': 3, opacity: 0 }); s.append(mk);
          for (let i = 0; i < 14; i++) { const h = sv('rect', { x: 18 + i * 25.6, y: 100, width: 25.6, height: 30, fill: 'transparent' }); s.append(h); tap(h, () => { mk.setAttribute('x', 18 + i * 25.6); mk.setAttribute('opacity', 1); ctx.cap(`pH ${i} hat zehnmal so viele Oxonium-Ionen wie pH ${i + 1}.`); }, 'pH ' + i); } return s; },
        ui: Task.num({ sym: 'Faktor', v: 100, tol: 0, nopm: true, diag: v => v === 20 ? 'Die Faktoren werden multipliziert: 10 · 10.' : v === 2 ? 'Zwei Stufen, jede Stufe mal zehn.' : null,
          ok: `${Z('10 · 10 = 100')}. Darum ist ein kleiner Unterschied im pH-Wert für Fische und Pflanzen schon erheblich.` })
      },
      {
        id: 'c3', pts: 2, erst: { max: 1 },
        q: 'Eine Lösung enthält 0,001 mol Oxonium-Ionen pro Liter. Welchen pH-Wert hat sie?',
        how: 'Verändere die Konzentration und beobachte den pH-Wert.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'pH-Skala mit Zeiger, darüber die Konzentration der Oxonium-Ionen'); phScale(s, 120);
          const arrow = sv('path', { d: 'M0 0l-8 -14h16z', fill: '#eef2fb' }); s.append(arrow); const lab = tx(s, 210, 50, '', 'y');
          const set = k => { const ph = k, x = 18 + ph * 25.6 + 12.8; arrow.setAttribute('transform', `translate(${x} 118)`); lab.textContent = `c(H₃O⁺) = ${['1', '0,1', '0,01', '?', '0,0001', '0,00001', '0,000001'][k - 0] || ''} mol/L`; };
          slider(ctx, { label: 'Zeiger', min: 0, max: 6, step: 1, value: 1, fmt: v => 'pH ' + v, on: set }); set(1);
          return s;
        },
        ui: Task.num({ sym: 'pH', v: 3, tol: 0, nopm: true, diag: v => v === 0.001 ? 'Das ist die Konzentration. Gesucht ist der pH-Wert.' : v === -3 ? 'Der pH-Wert ist der negative Exponent: 10⁻³ → pH 3.' : null,
          ok: `${Z('0,001 = 10⁻³')}, also pH 3. Der pH-Wert ist der negative Zehnerexponent der Oxonium-Ionen-Konzentration.` })
      },
      {
        id: 'c4', pts: 2, erst: 1,
        q: 'Salzsäure mit pH 1 wird mit Wasser auf das Zehnfache verdünnt. Welchen pH-Wert hat sie dann?',
        how: 'Gieße Wasser dazu.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Messkolben mit Salzsäure, daneben ein pH-Meter');
          const lv = sv('rect', { x: 130, width: 80, fill: '#ff9a8a', opacity: 0.6, style: 'transition:y 1s,height 1s,fill 1s' }); s.append(lv, sv('path', { d: 'M120 20v180h100v-180', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 }));
          s.append(sv('rect', { x: 270, y: 50, width: 110, height: 70, rx: 8, fill: '#1b1070', stroke: '#5058b0' })); const m = tx(s, 325, 96, '', 'g big');
          let f = 1; const draw = () => { const h = 16 * f; lv.setAttribute('y', 200 - h); lv.setAttribute('height', h); lv.setAttribute('fill', f > 1 ? '#f5b0a0' : '#ff9a8a'); m.textContent = f > 1 ? 'pH ?' : 'pH 1'; };
          sbtn(ctx, 'Auf das Zehnfache verdünnen', b => { b.disabled = true; f = 10; draw(); ctx.cap('Zehnmal so viel Volumen, gleich viele Oxonium-Ionen.'); }); draw();
          return s;
        },
        ui: Task.num({ sym: 'pH', v: 2, tol: 0, nopm: true, diag: v => v === 10 ? 'Verdünnen ändert den pH nicht um 10, sondern um einen Schritt.' : v === 0 ? 'Verdünnen macht die Lösung weniger sauer: Der pH steigt.' : v === 7 ? 'Neutral wird sie durch Verdünnen nie ganz.' : null,
          ok: 'Zehnfach verdünnt heißt: ein Zehntel der Konzentration, also ein pH-Schritt mehr. Aus pH 1 wird pH 2.' })
      },
      {
        id: 'c5', pts: 2, erst: 1,
        q: 'Welche Farbe zeigt Universalindikator?',
        how: 'Tropfe Indikator in die Proben.',
        scene: ctx => {
          const s = XBILD(ctx, 'Drei Reagenzgläser im Ständer mit Salzsäure, Wasser und Natronlauge, darüber eine Tropfflasche mit Universalindikator', 110, 330);
          const T = [[110, 1], [260, 7], [410, 13]].map(([x, ph]) => { const l = sv('path', { d: `M${x - 18} 294V370a18 18 0 0 0 36 0V294Z`, fill: '#eef6ff', opacity: 0.35, style: 'transition:fill 1s,opacity 1s' }); s.append(l); xg(s, XRG(x, 220, 172, 40, 0, 'none')); return [l, ph]; });
          xg(s, XRGST(110, 3, 150) + `<text x="110" y="428" font-size="14" fill="#dfe6f5" text-anchor="middle">Salzsäure</text><text x="260" y="428" font-size="14" fill="#dfe6f5" text-anchor="middle">Wasser</text><text x="410" y="428" font-size="14" fill="#dfe6f5" text-anchor="middle">Natronlauge</text>`
            + XPIPETTE(260, 206, '#5a8a3a') + XL(330, 140, 'Tropfpipette', 266, 140, 'Universalindikator'));
          sbtn(ctx, 'Indikator zugeben', b => { b.disabled = true; T.forEach(([l, ph]) => { l.setAttribute('fill', PHC[ph]); l.setAttribute('opacity', 0.85); }); });
          return s;
        },
        ui: Task.match({ pairs: [['Salzsäure, pH 1', 'rot'], ['reines Wasser, pH 7', 'grün'], ['Natronlauge, pH 13', 'violett']],
          ok: 'Universalindikator ist ein Gemisch mehrerer Farbstoffe. Jeder pH-Wert bekommt so eine eigene Farbe.' })
      }
    ]
  },
  {
    block: 3, title: 'Protonen wandern', sub: 'C10 SG 4',
    steps: [
      /*@ein*/
      { id: 'd1e1', pts: 1, ein: 1, erst: 1,
        q: 'Ein Ball wird von einem Korb in einen anderen geworfen. Der eine gibt ab, der andere nimmt auf. Was braucht man für so einen Wurf mindestens?',
        how: 'Wirf den Ball.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Zwei Körbe, ein Ball fliegt vom linken in den rechten');
          [[90, 'gibt ab'], [330, 'nimmt auf']].forEach(([x, n]) => { s.append(sv('path', { d: `M${x - 40} 120h80l-10 50h-60z`, fill: '#8a6a40', stroke: '#5c3a16' })); tx(s, x, 192, n, 'sm'); });
          const ball = sv('circle', { cx: 90, cy: 112, r: 12, fill: '#ff8a80' }); s.append(ball); tx(s, 90, 117, '', 'sm');
          sbtn(ctx, 'Werfen', () => { if (REDUCED) { ball.setAttribute('cx', 330); return; } let k = 0; const o = ctx.add({ tick(dt) { k = Math.min(1, k + dt / 1.2); ball.setAttribute('cx', 90 + 240 * k); ball.setAttribute('cy', 112 - Math.sin(Math.PI * k) * 80); if (k === 1) { TICK.delete(o); ctx.cap('Ohne Empfänger kein Wurf.'); } } }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Werfer und Fänger', ok: 1 }, { t: 'nur einen Werfer', fb: 'Wohin soll der Ball, wenn keiner ihn aufnimmt?' }, { t: 'zwei Bälle', fb: 'Ein Ball genügt.' }],
          ok: 'Genauso bei Säuren und Basen: Die Säure gibt ein Proton ab, die Base nimmt es auf. Das eine geht nicht ohne das andere.' })
      },
      /*@/ein*/
      {
        id: 'pw1', pts: 2, erst: 1,
        q: 'Ein Wasserstoff-Atom besteht aus einem Proton und einem Elektron. Was bleibt übrig, wenn es sein Elektron abgibt?',
        how: 'Lass das Elektron gehen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Wasserstoff-Atom aus einem Proton und einem Elektron'); s.append(sv('circle', { cx: 210, cy: 90, r: 54, fill: 'none', stroke: '#5058b0', 'stroke-width': 1.5 }), sv('circle', { cx: 210, cy: 90, r: 12, fill: '#ff7a7a', stroke: '#0d1630' })); tx(s, 210, 95, '+', 'ink sm');
          const e = sv('circle', { cx: 264, cy: 90, r: 6, fill: '#7fb0ff', style: 'transition:transform 1.4s,opacity 1.4s' }); s.append(e); const t = tx(s, 210, 170, 'H-Atom', 'sm'); let on = false;
          sbtn(ctx, 'Elektron abgeben', b => { on = !on; e.style.transform = on ? 'translate(140px,-70px)' : ''; e.setAttribute('opacity', on ? 0 : 1); b.textContent = on ? 'Zurück auf Anfang' : 'Elektron abgeben'; ctx.later(() => { t.textContent = on ? 'H⁺' : 'H-Atom'; ctx.cap(on ? 'Sieh dir an, was übrig bleibt, und lies die Ladung ab.' : ''); }, on && !REDUCED ? 1400 : 0); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'ein einzelnes Proton', ok: 1 }, { t: 'ein Neutron', fb: 'Der Kern des Wasserstoff-Atoms hat kein Neutron, und er ist positiv geladen.' }, { t: 'gar nichts', fb: 'Der Kern bleibt übrig.' }],
          ok: 'Darum heißt H⁺ einfach Proton. Eine Säure gibt Protonen ab, eine Base nimmt sie auf. In Wasser hängt sich ein Proton sofort an ein Wassermolekül: H₃O⁺.' })
      },
      {
        id: 'd1', pts: 2, erst: 1,
        q: 'Eine Säure gibt ein Proton ab, eine Base nimmt es auf. Welche Rolle hat das Teilchen?',
        how: 'Lass die Reaktion ablaufen.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Chlorwasserstoff gibt ein Proton an ein Wassermolekül ab');
          atom(s, 90, 110, 22, 'Cl'); atom(s, 266, 124, 13, 'H'); atom(s, 314, 124, 13, 'H'); atom(s, 290, 104, 19, 'O'); const p = atom(s, 0, 0, 13, 'H'); p.setAttribute('transform', 'translate(118 110)');
          const q1 = tx(s, 112, 76, '', 'g big'), q2 = tx(s, 330, 84, '', 'r big'), lab = tx(s, 210, 186, 'HCl + H₂O', 'y');
          sbtn(ctx, 'Proton übergeben', b => { b.disabled = true; const fin = () => { q1.textContent = '−'; q2.textContent = '+'; lab.textContent = 'Cl⁻ + H₃O⁺ (Oxonium-Ion)'; }; if (REDUCED) { p.setAttribute('transform', 'translate(290 76)'); fin(); return; } let k = 0; const o = ctx.add({ tick(dt) { k = Math.min(1, k + dt / 1.4); const e = (1 - Math.cos(Math.PI * k)) / 2; p.setAttribute('transform', `translate(${118 + 172 * e} ${110 - 34 * e - 30 * Math.sin(Math.PI * e)})`); if (k === 1) { TICK.delete(o); fin(); } } }); }); return s; },
        ui: Task.classify({ cats: ['Säure', 'Base'],
          items: [{ t: 'HCl gegenüber Wasser', a: 0 }, { t: 'H₂O gegenüber HCl', a: 1 }, { t: 'NH₃ gegenüber Wasser', a: 1 }, { t: 'H₂O gegenüber NH₃', a: 0 }],
          ok: 'Wasser kann Protonen abgeben und aufnehmen. Ein solches Teilchen heißt Ampholyt.' })
      },
      {
        id: 'd2', pts: 2, erst: 1,
        q: 'Was bedeutet der Doppelpfeil ⇌?',
        how: 'Beobachte die Teilchen.',
        scene: ctx => { const s = board(ctx, 420, 150, 'Reaktionsgleichung mit Gleichgewichtspfeil'); ftx(s, 210, 60, 'NH3 + H2O ⇌ NH4^+ + OH^−', 'big'); tx(s, 210, 92, 'Ammoniak in Wasser', 'dim sm'); const a = tx(s, 120, 130, '', 'g'), b = tx(s, 300, 130, '', 'r'); let n1 = 0, n2 = 0, run = false;
          const show = () => { a.textContent = `hin →: ${n1}`; b.textContent = `← zurück: ${n2}`; }; show();
          ctx.add({ tick(dt) { if (!run) return; if (Math.random() < dt * 6) n1++; if (Math.random() < dt * 6) n2++; show(); } });
          sbtn(ctx, 'Zählen', bt => { run = !run; bt.textContent = run ? 'Anhalten' : 'Weiterzählen'; if (REDUCED && run) { n1 += 12; n2 += 12; show(); } ctx.cap('Gezählt werden einzelne Protonenübergänge in beide Richtungen.'); }); return s; },
        ui: Task.mc({ opts: [{ t: 'Hin- und Rückreaktion laufen gleichzeitig ab.', ok: 1 }, { t: 'Die Reaktion läuft nur rückwärts.', fb: 'Beide Richtungen sind gemeint.' }, { t: 'Es passiert nichts.', fb: 'Es passiert dauernd etwas, nur gleich schnell in beide Richtungen.' }],
          ok: 'Protonenübergänge sind umkehrbar. Im Gleichgewicht laufen beide Richtungen gleich schnell.' })
      },
      {
        id: 'd3', pts: 2, erst: 1,
        q: 'Ethansäure gibt in Wasser Protonen ab, Ethanol kaum. Woran liegt das?',
        how: 'Verteile die Ladung.',
        scene: ctx => { const s = board(ctx, 420, 220, 'Ethanol und Ethansäure mit pH-Werten, darunter zwei Grenzformeln des Ethanoat-Ions'), o = { fs: 18, r: 10 }, G = sv('g', { style: 'transition:opacity .5s' });
          ftx(s, 110, 30, 'CH3–CH2–OH', ''); tx(s, 110, 54, 'pH ≈ 7', 'g sm'); ftx(s, 310, 30, 'CH3–COOH', ''); tx(s, 310, 54, 'pH ≈ 3', 'r sm');
          const ion = (cx, k) => { const A = [[cx, 140, 'C'], [cx + 22, 108, 'O'], [cx + 22, 172, 'O']]; tx(G, cx - 44, 146, 'H₃C', ''); G.append(sv('line', { x1: cx - 26, y1: 140, x2: cx - 10, y2: 140, stroke: '#eef2fb', 'stroke-width': 2.2 }));
            const lp = []; [1, 2].forEach(i => { const b = Math.atan2(A[0][1] - A[i][1], A[0][0] - A[i][0]) * 180 / Math.PI + 180; (i === k ? [b - 60, b + 60] : [b - 90, b, b + 90]).forEach(a => lp.push([i, a])); });
            lewis(G, A, [[0, 1, k === 1 ? 2 : 1], [0, 2, k === 2 ? 2 : 1]], lp, o); { const ci = k === 1 ? 2 : 1, [ox, oy] = A[ci], an = [Math.atan2(A[0][1] - oy, A[0][0] - ox) * 180 / Math.PI, ...lp.filter(p => p[0] === ci).map(p => p[1])].map(a => (a % 360 + 360) % 360).sort((a, b) => a - b); let best = 0, bd = 999; an.forEach((a, i) => { const nx = i + 1 < an.length ? an[i + 1] : an[0] + 360, m = (a + nx) / 2, dd = Math.abs(((m - 300) % 360 + 540) % 360 - 180); if (nx - a >= 80 && dd < bd) { bd = dd; best = m; } }); lad(G, ox, oy, '−', best, 21, ''); } };
          ion(130, 1); ion(300, 2); tx(G, 222, 146, '↔', 'big'); s.append(G);
          const M = sv('g', { opacity: 0, style: 'transition:opacity .5s' }); tx(M, 190, 146, 'H₃C', ''); M.append(sv('line', { x1: 194, y1: 140, x2: 210, y2: 140, stroke: '#eef2fb', 'stroke-width': 2.2 })); lewis(M, [[220, 140, 'C'], [242, 108, 'O'], [242, 172, 'O']], [[0, 1, 1], [0, 2, 1]], [], o); [[242, 108], [242, 172]].forEach(([ox, oy]) => { const dx = ox - 220, dy = oy - 140, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = (dy < 0 ? 1 : -1) * -uy * 5, py = (dy < 0 ? 1 : -1) * ux * 5; M.append(sv('line', { x1: 220 + ux * 12 + px, y1: 140 + uy * 12 + py, x2: ox - ux * 12 + px, y2: oy - uy * 12 + py, stroke: '#eef2fb', 'stroke-width': 2, 'stroke-dasharray': '3 3' })); }); tx(M, 266, 104, '½−', 'y sm'); tx(M, 266, 184, '½−', 'y sm'); s.append(M);
          tx(s, 210, 214, 'Ethanoat-Ion', 'dim sm'); let on = false;
          sbtn(ctx, 'Ladung verteilen', b => { on = !on; G.setAttribute('opacity', on ? 0 : 1); M.setAttribute('opacity', on ? 1 : 0); b.textContent = on ? 'Grenzformeln' : 'Ladung verteilen'; ctx.cap(on ? 'Vergleiche die Ladung an den O-Atomen mit vorher.' : ''); }); return s; },
        ui: Task.mc({ opts: [{ t: 'Im Anion verteilt sich die Ladung auf zwei O-Atome.', ok: 1 }, { t: 'Ethansäure hat mehr H-Atome.', fb: 'Ethanol hat sogar mehr: sechs statt vier.' }, { t: 'Die O–H-Bindung im Ethanol ist vollkommen unpolar.', fb: 'Sie ist polar, nur schwächer als in der Carboxygruppe.' }],
          ok: 'Die benachbarte C=O-Gruppe zieht Elektronen an und macht die O–H-Bindung stärker polar. Das Ethanoat-Ion ist mesomeriestabilisiert: zwei gleichwertige Grenzformeln.' })
      },
      {
        id: 'd4', pts: 2, erst: 2,
        q: 'Wasser gibt an Ammoniak ein Proton ab, von Chlorwasserstoff nimmt es eines auf. Wie nennt man ein solches Teilchen?',
        how: 'Lass Wasser mit beiden Partnern reagieren.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Wassermolekül zwischen Chlorwasserstoff und Ammoniak');
          atom(s, 52, 80, 18, 'Cl'); atom(s, 210, 80, 18, 'O'); atom(s, 194, 91, 11, 'H'); atom(s, 352, 80, 18, 'N'); [[357, 60], [373, 80], [357, 100]].forEach(([x, y]) => atom(s, x, y, 11, 'H'));
          /* hc: H des HCl, geht zum Wasser; hw: ein H des Wassers, geht zum Ammoniak */
          const hc = atom(s, 75, 80, 11, 'H'), hw = atom(s, 226, 91, 11, 'H'); if (!REDUCED) [hc, hw].forEach(h => { h.style.transition = 'transform 1s'; });
          const N = [62, 210, 354].map(x => tx(s, x, 134, '', '')), lab = tx(s, 210, 176, '', 'y'); let nr = 0, war = 0;
          const zeig = k => { [['HCl', 'H₂O', 'NH₃'], ['Cl⁻', 'H₃O⁺', 'NH₃'], ['HCl', 'OH⁻', 'NH₄⁺']][k].forEach((t, i) => { N[i].textContent = t; }); lab.textContent = ['', 'H₂O nimmt H⁺ auf: Base', 'H₂O gibt H⁺ ab: Säure'][k]; };
          /* vor jeder Reaktion zurück zum Anfang, dann wandert das Proton */
          const los = k => { const n = ++nr, z = war && !REDUCED ? 1100 : 30; war = k; hc.style.transform = hw.style.transform = ''; zeig(0);
            ctx.later(() => { if (n !== nr) return; if (k === 1) hc.style.transform = 'translate(135px,-20px)'; else hw.style.transform = 'translate(105px,-11px)'; ctx.later(() => { if (n === nr) zeig(k); }, REDUCED ? 0 : 1000); }, z); };
          zeig(0); sbtn(ctx, 'mit HCl', () => los(1)); sbtn(ctx, 'mit NH₃', () => los(2));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ampholyt', ok: 1 }, { t: 'Indikator', fb: 'Ein Indikator zeigt den pH-Wert durch Farbe an.' }, { t: 'Katalysator', fb: 'Ein Katalysator beschleunigt Reaktionen, ohne verbraucht zu werden.' }],
          ok: 'Ob Wasser als Säure oder Base reagiert, hängt vom Partner ab. Teilchen mit dieser Doppelrolle heißen Ampholyte.' })
      },
      {
        id: 'd5', pts: 2, erst: 4,
        q: 'Gibt eine Säure ein Proton ab, wird sie zur Base. Welche Teilchen gehören als Säure-Base-Paar zusammen?',
        how: 'Tippe auf eine Säure: Was bleibt nach der Abgabe von H⁺?',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Vier Säuren als Karten');
          [['HCl', 'Cl⁻'], ['NH₄⁺', 'NH₃'], ['H₃O⁺', 'H₂O'], ['H₂O', 'OH⁻']].forEach(([a, b], i) => { const x = 56 + i * 102, g = sv('g', {}); g.append(sv('rect', { x: x - 44, y: 40, width: 88, height: 60, rx: 10, fill: '#1b1070', stroke: '#5058b0' })); const t = tx(g, x, 78, a, 'y'); s.append(g); tap(g, () => { t.textContent = `${a} − H⁺`; ctx.cap(`${a} gibt ein Proton ab.`); }, a); });
          return s;
        },
        ui: Task.match({ pairs: [['HCl', 'Cl⁻'], ['NH₄⁺', 'NH₃'], ['H₃O⁺', 'H₂O'], ['H₂O', 'OH⁻']],
          ok: 'Säure und zugehörige Base unterscheiden sich um genau ein Proton. Man nennt sie korrespondierendes Säure-Base-Paar.' })
      },
      {
        id: 'd7', pts: 2, erst: 2,
        q: 'Salzsäure und Essigsäure haben dieselbe Konzentration, 0,1 mol/L. Die Salzsäure hat pH 1, die Essigsäure etwa pH 3. Warum?',
        how: 'Tippe auf ein Becherglas und zähle die Teilchen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zwei Bechergläser: Salzsäure mit vielen Oxonium-Ionen, Essigsäure mit wenigen');
          [[40, 'Salzsäure', 10, 0], [240, 'Essigsäure', 1, 9]].forEach(([x, n, ion, mol0], i) => { beaker(s, x, 50, 140, 140, '#7fb0ff', 0.75).setAttribute('opacity', 0.3); const r = RND(3 + i);
            for (let k = 0; k < ion; k++) { s.append(sv('circle', { cx: x + 16 + r() * 108, cy: 100 + r() * 80, r: 5, fill: '#ff8a80' })); } for (let k = 0; k < mol0; k++) s.append(sv('rect', { x: x + 12 + r() * 108, y: 96 + r() * 80, width: 14, height: 8, rx: 3, fill: '#c8ccd8' })); tx(s, x + 70, 212, n, 'sm'); });
          tx(s, 210, 30, 'rot: H₃O⁺   grau: unzerfallene Säuremoleküle', 'dim sm');
          [[40, 'Salzsäure: 10 Oxonium-Ionen, kein Säuremolekül übrig. Fast jedes HCl-Molekül hat sein Proton abgegeben.'], [240, 'Essigsäure: nur 1 Oxonium-Ion, aber 9 Säuremoleküle. In Wirklichkeit gibt sogar nur etwa 1 von 100 Molekülen sein Proton ab.']].forEach(([x, h]) => { const hl = sv('rect', { x: x - 4, y: 46, width: 148, height: 172, rx: 10, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4, opacity: 0 }), hit = sv('rect', { x, y: 50, width: 140, height: 168, fill: 'transparent' }); s.append(hl, hit); tap(hit, () => { s.querySelectorAll('rect[stroke="#ffc52e"]').forEach(r => r.setAttribute('opacity', 0)); hl.setAttribute('opacity', 1); ctx.cap(h); }, 'Becherglas'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Essigsäure gibt nur wenige Protonen ab.', ok: 1 }, { t: 'Essigsäure ist hier viel stärker mit Wasser verdünnt.', fb: 'Beide haben 0,1 mol/L.' }, { t: 'Essigsäure hat keine Protonen.', fb: 'Sie hat ein abspaltbares Proton in der Carboxygruppe.' }],
          ok: 'Salzsäure ist eine starke Säure: Fast alle HCl-Moleküle geben ihr Proton ab. Essigsäure ist schwach: Nur etwa eines von hundert tut es.' })
      },
      {
        id: 'd6', pts: 2, erst: 1,
        q: 'Natriumhydroxid löst sich in Wasser zu Natronlauge. Welche Teilchen machen die Lösung basisch?',
        how: 'Löse ein Plätzchen Natriumhydroxid.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Becherglas mit Wasser, darin Natriumhydroxid-Plätzchen');
          beaker(s, 120, 50, 180, 150, '#7fb0ff', 0.75).setAttribute('opacity', 0.3);
          const pl = sv('ellipse', { cx: 210, cy: 186, rx: 14, ry: 5, fill: '#eef2fb', style: 'transition:opacity 1.5s' }); s.append(pl);
          const I = sv('g', { opacity: 0, style: 'transition:opacity 1.5s' }); const r = RND(9); for (let k = 0; k < 8; k++) { const c = k % 4, z = Math.floor(k / 4), x = 146 + c * 36 + r() * 6, y = 98 + z * 44 + r() * 6; I.append(sv('circle', { cx: x, cy: y, r: 5, fill: '#c39bff' })); tx(I, x, y - 8, 'Na⁺', 'sm').setAttribute('style', 'font-size:9px'); const x2 = 164 + c * 36 + r() * 6, y2 = 120 + z * 44 + r() * 6; I.append(sv('circle', { cx: x2, cy: y2, r: 6, fill: '#7fb0ff', stroke: '#eef2fb' })); tx(I, x2, y2 - 9, 'OH⁻', 'sm').setAttribute('style', 'font-size:9px'); } s.append(I);
          sbtn(ctx, 'Lösen', b => { b.disabled = true; pl.setAttribute('opacity', 0); I.setAttribute('opacity', 1); ctx.cap('Das Gitter zerfällt in Na⁺- und OH⁻-Ionen.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'die Hydroxid-Ionen OH⁻', ok: 1 }, { t: 'die Natrium-Ionen Na⁺', fb: 'Na⁺ ist auch im neutralen Kochsalz enthalten.' }, { t: 'die Wassermoleküle', fb: 'Reines Wasser ist neutral.' }],
          ok: 'OH⁻-Ionen sind starke Basen: Sie nehmen Protonen auf. Natronlauge ist stark ätzend, sie zerstört Haut und Augen.' })
      }
    ]
  },
  {
    block: 3, title: 'Neutralisation', sub: 'C10 SG 4',
    steps: [
      /*@ein*/
      {
        id: 'e1e1', pts: 1, ein: 1, erst: 2,
        q: 'Ein Gärtner misst im Beet einen pH-Wert von 5. Auf die eine Hälfte streut er Kalk, auf die andere nicht. Was bewirkt der Kalk?',
        how: 'Miss beide Hälften nach einigen Wochen.',
        scene: ctx => VERGL(ctx, 'Zwei Beethälften mit pH-Messgerät: links ohne Kalk, rechts mit Kalk', 190, 250, 'pH-Wert', [['ohne Kalk', 'Ohne Kalk warten', 'vorher 5, nachher 5'], ['mit Kalk', 'Kalk streuen und warten', 'vorher 5, nachher 6,5']], (i, f) => { const x = 20 + i * 250, r = RND(3 + i); let g = `<rect x="${x}" y="350" width="230" height="46" rx="4" fill="#5c4030"/>`;
            for (let k = 0; k < 5; k++) g += `<path d="M${x + 20 + k * 32} 350q-10 -30 0 -48q10 18 0 48" fill="#4f9a5a"/>`;
            if (i && f) for (let k = 0; k < 44; k++) g += `<circle cx="${(x + 6 + r() * 218).toFixed(1)}" cy="${(352 + r() * 38).toFixed(1)}" r="2" fill="#f4f2ea" opacity="${Math.min(1, f * 2)}"/>`;
            return g + `<rect x="${x + 196}" y="262" width="8" height="112" rx="3" fill="#8f9cc0"/><rect x="${x + 160}" y="222" width="68" height="40" rx="6" fill="#1b2414" stroke="#8a93a6"/><text x="${x + 194}" y="248" font-size="17" font-weight="700" fill="#7dff9a" text-anchor="middle">${i && f === 1 ? '6,5' : '5,0'}</text><text x="${x + 115}" y="424" font-size="14" fill="#dfe6f5" text-anchor="middle">${i ? 'mit Kalk' : 'ohne Kalk'}</text>`; }),
        ui: Task.mc({ opts: [{ t: 'Er neutralisiert Säure im Boden.', ok: 1 }, { t: 'Er düngt nur mit Calcium.', fb: 'Schau auf den pH-Wert vorher und nachher.' }, { t: 'Er macht den Boden noch saurer.', fb: 'Der pH-Wert steigt: Der Boden wird weniger sauer.' }],
          ok: 'Kalk, Calciumcarbonat, ist eine Base: Er nimmt Protonen auf. Diese Reaktion von Säure und Base heißt Neutralisation.' })
      },
      /*@/ein*/
      {
        id: 'ne1', pts: 2, erst: 1,
        q: 'Salzsäure enthält Oxonium-Ionen, Natronlauge Hydroxid-Ionen. Was entsteht, wenn ein H₃O⁺ auf ein OH⁻ trifft?',
        how: 'Gieß die Lösungen zusammen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Oxonium-Ionen und Hydroxid-Ionen treffen aufeinander'), G = sv('g', {}); s.append(G); let on = false;
          const draw = () => { G.innerHTML = ''; for (let i = 0; i < 4; i++) { const y = 40 + i * 36;
            if (!on) { G.append(sv('circle', { cx: 120, cy: y, r: 13, fill: '#ff8a80' }), sv('circle', { cx: 300, cy: y, r: 13, fill: '#7fb0ff' })); tx(G, 120, y + 4, 'H₃O⁺', 'ink sm'); tx(G, 300, y + 4, 'OH⁻', 'ink sm'); }
            else { [180, 240].forEach(x => { [-11, 11].forEach(d => G.append(sv('circle', { cx: x + d, cy: y + 7, r: 6, fill: '#f4f4f4', stroke: '#0d1630' }))); G.append(sv('circle', { cx: x, cy: y - 2, r: 10, fill: '#ff7a7a', stroke: '#0d1630' })); }); } }
            tx(G, 120, 190, on ? '' : 'Salzsäure', 'sm'); tx(G, 300, 190, on ? '' : 'Natronlauge', 'sm'); };
          sbtn(ctx, 'Zusammengießen', b => { on = !on; b.textContent = on ? 'Zurück auf Anfang' : 'Zusammengießen'; draw(); ctx.cap(on ? 'Verfolge das Proton. Was entsteht aus jedem Paar?' : ''); }); draw(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'zwei Wassermoleküle', ok: 1 }, { t: 'Wasserstoff und Sauerstoff', fb: 'Es entsteht kein Gas. Das Proton wechselt nur den Partner.' }, { t: 'nichts, die Ionen bleiben', fb: 'Gieß zusammen: Aus jedem Paar wird etwas Neues.' }],
          ok: 'H₃O⁺ + OH⁻ → 2 H₂O. Das ist die Neutralisation. Sind gleich viele Oxonium- und Hydroxid-Ionen da, ist die Lösung danach neutral.' })
      },
      {
        id: 'e1', pts: 2,
        q: 'Titriere 10 mL Salzsäure mit Natronlauge, bis der Indikator grün ist.',
        how: 'Gib Natronlauge zu. Bromthymolblau ist gelb in saurer, grün in neutraler, blau in basischer Lösung.',
        scene: ctx => titration(ctx),
        ui: Task.goal({ check: ctx => ctx.v === 10, diag: ctx => ctx.v < 10 ? 'Noch sauer: Gib mehr Natronlauge zu.' : 'Zu weit, die Lösung ist basisch. Fang mit „neu“ noch einmal an.', solve: ctx => { ctx.v = 10; ctx.tDraw(); },
          ok: 'Bei 10 mL sind genauso viele Hydroxid-Ionen zugegeben wie Oxonium-Ionen vorhanden waren: der Äquivalenzpunkt.' })
      },
      {
        id: 'e2', pts: 2, erst: { max: 1 },
        q: '10 mL Salzsäure werden von 20 mL Natronlauge mit c = 0,1 mol/L neutralisiert. Welche Konzentration hat die Salzsäure?',
        how: 'Gib Natronlauge zu, bis die Farbe umschlägt.',
        scene: ctx => { const s = XBILD(ctx, 'Bürette mit Natronlauge c = 0,1 mol/L am Stativ über einem Becherglas mit 10 mL Salzsäure und Bromthymolblau', 20, 420);
          const d = xg(s, ''); xg(s, XL(330, 60, 'Bürette', 266, 90, 'Natronlauge c = 0,1 mol/L') + XL(350, 340, 'Becherglas', 312, 344, '10 mL Salzsäure, c = ?') + XL(350, 410, 'Magnetrührer', 320, 386));
          const set = v => { const c = v < 20 ? '#f0d23c' : v === 20 ? '#4fd494' : '#3a7fe0'; let b = `<path d="M254 40V290L258 302V322H262V302L266 290V40" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="1.4"/><rect x="255" y="${(60 + v * 4.6).toFixed(1)}" width="10" height="${(230 - v * 4.6).toFixed(1)}" fill="#3a7fe0" opacity=".6"/><rect x="250" y="294" width="20" height="8" rx="2" fill="#4a6aa8"/>`;
              for (let k = 0; k <= 50; k++) b += `<path d="M254 ${(60 + k * 4.6).toFixed(1)}h${k % 5 ? 3 : 7}" stroke="#eef3ff" stroke-opacity=".7" stroke-width=".6"/>` + (k % 10 ? '' : `<text x="275" y="${60 + k * 4.6 + 4}" font-size="11" fill="#aeb8d0">${k}</text>`); b += '<text x="275" y="46" font-size="11" fill="#aeb8d0">mL</text>';
              d.innerHTML = XSTATIV(160, 20) + XMUFFE(160, 120, 244) + XKLEMME(260, 120, 12) + b + XHEIZ(180, 364, 160, false) + XBECHER(204, 270, 112, 94, 0.25 + v * 0.016, c, 0.7) + `<rect x="250" y="354" width="20" height="5" rx="2" fill="#eef2fb"/>`;
              ctx.cap(v < 20 ? 'gelb: noch sauer' : v === 20 ? 'grün: neutralisiert' : 'blau: zu viel Lauge'); };
          slider(ctx, { label: 'Natronlauge zugegeben', min: 0, max: 30, step: 2, value: 0, fmt: v => v + ' mL', on: set }); set(0); return s; },
        ui: Task.num({ sym: '<i>c</i>', post: 'mol/L', v: 0.2, tol: 0.005, nopm: true, diag: v => Math.abs(v - 0.05) < 0.005 ? 'Für die Salzsäure brauchte es doppelt so viel Lauge, also ist sie doppelt so konzentriert.' : Math.abs(v - 0.1) < 0.005 ? 'Die Volumina sind verschieden.' : null,
          ok: `${Z('<i>n</i>(OH⁻) = 0,1 mol/L · 0,02 L = 0,002 mol')}, also ${Z(`<i>c</i> = ${FR('0,002 mol', '0,01 L')} = 0,2 mol/L`)}.` })
      },
      {
        id: 'e3', pts: 2, erst: 3,
        q: 'Schwefelsäure wird mit Natronlauge neutralisiert. Welches Salz entsteht?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Jede Säure liefert ihr eigenes Säurerest-Ion: Salzsäure HCl das Chlorid-Ion Cl⁻, Salpetersäure HNO₃ das Nitrat-Ion NO₃⁻, Schwefelsäure H₂SO₄ das Sulfat-Ion SO₄²⁻.</span>',
        how: 'Wähle eine Säure.',
        scene: ctx => { const s = board(ctx, 420, 150, 'Säure plus Lauge ergibt Salz und Wasser'), L = []; ['Säure', 'Lauge', 'Salz', 'Wasser'].forEach((n, i) => { const x = 50 + i * 106; s.append(sv('rect', { x: x - 40, y: 50, width: 80, height: 50, rx: 10, fill: ['#ff7a7a', '#7fb0ff', '#ffc52e', '#a8e6ff'][i] })); tx(s, x, 81, n, 'ink'); L.push(tx(s, x, 124, '', 'sm')); }); tx(s, 103, 82, '+', 'big'); tx(s, 209, 82, '→', 'big'); tx(s, 315, 82, '+', 'big');
          [['Salzsäure', 'HCl', 'NaCl, Natriumchlorid'], ['Salpetersäure', 'HNO₃', 'NaNO₃, Natriumnitrat'], ['Schwefelsäure', 'H₂SO₄', '?, ?', '2 ']].forEach(([n, f, z, v = '']) => sbtn(ctx, n, () => { [f, v + 'NaOH', z.split(',')[0], v + 'H₂O'].forEach((t, i) => { L[i].textContent = t; }); ctx.cap(z[0] === '?' ? 'Schwefelsäure gibt zwei Protonen ab, übrig bleibt das Sulfat-Ion SO₄²⁻. Wie heißt das Salz?' : `${n} + Natronlauge → ${z.split(', ')[1]} + Wasser`); })); return s; },
        ui: Task.mc({ opts: [{ t: 'Natriumsulfat', ok: 1 }, { t: 'Natriumchlorid', fb: 'Chloride entstehen aus Salzsäure.' }, { t: 'Natriumsulfid', fb: 'Sulfide enthalten keinen Sauerstoff; Schwefelsäure liefert Sulfat-Ionen.' }],
          ok: 'Salzsäure ergibt Chloride, Schwefelsäure Sulfate, Salpetersäure Nitrate. Dabei wird Wärme frei.' })
      },
      {
        id: 'e4', pts: 2, erst: 1,
        q: 'Bei jeder Neutralisation von Säure und Lauge reagieren dieselben Teilchen. Welche Gleichung beschreibt das?',
        how: 'Lass die Ionen zusammentreffen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Oxonium-Ionen und Hydroxid-Ionen treffen aufeinander');
          const A = [0, 1, 2].map(i => { const g = sv('g', { style: 'transition:transform 1.2s' }); g.append(sv('circle', { cx: 80, cy: 50 + i * 50, r: 12, fill: '#ff8a80' })); tx(g, 80, 54 + i * 50, 'H₃O⁺', 'sm fs-d').setAttribute('style', 'font-size:9px'); s.append(g); return g; });
          const B = [0, 1, 2].map(i => { const g = sv('g', { style: 'transition:transform 1.2s' }); g.append(sv('circle', { cx: 340, cy: 50 + i * 50, r: 12, fill: '#7fb0ff' })); tx(g, 340, 54 + i * 50, 'OH⁻', 'sm fs-d').setAttribute('style', 'font-size:9px'); s.append(g); return g; });
          const res = tx(s, 210, 190, '', 'y');
          sbtn(ctx, 'Zusammentreffen', b => { b.disabled = true; A.forEach(g => g.style.transform = 'translateX(110px)'); B.forEach(g => g.style.transform = 'translateX(-110px)'); ctx.later(() => { res.textContent = 'Es entsteht Wasser.'; }, 1200); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'H₃O⁺ + OH⁻ → 2 H₂O', ok: 1 }, { t: 'Na⁺ + Cl⁻ → NaCl', fb: 'Diese Ionen bleiben in der Lösung gelöst und reagieren nicht.' }, { t: '2 H₂O → H₃O⁺ + OH⁻', fb: 'Das ist die Rückreaktion, die nur in winzigem Umfang abläuft.' }],
          ok: 'Die übrigen Ionen schauen nur zu. Erst beim Eindampfen bilden sie das Salz.' })
      },
      {
        id: 'e5', pts: 2, erst: { max: 1 },
        q: 'Bei der Titration wird der pH-Wert gemessen. Bei welchem Volumen Natronlauge liegt der Äquivalenzpunkt?',
        how: 'Gib Natronlauge zu und beobachte die Kurve.',
        scene: ctx => {
          const s = board(ctx, 420, 244, 'Titrationskurve: pH-Wert gegen zugegebenes Volumen Natronlauge'), X = v => 50 + v * 11, Y = p => 200 - p * 13, ph = v => v < 15 ? 1 + 1.2 * Math.log10(1 + v / (15.2 - v) * 2) : v === 15 ? 7 : 13 - 1.2 * Math.log10(1 + 2 / (v - 14.8));
          s.append(sv('path', { d: 'M50 20V200H390', fill: 'none', stroke: '#8f9cc0' })); [0, 5, 10, 15, 20, 25, 30].forEach(v => { s.append(sv('line', { x1: X(v), y1: 200, x2: X(v), y2: 204, stroke: '#8f9cc0' })); tx(s, X(v), 216, v, 'dim sm'); }); tx(s, 390, 238, 'V in mL', 'dim sm', 'end'); tx(s, 44, 16, 'pH', 'dim sm', 'end'); [1, 7, 13].forEach(p => tx(s, 44, Y(p) + 4, p, 'dim sm', 'end'));
          const g = sv('g', {}); s.append(g);
          const set = n => { g.innerHTML = ''; let d = ''; for (let v = 0; v <= n; v += 0.25) d += (v ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(ph(v)).toFixed(1); if (n > 0) g.append(sv('path', { d, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4 })); ctx.cap(`${dn(n, 1)} mL zugegeben`); };
          slider(ctx, { label: 'Natronlauge', min: 0, max: 30, step: 1, value: 0, fmt: v => v + ' mL', on: set }); set(0);
          return s;
        },
        ui: Task.num({ sym: '<i>V</i>', post: 'mL', v: 15, tol: 0.5, nopm: true, diag: v => v === 7 ? 'Das ist der pH-Wert am Äquivalenzpunkt. Gefragt ist das Volumen.' : v === 30 ? 'Da ist längst zu viel Lauge zugegeben.' : null,
          ok: 'Am Äquivalenzpunkt springt der pH-Wert steil: bei 15 mL. Dann ist genau so viel Lauge zugegeben, wie Säure vorlag.' })
      },
      {
        id: 'e6', pts: 2, erst: 2,
        q: 'Salzsäure wird einmal mit Wasser und einmal mit Natronlauge gemischt. Alle Flüssigkeiten haben vorher 20 °C. Was zeigt das Thermometer bei der Neutralisation?',
        how: 'Mische beide Male und vergleiche die Temperaturen.',
        scene: ctx => VERGL(ctx, 'Zwei Bechergläser mit Salzsäure und Thermometer: eines bekommt Wasser, eines Natronlauge', 130, 310, 'Temperatur', [['Salzsäure + Wasser', 'Wasser zugeben', '20 °C → 20 °C'], ['Salzsäure + Natronlauge', 'Natronlauge zugeben', '20 °C → 33 °C']], (i, f) => { const x = 50 + i * 240, T = 20 + (i ? 13 * f : 0);
            return XBECHER(x, 264, 160, 130, 0.35 + 0.35 * Math.min(1, f * 3), '#c8dcff', 0.5) + XTHERMO(x + 60, 150, 386, 0, 50, T) + `<text x="${x + 120}" y="220" font-size="20" font-weight="700" fill="#ffc52e" text-anchor="middle">${Math.round(T)} °C</text><text x="${x + 80}" y="426" font-size="14" fill="#dfe6f5" text-anchor="middle">Salzsäure + ${i ? 'Natronlauge' : 'Wasser'}</text>`; }),
        ui: Task.mc({ opts: [{ t: 'Es wird warm: Die Neutralisation ist exotherm.', ok: 1 }, { t: 'Es wird kalt.', fb: 'Gieße zusammen und lies ab.' }, { t: 'Nichts, es mischen sich nur zwei Flüssigkeiten.', fb: 'Es läuft eine Reaktion ab: H₃O⁺ + OH⁻ → 2 H₂O.' }],
          ok: 'Bei der Bildung der Wassermoleküle wird Energie frei. Konzentrierte Säuren und Laugen darf man darum nie einfach zusammenkippen.' })
      },
      {
        id: 'e7', pts: 2, erst: 5,
        q: 'Jede Säure liefert eine eigene Salzfamilie. Welche Salze entstehen aus welcher Säure?',
        how: 'Tippe auf eine Säure: Welches Anion bleibt übrig?',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Fünf Säureflaschen');
          [['HCl', 'Cl⁻'], ['H₂SO₄', 'SO₄²⁻'], ['HNO₃', 'NO₃⁻'], ['H₂CO₃', 'CO₃²⁻'], ['H₃PO₄', 'PO₄³⁻']].forEach(([f, a], i) => { const x = 46 + i * 82, g = sv('g', {}); g.append(sv('path', { d: `M${x - 10} 30h20v14q14 6 14 22v64h-48v-64q0 -16 14 -22z`, fill: '#1b1070', stroke: '#d4dcf0' })); tx(g, x, 100, f, 'y sm'); s.append(g); tap(g, () => ctx.cap(`${f} gibt Protonen ab, übrig bleibt ${a}`), f); });
          return s;
        },
        ui: Task.match({ pairs: [['Salzsäure', 'Chloride'], ['Schwefelsäure', 'Sulfate'], ['Salpetersäure', 'Nitrate'], ['Kohlensäure', 'Carbonate'], ['Phosphorsäure', 'Phosphate']],
          ok: 'Das Säurerest-Anion gibt dem Salz den Namen. Calciumcarbonat ist also ein Salz der Kohlensäure.' })
      }
    ]
  },
  {
    block: 3, title: 'Kohlensäure', sub: 'C10 SG 4',
    steps: [
      {
        id: 'f1', pts: 2, erst: 2,
        q: 'Warum sprudelt Mineralwasser, sobald man die Flasche öffnet? In der geschlossenen Flasche steht es unter Druck.',
        how: 'Öffne eine Flasche ohne und eine mit Kohlensäure.',
        scene: ctx => VERGL(ctx, 'Zwei Flaschen mit Thermometeranzeige: stilles Wasser und Mineralwasser mit Kohlensäure', 130, 310, 'Beobachtung', [['stilles Wasser', 'Stilles Wasser öffnen', 'kein Zischen, keine Blasen, 10 °C'], ['Mineralwasser', 'Mineralwasser öffnen', 'es zischt und sprudelt, 10 °C']], (i, f) => { const x = 140 + i * 240, r = RND(5); let g = `<path d="M${x - 16} 176h32v34c0 14 26 22 26 48v126a10 10 0 0 1 -10 10h-64a10 10 0 0 1 -10 -10V258c0 -26 26 -34 26 -48Z" fill="#7fb0ff" fill-opacity=".22" stroke="#d6e6ff" stroke-opacity=".85" stroke-width="1.8"/><path d="M${x - 41} 252h82v132a9 9 0 0 1 -9 9h-64a9 9 0 0 1 -9 -9Z" fill="#7fb0ff" opacity=".28"/>`;
            g += `<rect x="${x - 19}" y="162" width="38" height="16" rx="3" fill="${i ? '#2f8f5a' : '#3a6fd8'}" transform="${f ? `translate(${52 * Math.min(1, f * 4)} ${-10 * Math.min(1, f * 4)}) rotate(${20 * Math.min(1, f * 4)} ${x} 170)` : ''}"/>`;
            if (i && f) for (let k = 0; k < 34; k++) { const u = ((r() + f * 1.4) % 1); g += `<circle cx="${(x - 34 + r() * 68).toFixed(1)}" cy="${(384 - u * 128).toFixed(1)}" r="${(1.6 + r() * 2.4).toFixed(1)}" fill="none" stroke="#eef2fb"/>`; }
            return g + `<rect x="${x + 54}" y="300" width="58" height="28" rx="5" fill="#1b2414" stroke="#8a93a6"/><text x="${x + 83}" y="319" font-size="14" fill="#7dff9a" text-anchor="middle">10 °C</text><text x="${x}" y="426" font-size="14" fill="#dfe6f5" text-anchor="middle">${i ? 'Mineralwasser' : 'stilles Wasser'}</text>`; }),
        ui: Task.mc({ opts: [{ t: 'Der Druck sinkt, Kohlenstoffdioxid entweicht.', ok: 1 }, { t: 'Beim Öffnen gelangt Luft hinein und schäumt.', fb: 'Das Gas stammt aus dem Wasser selbst.' }, { t: 'Das Wasser beginnt zu sieden.', fb: 'Die Temperatur ändert sich nicht.' }],
          ok: `${CF('H2CO3')} ⇌ ${CF('H2O')} + ${CF('CO2')}. Sinkt der Druck, verschiebt sich das Gleichgewicht nach rechts.` })
      },
      {
        id: 'f2', pts: 2, erst: { max: 1 }, vor: { q: 'Kaltes oder warmes Mineralwasser: Welches hält sein Gas besser?', o: ['kaltes', 'warmes', 'beide gleich'] },
        q: 'In welchem Wasser bleibt mehr Kohlenstoffdioxid gelöst?',
        how: 'Ändere die Temperatur.',
        scene: ctx => { const s = board(ctx, 420, 180, 'Ein Glas Mineralwasser bei einstellbarer Temperatur'), G = sv('g', {}); beaker(s, 160, 40, 100, 110, '#7fb0ff', 0.75).setAttribute('opacity', 0.3); s.append(G); const lab = tx(s, 210, 172, '', 'sm'); const r = RND(7), P = []; for (let i = 0; i < 32; i++) { const c = sv('circle', { cx: 168 + r() * 84, cy: 72 + r() * 72, r: 3.5, fill: '#eef2fb', style: 'transition:opacity .4s' }); G.append(c); P.push(c); }
          const set = T => { const n = Math.round(32 - T * 0.8); P.forEach((c, i) => c.setAttribute('opacity', i < n ? 1 : 0)); lab.textContent = `${T} °C`; ctx.cap(T >= 25 ? 'Vergleiche die Zahl der Gasteilchen mit dem Anfang.' : ''); };
          slider(ctx, { label: 'Temperatur', min: 5, max: 30, step: 5, value: 5, fmt: v => v + ' °C', on: set }); set(5); return s; },
        ui: Task.mc({ opts: [{ t: 'Im kalten Wasser', ok: 1 }, { t: 'Im warmen Wasser', fb: 'Gase lösen sich in warmem Wasser schlechter.' }],
          ok: 'Deshalb schmeckt warmes Sprudelwasser schal. Auch wärmere Meere nehmen weniger CO₂ auf.' })
      },
      {
        id: 'f5', pts: 2, erst: 1,
        q: 'Salzsäure wird auf ein Stück Kalkstein getropft. Es schäumt. Welches Gas entsteht?',
        how: 'Tropfe Salzsäure auf und leite das Gas in Kalkwasser.',
        scene: ctx => {
          const s = XBILD(ctx, 'Erlenmeyerkolben mit Kalkstein und Tropftrichter mit Salzsäure; ein Gasableitungsrohr führt in ein Reagenzglas mit Kalkwasser', 90, 350);
          const lw = xg(s, ''); let tr = 0; const zl = () => { lw.innerHTML = XRG(400, 236, 156, 40, 0.6, XMIX('#a8d8ff', '#f4f4f4', tr), 0.35 + 0.55 * tr); }; zl();
          xg(s, XERLEN(160, 250, 144, 130, 0, 'none') + `<path d="M118 390q20 -26 40 -8q20 -20 44 6z" fill="#d8d0b8" stroke="#a89f86"/><rect x="146" y="244" width="28" height="18" rx="3" fill="#6a3a2e"/>`
            + `<path d="M130 120h44l-14 40v100h-12v-100z" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".85" stroke-width="1.6"/><path d="M136 124h32l-10 30h-12z" fill="#eef6ff" opacity=".5"/><rect x="144" y="186" width="20" height="8" rx="2" fill="#4a6aa8"/>`
            + `<path d="M168 246V214H412V370" fill="none" stroke="#d6e6ff" stroke-opacity=".85" stroke-width="5" stroke-linejoin="round"/>` + XRGST(400, 1, 0)
            + XL(30, 140, 'Tropftrichter', 132, 150, 'Salzsäure', 1) + XL(30, 360, 'Kalkstein', 120, 380, '', 1) + XL(250, 190, 'Gasableitungsrohr', 300, 214, '', 1) + XL(370, 300, 'Kalkwasser', 386, 330));
          const B = []; let on = false; ctx.add({ tick(dt) { if (on && Math.random() < dt * 12) { const b = sv('circle', { cx: 130 + Math.random() * 60, cy: 384, r: 3, fill: 'none', stroke: '#eef2fb' }); s.append(b); B.push(b); } if (on && Math.random() < dt * 6) { const b = sv('circle', { cx: 410 + Math.random() * 6, cy: 372, r: 2.5, fill: 'none', stroke: '#eef2fb' }); s.append(b); B.push(b); } B.forEach(b => b.setAttribute('cy', +b.getAttribute('cy') - dt * 40)); for (let i = B.length - 1; i >= 0; i--) { const y = +B[i].getAttribute('cy'); if ((+B[i].getAttribute('cx') < 300 && y < 330) || y < 316) { B[i].remove(); B.splice(i, 1); } } } });
          sbtn(ctx, 'Salzsäure auftropfen', b => { b.disabled = true; on = true; ctx.later(() => { if (REDUCED) { tr = 1; zl(); } else { const o = ctx.add({ tick(dt) { tr = Math.min(1, tr + dt / 1.6); zl(); if (tr >= 1) TICK.delete(o); } }); } ctx.cap('Das Kalkwasser wird trüb.'); }, 1500); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Kohlenstoffdioxid', ok: 1 }, { t: 'Wasserstoff', fb: 'Wasserstoff entsteht mit unedlen Metallen. Was zeigt das Kalkwasser?' }, { t: 'Sauerstoff', fb: 'Kalkwasser zeigt keinen Sauerstoff an.' }],
          ok: 'CaCO₃ + 2 H₃O⁺ → Ca²⁺ + 3 H₂O + CO₂. So weist man Carbonate nach.' })
      },
      {
        id: 'f3', pts: 2, erst: 3,
        q: 'Die Römer bauten mit Kalkmörtel. Die Kuppel des Pantheons in Rom steht seit fast 1900 Jahren. Ordne die Schritte vom Kalkstein bis zum festen Mörtel.',
        how: 'Tippe auf die Stationen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Kalkofen, Löschgrube und eine römische Kuppel');
          const st = (x, n, h, draw) => { const g = sv('g', {}); draw(g, x); s.append(g); tx(s, x, 210, n, 'sm'); tap(g, () => ctx.cap(h), n); };
          st(70, 'Kalkofen', 'CaCO₃ → CaO + CO₂ bei etwa 900 °C: Branntkalk entsteht.', (g, x) => { g.append(sv('path', { d: `M${x - 40} 190v-90l20 -40h40l20 40v90z`, fill: '#8a6a50', stroke: '#3a2a20' }), sv('path', { d: flamePath(x, 186, 16, 30), fill: '#ff8a4c' })); });
          st(210, 'Löschgrube', 'CaO + H₂O → Ca(OH)₂: gelöschter Kalk, es zischt und wird heiß.', (g, x) => { g.append(sv('path', { d: `M${x - 50} 150h100l-10 40h-80z`, fill: '#5b6788' }), sv('rect', { x: x - 46, y: 150, width: 92, height: 14, fill: '#eef2fb' })); for (let i = 0; i < 3; i++) g.append(sv('path', { d: `M${x - 20 + i * 20} 140c-6 -8 6 -14 0 -22`, fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2 })); });
          st(350, 'Kuppel', 'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O: Der Mörtel nimmt CO₂ aus der Luft auf und wird wieder zu Kalkstein.', (g, x) => { g.append(sv('path', { d: `M${x - 56} 190v-50a56 56 0 0 1 112 0v50z`, fill: '#d8d0b8', stroke: '#8a7a60' }), sv('circle', { cx: x, cy: 86, r: 7, fill: '#0d1630' })); for (let i = 1; i < 4; i++) g.append(sv('path', { d: `M${x - 56 + i * 4} 140a${52 - i * 4} ${52 - i * 4} 0 0 1 ${104 - i * 8} 0`, fill: 'none', stroke: '#8a7a60', opacity: 0.5 })); });
          return s;
        },
        ui: Task.slots({ sym: false, html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]',
          chips: [C('b', 'Kalk brennen: CaCO₃ → CaO + CO₂'), C('l', 'Kalk löschen: CaO + H₂O → Ca(OH)₂'), C('a', 'abbinden: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O')], want: ['b', 'l', 'a'],
          ok: 'Am Ende ist der Kalk wieder Calciumcarbonat: ein Kreislauf. Für ihren Beton mischten die Römer zusätzlich Vulkanasche bei, so härtete er sogar unter Wasser.' })
      },
      {
        id: 'f4', pts: 2, erst: 2,
        q: 'Im Märchen der Brüder Grimm finden Hänsel und Gretel ein Haus aus Brot und Kuchen. Lebkuchen wird mit Hirschhornsalz gebacken, das ist Ammoniumhydrogencarbonat. Es zerfällt in der Hitze vollständig in Gase. Was lockert den Teig?',
        how: 'Backe den Teig ohne und mit Hirschhornsalz.',
        scene: ctx => VERGL(ctx, 'Ein Backofen mit zwei Teigstücken auf dem Blech: links ohne, rechts mit Hirschhornsalz', 170, 270, 'Beobachtung', [['ohne Hirschhornsalz', 'Ohne Hirschhornsalz backen', 'bleibt flach und hart'], ['mit Hirschhornsalz', 'Mit Hirschhornsalz backen', 'geht auf, riecht kurz nach Ammoniak']], (i, f) => { const x = 20 + i * 250, h = 16 + (i ? 28 * f : 0), r = RND(7); let g = `<rect x="${x}" y="190" width="230" height="204" rx="10" fill="#2a3760" stroke="#8f9cc0"/><rect x="${x + 14}" y="210" width="202" height="150" rx="6" fill="${f ? '#2a1a14' : '#0c0640'}"/><path d="M${x + 24} 352h182" stroke="${f ? '#ff6a2a' : '#4a3a30'}" stroke-width="4"/><path d="M${x + 24} 330h182" stroke="#9aa6b8" stroke-width="4"/>`;
            g += `<rect x="${x + 55}" y="${328 - h}" width="120" height="${h}" rx="${Math.min(12, h / 2)}" fill="${f ? '#a8703c' : '#d8a060'}"/>`; if (i) for (let k = 0; k < 12 * f; k++) g += `<circle cx="${(x + 66 + r() * 98).toFixed(1)}" cy="${(328 - 6 - r() * (h - 12)).toFixed(1)}" r="${(2 + r() * 2).toFixed(1)}" fill="#6e4520"/>`;
            return g + `<text x="${x + 115}" y="382" font-size="12" fill="#aeb8d0" text-anchor="middle">Backofen</text><text x="${x + 115}" y="424" font-size="14" fill="#dfe6f5" text-anchor="middle">${i ? 'mit' : 'ohne'} Hirschhornsalz</text>`; }),
        ui: Task.mc({ opts: [{ t: 'vor allem Kohlenstoffdioxid und Ammoniak', ok: 1 }, { t: 'das Salz, das im Teig zurückbleibt', fb: 'Hirschhornsalz zerfällt vollständig, es bleibt nichts zurück.' }, { t: 'Luft, die beim langen Kneten hineinkommt', fb: 'Ohne Triebmittel bleibt Lebkuchen flach und hart.' }],
          ok: 'NH₄HCO₃ → NH₃ + CO₂ + H₂O. Die Gase blähen den Teig auf und entweichen beim Backen. Weil Ammoniak riecht, nimmt man Hirschhornsalz nur für flaches Gebäck wie Lebkuchen.' })
      },
      {
        id: 'f6', pts: 2, erst: { max: 1 },
        q: 'In Tropfsteinhöhlen wachsen Kalksäulen. Regenwasser mit gelöstem CO₂ löst oben im Gestein Kalk. Warum scheidet er sich an der Höhlendecke wieder ab?',
        how: 'Lass die Jahrtausende vergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Eine Höhle mit wachsendem Tropfstein von oben und unten');
          s.append(sv('path', { d: 'M0 0h420v40q-60 20 -120 0t-120 10t-180 -10z', fill: '#5b4a3a' }), sv('rect', { x: 0, y: 200, width: 420, height: 20, fill: '#5b4a3a' }));
          const up = sv('path', { fill: '#d8d0b8' }), dn0 = sv('path', { fill: '#d8d0b8' }); s.append(up, dn0); const drop = sv('circle', { cx: 210, r: 3, fill: '#7fb0ff' }); s.append(drop);
          let t = 0; ctx.add({ tick(dt) { t += dt; drop.setAttribute('cy', (60 + (t * 60) % 130).toFixed(1)); } });
          const set = k => { const h = k * 0.9; up.setAttribute('d', `M196 44h28l-12 ${10 + h}h-4z`); dn0.setAttribute('d', `M190 200h40l-16 ${-(6 + h * 0.8)}h-8z`); ctx.cap(k ? `nach ${k * 1000} Jahren` : ''); };
          slider(ctx, { label: 'Zeit', min: 0, max: 60, step: 6, value: 0, fmt: v => v + ' 000 Jahre', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'CO₂ entweicht aus dem Tropfen in die Luft.', ok: 1 }, { t: 'Das Wasser verdunstet vollständig.', fb: 'Höhlen sind feucht. Entscheidend ist ein Gas, das entweicht.' }, { t: 'Der Kalk ist zu schwer und sinkt im Wasser aus.', fb: 'Gelöster Kalk sinkt nicht. Er muss erst wieder fest werden.' }],
          ok: 'CaCO₃ + H₂O + CO₂ ⇌ Ca²⁺ + 2 HCO₃⁻. Mit viel CO₂ läuft die Reaktion nach rechts, beim Entweichen nach links. Tropfsteine wachsen nur etwa einen Zentimeter in hundert Jahren.' })
      }
    ]
  },
  {
    block: 4, title: 'Oxidationszahlen', sub: 'C10 SG 5',
    steps: [
      /*@ein*/
      { id: 'g1e1', pts: 1, ein: 1, erst: 3,
        q: 'Ein Eisennagel rostet, eine Kerze brennt, Magnesium glüht in der Flamme. Was haben die drei Vorgänge gemeinsam?',
        how: 'Tippe auf die drei Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein rostiger Nagel, eine brennende Kerze und glühendes Magnesium');
          const B = [[80, 'Nagel', 'Fe gibt Elektronen an O₂ ab: Rost.', g => g.append(sv('rect', { x: 76, y: 40, width: 8, height: 100, fill: '#a0522d' }), sv('rect', { x: 66, y: 36, width: 28, height: 8, rx: 2, fill: '#a0522d' }))],
            [210, 'Kerze', 'Kohlenstoff und Wasserstoff geben Elektronen an O₂ ab.', g => candle(g, 210, 150)],
            [340, 'Magnesium', 'Mg gibt Elektronen an O₂ ab: grelles Licht.', g => g.append(sv('rect', { x: 300, y: 100, width: 70, height: 6, fill: '#c8ccd8' }), sv('circle', { cx: 370, cy: 102, r: 18, fill: '#ffffff', opacity: 0.9 }))]];
          const V = [g => { const r = g.querySelectorAll('rect'); r.forEach((e, k) => { if (!k) return; e.style.transition = 'fill 2.5s'; e.setAttribute('fill', '#a0522d'); }); }, g => { const t = tx(g, 210, 70, 'CO₂ + H₂O', 'sm'); t.style.transition = 'transform 2s, opacity 2s'; t.setAttribute('opacity', 0); requestAnimationFrame(() => { t.setAttribute('opacity', 1); t.style.transform = 'translateY(-36px)'; }); }, g => { const c = g.querySelector('circle'); c.style.transition = 'opacity .4s, r .4s'; c.setAttribute('opacity', 0.95); c.setAttribute('r', 22); }];
          B.forEach(([x, n, h, draw], i) => { const g = sv('g', {}); g.append(sv('rect', { x: x - 60, y: 20, width: 120, height: 140, fill: 'transparent' })); draw(g); if (i === 0) g.querySelectorAll('rect').forEach((e, k) => { if (k) e.setAttribute('fill', '#9aa2b4'); }); if (i === 2) g.querySelector('circle').setAttribute('opacity', 0); s.append(g); const o2 = tx(s, x + 34, 44, 'O₂', 'b sm'); o2.setAttribute('opacity', 0); tx(s, x, 176, n, 'sm'); let fertig = false; tap(g, () => { if (!fertig) { fertig = true; o2.style.transition = 'opacity .6s'; o2.setAttribute('opacity', 1); V[i](g); } ctx.cap(h); }, n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Elektronen gehen auf Sauerstoff über.', ok: 1 }, { t: 'Es entsteht immer eine Flamme.', fb: 'Der Nagel rostet ganz ohne Flamme.' }, { t: 'Es wird Wasser gebildet.', fb: 'Beim Rosten und beim Magnesium entsteht kein Wasser.' }],
          ok: 'Alle drei sind Redoxreaktionen. Mit Oxidationszahlen lässt sich bei jeder Reaktion schnell erkennen, wer Elektronen abgibt und wer sie aufnimmt.' })
      },
      /*@/ein*/
      {
        id: 'oz1', pts: 2, erst: 1,
        q: 'Bei Ionen ist die Oxidationszahl einfach die Ladung, als römische Zahl mit Vorzeichen davor: Mg²⁺ hat +II, O²⁻ hat −II. Ordne die Oxidationszahlen zu.',
        how: 'Lass die Elektronen vom Magnesium zum Sauerstoff wechseln.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein Magnesium-Atom gibt zwei Elektronen an ein Sauerstoff-Atom ab');
          const E = shells(s, 110, 96, [2, 8, 2], { R: [18, 36, 56], lab: 'Mg', er: 5, nr: 12 }); shells(s, 310, 96, [2, 6], { R: [18, 40], lab: 'O', er: 5, nr: 12 });
          const aus = E.filter(o => o.k === 2), ziel = [[310 + 40 * Math.cos(2.29), 96 + 40 * Math.sin(2.29)], [310 + 40 * Math.cos(3.34), 96 + 40 * Math.sin(3.34)]];
          const la = tx(s, 110, 186, 'Mg-Atom: 12 Elektronen', 'sm'), lb = tx(s, 310, 186, 'O-Atom: 8 Elektronen', 'sm'), za = tx(s, 110, 24, '', 'y big'), zb = tx(s, 310, 24, '', 'y big');
          let on = false;
          sbtn(ctx, 'Elektronen wechseln', b => { on = !on; aus.forEach((o, i) => { const x0 = +o.e.getAttribute('cx'), y0 = +o.e.getAttribute('cy'); o.e.style.transition = 'transform 1.4s'; o.e.style.transform = on ? `translate(${(ziel[i][0] - x0).toFixed(1)}px,${(ziel[i][1] - y0).toFixed(1)}px)` : ''; o.e.setAttribute('fill', on ? '#ffc52e' : '#7fb0ff'); });
            b.textContent = on ? 'Zurück auf Anfang' : 'Elektronen wechseln';
            ctx.later(() => { la.textContent = on ? 'Mg²⁺: 2 Elektronen weniger' : 'Mg-Atom: 12 Elektronen'; lb.textContent = on ? 'O²⁻: 2 Elektronen mehr' : 'O-Atom: 8 Elektronen'; za.textContent = on ? '+II' : ''; zb.textContent = on ? '−II' : ''; ctx.cap(on ? 'Oxidationszahl = Ladung des Ions: Mg +II, O −II.' : ''); }, on && !REDUCED ? 1400 : 0); });
          return s;
        },
        ui: Task.match({ pairs: [['Na⁺', '+I'], ['Al³⁺', '+III'], ['Cl⁻', '−I'], ['S²⁻', '−II']],
          ok: 'Die Oxidationszahl zählt, wie viele Elektronen ein Atom abgegeben (+) oder aufgenommen (−) hat. Man schreibt sie als römische Zahl über das Elementsymbol.' })
      },
      {
        id: 'oz2', pts: 2, erst: 1,
        q: 'In einem Element sind alle Atome gleich. Keines zieht die Elektronen stärker an als das andere, also hat keines Elektronen gewonnen oder verloren. Welche Teilchen haben die Oxidationszahl 0?',
        how: 'Tippe auf das Chlor-Molekül.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Chlor-Molekül: Das bindende Elektronenpaar liegt genau in der Mitte');
          const g = sv('g', {}); g.append(sv('circle', { cx: 170, cy: 86, r: 40, fill: '#1f5c43', stroke: '#4fd494' }), sv('circle', { cx: 250, cy: 86, r: 40, fill: '#1f5c43', stroke: '#4fd494' })); tx(g, 152, 92, 'Cl', 'big'); tx(g, 268, 92, 'Cl', 'big');
          const p1 = sv('circle', { cx: 210, cy: 78, r: 6, fill: '#ffc52e' }), p2 = sv('circle', { cx: 210, cy: 94, r: 6, fill: '#ffc52e' }); g.append(p1, p2); s.append(g);
          const z1 = tx(s, 152, 30, '', 'y big'), z2 = tx(s, 268, 30, '', 'y big'), t = tx(s, 210, 160, 'Elektronegativität: beide 3,2', 'sm');
          tap(g, () => { [p1, p2].forEach(p => { p.style.transition = 'transform .5s'; p.style.transform = 'translate(0,-6px)'; }); ctx.later(() => [p1, p2].forEach(p => p.style.transform = ''), 500); z1.textContent = '0'; z2.textContent = '0'; t.textContent = 'Gleich stark gezogen: Das Paar bleibt in der Mitte.'; ctx.cap('Jedes Cl-Atom hat so viele Elektronen wie vorher: Oxidationszahl 0.'); }, 'Chlor-Molekül');
          return s;
        },
        ui: Task.classify({ cats: ['Oxidationszahl 0', 'nicht 0'],
          items: [{ t: 'Fe im Eisennagel', a: 0 }, { t: 'O in O₂', a: 0 }, { t: 'H in H₂', a: 0 }, { t: 'Na⁺', a: 1, fb: 'Ein Ion: Die Ladung ist die Oxidationszahl, hier +I.' }, { t: 'Cl⁻', a: 1, fb: 'Ein Ion: −I.' }],
          ok: 'Atome in einem Element haben immer die Oxidationszahl 0, ob Metall wie Fe oder Molekül wie O₂.' })
      },
      {
        id: 'oz3', pts: 2, erst: 1,
        q: 'Im Wasser-Molekül gibt es keine Ionen. Man tut aber so, als ob: Jedes bindende Elektronenpaar bekommt ganz das Atom mit der größeren Elektronegativität. Ein Elektron jedes Paares gehörte dem O-Atom ohnehin, dazu kommt das Elektron des H-Atoms. Welche Oxidationszahl hat dann das O-Atom?',
        how: 'Teile die bindenden Elektronenpaare zu.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Wasser-Molekül mit zwei bindenden Elektronenpaaren zwischen O und H');
          atom(s, 210, 90, 26, 'O'); atom(s, 120, 150, 18, 'H'); atom(s, 300, 150, 18, 'H');
          tx(s, 210, 46, 'EN 3,4', 'dim sm'); tx(s, 120, 186, 'EN 2,2', 'dim sm'); tx(s, 300, 186, 'EN 2,2', 'dim sm');
          /* Jedes bindende Paar: ein Elektron vom O-Atom (rot), eines vom H-Atom (blau). Zugeteilt wird nur das H-Elektron (Norbert, 12.12.2026). */
          const OE = [[180, 110], [240, 110]].map(([x, y]) => { const p = sv('circle', { cx: x, cy: y, r: 5.5, fill: '#ff8a80', stroke: '#0d1630' }); s.append(p); return p; });
          const HE = [[160, 123, 186, 120], [260, 123, 234, 120]].map(([x, y, zx, zy]) => { const p = sv('circle', { cx: x, cy: y, r: 5.5, fill: '#7fb0ff', stroke: '#0d1630', style: 'transition:transform 1.2s' }); p.dataset.z = `${zx - x},${zy - y}`; s.append(p); return p; });
          tx(s, 210, 204, 'rot: Elektron des O-Atoms · blau: Elektron des H-Atoms', 'dim sm');
          const zo = tx(s, 250, 74, '', 'y big', 'start'), z1 = tx(s, 84, 140, '', 'y big', 'end'), z2 = tx(s, 336, 140, '', 'y big', 'start');
          sbtn(ctx, 'Elektronenpaare zuteilen', b => { b.disabled = true; HE.forEach(p => { const [dx, dy] = p.dataset.z.split(','); p.style.transform = `translate(${dx}px,${dy}px)`; });
            ctx.later(() => { z1.textContent = '+I'; z2.textContent = '+I'; zo.textContent = '−II'; ctx.cap('Von jeder Bindung bekommt das O-Atom nur das Elektron des H-Atoms dazu: zwei mehr als vorher. Jedes H-Atom hat eines weniger.'); }, REDUCED ? 50 : 1300); });
          return s;
        },
        ui: Task.num({ sym: 'OZ(O)', v: -2, tol: 0, nopm: false, diag: v => v === 2 ? 'Das O-Atom bekommt Elektronen dazu: Die Zahl ist negativ.' : v === -1 ? 'Es sind zwei H-Atome, von jedem kommt ein Elektron.' : v === -4 ? 'Jedes Paar besteht aus einem Elektron des H-Atoms und einem des O-Atoms. Nur das Elektron des H-Atoms ist neu für das O-Atom.' : null,
          ok: 'Sauerstoff hat −II, jedes Wasserstoff-Atom +I. So ist es fast immer: O meist −II, H meist +I. Mit diesen zwei Werten lassen sich die übrigen Atome ausrechnen.' })
      },
      {
        id: 'oz4', pts: 2, erst: 2,
        q: 'Ein Molekül ist nicht geladen: Seine Oxidationszahlen ergeben zusammen 0. Im Kohlenstoffdioxid hat jedes O-Atom −II. Welche Oxidationszahl hat das C-Atom?',
        how: 'Tippe auf die beiden O-Atome.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Kohlenstoffdioxid-Molekül O=C=O mit einer Summenzeile');
          s.append(sv('path', { d: 'M136 82H184M136 94H184M236 82H284M236 94H284', stroke: '#d4dcf0', 'stroke-width': 3 })); atom(s, 210, 88, 24, 'C');
          const Z = [], sum = tx(s, 210, 176, 'Summe: ? + ? + ? = 0', 'sm'), oz = [null, null];
          [110, 310].forEach((x, i) => { const g = sv('g', {}); s.append(g); atom(g, x, 88, 24, 'O'); Z.push(tx(s, x, 40, '', 'y big')); tap(g, () => { oz[i] = 1; Z[i].textContent = '−II'; sum.textContent = `Summe: ${oz[0] ? '(−2)' : '?'} + ${oz[1] ? '(−2)' : '?'} + OZ(C) = 0`; if (oz[0] && oz[1]) ctx.cap('Beide O-Atome zusammen: −IV. Was muss das C-Atom ausgleichen?'); }, 'Sauerstoff-Atom'); });
          tx(s, 210, 40, '?', 'y big');
          return s;
        },
        ui: Task.num({ sym: 'OZ(C)', v: 4, tol: 0, nopm: false, diag: v => v === 2 ? 'Es sind zwei O-Atome mit je −II.' : v === -4 ? 'Das C-Atom muss die negativen Zahlen ausgleichen: Es ist positiv.' : null,
          ok: `${Z('x + 2 · (−2) = 0')}, also ${Z('x = +4')}: Kohlenstoff hat im CO₂ +IV. Er hat (formal) vier Elektronen an die O-Atome abgegeben.` })
      },
      {
        id: 'g1', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Welche Oxidationszahl hat das Schwefel-Atom in Schwefeldioxid SO₂? Das Molekül ist nicht geladen, jedes O-Atom hat −II.',
        how: 'Verändere die Zahl des Schwefel-Atoms und beobachte die Summe.',
        scene: ctx => OZSUMME(ctx, 'SO2', 0),
        ui: Task.mc({ opts: [{ t: '+IV', ok: 1 }, { t: '+II', fb: 'Es sind zwei O-Atome mit je −II. Welche Summe ergibt sich dann?' }, { t: '−II', fb: 'Dann wäre die Summe −6. Das Molekül ist aber nicht geladen.' }],
          ok: `${Z('x + 2 · (−2) = 0')}, also ${Z('x = +4')}. Ändert sich eine Oxidationszahl, liegt eine Redoxreaktion vor.` })
      },
      {
        id: 'oz5', pts: 2, erst: 4,
        q: 'Bei einem Ion aus mehreren Atomen ergeben die Oxidationszahlen zusammen die Ladung des Ions. Welche Oxidationszahl hat das N-Atom im Ammonium-Ion NH₄⁺?',
        how: 'Tippe auf die H-Atome.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ammonium-Ion: ein Stickstoff-Atom mit vier Wasserstoff-Atomen, Gesamtladung plus eins'), cx = 150, cy = 100; let n = 0;
          const sum = tx(s, 300, 84, 'H zusammen: 0', 'sm', 'start'); tx(s, 300, 112, 'Ladung: +1', 'sm', 'start'); tx(s, 300, 140, 'N: ?', 'y sm', 'start');
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { s.append(sv('line', { x1: cx, y1: cy, x2: cx + a * 46, y2: cy + b * 46, stroke: '#d4dcf0', 'stroke-width': 3 })); });
          atom(s, cx, cy, 22, 'N'); s.append(sv('path', { d: 'M78 18h-8v164h8M222 18h8v164h-8', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.5 })); tx(s, 244, 30, '+', 'big');
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const g = sv('g', {}), x = cx + a * 46, y = cy + b * 46; s.append(g); atom(g, x, y, 15, 'H'); const z = tx(s, x, y + (b < 0 ? -24 : 34), '', 'y sm'); let an = false; tap(g, () => { if (an) return; an = true; n++; z.textContent = '+I'; sum.textContent = `H zusammen: +${n}`; if (n === 4) ctx.cap('Vier H-Atome mit je +I: zusammen +4. Das ganze Ion hat aber nur +1.'); }, 'Wasserstoff-Atom'); });
          return s;
        },
        ui: Task.num({ sym: 'OZ(N)', v: -3, tol: 0, nopm: false, diag: v => v === -4 ? 'Die Summe muss die Ladung +1 ergeben, nicht 0.' : v === 3 ? 'x + 4 = +1: Das Ergebnis ist negativ.' : v === 5 ? 'x + 4 = +1, also x = 1 − 4.' : null,
          ok: `${Z('x + 4 · (+1) = +1')}, also ${Z('x = −3')}: Stickstoff hat −III. Das passt: N ist elektronegativer als H.` })
      },
      {
        id: 'oz6', pts: 2, erst: 1,
        q: 'Steigt die Oxidationszahl eines Atoms, hat es Elektronen abgegeben: Oxidation. Sinkt sie, hat es Elektronen aufgenommen: Reduktion. Ordne zu.',
        how: 'Lass die beiden Teilchen reagieren.',
        scene: ctx => {
          const s = board(ctx, 420, 230, 'Zahlenstrahl der Oxidationszahlen von minus drei bis plus drei'), Y = z => 118 - z * 30, R = ['−III', '−II', '−I', '0', '+I', '+II', '+III'];
          s.append(sv('line', { x1: 210, y1: Y(-3) + 8, x2: 210, y2: Y(3) - 8, stroke: '#8f9cc0', 'stroke-width': 2 }));
          R.forEach((r, i) => { const z = i - 3; s.append(sv('line', { x1: 204, y1: Y(z), x2: 216, y2: Y(z), stroke: '#8f9cc0', 'stroke-width': 2 })); tx(s, 226, Y(z) + 5, r, 'sm', 'start'); });
          const mg = sv('g', { style: 'transition:transform 1.4s' }), o = sv('g', { style: 'transition:transform 1.4s' }); s.append(mg, o);
          mg.append(sv('circle', { cx: 150, cy: Y(0), r: 12, fill: '#c8ccd8' })); tx(mg, 126, Y(0) + 5, 'Mg', 'sm', 'end'); o.append(sv('circle', { cx: 300, cy: Y(0), r: 12, fill: '#ff7a7a' })); tx(o, 322, Y(0) + 5, 'O', 'sm', 'start');
          const a1 = tx(s, 90, 22, '', 'b sm'), a1b = tx(s, 90, 40, '', 'b sm'), a2 = tx(s, 90, 196, '', 'g sm'), a2b = tx(s, 90, 214, '', 'g sm');
          sbtn(ctx, 'Magnesium verbrennt', b => { b.disabled = true; mg.style.transform = `translate(0,${Y(2) - Y(0)}px)`; o.style.transform = `translate(0,${Y(-2) - Y(0)}px)`;
            ctx.later(() => { a1.textContent = 'Mg steigt von 0 auf +II'; a1b.textContent = 'Oxidation'; a2.textContent = 'O sinkt von 0 auf −II'; a2b.textContent = 'Reduktion'; ctx.cap('2 Mg + O₂ → 2 MgO'); }, REDUCED ? 50 : 1400); });
          return s;
        },
        ui: Task.classify({ cats: ['Oxidation', 'Reduktion'],
          items: [{ t: 'Fe → Fe³⁺', a: 0 }, { t: 'Cl₂ → 2 Cl⁻', a: 1 }, { t: 'Cu²⁺ → Cu', a: 1, fb: 'Von +II auf 0: Die Zahl sinkt.' }, { t: 'S: +IV in SO₂ → +VI in SO₃', a: 0 }, { t: 'C: +IV in CO₂ → +II in CO', a: 1 }],
          ok: 'Oxidation und Reduktion laufen immer zusammen ab. Was ein Atom abgibt, nimmt ein anderes auf: eine Redoxreaktion.' })
      },
      {
        id: 'rd1', pts: 2, erst: 2,
        q: 'Tippe auf beide Gleichungen und trage die Oxidationszahlen ein. Woran erkennt man eine Redoxreaktion?',
        how: 'Vergleiche jede Oxidationszahl links vom Pfeil mit der rechts.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Zwei Reaktionsgleichungen: Natrium mit Chlor und Kohlenstoffdioxid mit Wasser'), fertig = [0, 0];
          const G = [
            ['2 Na + Cl₂ → 2 NaCl', 72, [['Na', 0, '0', 'b'], ['Cl', 0, '0', 'g'], ['Na', 1, '+I', 'b'], ['Cl', 1, '−I', 'g']], 'Na steigt, Cl sinkt: Oxidationszahlen ändern sich.'],
            ['CO₂ + H₂O → H₂CO₃', 162, [['C', 0, '+IV', 'dim'], ['O', 0, '−II', 'dim'], ['H', 0, '+I', 'dim'], ['O', 1, '−II', 'dim'], ['H', 1, '+I', 'dim'], ['C', 1, '+IV', 'dim'], ['O', 2, '−II', 'dim']], 'Alle Oxidationszahlen bleiben gleich.']];
          G.forEach(([eq, y, M, h], i) => { const g = sv('g', {}); g.append(sv('rect', { x: 40, y: y - 52, width: 340, height: 68, rx: 10, fill: '#0c0640', stroke: '#5058b0' })); s.append(g);
            const t = tx(g, 210, y + 4, eq, 'big'); t.style.fontSize = '32px'; const w = tx(s, 210, y + 30 - (i ? 0 : 0), '', 'sm');
            tap(g, () => { if (fertig[i]) return; fertig[i] = 1; OZUEBER(s, t, M); w.textContent = h; w.setAttribute('class', 't sm ' + (i ? 'dim' : 'y'));
              if (fertig[0] && fertig[1]) ctx.cap('Oben: Redoxreaktion, ganz ohne Sauerstoff. Unten: keine, obwohl alle Moleküle Sauerstoff-Atome enthalten.'); }, eq); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Oxidationszahlen ändern sich.', ok: 1 }, { t: 'Sauerstoff reagiert mit.', fb: 'Oben fehlt Sauerstoff ganz, trotzdem ist es eine Redoxreaktion. Unten sind Sauerstoff-Atome nur gebunden, und keine Oxidationszahl ändert sich.' }, { t: 'Aus zwei Stoffen wird ein neuer Stoff.', fb: 'Das gilt für beide Gleichungen. Vergleiche die Oxidationszahlen.' }],
          ok: 'Redoxreaktion: Eine Oxidationszahl steigt (Oxidation), eine andere sinkt (Reduktion). Ändert sich keine, ist es keine Redoxreaktion. Der Begriff ist damit weiter als „Reaktion mit Sauerstoff“ aus früheren Jahren.' })
      },
      {
        id: 'g2', pts: 2, erst: 1,
        q: 'Redoxreaktion oder nicht? Vergleiche die Oxidationszahlen links und rechts vom Pfeil.',
        how: 'Zünde das Magnesium an.',
        scene: ctx => { const s = board(ctx, 420, 160, 'Magnesium verbrennt mit greller Flamme'); const band = sv('rect', { x: 120, y: 90, width: 100, height: 8, fill: '#c8d0e0', style: 'transition:width 2.4s' }), fl = sv('circle', { cx: 230, cy: 92, r: 24, fill: '#ffffff', opacity: 0, style: 'transition:cx 2.4s' }), ash = sv('rect', { x: 120, y: 90, width: 100, height: 8, rx: 3, fill: '#f2f2f2', opacity: 0, style: 'transition:opacity 2.4s' }); s.append(ash, band, fl); const lab = tx(s, 210, 142, '', 'big'); lab.style.fontSize = '28px';
          if (!REDUCED) ctx.add({ t: 0, tick(dt) { this.t += dt; if (+fl.getAttribute('opacity') > 0) fl.setAttribute('r', (22 + 4 * Math.sin(this.t * 25)).toFixed(1)); } });
          sbtn(ctx, 'Anzünden', b => { b.disabled = true; fl.setAttribute('opacity', 0.95); ctx.later(() => { band.setAttribute('width', 0); fl.setAttribute('cx', 124); ash.setAttribute('opacity', 1); }, 50); ctx.later(() => { fl.setAttribute('opacity', 0); lab.textContent = '2 Mg + O₂ → 2 MgO'; OZUEBER(s, lab, [['Mg', 0, '0', 'b'], ['O', 0, '0', 'g'], ['Mg', 1, '+II', 'b'], ['O', 1, '−II', 'g']]); ctx.cap('Zurück bleibt weißes Magnesiumoxid. Mg steigt von 0 auf +II, O sinkt von 0 auf −II.'); }, REDUCED ? 100 : 2500); }); return s; },
        ui: Task.classify({ cats: ['Redox', 'keine Redox'],
          items: [{ t: '2 Mg + O₂ → 2 MgO', a: 0 }, { t: 'HCl + NaOH → NaCl + H₂O', a: 1, fb: 'Alle Oxidationszahlen bleiben gleich: ein Protonenübergang.' }, { t: 'Zn + 2 HCl → ZnCl₂ + H₂', a: 0 }, { t: 'CaCO₃ → CaO + CO₂', a: 1 }],
          ok: 'Bei einer Redoxreaktion steigt eine Oxidationszahl, eine andere sinkt.' })
      },
      {
        id: 'g2b', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Aluminium reagiert mit Kupfer-Ionen. Ergänze die Faktoren, sodass gleich viele Elektronen abgegeben wie aufgenommen werden.',
        how: 'Wie oft brauchst du jede Teilgleichung?',
        scene: ctx => { const s = board(ctx, 420, 170, 'Teilgleichungen: Aluminium gibt drei Elektronen ab, ein Kupfer-Ion nimmt zwei auf'), N = [1, 1]; tx(s, 20, 44, 'Oxidation', 'b sm', 'start'); const a = tx(s, 250, 44, '', ''); tx(s, 20, 94, 'Reduktion', 'g sm', 'start'); const b = tx(s, 250, 94, '', ''); const st = tx(s, 210, 140, '', 'sm');
          const draw = () => { a.textContent = `${N[0]} ×   Al → Al³⁺ + 3 e⁻`; b.textContent = `${N[1]} ×   Cu²⁺ + 2 e⁻ → Cu`; const e1 = 3 * N[0], e2 = 2 * N[1]; st.textContent = `abgegeben: ${e1} e⁻ · aufgenommen: ${e2} e⁻`; st.setAttribute('class', 't sm ' + (e1 === e2 ? 'g' : 'r')); };
          sbtn(ctx, 'Oxidation +1', () => { N[0] = N[0] % 4 + 1; draw(); }); sbtn(ctx, 'Reduktion +1', () => { N[1] = N[1] % 4 + 1; draw(); }); draw(); return s; },
        ui: Task.slots({ formula: true, reuse: true, html: `[[0]] Al + [[1]] Cu<sup>2+</sup> → [[2]] Al<sup>3+</sup> + [[3]] Cu`, chips: [C(1), C(2), C(3), C(4)], want: ['2', '3', '2', '3'],
          ok: 'Zwei Al-Atome geben 6 Elektronen ab, drei Cu²⁺-Ionen nehmen 6 auf. Erst die Teilgleichungen, dann auf die gleiche Elektronenzahl erweitern, dann addieren.' })
      },
      {
        id: 'g5', pts: 2, erst: 4,
        q: 'Kohlenstoff kann sehr verschiedene Oxidationszahlen haben. Welche hat das C-Atom jeweils?',
        how: 'Tippe auf ein Molekül.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Methan, Kohlenstoff, Kohlenstoffmonooxid, Kohlenstoffdioxid');
          [['CH4', 'CH₄: vier H mit je +I'], ['C', 'reiner Kohlenstoff: ein Element'], ['CO', 'CO: ein O mit −II'], ['CO2', 'CO₂: zwei O mit je −II']].forEach(([k, h], i) => { const x = 56 + i * 102, g = sv('g', {}); g.append(sv('rect', { x: x - 46, y: 20, width: 92, height: 110, rx: 10, fill: '#0c0640', stroke: '#5058b0' })); if (k === 'C') atom(g, x, 70, 16, 'C'); else if (k === 'CO') { atom(g, x - 12, 70, 14, 'C'); atom(g, x + 14, 70, 14, 'O'); } else mol(g, x, 70, k, 14); s.append(g); ftx(s, x, 152, k, 'sm'); tap(g, () => ctx.cap(h), k); });
          return s;
        },
        ui: Task.match({ pairs: [['C in CH₄', '−IV'], ['C (Element)', '0'], ['C in CO', '+II'], ['C in CO₂', '+IV']],
          ok: 'Die Summe der Oxidationszahlen in einem Molekül ist null. Im Methan ist Kohlenstoff ganz reduziert, im CO₂ ganz oxidiert.' })
      },
      {
        id: 'g6', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Welche Oxidationszahl hat das Mangan-Atom im violetten Permanganat-Ion MnO₄⁻?',
        how: 'Verändere die Zahl des Mangan-Atoms. Welche Summe muss ein einfach negatives Ion haben?',
        scene: ctx => OZSUMME(ctx, 'MnO4', 0),
        ui: Task.num({ sym: 'OZ(Mn)', v: 7, tol: 0, nopm: false, diag: v => v === 8 ? 'Die Summe muss −1 sein, nicht 0.' : v === 9 ? 'x + (−8) = −1, also x = +7.' : v === -7 ? 'Das Mn-Atom ist positiv: Sauerstoff hat die Elektronen.' : null,
          ok: `${Z('x + 4 · (−2) = −1 → x = +7')}: Mangan hat +VII. Höher geht es bei Mangan nicht; das Permanganat-Ion nimmt deshalb leicht Elektronen auf.` })
      },
      {
        id: 'g7', pts: 2, erst: 1,
        q: 'Heißes Kupferoxid wird mit Wasserstoff überleitet: CuO + H₂ → Cu + H₂O. Welches Element wird oxidiert, welches reduziert?',
        how: 'Zeige die Oxidationszahlen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Reaktionsgleichung mit Oxidationszahlen');
          const T = [['Cu', 70], ['O', 100], ['H₂', 170], ['Cu', 260], ['H₂', 326], ['O', 356]]; tx(s, 140, 110, '+', 'big'); tx(s, 215, 110, '→', 'big'); tx(s, 295, 110, '+', 'big');
          T.forEach(([e, x]) => tx(s, x, 110, e, 'big'));
          const Z0 = [['+II', 70], ['−II', 100], ['0', 170], ['0', 260], ['+I', 326], ['−II', 356]].map(([z, x]) => { const t = tx(s, x, 70, z, 'y sm'); t.setAttribute('opacity', 0); return t; });
          sbtn(ctx, 'Oxidationszahlen zeigen', b => { b.disabled = true; Z0.forEach(t => t.setAttribute('opacity', 1)); });
          return s;
        },
        ui: Task.classify({ cats: ['wird oxidiert', 'wird reduziert', 'bleibt gleich'],
          items: [{ t: 'Kupfer', a: 1, fb: 'Von +II auf 0: Die Zahl sinkt.' }, { t: 'Wasserstoff', a: 0, fb: 'Von 0 auf +I: Die Zahl steigt.' }, { t: 'Sauerstoff', a: 2 }],
          ok: 'Steigt die Oxidationszahl, liegt eine Oxidation vor, sinkt sie, eine Reduktion. Der Sauerstoff wechselt nur den Partner.' })
      }
    ]
  },
  {
    block: 4, title: 'Metalle reagieren', sub: 'C10 SG 5',
    steps: [
      {
        id: 'g3', pts: 2, erst: 3,
        q: 'Welche Metalle entwickeln mit Salzsäure Wasserstoff?',
        how: 'Tippe auf ein Reagenzglas.',
        scene: ctx => { const s = XBILD(ctx, 'Magnesium, Zink und Kupfer in Reagenzgläsern mit Salzsäure im Ständer', 130, 310), M = [['Magnesium', '#e6ebf5', 30], ['Zink', '#9aa6c4', 10], ['Kupfer', '#dc8f50', 0]], B = [];
          xg(s, XRGST(110, 3, 150) + XL(380, 176, 'Salzsäure', 432, 320));
          M.forEach(([n, c, r], i) => { const x = 110 + i * 150, g = sv('g', {}); g.append(sv('rect', { x: x - 50, y: 210, width: 100, height: 186, fill: 'transparent' })); xg(g, XRG(x, 220, 172, 44, 0.6, '#7fb0ff', 0.3) + `<rect x="${x - 10}" y="350" width="20" height="24" fill="${c}"/><text x="${x}" y="428" font-size="14" fill="#dfe6f5" text-anchor="middle">${n}</text>`); s.append(g); B.push({ x, r }); tap(g, () => ctx.cap([`${n}: heftige Gasentwicklung`, `${n}: einzelne Gasblasen`, `${n}: keine Gasblasen`][i]), n); });
          const bub = []; if (!REDUCED) ctx.add({ tick(dt) { B.forEach(o => { if (Math.random() < dt * o.r) { const b = sv('circle', { cx: o.x + (Math.random() - 0.5) * 18, cy: 350, r: 2.5, fill: 'none', stroke: '#eef2fb' }); s.append(b); bub.push(b); } }); for (let i = bub.length - 1; i >= 0; i--) { const y = +bub[i].getAttribute('cy') - 50 * dt; bub[i].setAttribute('cy', y); if (y < 300) { bub[i].remove(); bub.splice(i, 1); } } } }); return s; },
        ui: Task.classify({ cats: ['Wasserstoff', 'keine'],
          items: [{ t: 'Magnesium', a: 0 }, { t: 'Zink', a: 0 }, { t: 'Kupfer', a: 1 }, { t: 'Gold', a: 1 }],
          ok: 'Unedle Metalle geben Elektronen an die Oxonium-Ionen ab; daraus wird Wasserstoff. Edle Metalle tun das nicht.' })
      },
      {
        id: 'om1', pts: 2, erst: 2,
        q: 'Bei jeder Redoxreaktion gibt ein Teilchen Elektronen ab, ein anderes nimmt sie auf. Den Stoff, der seinen Partner oxidiert, nennt man <b>Oxidationsmittel</b>, den Stoff, der seinen Partner reduziert, <b>Reduktionsmittel</b>. Ordne zu.',
        how: 'Tippe auf Magnesium und auf Sauerstoff.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Magnesium gibt zwei Elektronen an ein Sauerstoff-Atom ab'), fertig = [0, 0];
          const t = tx(s, 210, 60, '2 Mg + O₂ → 2 MgO', 'big'); t.style.fontSize = '30px';
          const mg = sv('g', {}), o = sv('g', {}); s.append(mg, o);
          mg.append(sv('rect', { x: 20, y: 96, width: 180, height: 110, rx: 10, fill: '#0c0640', stroke: '#5058b0' })); atom(mg, 110, 124, 16, 'Mg');
          o.append(sv('rect', { x: 220, y: 96, width: 180, height: 110, rx: 10, fill: '#0c0640', stroke: '#5058b0' })); atom(o, 310, 124, 16, 'O');
          const E = [0, 1].map(i => { const e = sv('circle', { cx: 134, cy: 118 + i * 12, r: 5, fill: '#ffc52e', style: 'transition:transform 1.2s' }); s.append(e); return e; });
          const L = [[110, 'b'], [310, 'g']].map(([x, c]) => [tx(s, x, 162, '', 'sm'), tx(s, x, 180, '', 'sm'), tx(s, x, 199, '', c)]);
          let oz = false; const zeig = () => { if (!oz) { oz = true; OZUEBER(s, t, [['Mg', 0, '0', 'b'], ['O', 0, '0', 'g'], ['Mg', 1, '+II', 'b'], ['O', 1, '−II', 'g']]); } };
          tap(mg, () => { if (fertig[0]) return; fertig[0] = 1; zeig(); E.forEach(e => e.style.transform = 'translate(152px, 0)'); L[0][0].textContent = 'gibt Elektronen ab,'; L[0][1].textContent = 'wird selbst oxidiert'; ende(); }, 'Magnesium');
          tap(o, () => { if (fertig[1]) return; fertig[1] = 1; zeig(); L[1][0].textContent = 'nimmt Elektronen auf,'; L[1][1].textContent = 'wird selbst reduziert'; ende(); }, 'Sauerstoff');
          const ende = () => { if (fertig[0] && fertig[1]) ctx.cap('Wer hat wen oxidiert?'); };
          return s;
        },
        ui: Task.classify({ cats: ['Oxidationsmittel', 'Reduktionsmittel'],
          items: [{ t: 'Sauerstoff in 2 Mg + O₂ → 2 MgO', a: 0 }, { t: 'Magnesium in 2 Mg + O₂ → 2 MgO', a: 1 },
            { t: 'Chlor in 2 Na + Cl₂ → 2 NaCl', a: 0, fb: 'Cl sinkt von 0 auf −I: Chlor nimmt Elektronen auf und oxidiert das Natrium.' },
            { t: 'Wasserstoff in CuO + H₂ → Cu + H₂O', a: 1, fb: 'H steigt von 0 auf +I: Wasserstoff gibt Elektronen ab und reduziert das Kupferoxid.' }],
          ok: 'Das Oxidationsmittel nimmt Elektronen auf und wird selbst reduziert. Das Reduktionsmittel gibt Elektronen ab und wird selbst oxidiert. Merkhilfe: Sauerstoff ist das ursprüngliche Oxidationsmittel, daher der Name. Sauerstoff nimmt Elektronen auf. Also: Das Oxidationsmittel nimmt, das Reduktionsmittel gibt.' })
      },
      {
        id: 'g4', pts: 2, erst: 2, vor: { q: 'Kohlenstoffdioxid löscht eine Kerze. Löscht es auch brennendes Magnesium?', o: ['ja', 'nein'] },
        q: 'Welcher Stoff ist hier das Oxidationsmittel, wenn Magnesium in Kohlenstoffdioxid verbrennt?',
        how: 'Tauche brennendes Magnesium einmal in Argon, einmal in Kohlenstoffdioxid.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Standzylinder mit Argon und Kohlenstoffdioxid, in die brennendes Magnesiumband getaucht wird', 90, 350), d = xg(s, ''), P = PROT(ctx, 'Beobachtung'), A = [0, 0], r = RND(9), F = [...Array(26)].map((_, i) => [r() * 84, r() * 60, 2 + r() * 2, i % 2]);
          const zeig = () => { d.innerHTML = [[140, 'Argon'], [380, 'Kohlenstoffdioxid']].map(([x, n], i) => { const a = A[i], y = a ? 280 : 130, brennt = !a || (i && a === 1);
              return XZYL(x - 50, 176, 100, 210, 0.98, '#9ac8ff', 1, 0.1) + `<path d="M${x} ${y - 70}V${y - 16}" stroke="#8f9cc0" stroke-width="4"/>` + (a === 2 && i ? '' : `<path d="M${x} ${y - 16}v18" stroke="#d8dee8" stroke-width="6"/>`) + (brennt ? `<circle cx="${x}" cy="${y}" r="30" fill="#fff" opacity=".25"/><circle cx="${x}" cy="${y}" r="14" fill="#fff"/>` : '')
                + (i && a === 2 ? F.map(([u, v, q, k]) => `<circle cx="${x - 42 + u}" cy="${314 + v}" r="${q}" fill="${k ? '#16161a' : '#f4f4f4'}" stroke="${k ? '#777' : 'none'}"/>`).join('') : '') + `<text x="${x}" y="428" font-size="15" fill="#dfe6f5" text-anchor="middle">${n}</text>`; }).join(''); };
          zeig();
          ['In Argon tauchen', 'In Kohlenstoffdioxid tauchen'].forEach((t, i) => sbtn(ctx, t, () => { if (A[i] === 1) return; A[i] = 1; zeig(); ctx.later(() => { A[i] = 2; zeig(); P(i ? 'Kohlenstoffdioxid' : 'Argon', i ? 'brennt weiter; weißes MgO und schwarzer Kohlenstoff' : 'Flamme erlischt'); }, REDUCED ? 60 : 1400); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Kohlenstoffdioxid', ok: 1 }, { t: 'Magnesium', fb: 'Aus Mg wird Mg²⁺: Magnesium gibt Elektronen ab.' }, { t: 'Sauerstoff aus der Luft', fb: 'In beiden Zylindern fehlt Luft. In Argon erlischt die Flamme.' }],
          ok: `2 Mg + ${CF('CO2')} → 2 MgO + C. Mg steigt von 0 auf +II, C sinkt von +IV auf 0. Brennendes Magnesium darf man deshalb nie mit einem CO₂-Löscher löschen.` })
      },
      {
        id: 'g8', pts: 2, erst: { max: 1 },
        q: 'Magnesium löst sich in Salzsäure, dabei steigt Wasserstoff auf. Welche Gleichung passt zu den Zahlen?',
        how: 'Lass die Zeit laufen: Welche Teilchen werden weniger, welche mehr, welche bleiben gleich?',
        scene: ctx => {
          const s = XBILD(ctx, 'Reagenzglas mit Magnesium in Salzsäure, daneben ein Zähler für die Teilchen', 120, 320), d = xg(s, '');
          const set = v => { const n = v, H = 12 - 2 * n; let b = ''; for (let i = 0; i < (n && n < 5 ? 9 : 0); i++) b += `<circle cx="${92 + (i * 13) % 34}" cy="${352 - i * 15}" r="4" fill="none" stroke="#eef2fb"/>`;
            const R = [['Mg-Atome', 5 - n, '#c8ccd8'], ['Oxonium-Ionen H₃O⁺', H, '#ff8a80'], ['Chlorid-Ionen Cl⁻', 12, '#4fd494'], ['Magnesium-Ionen Mg²⁺', n, '#ffc52e'], ['Wasserstoff-Moleküle H₂', n, '#eef2fb']];
            d.innerHTML = XRGST(110, 1, 0) + XRG(110, 200, 190, 56, 0.72, '#eef6ff', 0.3) + (n < 5 ? `<rect x="102" y="${338 + 4 * n}" width="16" height="${38 - 6 * n}" rx="2" fill="#c8ccd8"/>` : '') + b
              + R.map(([t, k, c], i) => { const y = 150 + i * 52; let g = `<text x="200" y="${y}" font-size="14" fill="#dfe6f5">${t}: ${k}</text>`; for (let j = 0; j < k; j++) g += `<circle cx="${208 + j * 23}" cy="${y + 18}" r="8" fill="${c}" stroke="#0d1630"/>`; return g; }).join(''); };
          slider(ctx, { label: 'Zeit', min: 0, max: 5, step: 1, value: 0, fmt: v => v + ' min', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Mg + 2 H₃O⁺ → Mg²⁺ + H₂ + 2 H₂O', ok: 1 }, { t: 'Mg + H₃O⁺ → Mg⁺ + H₂O', fb: 'Für jedes Mg-Atom verschwinden zwei Oxonium-Ionen, und Wasserstoff entsteht.' }, { t: 'Mg + 2 Cl⁻ → MgCl₂', fb: 'Die Zahl der Chlorid-Ionen bleibt gleich.' }],
          ok: 'Mg wird oxidiert (0 → +II), die Oxonium-Ionen werden reduziert (H: +I → 0). Die Chlorid-Ionen sind nur Zuschauer.' })
      },
      {
        id: 'g9', pts: 2, erst: 3,
        q: 'Welche Metalle können Eisenoxid zu Eisen reduzieren?',
        how: 'Zünde die Gemische. Schließe dann mit der Leiter auf die übrigen Metalle.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Leiter der Metalle von unedel nach edel, darunter drei Tiegel mit Gemischen aus Eisenoxid und einem Metall'), P = PROT(ctx, 'mit Eisenoxid gezündet');
          s.append(sv('line', { x1: 24, x2: 396, y1: 44, y2: 44, stroke: '#8f9cc0', 'stroke-width': 3 })); tx(s, 24, 16, 'unedel', 'dim sm', 'start'); tx(s, 396, 16, 'edel', 'dim sm', 'end');
          ['Mg', 'Al', 'Zn', 'Fe', 'Cu', 'Ag'].forEach((e, i) => { const x = 50 + i * 64; s.append(sv('circle', { cx: x, cy: 44, r: 17, fill: e === 'Fe' ? '#8a4a2a' : '#1b1070', stroke: '#8f9cc0' })); tx(s, x, 49, e, 'sm'); });
          [['Aluminium', 1], ['Zink', 1], ['Kupfer', 0]].forEach(([n, ok], i) => { const x = 80 + i * 130, gl = sv('circle', { cx: x, cy: 124, r: 40, fill: '#ffb04a', opacity: 0, style: 'transition:opacity .4s' }), f = sv('path', { d: `M${x - 24} 124q24 -18 48 0z`, fill: '#a0452a', stroke: '#0d1630' }); let on = false;
            s.append(gl, sv('path', { d: `M${x - 32} 122L${x - 22} 178H${x + 22}L${x + 32} 122Z`, fill: '#cfc8b8', stroke: '#8a8270' }), f); tx(s, x, 200, 'Eisenoxid', 'sm'); tx(s, x, 216, 'und ' + n, 'sm');
            sbtn(ctx, n, () => { if (on) return; on = true; gl.setAttribute('opacity', ok ? 0.85 : 0.25); ctx.later(() => { gl.setAttribute('opacity', 0); on = false; if (ok) f.setAttribute('fill', '#9aa2b4'); P(n, ok ? 'Es entsteht Eisen' : 'keine Reaktion'); }, REDUCED ? 60 : 1000); }); });
          return s;
        },
        ui: Task.classify({ cats: ['kann Eisenoxid reduzieren', 'kann es nicht'],
          items: [{ t: 'Aluminium', a: 0 }, { t: 'Magnesium', a: 0, fb: 'Magnesium steht noch weiter links als Aluminium.' }, { t: 'Zink', a: 0 }, { t: 'Kupfer', a: 1 }, { t: 'Silber', a: 1, fb: 'Silber ist noch edler als Kupfer.' }],
          ok: 'Nur ein unedleres Metall kann einem Metall-Ion die Elektronen zurückgeben. Beim Thermitverfahren reduziert Aluminium Eisenoxid so heftig, dass das Eisen flüssig wird.' })
      }
    ]
  },
  {
    block: 4, title: 'Alkohole oxidieren', sub: 'C10 SG 5',
    steps: [
      /*@ein*/
      { id: 'h1e1', pts: 1, ein: 1, erst: 2,
        q: 'Bacchus war bei den Römern der Gott des Weines. Römische Soldaten tranken aber auch die Posca, mit Wasser verdünnten Essig. Wie wird aus Wein Essig?',
        how: 'Lass eine offene und eine verschlossene Amphore 30 Tage stehen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zwei Amphoren mit Wein, eine offen, eine verschlossen, daneben Balken für Alkohol und Essigsäure'), P = PROT(ctx, 'nach 30 Tagen');
          const A = [[84, 'offen', 0], [294, 'verschlossen', 1]].map(([x, n, zu]) => { s.append(sv('path', { d: `M${x - 13} 34h26v24q34 22 26 74q-6 44 -30 58h-18q-24 -14 -30 -58q-8 -52 26 -74z`, fill: '#b5683a', stroke: '#6a3414', 'stroke-width': 2 }), sv('path', { d: `M${x - 13} 48q-26 4 -24 40M${x + 13} 48q26 4 24 40`, fill: 'none', stroke: '#8f4d28', 'stroke-width': 6 }), sv('rect', { x: x - 17, y: 28, width: 34, height: 8, rx: 3, fill: '#c97a48' })); if (zu) s.append(sv('path', { d: `M${x - 11} 14h22l-3 16h-16z`, fill: '#c49a6c', stroke: '#7a5a3a' })); tx(s, x, 212, n, 'sm');
            const b = [['Alkohol', '#c0506a', 1], ['Säure', '#d8d060', 0]].map(([t, c, v], i) => { const bx = x + 50 + i * 34, r = sv('rect', { x: bx, y: v ? 80 : 180, width: 22, height: v ? 100 : 0, fill: c, style: REDUCED ? '' : 'transition:all 1.2s' }); s.append(sv('line', { x1: bx - 4, x2: bx + 26, y1: 180, y2: 180, stroke: '#8f9cc0' }), r); tx(s, bx + 11, 196, t, 'sm').setAttribute('style', 'font-size:10.5px'); return r; }); return { b, zu, n, on: false }; });
          A.forEach(o => sbtn(ctx, o.zu ? 'Verschlossene Amphore' : 'Offene Amphore', () => { o.on = !o.on; if (!o.zu) { o.b[0].setAttribute('y', o.on ? 170 : 80); o.b[0].setAttribute('height', o.on ? 10 : 100); o.b[1].setAttribute('y', o.on ? 90 : 180); o.b[1].setAttribute('height', o.on ? 90 : 0); } if (o.on) P(o.n, o.zu ? 'Wein wie vorher' : 'sauer: Alkohol weg, Essigsäure da'); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Alkohol reagiert mit Sauerstoff.', ok: 1 }, { t: 'Der Wein braucht dafür nur genug Zeit.', fb: 'Verschlossen passiert in derselben Zeit nichts.' }, { t: 'Der Ton gibt Säure ab.', fb: 'Beide Amphoren sind aus Ton, nur eine wird sauer.' }],
          ok: 'Essigsäurebakterien nutzen den Sauerstoff der Luft. Aus Ethanol wird über Ethanal Essigsäure. Darum verschließt man Weinflaschen.' })
      },
      /*@/ein*/
      {
        id: 'h1', pts: 2, erst: 1,
        q: 'Ein schwarzer Kupferoxid-Draht wird heiß in Ethanol getaucht. Was entsteht aus dem Ethanol?',
        how: 'Tauche den Draht ein.',
        scene: ctx => { const s = XBILD(ctx, 'Heißer, schwarzer Kupferoxid-Draht in der Tiegelzange über einem Reagenzglas mit Ethanol im Ständer', 90, 350);
          xg(s, XRGST(300, 1, 0) + XRG(300, 230, 160, 50, 0.5, '#eef2fb', 0.25) + XBRENNER(100, 'r') + XL(380, 330, 'Ethanol', 326, 350) + XL(20, 420, 'Gasbrenner', 88, 360, '', 1));
          const wire = sv('g', { style: 'transition:transform 1s' }); const wd = xg(wire, ''); s.append(wire);
          const lab = tx(s, 500, 140, 'Kupferoxid: schwarz', 'dim sm', 'end');
          const z = c => { wd.innerHTML = `<path d="M300 120V250q-12 4 0 8q12 4 0 8q-12 4 0 8q12 4 0 8" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M300 120L420 100M300 126L420 112" stroke="#9aa2b4" stroke-width="3"/>` + XL(270, 200, 'Kupferdraht', 296, 210) + XL(330, 104, 'Tiegelzange', 362, 112); };
          z('#1a1a1a');
          sbtn(ctx, 'Draht eintauchen', b => { b.disabled = true; wire.style.transform = 'translateY(70px)'; ctx.later(() => { z('#dc8f50'); lab.textContent = 'blankes Kupfer'; lab.setAttribute('class', 't y sm'); ctx.cap('Der Draht wird kupferfarben, es riecht stechend. Messung: Aus C₂H₆O ist C₂H₄O geworden.'); }, 600); }); return s; },
        ui: Task.mc({ opts: [{ t: 'Ethanal CH₃CHO, ein Aldehyd', ok: 1 }, { t: 'Ethan C₂H₆, ein Alkan', fb: 'Vergleiche mit der Messung: Das O-Atom ist noch da, zwei H-Atome fehlen.' }, { t: 'Ethansäure CH₃COOH', fb: 'Zähle die O-Atome: Gemessen wurde C₂H₄O.' }],
          ok: 'Das Kupferoxid ist das Oxidationsmittel: Es wird zu Kupfer reduziert, das Ethanol zu Ethanal oxidiert.' })
      },
      {
        id: 'al1', pts: 2, erst: { n: 3, oft: 1 },
        q: 'Schau auf das C-Atom, das die OH-Gruppe trägt. Hat es einen C-Nachbarn, heißt der Alkohol <b>primär</b>, bei zwei C-Nachbarn <b>sekundär</b>, bei drei <b>tertiär</b>. Ordne zu.',
        how: 'Wechsle zwischen den drei Alkoholen und zähle die Nachbarn.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Valenzstrichformel um das C-Atom mit der OH-Gruppe'), g = sv('g', {}); s.append(g);
          const T = [['Ethanol', ['CH₃', 'H', 'H'], 'primär: 1 C-Nachbar, 2 H-Atome'], ['Propan-2-ol', ['CH₃', 'H', 'CH₃'], 'sekundär: 2 C-Nachbarn, 1 H-Atom'], ['2-Methylpropan-2-ol', ['CH₃', 'CH₃', 'CH₃'], 'tertiär: 3 C-Nachbarn, kein H-Atom']];
          const P = [[130, 110, 166, 110], [210, 46, 210, 92], [210, 174, 210, 128]];
          const name = tx(s, 210, 20, '', 'sm'), info = tx(s, 210, 210, '', 'y sm');
          const zeig = k => { g.replaceChildren(); const [n, N, h] = T[k]; name.textContent = n; info.textContent = h;
            N.forEach((t, i) => { const [x, y, x2, y2] = P[i], c = t === 'H' ? '' : 'b'; g.append(i ? sv('line', { x1: x2, y1: y2, x2: x, y2: i === 1 ? y + 12 : y - 18, stroke: '#d4dcf0', 'stroke-width': 2.5 }) : sv('line', { x1: 152, y1: 110, x2: 196, y2: 110, stroke: '#d4dcf0', 'stroke-width': 2.5 })); tx(g, x, y + 7, t, c); });
            tx(g, 210, 118, 'C', 'big'); g.append(sv('line', { x1: 226, y1: 110, x2: 268, y2: 110, stroke: '#ffc52e', 'stroke-width': 2.5 })); grp(g, 226, 110, 268, 110, 'OH', 'y big'); };
          let k = 0; zeig(0); sbtn(ctx, 'nächster Alkohol', () => { k = (k + 1) % 3; zeig(k); });
          return s;
        },
        ui: Task.classify({ cats: ['primär', 'sekundär', 'tertiär'],
          items: [{ t: 'CH₃–CH₂–OH', a: 0 }, { t: 'CH₃–CH(OH)–CH₃', a: 1, fb: 'Das C-Atom mit der OH-Gruppe hat links und rechts je einen C-Nachbarn.' }, { t: '(CH₃)₃C–OH', a: 2 }, { t: 'CH₃–CH₂–CH₂–OH', a: 0, fb: 'Die OH-Gruppe sitzt am Kettenende: nur ein C-Nachbar.' }],
          ok: 'Je mehr C-Nachbarn, desto weniger H-Atome bleiben am C-Atom mit der OH-Gruppe: primär zwei, sekundär eins, tertiär keins.' })
      },
      {
        id: 'al2', pts: 2, erst: { n: 5, oft: 1 },
        q: 'Bei der Oxidation gibt der Alkohol zwei H-Atome ab: eines aus der OH-Gruppe und eines vom C-Atom, das die OH-Gruppe trägt. Dafür bilden C und O eine Doppelbindung. Warum lässt sich ein tertiärer Alkohol so nicht oxidieren?',
        how: 'Oxidiere alle drei Alkohole.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Oxidation am C-Atom mit der OH-Gruppe bei primärem, sekundärem und tertiärem Alkohol'), g = sv('g', {}); s.append(g);
          const T = [['Ethanol', ['CH₃', 'H', 'H'], 'Aldehyd: C=O am Kettenende', '−I', '+I'], ['Propan-2-ol', ['CH₃', 'H', 'CH₃'], 'Keton: C=O mitten in der Kette', '0', '+II'], ['2-Methylpropan-2-ol', ['CH₃', 'CH₃', 'CH₃'], 'keine Reaktion', '+I', '+I']];
          const P = [[130, 110, 166, 110], [210, 46, 210, 92], [210, 174, 210, 128]];
          const name = tx(s, 210, 20, '', 'sm'), info = tx(s, 210, 212, '', 'sm'), ozl = tx(s, 210, 232, '', 'dim sm'); let k = 0, ox = false;
          const zeig = () => { g.replaceChildren(); const [n, N, h, z1, z2] = T[k]; name.textContent = n; info.textContent = ox ? h : ''; info.setAttribute('class', 't sm ' + (k === 2 ? 'r' : 'g'));
            ozl.textContent = ox ? (k === 2 ? `Oxidationszahl des C-Atoms bleibt ${z1}` : `Oxidationszahl des C-Atoms: ${z1} → ${z2}`) : `Oxidationszahl des C-Atoms: ${z1}`;
            const weg = ox && k < 2 ? 1 : -1;
            N.forEach((t, i) => { if (i === weg) return; const [x, y, x2, y2] = P[i]; g.append(i ? sv('line', { x1: x2, y1: y2, x2: x, y2: i === 1 ? y + 12 : y - 18, stroke: '#d4dcf0', 'stroke-width': 2.5 }) : sv('line', { x1: 152, y1: 110, x2: 196, y2: 110, stroke: '#d4dcf0', 'stroke-width': 2.5 })); tx(g, x, y + 7, t, t === 'H' ? '' : 'b'); });
            tx(g, 210, 118, 'C', 'big');
            if (ox && k < 2) { g.append(sv('line', { x1: 226, y1: 105, x2: 268, y2: 105, stroke: '#ffc52e', 'stroke-width': 2.5 }), sv('line', { x1: 226, y1: 115, x2: 268, y2: 115, stroke: '#ffc52e', 'stroke-width': 2.5 })); tx(g, 284, 118, 'O', 'y big');
              tx(g, 360, 60, '2 H', 'g'); tx(g, 360, 80, 'gehen an das', 'dim sm'); tx(g, 360, 96, 'Oxidationsmittel', 'dim sm'); }
            else { g.append(sv('line', { x1: 226, y1: 110, x2: 268, y2: 110, stroke: '#ffc52e', 'stroke-width': 2.5 })); grp(g, 226, 110, 268, 110, 'OH', 'y big'); } };
          zeig();
          sbtn(ctx, 'oxidieren', () => { ox = true; zeig(); if (k === 2) ctx.cap('Vergleiche die drei C-Atome in der Mitte.'); });
          sbtn(ctx, 'nächster Alkohol', () => { k = (k + 1) % 3; ox = false; zeig(); ctx.cap(''); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das C-Atom mit der OH-Gruppe trägt kein H-Atom.', ok: 1 }, { t: 'Er hat keine OH-Gruppe, die ein H-Atom abgeben kann.', fb: 'Die OH-Gruppe ist da. Schau auf das C-Atom, das sie trägt.' }, { t: 'Sein Molekül ist zu groß.', fb: 'Auf die Größe kommt es nicht an. Zähle die H-Atome am C-Atom mit der OH-Gruppe.' }],
          ok: 'Primär: Es bleibt ein H am C-Atom, die C=O-Gruppe sitzt am Kettenende: Aldehyd. Sekundär: C=O mitten in der Kette: Keton. Tertiär: Ohne H am C-Atom entsteht keine Doppelbindung; der Alkohol wird so nicht oxidiert.' })
      },
      {
        id: 'h2', pts: 2, erst: 3,
        q: 'Was entsteht bei der Oxidation?',
        how: 'Tippe auf einen Alkohol.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Primärer, sekundärer und tertiärer Alkohol als Skelettformel'), add = (x, c, n) => { const g = sv('g', {}), r = sv('circle', { cx: x, cy: c, r: 12, fill: 'none', stroke: '#7fb0ff', 'stroke-width': 2, opacity: 0 }); g.append(sv('rect', { x: x - 64, y: 30, width: 128, height: 130, fill: 'transparent' }), r); s.append(g); tap(g, () => { r.setAttribute('opacity', 1); ctx.cap(`Am C-Atom mit der OH-Gruppe ${n === 1 ? 'sitzt 1 H-Atom' : n ? 'sitzen ' + n + ' H-Atome' : 'sitzt kein H-Atom'}.`); }, 'Alkohol'); };
          skel(s, [[40, 90], [70, 70], [100, 90]]); s.append(sv('line', { x1: 100, y1: 90, x2: 128, y2: 74, stroke: '#ffc52e', 'stroke-width': 3 })); grp(s, 100, 90, 128, 74, 'OH', 'y sm'); tx(s, 80, 150, 'A primär', '');
          skel(s, [[180, 100], [210, 80], [240, 100]]); s.append(sv('line', { x1: 210, y1: 80, x2: 210, y2: 50, stroke: '#ffc52e', 'stroke-width': 3 })); grp(s, 210, 80, 210, 50, 'OH', 'y sm'); tx(s, 210, 150, 'B sekundär', '');
          skel(s, [[310, 100], [340, 80], [370, 100]]); skel(s, [[340, 80], [340, 116]]); s.append(sv('line', { x1: 340, y1: 80, x2: 340, y2: 50, stroke: '#ffc52e', 'stroke-width': 3 })); grp(s, 340, 80, 340, 50, 'OH', 'y sm'); tx(s, 340, 150, 'C tertiär', '');
          add(100, 90, 2); add(210, 80, 1); add(340, 80, 0); return s; },
        ui: Task.match({ pairs: [['A primärer Alkohol', 'Aldehyd'], ['B sekundärer Alkohol', 'Keton'], ['C tertiärer Alkohol', 'keine Oxidation']],
          ok: 'Primär: Zwei H-Atome am C-Atom mit der OH-Gruppe, eines geht ab, es bleibt eines: Aldehyd. Sekundär: Das einzige H geht ab, C=O sitzt mitten in der Kette: Keton. Tertiär: Kein H-Atom am C-Atom, also keine Doppelbindung und keine Oxidation.' })
      },
      {
        id: 'h4', pts: 2, erst: 3,
        q: 'Ordne die Stoffe in der Reihenfolge, in der sie bei der Oxidation von Ethanol entstehen.',
        how: 'Tippe auf ein Molekül: Wie ist das C-Atom gebunden?',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Drei Moleküle: Ethanol, Ethanal, Ethansäure');
          [['CH3–CH2–OH', 'zwei H und ein O am rechten C-Atom'], ['CH3–CHO', 'ein H und ein doppelt gebundenes O'], ['CH3–COOH', 'ein doppelt gebundenes O und eine OH-Gruppe']].forEach(([f, h], i) => { const x = 74 + i * 136, g = sv('g', {}); g.append(sv('rect', { x: x - 64, y: 40, width: 128, height: 60, rx: 10, fill: '#1b1070', stroke: '#5058b0' })); ftx(g, x, 76, f, 'sm'); s.append(g); tap(g, () => ctx.cap(h), f); });
          return s;
        },
        ui: Task.slots({ sym: false, html: '[[0]] → [[1]] → [[2]]',
          chips: [C('ol', 'Ethanol'), C('al', 'Ethanal'), C('s', 'Ethansäure')], want: ['ol', 'al', 's'],
          ok: 'Bei jedem Schritt steigt die Oxidationszahl des C-Atoms: von −I über +I auf +III. Ethansäure ist die Essigsäure.' })
      },
      {
        id: 'h7', pts: 2, erst: 2,
        q: 'Welche Oxidationszahl hat das C-Atom mit der funktionellen Gruppe?',
        how: 'Tippe auf eine Regel und zähle dann die Bindungen zu O und zu H.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Regel für Oxidationszahlen in organischen Molekülen');
          [[50, 'Jede Bindung zu O: +I', 'r', 'O ist elektronegativer als C: Das Elektronenpaar wird dem O zugeteilt, dem C fehlt ein Elektron, also +I.'], [80, 'Jede Bindung zu H: −I', 'b', 'C ist elektronegativer als H: Das Elektronenpaar wird dem C zugeteilt, es hat ein Elektron mehr, also −I.'], [110, 'Bindung zu C: 0', 'dim', 'Zwei gleiche Atome: Jedes bekommt ein Elektron des Paars, also 0.']].forEach(([y, t, c, h]) => { const g = sv('g', {}); g.append(sv('rect', { x: 80, y: y - 20, width: 260, height: 28, rx: 8, fill: 'transparent' })); tx(g, 210, y, t, c); s.append(g); tap(g, () => ctx.cap(h), t); });
          return s;
        },
        ui: Task.match({ pairs: [['Ethanol: –CH₂OH', '−I'], ['Ethanal: –CHO', '+I'], ['Ethansäure: –COOH', '+III']],
          ok: '–CH₂OH: zwei H, ein O: −2 + 1 = −1. –CHO: ein H, zwei Bindungen zu O: −1 + 2 = +1. –COOH: drei Bindungen zu O: +3.' })
      },
      {
        id: 'h5', pts: 2, erst: 1,
        q: 'Im Märchen fragt die Königin: „Spieglein, Spieglein an der Wand …“. Einen Spiegel kann man auch chemisch herstellen: Eine Aldehyd-Lösung wird mit Silbernitrat und Ammoniak erwärmt. Was wird dabei reduziert?',
        how: 'Erwärme das Reagenzglas im Wasserbad.',
        scene: ctx => {
          const s = XBILD(ctx, 'Reagenzglas im Wasserbad auf der Heizplatte, daneben ein Spiegelrahmen', 90, 350);
          const d = xg(s, ''); let an = false;
          const z = () => { d.innerHTML = XHEIZ(40, 340, 220, an) + XBECHER(50, 228, 200, 112, 0.6, '#7fb0ff', 0.4) + XRG(130, 170, 160, 40, 0.5, '#eef6ff', 0.35) + (an ? `<path d="M112 178V310a18 18 0 0 0 36 0V178" fill="#d8dce8" opacity=".9"/>` : '') + XTHERMO(210, 170, 326, 0, 100, an ? 60 : 20)
              + `<rect x="330" y="150" width="140" height="190" fill="#1b1070" stroke="#c8a060" stroke-width="8"/><rect x="344" y="164" width="112" height="162" fill="${an ? '#d8dce8' : '#5058b0'}"/>`
              + XL(30, 150, 'Reagenzglas', 116, 190, 'Ethanal, Silbernitrat, Ammoniak', 1) + XL(260, 420, 'Wasserbad auf der Heizplatte', 200, 380, '', 1); };
          z();
          sbtn(ctx, 'Erwärmen', b => { b.disabled = true; an = true; z(); ctx.cap('Die Glaswand überzieht sich mit glänzendem Silber.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'die Silber-Ionen Ag⁺', ok: 1 }, { t: 'der Aldehyd in der Lösung', fb: 'Der Aldehyd wird oxidiert, zur Carbonsäure.' }, { t: 'das Glas', fb: 'Das Glas ist nur die Unterlage.' }],
          ok: 'Ag⁺ + e⁻ → Ag. Die Silberspiegelprobe zeigt Aldehyde an. Früher stellte man so auch echte Spiegel her.' })
      },
      {
        id: 'h6', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Methanol ist giftig, weil der Körper es oxidiert. Was entsteht dabei?',
        how: 'Lass das Methanol schrittweise oxidieren.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Oxidationskette von Methanol');
          const F = ['CH₃OH', 'HCHO', 'HCOOH'].map((f, i) => { const t = tx(s, 70 + i * 140, 80, f, 'y'); t.setAttribute('opacity', i ? 0 : 1); return t; }); [0, 1].forEach(i => arrowR(s, 112 + i * 140, 168 + i * 140, 74, '#8f9cc0'));
          let n = 0; sbtn(ctx, 'Oxidieren', () => { n = Math.min(2, n + 1); F[n].setAttribute('opacity', 1); ctx.cap(['', 'Methanal (Formaldehyd)', 'Methansäure (Ameisensäure)'][n]); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Methanal und Methansäure', ok: 1 }, { t: 'Ethanol, also Trinkalkohol', fb: 'Aus einem C-Atom werden nicht zwei.' }, { t: 'nur Wasser', fb: 'Folge der Oxidationskette.' }],
          ok: 'Schon wenige Milliliter Methanol können blind machen. Darum ist gepanschter Alkohol so gefährlich.' })
      },
      {
        id: 'h3', pts: 2, erst: 1,
        q: 'Drei Nachweise für Aldehyde. Was zeigt eine positive Probe?',
        how: 'Gib Ethanal zu.',
        scene: ctx => { const s = XBILD(ctx, 'Fehling-Probe, Silberspiegelprobe und Schiff-Probe in Reagenzgläsern im Ständer', 130, 310), T = [];
          xg(s, XRGST(110, 3, 150));
          [['Fehling', '#3a8fd8', '#b8461e'], ['Silberspiegel', '#eef2fb', '#c8d0e0'], ['Schiff', '#f3e8f3', '#a44bc4']].forEach(([n, a, b], i) => { const x = 110 + i * 150, l = sv('path', { d: `M${x - 21} 300V370a21 21 0 0 0 42 0V300Z`, fill: a, opacity: 0.5, style: 'transition:fill 1.6s, opacity 1.6s' }); s.append(l); xg(s, XRG(x, 220, 172, 46, 0, 'none') + `<text x="${x}" y="428" font-size="14" fill="#dfe6f5" text-anchor="middle">${n}</text>`); T.push([l, b]); });
          sbtn(ctx, 'Ethanal zugeben', bt => { bt.disabled = true; T.forEach(([l, c], i) => { l.setAttribute('fill', c); l.setAttribute('opacity', i === 1 ? 1 : 0.9); }); }); return s; },
        ui: Task.match({ pairs: [['Fehling-Probe', 'ziegelroter Niederschlag'], ['Silberspiegelprobe', 'Silberbelag an der Glaswand'], ['Schiff-Probe', 'violette Färbung']],
          ok: 'Bei Fehling- und Silberspiegelprobe werden Aldehyde oxidiert und reduzieren das Reagenz, Ketone nicht. Die Schiff-Probe ist eine Farbreaktion, keine Redoxreaktion.' })
      }
    ]
  },
  {
    block: 4, title: 'Energie aus Redoxreaktionen', sub: 'C10 SG 5',
    steps: [
      /*@ein*/
      { id: 'zi1e1', pts: 1, ein: 1, erst: 2,
        q: 'Ein Taschenwärmer enthält Eisenpulver, etwas Salz und Wasser. Beim Öffnen wird er warm. Woher kommt die Wärme?',
        how: 'Öffne ihn einmal in Luft, einmal in Stickstoff.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Glasglocken mit Luft und Stickstoff, darin je ein Taschenwärmer mit Thermometer', 100, 340), d = xg(s, ''), P = PROT(ctx, 'nach 10 Minuten'), A = [0, 0];
          const zeig = () => { d.innerHTML = [[136, 'Luft'], [384, 'Stickstoff']].map(([x, n], i) => { const w = !i && A[i] === 2; return `<path d="M${x - 92} 390V210q0 -80 92 -80t92 80V390Z" fill="${i ? '#c9b8f0' : '#9ac8ff'}" fill-opacity=".1" stroke="#d6e6ff" stroke-opacity=".7" stroke-width="2"/><circle cx="${x}" cy="124" r="8" fill="none" stroke="#d6e6ff" stroke-opacity=".7" stroke-width="2"/>` + (w ? `<ellipse cx="${x - 18}" cy="352" rx="64" ry="42" fill="#ff7a3a" opacity=".25"/>` : '')
              + `<rect x="${x - 68}" y="326" width="100" height="60" rx="10" fill="${w ? '#8a5a40' : '#5a6078'}" stroke="#c8ccd6"/>` + (A[i] ? `<path d="M${x - 64} 336l8 -6l8 6l8 -6l8 6l8 -6l8 6l8 -6l8 6l8 -6l8 6l8 -6l6 5" fill="none" stroke="#eef2fb" stroke-width="2"/>` : '') + `<text x="${x - 18}" y="362" font-size="13" fill="#eef2fb" text-anchor="middle">Eisenpulver</text>` + XTHERMO(x + 58, 200, 386, 0, 60, w ? 50 : 20) + `<text x="${x}" y="428" font-size="15" fill="#dfe6f5" text-anchor="middle">${n}: ${w ? 50 : 20} °C</text>`; }).join(''); };
          zeig();
          ['In Luft öffnen', 'In Stickstoff öffnen'].forEach((t, i) => sbtn(ctx, t, () => { if (A[i] === 1) return; A[i] = 1; zeig(); ctx.later(() => { A[i] = 2; zeig(); P(i ? 'Stickstoff' : 'Luft', i ? 'bleibt bei 20 °C, Eisen grau' : '50 °C, Eisen rostbraun'); }, REDUCED ? 60 : 1200); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Eisen reagiert mit Sauerstoff.', ok: 1 }, { t: 'Vom Öffnen selbst.', fb: 'Geöffnet wurden beide. Nur einer wurde warm.' }, { t: 'Das Salz löst sich im Wasser auf.', fb: 'Salz und Wasser sind in beiden enthalten.' }],
          ok: 'Es ist das Rosten, nur stark beschleunigt durch feines Pulver und Salz. Die Energie einer Redoxreaktion lässt sich als Wärme oder, in Batterien und Brennstoffzellen, als Strom nutzen.' })
      },
      /*@/ein*/
      {
        id: 'en1', pts: 2, erst: { n: 2, oft: 1 },
        q: 'Wasserstoff und Sauerstoff reagieren gemischt mit einem Knall zu Wasser. In der Brennstoffzelle trennt eine Membran die beiden Gase. Warum fließt dann Strom durch den Draht?',
        how: 'Verbinde die beiden Elektroden.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Brennstoffzelle: links Wasserstoff, rechts Sauerstoff, dazwischen eine Membran, oben ein Draht mit Lämpchen');
          s.append(sv('rect', { x: 60, y: 90, width: 130, height: 110, rx: 8, fill: '#1b1070', stroke: '#7fb0ff' }), sv('rect', { x: 230, y: 90, width: 130, height: 110, rx: 8, fill: '#1b1070', stroke: '#ff8a80' }), sv('rect', { x: 196, y: 90, width: 28, height: 110, fill: '#5058b0' }));
          tx(s, 125, 150, 'H₂', 'big'); tx(s, 295, 150, 'O₂', 'big'); tx(s, 210, 214, 'Membran', 'dim sm'); tx(s, 125, 196, 'Minuspol', 'dim sm'); tx(s, 295, 196, 'Pluspol', 'dim sm');
          const w = 'M125 90V40H295V90', draht = sv('path', { d: w, fill: 'none', stroke: '#8f9cc0', 'stroke-width': 3, 'stroke-dasharray': '8 6' }); s.append(draht);
          const lamp = sv('circle', { cx: 210, cy: 40, r: 13, fill: '#5058b0', stroke: '#d4dcf0', 'stroke-width': 2 }); s.append(lamp); const E = sv('g', {}); s.append(E);
          const W = sv('g', { opacity: 0, style: 'transition:opacity 2s' }); [[252, 112], [272, 106], [338, 114]].forEach(([x, y]) => W.append(sv('circle', { cx: x, cy: y, r: 5, fill: '#7fb0ff' }))); s.append(W);
          let zu = false; if (!REDUCED) ctx.add({ t: 0, tick(dt) { if (!zu) { E.innerHTML = ''; return; } this.t += dt; E.innerHTML = ''; for (let i = 0; i < 6; i++) { const p = ((this.t * 0.4 + i / 6) % 1), L = 50 + 170 + 50, d = p * L, [x, y] = d < 50 ? [125, 90 - d] : d < 220 ? [125 + (d - 50), 40] : [295, 40 + (d - 220)]; E.append(sv('circle', { cx: x, cy: y, r: 4, fill: '#7fb0ff' })); } } });
          sbtn(ctx, 'Draht schließen', b => { zu = !zu; draht.setAttribute('stroke-dasharray', zu ? '' : '8 6'); draht.setAttribute('stroke', zu ? '#d4dcf0' : '#8f9cc0'); lamp.setAttribute('fill', zu ? '#ffe68a' : '#5058b0'); W.setAttribute('opacity', zu ? 1 : 0); b.textContent = zu ? 'Draht öffnen' : 'Draht schließen';
            ctx.cap(zu ? 'Die Lampe leuchtet, rechts entsteht Wasser.' : 'Draht offen: Die Lampe ist dunkel, es entsteht kein Wasser.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Elektronen können nur durch den Draht wandern.', ok: 1 }, { t: 'Die Membran erzeugt den Strom.', fb: 'Die Membran trennt die Gase und lässt nur H⁺-Ionen durch. Woher kommen die Elektronen?' }, { t: 'Der Wasserstoff ist von Anfang an elektrisch geladen.', fb: 'H₂-Moleküle sind ungeladen. Erst bei der Reaktion geben sie Elektronen ab.' }],
          ok: 'Gleiche Reaktion wie beim Knallgas, aber gezähmt: Der Wasserstoff wird am Minuspol oxidiert, der Sauerstoff am Pluspol reduziert.' })
      },
      {
        id: 'zi1', pts: 2, erst: 1,
        q: 'Was entsteht in der Wasserstoff-Brennstoffzelle?',
        how: 'Leite die Gase ein.',
        scene: ctx => { const s = board(ctx, 420, 236, 'Brennstoffzelle: Wasserstoff links, Sauerstoff rechts, Membran in der Mitte, Lampe im äußeren Stromkreis'); const bulb = fuelCell(s, false); let an = false; sbtn(ctx, 'Gase einleiten', b => { an = !an; bulb.setAttribute('fill', an ? '#ffc52e' : '#2c2080'); b.textContent = an ? 'Gaszufuhr stoppen' : 'Gase einleiten'; ctx.cap(an ? 'Die Lampe leuchtet, unten tropft Wasser ab.' : 'Ohne Gase leuchtet nichts.'); }); return s; },
        ui: Task.mc({ opts: [{ t: 'Wasser und elektrische Energie', ok: 1 }, { t: 'Wasserstoff und Sauerstoff', fb: 'Das sind die Ausgangsstoffe.' }, { t: 'Kohlenstoffdioxid', fb: 'Es ist kein Kohlenstoff beteiligt.' }],
          ok: 'Wie bei der Knallgasreaktion entsteht Wasser. Weil Oxidation und Reduktion räumlich getrennt sind, fließen die Elektronen durch den Draht.' })
      },
      {
        id: 'zi2', pts: 2, erst: 1,
        q: 'Oxidation oder Reduktion?',
        how: 'Lass den Strom fließen.',
        scene: ctx => { const s = board(ctx, 420, 236, 'Brennstoffzelle mit Teilgleichungen'); const bulb = fuelCell(s, false), dr = bulb.previousElementSibling; dr.setAttribute('stroke-dasharray', '8 6'); const W = sv('path', { d: 'M101 80V30H319V80', fill: 'none', stroke: 'none' }); s.append(W); const E = [0, 1, 2, 3, 4, 5].map(() => { const c = sv('circle', { r: 4, fill: '#7fb0ff', stroke: '#0d1630', opacity: 0 }); s.append(c); return c; });
          let run = false, t = 0; ctx.add({ tick(dt) { if (!run) return; t += dt; const L = W.getTotalLength(); E.forEach((c, i) => { const q = W.getPointAtLength(((t * 70 + i * L / 6) % L)); c.setAttribute('cx', q.x); c.setAttribute('cy', q.y); c.setAttribute('opacity', 1); }); } });
          sbtn(ctx, 'Strom fließen lassen', b => { run = !run; bulb.setAttribute('fill', run ? '#ffc52e' : '#2c2080'); dr.setAttribute('stroke-dasharray', run ? '' : '8 6'); b.textContent = run ? 'Stromkreis öffnen' : 'Strom fließen lassen'; if (!run) { E.forEach(c => c.setAttribute('opacity', 0)); ctx.cap(''); return; } if (REDUCED) { const L = W.getTotalLength(); E.forEach((c, i) => { const q = W.getPointAtLength(i * L / 6); c.setAttribute('cx', q.x); c.setAttribute('cy', q.y); c.setAttribute('opacity', 1); }); } ctx.cap('Die Elektronen fließen vom Wasserstoff durch den Draht zum Sauerstoff.'); }); return s; },
        ui: Task.classify({ cats: ['Oxidation', 'Reduktion'],
          items: [{ t: 'H₂ → 2 H⁺ + 2 e⁻', a: 0 }, { t: 'O₂ + 4 e⁻ + 4 H⁺ → 2 H₂O', a: 1 }, { t: 'Zn → Zn²⁺ + 2 e⁻', a: 0 }, { t: 'Cu²⁺ + 2 e⁻ → Cu', a: 1 }],
          ok: 'Die Oxidation findet am Minuspol statt, die Reduktion am Pluspol.' })
      },
      {
        id: 'zi3', pts: 2, erst: 2,
        q: 'Zuckerlösung wird luftdicht verschlossen, das entstehende Gas perlt durch Kalkwasser. Was geschieht bei der Gärung?',
        how: 'Vergleiche den Ansatz ohne Hefe mit dem Ansatz mit Hefe.',
        scene: ctx => {
          const s = XBILD(ctx, 'Erlenmeyerkolben mit Zuckerlösung, ein Rohr führt in ein Reagenzglas mit Kalkwasser', 130, 310), d = xg(s, ''), P = PROT(ctx, 'nach drei Tagen'); let v = -1, k = 0;
          const zeig = () => { const h = v === 1, f = h && k === 2; let b = ''; if (h && k) for (let i = 0; i < 9; i++) b += `<circle cx="${110 + (i * 29) % 84}" cy="${378 - (i * 17) % 70}" r="3" fill="none" stroke="#fff" stroke-opacity=".7"/>`;
            d.innerHTML = XERLEN(152, 210, 184, 160, 0.62, h ? '#e8d8a8' : '#f4eed8', h ? 0.6 : 0.3) + b + `<rect x="141" y="200" width="22" height="16" rx="2" fill="#7a4a2a"/><path d="M152 202V170H370V360" fill="none" stroke="#d6e6ff" stroke-opacity=".85" stroke-width="5"/>` + XRGST(370, 1, 0) + XRG(370, 230, 160, 46, 0.6, f ? '#f4f4f4' : '#eaf2ff', f ? 0.88 : 0.35) + (h && k === 1 ? [0, 1, 2].map(i => `<circle cx="${377 + (i % 2) * 6}" cy="${344 - i * 18}" r="4" fill="none" stroke="#eef2fb"/>`).join('') : '')
              + XL(250, 300, 'Zuckerlösung', 214, 330, v === 1 ? 'mit Hefe' : v === 0 ? 'ohne Hefe' : '') + XL(420, 290, 'Kalkwasser', 392, 306); };
          zeig();
          ['Ohne Hefe', 'Mit Hefe'].forEach((t, i) => sbtn(ctx, t, () => { if (k === 1) return; v = i; k = 1; zeig(); ctx.later(() => { k = 2; zeig(); P(t, i ? 'Zucker weg, Alkohol da, Kalkwasser trüb' : 'Zucker noch da, Kalkwasser klar'); }, REDUCED ? 60 : 1500); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Hefe baut Zucker ohne Sauerstoff zu Ethanol und CO₂ ab.', ok: 1 }, { t: 'Zucker zerfällt mit der Zeit von selbst.', fb: 'Ohne Hefe war der Zucker nach drei Tagen noch da.' }, { t: 'Hefe braucht dafür Luft und erzeugt Sauerstoff.', fb: 'Der Kolben war verschlossen. Welches Gas trübt Kalkwasser?' }],
          ok: 'Ethanol ist ein Zellgift. Schon kleine Mengen verlangsamen die Reaktion und verändern das Verhalten; deshalb gilt am Steuer eine strenge Grenze.' })
      },
      {
        id: 'zi7', pts: 2, erst: 1,
        q: 'Bei der Gärung gilt: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. Wie viel Gramm Ethanol entstehen höchstens aus 180 g Glucose? M(Glucose) = 180 g/mol, M(Ethanol) = 46 g/mol.',
        how: 'Lass die Hefe arbeiten.',
        scene: ctx => {
          const s = XBILD(ctx, 'Gärkolben mit Traubenzuckerlösung und Hefe, Gärröhrchen mit Wasser, aus dem Gasblasen steigen', 70, 370);
          xg(s, XERLEN(150, 220, 174, 160, 0.7, '#f0e0a0') + `<rect x="136" y="214" width="28" height="18" rx="3" fill="#6a3a2e"/><path d="M150 214V150H230V176" fill="none" stroke="#d6e6ff" stroke-opacity=".85" stroke-width="5"/><rect x="216" y="176" width="28" height="52" rx="10" fill="#7fb0ff" opacity=".4" stroke="#d6e6ff"/>`
            + XL(40, 130, 'Gärröhrchen', 222, 190, 'mit Wasser', 1) + XL(250, 330, 'Gärkolben', 226, 340, 'Glucoselösung mit Hefe'));
          const B = []; let on = false; ctx.add({ tick(dt) { if (on && Math.random() < dt * 4) { const b = sv('circle', { cx: 230, cy: 222, r: 3, fill: 'none', stroke: '#eef2fb' }); s.append(b); B.push(b); } B.forEach(b => b.setAttribute('cy', +b.getAttribute('cy') - dt * 20)); while (B.length && +B[0].getAttribute('cy') < 182) B.shift().remove(); } });
          qbox(ctx, s, 320, 170, 170, 'Ethanol aus 180 g', 'm = ?', 'm = 92 g');
          sbtn(ctx, 'Hefe zugeben', b => { b.disabled = true; on = true; ctx.cap('Es blubbert: CO₂ entweicht.'); });
          return s;
        },
        ui: Task.num({ sym: '<i>m</i>', post: 'g', v: 92, tol: 0.5, nopm: true, diag: v => v === 46 ? 'Aus 1 mol Glucose entstehen 2 mol Ethanol.' : v === 180 ? 'Ein Teil der Masse entweicht als CO₂.' : null,
          ok: `${Z('1 mol Glucose → 2 mol Ethanol = 2 · 46 g = 92 g')}. Die übrigen 88 g entweichen als Kohlenstoffdioxid.` })
      },
      {
        id: 'zi4', pts: 2, erst: 2,
        q: 'Wasserstoff kann man im Motor verbrennen oder in einer Brennstoffzelle umsetzen. Warum ist die Brennstoffzelle effizienter?',
        how: 'Tippe auf Motor und Brennstoffzelle: Wohin geht die Energie?',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Zwei Balken: Energieanteile beim Verbrennungsmotor und bei der Brennstoffzelle');
          [['Motor', 35, 65, 40, 'Motor: Erst entsteht Wärme, nur ein Drittel davon wird Bewegung.'], ['Brennstoffzelle', 60, 40, 130, 'Brennstoffzelle: Die Elektronen fließen direkt durch den Draht, ohne Umweg über Wärme.']].forEach(([n, a, w, y, h]) => { const g = sv('g', {}); g.append(sv('rect', { x: 10, y: y - 6, width: 400, height: 46, fill: 'transparent' })); tx(g, 120, y + 22, n, '', 'end'); const r1 = sv('rect', { x: 130, y, width: 0, height: 34, fill: '#4fd494', style: 'transition:width 1.2s' }), r2 = sv('rect', { x: 130, y, width: 0, height: 34, fill: '#ff8a80', style: 'transition:width 1.2s, x 1.2s' }); g.append(r1, r2); const t1 = tx(g, 130 + a * 1.3, y + 22, a + ' %', 'sm'), t2 = tx(g, 130 + a * 2.6 + w * 1.3, y + 22, w + ' %', 'sm'); [t1, t2].forEach(t => t.setAttribute('opacity', 0)); s.append(g);
            tap(g, () => { r1.setAttribute('width', a * 2.6); r2.setAttribute('x', 130 + a * 2.6); r2.setAttribute('width', w * 2.6); ctx.later(() => [t1, t2].forEach(t => t.setAttribute('opacity', 1)), REDUCED ? 0 : 1200); ctx.cap(h); }, n); });
          tx(s, 160, 196, 'grün: nutzbare Energie   rot: Abwärme', 'dim sm', 'start');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie wandelt chemische Energie direkt in elektrische um.', ok: 1 }, { t: 'Sie braucht im Gegensatz zum Motor keinen Sauerstoff.', fb: 'Auch die Brennstoffzelle braucht Sauerstoff.' }, { t: 'In ihr entsteht mehr Wasser.', fb: 'Aus gleich viel Wasserstoff entsteht gleich viel Wasser.' }],
          ok: 'Im Motor wird erst Wärme frei, und nur ein Teil davon wird Bewegung. Die Brennstoffzelle trennt Oxidation und Reduktion räumlich und lässt die Elektronen durch den Draht fließen.' })
      },
      {
        id: 'zi5', pts: 2, erst: 4,
        q: 'Überschüssiger Solarstrom soll für den Winter gespeichert werden. Ordne die Schritte.',
        how: 'Tippe auf die Stationen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Solarzelle, Elektrolyseur, Wasserstofftank und Brennstoffzelle');
          [['Solarzelle', 'liefert Strom aus Licht'], ['Elektrolyse', '2 H₂O → 2 H₂ + O₂, erzwungen'], ['Tank', 'Wasserstoff speichert die Energie'], ['Brennstoff-|zelle', '2 H₂ + O₂ → 2 H₂O, freiwillig']].forEach(([n, h], i) => { const x = 56 + i * 102, g = sv('g', {}); g.append(sv('rect', { x: x - 44, y: 40, width: 88, height: 70, rx: 10, fill: '#1b1070', stroke: '#5058b0' })); n.split('|').forEach((w, k, a) => tx(g, x, 80 + (k - (a.length - 1) / 2) * 16, w, 'sm')); s.append(g); n = n.replace('|', ''); tap(g, () => ctx.cap(`${n}: ${h}`), n); if (i < 3) arrowR(s, x + 46, x + 58, 75, '#8f9cc0'); });
          return s;
        },
        ui: Task.slots({ sym: false, html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]',
          chips: [C('s', 'Solarstrom erzeugen'), C('e', 'Wasser elektrolysieren'), C('t', 'Wasserstoff speichern'), C('b', 'in der Brennstoffzelle Strom gewinnen')], want: ['s', 'e', 't', 'b'],
          ok: 'Elektrolyse und Brennstoffzelle sind dieselbe Redoxreaktion in entgegengesetzter Richtung. Dabei geht etwa die Hälfte der Energie als Wärme verloren.' })
      },
      {
        id: 'zi6', pts: 2, erst: 2, vor: { q: 'Stahl ist mit einem anderen Metall überzogen, die Schicht bekommt einen Kratzer. Rostet der Stahl?', o: ['ja, immer', 'nein, nie', 'Es kommt auf das Metall an.'] },
        q: 'Verzinkter Stahl rostet auch dann nicht, wenn die Zinkschicht einen Kratzer hat. Warum?',
        how: 'Kratze beide Bleche an und lass sie ein Jahr im Regen liegen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Zwei angekratzte Stahlbleche im Regen, eines verzinkt, eines verzinnt'), P = PROT(ctx, 'nach einem Jahr');
          tx(s, 14, 18, 'unedel:  Zn  ·  Fe  ·  Sn  : edel', 'dim sm', 'start').textContent = 'von unedel nach edel: Zink, Eisen, Zinn';
          const B = [['verzinkt', '#c8ccd8', 40], ['verzinnt', '#e9e2cc', 136]].map(([n, c, y], i) => { s.append(sv('rect', { x: 110, y: y + 26, width: 290, height: 38, fill: '#5b6788' })); const g = sv('g', {}); s.append(g); tx(s, 96, y + 50, n, '', 'end');
            const zeig = a => { g.innerHTML = ''; const m = a && !i ? 9 : 14, q = a ? (i ? 240 : 228) : 250, w = a ? (i ? 30 : 54) : 0; g.append(sv('rect', { x: 110, y: y + 26 - m, width: q - 110, height: m, fill: c }), sv('rect', { x: q + w, y: y + 26 - m, width: 400 - q - w, height: m, fill: c })); if (a) { g.append(sv('path', { d: `M${q - 14} ${y + 14}q${w / 2 + 14} -26 ${w + 28} 0z`, fill: '#7fb0ff', opacity: 0.45 })); if (i) g.append(sv('path', { d: `M${q - 26} ${y + 26}h${w + 52}q-14 30 -40 26t-42 -26z`, fill: '#b0522a' })); } }; zeig(0); return { zeig, n, on: false, i }; });
          B.forEach(o => sbtn(ctx, o.i ? 'Verzinnt: kratzen' : 'Verzinkt: kratzen', () => { o.on = !o.on; o.zeig(o.on); if (o.on) P(o.n, o.i ? 'Stahl rostet tief, Zinn unverändert' : 'Stahl heil, Zink wird weniger'); }));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zink ist unedler und wird zuerst oxidiert.', ok: 1 }, { t: 'Jede Metallschicht schützt, auch mit Kratzer.', fb: 'Unter dem Kratzer im Zinn rostet der Stahl.' }, { t: 'Der Kratzer schließt sich von selbst.', fb: 'Sieh genau hin: Die Zinkschicht wird dünner, die Lücke bleibt.' }],
          ok: 'Das Zink opfert sich wie eine Opferanode. Unter edlerem Zinn gibt dagegen das Eisen die Elektronen ab und rostet am Kratzer besonders schnell.' })
      }
    ]
  },
  {
    block: 5, title: 'Ester', sub: 'C10 SG 6',
    steps: [
      /*@ein*/
      { id: 'j1e1', pts: 1, ein: 1, erst: 1,
        q: 'Ein Bonbon schmeckt nach Banane, enthält aber keine Banane. Woher kommt der Duft?',
        how: 'Öffne das Fläschchen mit dem Aromastoff.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Fläschchen Aromastoff, daneben eine Banane');
          { const f = sv('g', {}); f.innerHTML = '<ellipse cx="130" cy="165" rx="44" ry="5" fill="#070b1a" opacity=".6"/><path d="M98 104q0 -14 18 -18V70h28v16q18 4 18 18v50q0 8 -8 8h-48q-8 0 -8 -8z" fill="#8a5a2a" fill-opacity=".75" stroke="#d9b48a" stroke-width="1.6"/><path d="M105 108v42" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/><rect x="98.8" y="114" width="62.4" height="32" fill="#f4ecd8"/><text x="130" y="135" font-size="13" font-weight="600" fill="#5a4020" text-anchor="middle">Aroma</text>'; s.append(f); } const cap = sv('g', { style: 'transition:transform .6s' }); cap.innerHTML = '<rect x="112" y="52" width="36" height="19" rx="3" fill="#3b4256"/><path d="M118 54v15M124 54v15M130 54v15M136 54v15M142 54v15" stroke="#8a93a6" stroke-width="1.4"/>'; s.append(cap);
          { const b = sv('g', {}); b.innerHTML = '<ellipse cx="304" cy="162" rx="62" ry="5" fill="#070b1a" opacity=".6"/><path d="M250 122q6 40 58 38q46 -4 58 -60l-9 -3q-14 38 -52 41q-32 2 -46 -20z" fill="#ffd84a" stroke="#c8a020" stroke-width="1.4"/><path d="M256 128q14 24 50 22q42 -3 56 -44" fill="none" stroke="#d9ac20" stroke-width="1.8"/><path d="M357 97l2 -12l9 2l-2 13z" fill="#8a6a20"/><path d="M250 122l9 -4l-3 -4l-7 3z" fill="#4a3818"/>'; s.append(b); }
          const W = [0, 1, 2].map(i => { const p = sv('path', { d: `M${120 + i * 12} 44q-8 -10 0 -20q8 -10 0 -20`, fill: 'none', stroke: '#ffd84a', 'stroke-width': 2, opacity: 0 }); s.append(p); return p; });
          sbtn(ctx, 'Öffnen', b => { b.disabled = true; cap.setAttribute('transform', 'translate(60 -30)'); W.forEach(p => p.setAttribute('opacity', 0.8)); ctx.cap('Es riecht nach Banane. Auf dem Etikett steht: Ethansäurepentylester.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'von einem kleinen Ester-Molekül', ok: 1 }, { t: 'von einem gelben Farbstoff im Bonbon', fb: 'Farbstoffe riechen nicht nach Frucht.' }, { t: 'von Zucker', fb: 'Zucker schmeckt süß, riecht aber nicht nach Banane.' }],
          ok: 'Viele Fruchtdüfte sind Ester. In der Frucht stellt die Pflanze sie her, im Labor entstehen sie aus Carbonsäure und Alkohol.' })
      },
      /*@/ein*/
      {
        id: 'es1', pts: 2, erst: 4,
        q: 'Ester entstehen aus einem Alkohol und einer Carbonsäure. Woran erkennst du die beiden Stoffklassen?',
        how: 'Tippe auf die Moleküle.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Vier Halbstrukturformeln: Ethanol, Methanol, Ethansäure, Methansäure');
          [['CH₃–CH₂–<tspan fill="#ffc52e">OH</tspan>', 'Ethanol: Hydroxygruppe –OH'], ['CH₃–<tspan fill="#ffc52e">OH</tspan>', 'Methanol: Hydroxygruppe –OH'], ['CH₃–<tspan fill="#ff8a80">COOH</tspan>', 'Ethansäure: Carboxygruppe –COOH'], ['H–<tspan fill="#ff8a80">COOH</tspan>', 'Methansäure: Carboxygruppe –COOH']].forEach(([f, h], i) => {
            const x = i % 2 ? 300 : 110, y = 50 + Math.floor(i / 2) * 70, g = sv('g', {}); g.append(sv('rect', { x: x - 90, y: y - 28, width: 180, height: 50, rx: 10, fill: '#1b1070', stroke: '#5058b0' }));
            const t = sv('text', { x, y: y + 5, 'text-anchor': 'middle', class: 't' }); t.innerHTML = f; g.append(t); s.append(g); tap(g, () => ctx.cap(h), h.split(':')[0]); });
          return s;
        },
        ui: Task.classify({ cats: ['Alkohol', 'Carbonsäure'],
          items: [{ t: 'Ethanol, CH₃–CH₂–OH', a: 0 }, { t: 'Methanol, CH₃–OH', a: 0 }, { t: 'Ethansäure, CH₃–COOH', a: 1 }, { t: 'Propansäure, CH₃–CH₂–COOH', a: 1 }],
          ok: 'Alkohole tragen die Hydroxygruppe –OH, Carbonsäuren die Carboxygruppe –COOH. Treffen diese beiden Gruppen aufeinander, kann ein Ester entstehen.' })
      },
      {
        id: 'zj1', pts: 2, erst: 1,
        q: 'Ethansäure reagiert mit Ethanol zu einem Ester. Welches Teilchen wird dabei abgespalten?',
        how: 'Zähle die rot markierten Atome.',
        scene: ctx => { const s = board(ctx, 420, 180, 'Esterbildung: Aus Säure und Alkohol entstehen Ester und Wasser'), R = '#ff8a80';
          const t = ftxp(s, 210, 56, [['CH3–CO', ''], ['OH', R], ['  +  ', ''], ['H', R], ['O–CH2–CH3', '']], 'big'); tx(s, 210, 92, '⇌', 'big');
          ftxp(s, 210, 134, [['CH3–COO–CH2–CH3  +  ', ''], ['?', R]], 'big'); tx(s, 210, 168, 'Säure + Alkohol ⇌ Ester + ?', 'dim sm');
          sbtn(ctx, 'Rote Atome zeigen', b => { const T = [...t.querySelectorAll('tspan')].filter(x => x.getAttribute('fill') === R); let n = 0; const blink = () => { T.forEach(x => x.setAttribute('opacity', n % 2 ? 1 : 0.2)); if (++n < 6) ctx.later(blink, 220); }; blink(); ctx.cap('Rot markiert: ein O-Atom und zwei H-Atome.'); }); return s; },
        ui: Task.mc({ opts: [{ t: 'ein Wassermolekül', ok: 1 }, { t: 'ein Wasserstoffmolekül', fb: 'OH und H verbinden sich zu H₂O.' }, { t: 'ein Sauerstoffmolekül', fb: 'Zähle die rot markierten Atome.' }],
          ok: 'Zwei Moleküle verbinden sich unter Abspaltung von Wasser: eine Kondensation. Säuren beschleunigen sie als Katalysator.' })
      },
      {
        id: 'es2', pts: 2, erst: 3,
        q: 'Aus Ethansäure und Ethanol entsteht Ethansäureethylester. Welcher Teil des Namens stammt vom Alkohol?',
        how: 'Tippe auf die Teile des Namens.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Der Name Ethansäureethylester in drei Teilen'); const P = [['Ethansäure', '#ff8a80', 'von der Säure'], ['ethyl', '#7fb0ff', 'vom Alkohol Ethanol: -anol wird zu -yl'], ['ester', '#4fd494', 'Endung für die Stoffklasse']]; let x = 48;
          P.forEach(([t, c, h]) => { const w = t.length * 13 + 16, g = sv('g', {}); g.append(sv('rect', { x, y: 50, width: w, height: 46, rx: 8, fill: '#1b1070', stroke: c, 'stroke-width': 2 })); tx(g, x + w / 2, 80, t, 'big'); s.append(g); tap(g, () => ctx.cap(`„${t}“: ${h}`), t); x += w + 8; });
          tx(s, 210, 140, 'Ethansäure + Ethanol → Ethansäureethylester + Wasser', 'dim sm'); return s;
        },
        ui: Task.mc({ opts: [{ t: '-ethyl-', ok: 1 }, { t: 'Ethansäure-', fb: 'Dieser Teil stammt von der Säure.' }, { t: '-ester', fb: 'Das ist die Endung für die Stoffklasse.' }],
          ok: 'Ein Estername: zuerst die Säure, dann der Alkohol mit der Endung -yl, zum Schluss -ester.' })
      },
      {
        id: 'zj2', pts: 2, erst: 2,
        q: 'Ethansäure und Methanol bilden einen Ester. Wie heißt er?',
        how: 'Tippe auf die beiden Moleküle.',
        scene: ctx => { const s = board(ctx, 420, 150, 'Ethansäure und Methanol'); ftxp(s, 210, 60, [['CH3–COOH', '#ffc52e'], ['  +  ', ''], ['HO–CH3', '#7fb0ff']], 'big'); tx(s, 120, 100, 'Säure: Ethansäure', 'y sm'); tx(s, 320, 100, 'Alkohol: Methanol', 'b sm');
          [[60, 'Ethansäure: zwei C-Atome'], [262, 'Methanol: ein C-Atom']].forEach(([x, t]) => { const h = sv('rect', { x, y: 30, width: 110, height: 80, fill: 'transparent' }); s.append(h); tap(h, () => ctx.cap(t), t.split(':')[0]); }); return s; },
        ui: Task.mc({ opts: [{ t: 'Ethansäuremethylester', ok: 1 }, { t: 'Methansäureethylester', fb: 'Der Säureteil hat zwei C-Atome, der Alkoholteil eines.' }, { t: 'Methylethanol', fb: 'Ein Ester trägt im Namen den Säure- und den Alkoholteil.' }],
          ok: 'Name des Esters: Säure + Alkylrest des Alkohols + -ester. Viele kleine Ester riechen fruchtig.' })
      },
      {
        id: 'zj3', pts: 2, erst: 2,
        q: 'Esterbildung oder Esterspaltung?',
        how: 'Lass die Reaktion in eine Richtung laufen.',
        scene: ctx => { const s = board(ctx, 420, 150, 'Hin- und Rückreaktion'), L = tx(s, 100, 80, 'Säure + Alkohol', ''), Rt = tx(s, 320, 80, 'Ester + Wasser', ''); tx(s, 210, 76, '⇌', 'big'); const b1 = tx(s, 210, 40, 'Bildung →', 'g sm'), b2 = tx(s, 210, 118, '← Spaltung', 'r sm');
          const go = (dir) => { [L, Rt, b1, b2].forEach(e => { e.style.transition = 'opacity .4s'; e.style.opacity = 0.35; }); (dir ? [Rt, b2] : [L, b1]).forEach(e => { e.style.opacity = 1; }); ctx.later(() => { (dir ? [L] : [Rt]).forEach(e => { e.style.opacity = 1; }); }, REDUCED ? 0 : 700); ctx.cap(dir ? 'Spaltung: Auf welcher Seite der Gleichung steht das Wasser?' : 'Bildung: Auf welcher Seite der Gleichung steht das Wasser?'); };
          sbtn(ctx, 'Bildung', () => go(0)); sbtn(ctx, 'Spaltung', () => go(1)); return s; },
        ui: Task.classify({ cats: ['Bildung', 'Spaltung'],
          items: [{ t: 'Wasser wird abgespalten.', a: 0 }, { t: 'Wasser wird aufgenommen.', a: 1 }, { t: 'Aus Ethansäureethylester und Wasser entstehen Ethansäure und Ethanol.', a: 1 }, { t: 'Aus Säure und Alkohol entsteht ein Fruchtaroma.', a: 0 }],
          ok: 'Die Spaltung mit Wasser heißt Hydrolyse. Mit Natronlauge läuft sie vollständig ab, weil das Säure-Anion keine Ester mehr bildet. Dazu mehr bei den Fetten und Seifen.' })
      },
      {
        id: 'zj4', pts: 2, erst: 1,
        q: 'Bei der Esterbildung greift ein Teilchen mit freiem Elektronenpaar ein positiv polarisiertes Atom an. Nucleophil oder Elektrophil?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Ein Teilchen mit freiem Elektronenpaar oder negativer Ladung, das ein positiv polarisiertes Atom angreift, heißt Nucleophil, „kernliebend“. Ein Teilchen mit Elektronenmangel, das ein Elektronenpaar sucht, heißt Elektrophil.</span>',
        how: 'Zeige den Angriff.',
        scene: ctx => { const s = board(ctx, 420, 210, 'Ein Alkohol-Molekül greift mit einem freien Elektronenpaar das positiv polarisierte C-Atom der Carboxygruppe an'), o = { fs: 18, r: 10 };
          tx(s, 196, 106, 'H₃C', '', 'end'); s.append(sv('line', { x1: 200, y1: 100, x2: 218, y2: 100, stroke: '#eef2fb', 'stroke-width': 2.2 }));
          lewis(s, [[230, 100, 'C'], [230, 60, 'O'], [266, 122, 'O'], [298, 122, 'H']], [[0, 1, 2], [0, 2, 1], [2, 3, 1]], [[1, -150], [1, -30], [2, 60], [2, 120]], o);
          tx(s, 262, 76, 'δ−', 'r sm'); tx(s, 222, 134, 'δ+', 'b sm');
          lewis(s, [[110, 160, 'O'], [110, 194, 'H']], [[0, 1, 1]], [[0, -90], [0, 0]], o); tx(s, 76, 166, 'H₃C', '', 'end'); s.append(sv('line', { x1: 80, y1: 160, x2: 98, y2: 160, stroke: '#eef2fb', 'stroke-width': 2.2 }));
          const P = sv('path', { d: 'M132 156Q190 150 216 116', fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4 }); s.append(P, sv('path', { d: 'M220 110l-12 4 8 7z', fill: '#ffc52e' }));
          tx(s, 110, 128, 'Alkohol', 'dim sm'); tx(s, 340, 70, 'Säure', 'dim sm');
          const E = [0, 1].map(() => { const c = sv('circle', { r: 3.5, fill: '#ffc52e', opacity: 0 }); s.append(c); return c; });
          sbtn(ctx, 'Angriff zeigen', b => { b.disabled = true; const L = P.getTotalLength(); const put = k => E.forEach((c, i) => { const q = P.getPointAtLength(L * k), d = i ? 4 : -4; c.setAttribute('cx', q.x + d); c.setAttribute('cy', q.y); c.setAttribute('opacity', 1); }); if (REDUCED) { put(1); return; } let k = 0; const o2 = ctx.add({ tick(dt) { k = Math.min(1, k + dt / 1.6); put(k); if (k === 1) { TICK.delete(o2); b.disabled = false; ctx.cap('Das freie Elektronenpaar des O-Atoms wandert zum C-Atom.'); } } }); }); return s; },
        ui: Task.classify({ cats: ['Nucleophil', 'Elektrophil'],
          items: [{ t: 'O-Atom des Alkohols', a: 0 }, { t: 'C-Atom der Carboxygruppe', a: 1 }, { t: 'Hydroxid-Ion OH⁻', a: 0 }, { t: 'Proton H⁺', a: 1 }],
          ok: 'Nucleophile haben freie Elektronenpaare oder negative Ladung, Elektrophile Elektronenmangel. Der gebogene Pfeil zeigt, wohin das Elektronenpaar wandert.' })
      },
      {
        id: 'j5', pts: 2, erst: 1,
        q: 'Aus welcher Säure und welchem Alkohol ist der Ester gebildet?',
        how: 'Zerlege den Namen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Estername, zerlegt in Säureteil und Alkoholteil');
          const t = ftxp(s, 210, 70, [['Butansäure', '#ffc52e'], ['methyl', '#7fb0ff'], ['ester', '#eef2fb']], 'big'); const L = tx(s, 210, 116, '', 'sm');
          sbtn(ctx, 'Zerlegen', b => { b.disabled = true; L.textContent = 'Säureteil + Alkylrest + „ester“'; });
          return s;
        },
        ui: Task.match({ pairs: [['Butansäuremethylester', 'Butansäure + Methanol'], ['Ethansäureethylester', 'Ethansäure + Ethanol'], ['Methansäurepropylester', 'Methansäure + Propan-1-ol']],
          ok: 'Der vordere Teil nennt die Säure, der Alkylrest in der Mitte den Alkohol. Ethansäureethylester ist der Nagellackentferner-Duft.' })
      },
      {
        id: 'j6', pts: 2, erst: 3,
        q: 'Welcher Ester duftet nach welcher Frucht?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Der Name eines Esters: zuerst die Säure, dann der Rest des Alkohols und „-ester“, zum Beispiel Ethansäureethylester aus Ethansäure und Ethanol.</span>',
        how: 'Tippe auf eine Frucht.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Banane, Ananas und Orange');
          [[90, 'Banane', g => g.append((() => { const b = sv('g', { transform: 'translate(-206 -30)' }); b.innerHTML = '<path d="M246 116q6 40 58 38q40 -4 48 -56l-9 -3q-10 34 -42 37q-32 2 -46 -20z" fill="#ffd84a" stroke="#c8a020" stroke-width="1.4"/><path d="M252 122q14 24 50 22q36 -3 46 -40" fill="none" stroke="#d9ac20" stroke-width="1.8"/><path d="M343 95l2 -12l9 2l-2 13z" fill="#8a6a20"/><path d="M246 116l9 -4l-3 -4l-7 3z" fill="#4a3818"/>'; return b; })())],
            [210, 'Ananas', g => g.append((() => { const b = sv('g', {}); b.innerHTML = '<path d="M210 66q-22 -14 -26 -34q14 6 19 16q-1 -18 7 -30q8 12 7 30q5 -10 19 -16q-4 20 -26 34z" fill="#3f9a52"/><path d="M210 66q-10 -16 -7 -32M210 66q10 -16 7 -32M210 66V26" fill="none" stroke="#256a36" stroke-width="1.4"/><ellipse cx="210" cy="102" rx="29" ry="39" fill="#e0a430"/><path d="M186 82l42 50M183 98l30 41M196 68l42 48M192 132l42 -50M184 120l36 -52M207 140l32 -40M212 65l26 30" stroke="#a86a14" stroke-width="1.6"/>'; return b; })())],
            [330, 'Orange', g => g.append((() => { const b = sv('g', {}); b.innerHTML = '<circle cx="330" cy="100" r="35" fill="#ff9a3a"/>' + [...Array(30)].map((_, i) => { const a = i * 2.4, q = 5.6 * Math.sqrt(i); return `<circle cx="${(330 + q * Math.cos(a)).toFixed(1)}" cy="${(100 + q * Math.sin(a)).toFixed(1)}" r="1" fill="#d9701a" opacity=".6"/>`; }).join('') + '<path d="M330 67q4 -14 24 -14q-4 14 -24 14z" fill="#3f9a52"/><circle cx="330" cy="67" r="3" fill="#5a7a2a"/>'; return b; })())]].forEach(([x, n, d]) => { const g = sv('g', {}); g.append(sv('rect', { x: x - 60, y: 20, width: 120, height: 130, fill: 'transparent' })); d(g); s.append(g); tx(s, x, 162, n, 'sm'); tap(g, () => ctx.cap(`${n}: So ähnlich riecht der Ester aus ${{ Banane: 'Ethansäure und Pentanol', Ananas: 'Butansäure und Ethanol', Orange: 'Ethansäure und Octanol' }[n]}.`), n); });
          return s;
        },
        ui: Task.match({ pairs: [['Banane', 'Ethansäurepentylester'], ['Ananas', 'Butansäureethylester'], ['Orange', 'Ethansäureoctylester']],
          ok: 'Echte Fruchtaromen bestehen aus Hunderten Stoffen. Ein einzelner Ester trifft den Duft nur ungefähr, deshalb schmecken Bonbons anders als die Frucht.' })
      },
      {
        id: 'j7', pts: 2, erst: 4,
        q: 'Die Esterbildung ist eine Gleichgewichtsreaktion. Was liefert mehr Ester, was macht die Reaktion nur schneller?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Entzieht man ein Produkt oder gibt mehr von einem Ausgangsstoff zu, läuft mehr Hinreaktion. Probiere alle vier Maßnahmen aus.</span>',
        how: 'Probiere jede Maßnahme aus und vergleiche die Balken.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Balken für Säure, Alkohol, Ester und Wasser im Gleichgewicht'), N = ['Säure', 'Alkohol', 'Ester', 'Wasser'], col = ['#ffc52e', '#7fb0ff', '#4fd494', '#8fc8ff'];
          const B = N.map((n, i) => { const x = 60 + i * 96, r = sv('rect', { x: x - 22, width: 44, fill: col[i], style: 'transition:y 1s,height 1s' }); s.append(r); tx(s, x, 178, n, 'sm'); return r; });
          const set = v => v.forEach((h, i) => { B[i].setAttribute('y', 160 - h); B[i].setAttribute('height', h); }); set([40, 40, 80, 80]);
          const M = [['Alkohol im Überschuss', [12, 100, 108, 108], 'Vergleiche, wie viel Säure übrig bleibt.'], ['Ester abdestillieren', [10, 10, 24, 110], 'Der Ester wird laufend entfernt. Vergleiche, wie viel Säure übrig bleibt.'], ['Wasser binden', [10, 10, 110, 24], 'Das Wasser wird gebunden. Vergleiche, wie viel Säure übrig bleibt.'], ['Katalysator zugeben', [40, 40, 80, 80], 'Achte auf das Tempo und vergleiche, wie viel Säure übrig bleibt.'], ['Ausgangslage', [40, 40, 80, 80], '']];
          M.forEach(([n, v, h]) => sbtn(ctx, n, () => { if (n === 'Katalysator zugeben') { B.forEach(r => r.style.transition = 'y .25s,height .25s'); set([80, 80, 0, 0]); ctx.later(() => set(v), 300); ctx.later(() => B.forEach(r => r.style.transition = 'y 1s,height 1s'), 700); } else set(v); ctx.cap(h); }));
          return s;
        },
        ui: Task.classify({ cats: ['mehr Ester', 'nur schneller'],
          items: [{ t: 'Alkohol im Überschuss zugeben', a: 0 }, { t: 'Ester laufend abdestillieren', a: 0 }, { t: 'Wasser binden', a: 0 }, { t: 'einen Katalysator zugeben', a: 1, fb: 'Ein Katalysator beschleunigt Hin- und Rückreaktion gleich stark.' }],
          ok: 'Entzieht man ein Produkt oder erhöht man einen Ausgangsstoff, weicht das Gleichgewicht zur Esterseite aus.' })
      },
      {
        id: 'j8', pts: 2, erst: 1,
        q: 'Ethansäureethylester und Butansäure haben dieselbe Summenformel C₄H₈O₂. Warum siedet der Ester viel tiefer?',
        how: 'Zeige die Kräfte zwischen den Molekülen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Siedetemperaturen von Ester und Säure, dazu Wasserstoffbrücken zwischen Säuremolekülen');
          tx(s, 110, 40, 'Ester', 'g'); tx(s, 110, 70, '77 °C', 'big'); tx(s, 310, 40, 'Butansäure', 'y'); tx(s, 310, 70, '164 °C', 'big');
          ftx(s, 110, 130, 'R–COO–R', 'sm'); ftx(s, 299, 116, 'R–COOH', 'sm'); ftx(s, 321, 160, 'HOOC–R', 'sm');
          /* zwei Wasserstoffbrücken O–H···O=C: H der einen COOH-Gruppe über dem O der C=O-Gruppe der anderen */
          const hb = sv('path', { d: 'M318 122V146M302 122V146', fill: 'none', stroke: '#ffc52e', 'stroke-width': 2, 'stroke-dasharray': '4 3', opacity: 0 }); s.append(hb);
          sbtn(ctx, 'Kräfte zeigen', b => { b.disabled = true; hb.setAttribute('opacity', 1); ctx.cap('Suche in beiden Molekülen ein H-Atom an einem O-Atom.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ester bilden untereinander keine Wasserstoffbrücken.', ok: 1 }, { t: 'Ester-Moleküle sind viel kleiner als die der Säure.', fb: 'Beide haben dieselbe Summenformel.' }, { t: 'Ester sind Salze.', fb: 'Ester sind Molekülverbindungen.' }],
          ok: 'Darum verdunsten Ester leicht und riechen stark. Wasser lösen sie schlecht.' })
      },
      {
        id: 'j9', pts: 2, erst: 1,
        q: 'Der Kunststoff PET entsteht aus einer Säure mit zwei COOH-Gruppen und einem Alkohol mit zwei OH-Gruppen. Warum bilden sich lange Ketten?',
        how: 'Verknüpfe die Bausteine.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Bausteine mit zwei reaktiven Enden verknüpfen sich zu einer Kette'), G = [];
          for (let i = 0; i < 6; i++) { const x = 40 + i * 64, g = sv('g', { style: 'transition:transform 1s' }); g.append(sv('rect', { x: x - 30, y: 60, width: 60, height: 24, rx: 6, fill: i % 2 ? '#7fb0ff' : '#ffc52e', stroke: '#0d1630', 'stroke-width': 2 })); g.setAttribute('transform', `translate(0 ${i % 2 ? 30 : -30})`); s.append(g); G.push(g); }
          tx(s, 120, 140, 'gelb: Dicarbonsäure   blau: Diol', 'dim sm', 'start');
          sbtn(ctx, 'Verknüpfen', b => { b.disabled = true; G.forEach(g => g.setAttribute('transform', 'translate(0 0)')); ctx.cap('Sieh dir die beiden Enden der Kette an: Kann es dort weitergehen?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Jeder Baustein kann an beiden Enden reagieren.', ok: 1 }, { t: 'Die Bausteine sind magnetisch.', fb: 'Es entstehen Atombindungen.' }, { t: 'Bei der Reaktion wird kein Wasser abgespalten.', fb: 'Bei jeder Esterbindung wird Wasser frei.' }],
          ok: 'So entsteht ein Polyester. Aus PET werden Getränkeflaschen und Fleecepullover.' })
      }
    ]
  },
  {
    block: 5, title: 'Fette und Seifen', sub: 'C10 SG 6',
    steps: [
      /*@ein*/
      { id: 'zk1e1', pts: 1, ein: 1, erst: 1,
        q: 'In der Sage schenkt Poseidon der Stadt Athen eine salzige Quelle, Athene einen Ölbaum. Die Bürger wählen den Ölbaum. Was ist Olivenöl chemisch?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Aus der Station Ester weißt du: Ein Alkohol und eine Säure bilden unter Wasserabspaltung einen Ester. Olivenöl entsteht im Baum aus dem Alkohol Glycerin und drei Säuren, den Fettsäuren.</span>',
        how: 'Presse die Oliven.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein Ölbaum mit Oliven, daneben eine Schale');
          s.append(sv('path', { d: 'M110 200q10 -50 -6 -90q20 20 22 0q6 40 0 90z', fill: '#7a5a3a' })); [[80, 80, 50, 30], [140, 70, 50, 34], [110, 50, 44, 26]].forEach(([x, y, rx, ry]) => s.append(sv('ellipse', { cx: x, cy: y, rx, ry, fill: '#6a8a4a' })));
          const O = []; [[70, 84], [96, 66], [130, 90], [150, 60], [118, 40]].forEach(([x, y]) => { const c = sv('ellipse', { cx: x, cy: y, rx: 5, ry: 7, fill: '#3a4a2a', style: 'transition:transform 1s' }); s.append(c); O.push(c); });
          s.append(sv('path', { d: 'M260 150q60 50 120 0z', fill: '#c87840' })); const oil = sv('ellipse', { cx: 320, cy: 152, rx: 0, ry: 6, fill: '#d8c040', style: 'transition:rx 1.5s' }); s.append(oil);
          sbtn(ctx, 'Pressen', b => { b.disabled = true; O.forEach(c => c.setAttribute('opacity', 0)); oil.setAttribute('rx', 54); ctx.cap('Goldgelbes Öl sammelt sich in der Schale.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'ein Ester', ok: 1 }, { t: 'ein Alkohol', fb: 'Glycerin ist ein Alkohol, Öl ist sein Ester.' }, { t: 'eine Säure', fb: 'Die Säuren sind im Fett gebunden.' }],
          ok: 'Fette und Öle sind Triglyceride. Olivenöl diente den Griechen als Speise, Lampenöl und Salbe, darum galt der Ölbaum als kostbares Geschenk.' })
      },
      /*@/ein*/
      {
        id: 'fe1', pts: 2, erst: 1,
        q: 'Glycerin ist ein Alkohol mit drei Hydroxygruppen. Jede kann mit einer Fettsäure einen Ester bilden. Wie viele Wassermoleküle werden abgespalten, wenn ein Fettmolekül entsteht?',
        how: 'Verestere die drei Hydroxygruppen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Glycerin mit drei OH-Gruppen und drei Fettsäuren'); let n = 0; const W = tx(s, 360, 200, '', 'b sm');
          s.append(sv('rect', { x: 40, y: 30, width: 70, height: 160, rx: 10, fill: '#1b1070', stroke: '#ffc52e' })); tx(s, 75, 206, 'Glycerin', 'sm');
          const O = [0, 1, 2].map(i => tx(s, 120, 66 + i * 50, '–OH', 'y sm', 'start')), H = [], F = [0, 1, 2].map(i => { const g = sv('g', { style: 'transition:transform 1s' }); g.append(sv('path', { d: `M250 ${62 + i * 50}l12 -8 12 8 12 -8 12 8 12 -8 12 8 12 -8 12 8`, fill: 'none', stroke: '#f0c84a', 'stroke-width': 3 })); H.push(tx(g, 214, 66 + i * 50, 'HOOC–', 'sm')); s.append(g); return g; });
          sbtn(ctx, 'Ester bilden', b => { if (n >= 3) return; F[n].style.transform = 'translate(-62px,0)'; H[n].textContent = ''; O[n].textContent = '–O–CO–'; n++; W.textContent = `${n} H₂O abgespalten`; ctx.cap(n === 3 ? 'Alle drei Hydroxygruppen sind verestert.' : ''); if (n === 3) b.disabled = true; });
          return s;
        },
        ui: Task.num({ sym: 'H₂O-Moleküle', v: 3, tol: 0, nopm: true, diag: v => v === 1 ? 'Jede der drei Estergruppen spaltet ein Wassermolekül ab.' : null,
          ok: 'Ein Fettmolekül ist ein dreifacher Ester des Glycerins: ein Triglycerid. Die drei Fettsäure-Reste bestimmen, ob es ein festes Fett oder ein Öl ist.' })
      },
      {
        id: 'fe2', pts: 2, erst: 1,
        q: 'Fettsäuren sind lange Ketten aus C-Atomen. Hat eine Kette nur Einfachbindungen, heißt sie gesättigt, mit C=C-Doppelbindungen ungesättigt. Ordne zu.',
        how: 'Tippe auf die markierte Doppelbindung.',
        scene: ctx => {
          const s = board(ctx, 420, 250, 'Zwei Fettsäureketten als Skelettformel: gesättigt gerade, ungesättigt mit Knick an der cis-Doppelbindung');
          tx(s, 30, 24, 'gesättigt: Stearinsäure', 'sm', 'start'); const k0 = kette(30, 52, 17, 16); kettenSkel(s, k0, '#f0c84a'); tx(s, k0.P[17][0] + 3, k0.P[17][1] + 5, 'COOH', 'r sm', 'start');
          tx(s, 30, 94, 'ungesättigt: Ölsäure', 'sm', 'start'); const gO = sv('g', { transform: 'translate(0 232) scale(1 -1)' }); s.append(gO); const k = kette(30, 116, 17, 16, 8); kettenSkel(gO, k, '#f0c84a'); tx(s, k.P[17][0] + 3, 232 - k.P[17][1] + 5, 'COOH', 'r sm', 'start');
          const m = [k.P[8][0], 232 - k.P[8][1]], n = [k.P[9][0], 232 - k.P[9][1]], hit = sv('circle', { cx: ((m[0] + n[0]) / 2).toFixed(1), cy: ((m[1] + n[1]) / 2).toFixed(1), r: 16, fill: 'transparent', stroke: '#ff8a80', 'stroke-width': 2, 'stroke-dasharray': '3 3' }); s.append(hit);
          tap(hit, () => ctx.cap('Die C=C-Doppelbindung ist starr. In der cis-Form liegen beide Kettenteile auf derselben Seite: Die Kette knickt ab.'), 'Doppelbindung');
          return s;
        },
        ui: Task.classify({ cats: ['gesättigt', 'ungesättigt'],
          items: [{ t: 'Stearinsäure: keine Doppelbindung', a: 0 }, { t: 'Ölsäure: eine C=C-Doppelbindung', a: 1 }, { t: 'Linolsäure: zwei C=C-Doppelbindungen', a: 1 }, { t: 'Palmitinsäure: keine Doppelbindung', a: 0 }],
          ok: 'Gerade Ketten lassen sich dicht packen, geknickte nicht. Das spielt bei der nächsten Frage eine Rolle.' })
      },
      {
        id: 'zk1', pts: 2, erst: 1,
        q: 'Warum sind Öle bei Raumtemperatur flüssig, feste Fette nicht?',
        how: 'Härte das Öl: Entferne den Knick.',
        scene: ctx => { const s = board(ctx, 420, 220, 'Fettmolekül: Glycerin-Teil mit drei Fettsäure-Resten, einer mit Knick'); fat(s, 70, 30); const pl = [...s.querySelectorAll('polyline')].pop(), dbl = s.querySelector('line.db'), bent = pl.getAttribute('points'), straight = kette(86, 30 + 20 + 90, 11, 20).P.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
          const lab = [...s.querySelectorAll('text')].slice(-2);
          let on = false; sbtn(ctx, 'Knick entfernen', b => { on = !on; lab.forEach((t, i) => { t.textContent = (on ? ['jetzt auch gesättigt:', 'keine C=C-Doppelbindung'] : ['ungesättigt: Knick an der', 'cis-C=C-Doppelbindung'])[i]; t.setAttribute('class', on ? 't y sm' : 't r sm'); }); pl.setAttribute('points', on ? straight : bent); pl.setAttribute('stroke', on ? '#ffc52e' : '#ff8a80'); if (dbl) dbl.setAttribute('opacity', on ? 0 : 1); b.textContent = on ? 'Knick wieder einsetzen' : 'Knick entfernen'; ctx.cap(on ? 'Vergleiche, wie dicht die Ketten jetzt liegen.' : ''); }); return s; },
        ui: Task.mc({ opts: [{ t: 'Ihre geknickten Moleküle liegen weniger dicht.', ok: 1 }, { t: 'Öle enthalten Wasser.', fb: 'Öle sind wasserfrei.' }, { t: 'Öle haben sogar noch kürzere Moleküle als Wasser.', fb: 'Fettmoleküle sind viel größer als Wassermoleküle.' }],
          ok: 'Weniger dicht gepackt heißt schwächere Van-der-Waals-Kräfte und damit eine niedrigere Schmelztemperatur.' })
      },
      {
        id: 'zk2', pts: 2, erst: 1,
        q: 'Ein Tensid hat zwei Enden. Was gehört wohin?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Tenside, zum Beispiel Seifen, sind Teilchen mit einem wasserfreundlichen Kopf und einem fettfreundlichen Schwanz. Sie setzen sich an die Grenze zwischen Fett und Wasser.</span>',
        how: 'Gib Tenside zu.',
        scene: ctx => { const s = board(ctx, 420, 220, 'Fetttropfen in Wasser, Tenside lagern sich an'); s.append(sv('rect', { x: 0, y: 0, width: 420, height: 220, fill: '#16409a', opacity: 0.25 }), sv('ellipse', { cx: 210, cy: 110, rx: 50, ry: 42, fill: '#c8a030', opacity: 0.9 })); tx(s, 210, 115, 'Fett', 'ink');
          const g = sv('g', { opacity: 0, style: 'transition:opacity 1.2s' }); for (let i = 0; i < 14; i++) { const a = i * 360 / 14, w = a * Math.PI / 180; tenside(g, 210 + Math.cos(w) * 88, 110 + Math.sin(w) * 78, a + 180, 46); } s.append(g); tenside(s, 360, 40, 180, 46); tx(s, 360, 24, 'Kopf', 'b sm'); tx(s, 316, 58, 'Schwanz', 'y sm');
          sbtn(ctx, 'Tenside zugeben', b => { b.disabled = true; g.setAttribute('opacity', 1); ctx.cap('Die Schwänze stecken im Fett, die Köpfe zeigen ins Wasser.'); }); return s; },
        ui: Task.classify({ cats: ['Kopf', 'Schwanz'],
          items: [{ t: 'hydrophil', a: 0 }, { t: 'lipophil', a: 1 }, { t: 'geladen', a: 0 }, { t: 'lange Kohlenwasserstoffkette', a: 1 }],
          ok: 'Ein solches Teilchen heißt amphiphil. Die Kugel aus Tensiden um den Fetttropfen heißt Micelle und lässt sich wegspülen.' })
      },
      {
        id: 'zk3', pts: 2, erst: 2,
        q: 'Hartes Wasser enthält viele Calcium-Ionen. Warum wäscht Seife darin schlecht?',
        how: 'Schüttle Seife mit destilliertem und mit hartem Wasser.',
        scene: ctx => VERGL(ctx, 'Zwei Reagenzgläser mit Seifenlösung: links in destilliertem, rechts in hartem Wasser', 130, 310, 'Beobachtung', [['destilliertes Wasser', 'In destilliertem Wasser schütteln', 'viel Schaum, die Lösung bleibt klar'], ['hartes Wasser', 'In hartem Wasser schütteln', 'kaum Schaum, weiße Flocken']], (i, f) => { const x = 150 + i * 220, r = RND(6 + i); let g = XRG(x, 160, 230, 64, 0.5, '#cfe3ff', 0.4);
            if (f) { const n = i ? 5 : 40, hh = i ? 8 : 58; for (let k = 0; k < n; k++) g += `<circle cx="${(x - 24 + r() * 48).toFixed(1)}" cy="${(272 - r() * hh * f).toFixed(1)}" r="${(4 + r() * 4).toFixed(1)}" fill="#f4f7ff" opacity=".8" stroke="#b8c4dc" stroke-width=".6"/>`; if (i) for (let k = 0; k < 26; k++) g += `<path d="M${(x - 22 + r() * 42).toFixed(1)} ${(290 + r() * 60 + f * 10).toFixed(1)}q3 -4 6 0t5 1" stroke="#f4f4ee" stroke-width="3.4" fill="none" stroke-linecap="round" opacity="${f}"/>`; }
            if (i) [[-14, 300], [12, 322], [-8, 346]].forEach(([a, y]) => g += `<text x="${x + a}" y="${y}" font-size="11" fill="#ffc52e" text-anchor="middle" opacity="${1 - f * 0.9}">Ca²⁺</text>`);
            return g + `<text x="${x}" y="426" font-size="14" fill="#dfe6f5" text-anchor="middle">${i ? 'hartes Wasser' : 'destilliertes Wasser'}</text>`; }),
        ui: Task.mc({ opts: [{ t: 'Calcium-Ionen bilden mit Seife unlösliche Kalkseife.', ok: 1 }, { t: 'Hartes Wasser ist zu kalt.', fb: 'Härte hat mit gelösten Ionen zu tun, nicht mit der Temperatur.' }, { t: 'Seife löst sich in hartem Wasser gar nicht.', fb: 'Sie löst sich, fällt dann aber als Kalkseife aus.' }],
          ok: 'Synthetische Tenside bilden mit Calcium-Ionen keine Niederschläge und wirken auch in saurer Lösung; deshalb stecken sie in Waschmitteln.' })
      },
      {
        id: 'zk4', pts: 2, erst: 4,
        q: 'Was leistet welcher Bestandteil eines Waschmittels?',
        how: 'Tippe auf einen Bestandteil.',
        scene: ctx => { const s = board(ctx, 420, 190, 'Waschmittelpulver mit vier Sorten von Körnchen'); s.append(sv('path', { d: 'M120 40h180v140h-180z', fill: '#1b1070', stroke: '#d4dcf0', 'stroke-width': 2 }), sv('path', { d: 'M120 40l20 -24h140l20 24', fill: '#2c2080', stroke: '#d4dcf0', 'stroke-width': 2 }));
          /* ungefähre Anteile im Vollwaschmittel, nur diese vier Bestandteile gezählt: viel Enthärter, sehr wenig Enzyme */
          const Z = [24, 39, 25, 2], A = Z.flatMap((n, i) => Array(n).fill(i)), C = ['#7fb0ff', '#eef2fb', '#4fd494', '#ffc52e'], r = RND(11), K = []; for (let i = 0; i < 90; i++) { const c = sv('circle', { cx: 132 + r() * 156, cy: 70 + r() * 100, r: 3, fill: C[A[i]], style: 'transition:opacity .3s' }); s.append(c); K.push(c); }
          ['Tenside', 'Enthärter', 'Bleichmittel', 'Enzyme'].forEach((t, i) => { const g = sv('g', {}); g.append(sv('rect', { x: 322, y: 58 + i * 28, width: 96, height: 24, fill: 'transparent' }), sv('circle', { cx: 330, cy: 70 + i * 28, r: 5, fill: C[i] })); tx(g, 342, 75 + i * 28, t, 'sm', 'start'); s.append(g); tap(g, () => { K.forEach((c, j) => c.setAttribute('opacity', A[j] === i ? 1 : 0.12)); ctx.cap(`${t}: ${Z[i]} von 90 Körnchen`); }, t); }); return s; },
        ui: Task.match({ pairs: [['Tenside', 'lösen Fett vom Gewebe'], ['Enthärter', 'binden Calcium-Ionen'], ['Bleichmittel', 'oxidieren Farbflecken'], ['Enzyme', 'spalten Eiweißflecken']],
          ok: 'Früher waren Phosphate die Enthärter. Im Abwasser düngten sie Algen, manche Seen kippten um. Heute müssen Tenside biologisch abbaubar sein, und sparsames Dosieren schont die Gewässer.' })
      },
      {
        id: 'k5', pts: 2, erst: 1,
        q: 'Fett wird mit Natronlauge gekocht. Was entsteht?',
        how: 'Koche das Fett.',
        scene: ctx => {
          const s = XBILD(ctx, 'Becherglas mit Fett und Natronlauge auf dem Dreifuß über einem Brenner', 90, 350);
          xg(s, XBRENNER(240, 'r') + XDREIFUSS(240, 240, 150) + XBECHER(170, 116, 140, 120, 0.6, '#eef6ff', 0.5) + XL(370, 150, 'Becherglas', 312, 190, 'Fett und Natronlauge') + XL(370, 250, 'Dreifuß mit Drahtnetz', 316, 240) + XL(370, 330, 'Gasbrenner', 254, 340));
          const fl = sv('rect', { x: 172, y: 164, width: 136, height: 14, fill: '#d8c040', style: 'transition:opacity 3s' }); s.append(fl);
          const foam = sv('g', { opacity: 0, style: 'transition:opacity 3s' }); for (let i = 0; i < 14; i++) foam.append(sv('circle', { cx: 180 + i * 9.5, cy: 162 + (i % 2) * 4, r: 7, fill: '#eef2fb' })); s.append(foam);
          sbtn(ctx, 'Kochen', b2 => { b2.disabled = true; fl.setAttribute('opacity', 0); foam.setAttribute('opacity', 0.9); ctx.cap('Die Fettschicht verschwindet, es schäumt.'); });
          return s;
        },
        ui: Task.slots({ sym: false, html: 'Fett + Natronlauge → [[0]] + [[1]]',
          chips: [C('g', 'Glycerin'), C('s', 'Seife'), C('w', 'Wasser'), C('e', 'Ethanol')], want: [['g', 's'], ['g', 's']], distinct: [[0, 1]],
          ok: 'Die Verseifung ist eine Esterspaltung. Seifen sind die Natriumsalze der Fettsäuren.' })
      },
      {
        id: 'k6', pts: 2, erst: 2,
        q: 'Eine Büroklammer liegt auf dem Wasser und schwimmt. Bei welchem Tropfen sinkt sie, und warum?',
        how: 'Gib erst einen Tropfen Wasser zu, dann einen Tropfen Spülmittel.',
        scene: ctx => VERGL(ctx, 'Zwei Schalen mit Wasser, auf jeder liegt eine Büroklammer: eine bekommt Wasser, eine Spülmittel', 210, 230, 'Beobachtung', [['Tropfen Wasser', 'Ein Tropfen Wasser', 'die Klammer bleibt oben'], ['Tropfen Spülmittel', 'Ein Tropfen Spülmittel', 'die Klammer sinkt']], (i, f) => { const x = 24 + i * 246, y = i && f > 0.35 ? 296 + 84 * Math.min(1, (f - 0.35) / 0.6) : 296; let g = XBECHER(x, 270, 220, 124, 0.76, '#5f9fe8', 0.5);
            g += `<g transform="translate(${x + 78} ${y - 4})" fill="none" stroke="#e4e8f2" stroke-width="2.4" stroke-linecap="round"><path d="M14 9H50a4.5 4.5 0 0 0 0 -9H8a6 6 0 0 0 0 12H56"/></g>`;
            if (f && f < 0.35) g += `<path d="M${x + 180} ${230 + 170 * f}q-7 10 0 15q7 -5 0 -15" fill="${i ? '#7fe0a0' : '#8fc8ff'}"/>`;
            return g + `<text x="${x + 110}" y="426" font-size="14" fill="#dfe6f5" text-anchor="middle">Tropfen ${i ? 'Spülmittel' : 'Wasser'}</text>`; }),
        ui: Task.mc({ opts: [{ t: 'Das Spülmittel verringert die Oberflächenspannung.', ok: 1 }, { t: 'Das Spülmittel macht die Klammer deutlich schwerer.', fb: 'Ein Tropfen wiegt fast nichts.' }, { t: 'Das Spülmittel löst das Metall auf.', fb: 'Die Klammer bleibt unverändert.' }],
          ok: 'An der Oberfläche ziehen sich die Wassermoleküle zusammen wie eine Haut. Die Tenside unterbrechen diese Anziehung.' })
      },
      {
        id: 'k7', pts: 2, erst: 1,
        q: 'Für Mayonnaise rührt man Öl in Eigelb mit etwas Essig. Warum trennen sich Öl und Wasser nicht?',
        how: 'Rühre mit und ohne Eigelb.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Bechergläser mit Öl und Essig: links ohne, rechts mit Eigelb', 170, 270);
          xg(s, XBECHER(50, 224, 170, 170, 0.32, '#eef6ff') + `<rect x="54" y="300" width="162" height="42" fill="#d8c040" opacity=".8"/>` + XBECHER(300, 224, 170, 170, 0.75, '#f0e0a0') + `<text x="135" y="428" font-size="14" fill="#dfe6f5" text-anchor="middle">ohne Eigelb</text><text x="385" y="428" font-size="14" fill="#dfe6f5" text-anchor="middle">mit Eigelb</text>`
            + XL(250, 300, 'Öl', 214, 320) + XL(250, 370, 'Essig', 214, 370));
          const D = sv('g', { opacity: 0, style: 'transition:opacity 1.5s' }); const r = RND(5); for (let i = 0; i < 50; i++) D.append(sv('circle', { cx: 312 + r() * 146, cy: 270 + r() * 116, r: 3, fill: '#d8c040' })); s.append(D);
          sbtn(ctx, 'Rühren', b => { b.disabled = true; D.setAttribute('opacity', 1); ctx.cap('Vergleiche beide Gläser: Wo ist das Öl geblieben?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ein Emulgator im Eigelb umhüllt die Öltröpfchen.', ok: 1 }, { t: 'Essig löst das Öl.', fb: 'Ohne Eigelb trennt sich das Öl wieder ab.' }, { t: 'Das Öl wird beim kräftigen Rühren langsam zu Wasser.', fb: 'Das Öl bleibt Öl, es wird nur fein verteilt.' }],
          ok: 'Ein solches Gemisch heißt Emulsion. Der Emulgator im Eigelb heißt Lecithin, Milch ist eine Emulsion von Fett in Wasser.' })
      },
      {
        id: 'k8', pts: 2, erst: 3,
        q: 'Ein Fettfleck soll aus dem Stoff. Welche Flüssigkeit löst ihn?',
        how: 'Tippe auf eine Flasche.',
        scene: ctx => {
          const s = board(ctx, 420, 240, 'Drei Flaschen: Wasser, Waschbenzin, Spülwasser, darunter ein Stoff mit Fettfleck');
          s.append(sv('path', { d: 'M56 172q40 -7 78 -2t80 -2t76 1t74 -1q3 24 -1 49q-40 4 -76 0t-78 1t-76 -1t-76 1q-4 -24 -1 -46z', fill: '#c8d2e6' }), sv('path', { d: 'M96 176q-8 16 2 36M318 175q10 18 0 36', fill: 'none', stroke: '#9aa8c8', 'stroke-width': 2 })); const fl = sv('ellipse', { cx: 210, cy: 198, rx: 40, ry: 14, fill: '#b08a3a', opacity: 0.8, style: 'transition:opacity 1.2s' }); s.append(fl); const tr = sv('circle', { r: 6, fill: '#7fb0ff', opacity: 0, style: 'transition:transform .7s' }); s.append(tr); tx(s, 210, 236, 'Stoff mit Fettfleck', 'dim sm');
          [['Wasser', '#7fb0ff', 'polar, nur H-Brücken unter sich'], ['Waschbenzin', '#eef2fb', 'unpolar, wie das Fett'], ['Spülwasser', '#a0e0c0', 'Wasser mit Tensiden']].forEach(([n, c, h], i) => { const x = 90 + i * 120, g = sv('g', {}); { const q = sv('g', {}); q.innerHTML = `<ellipse cx="${x}" cy="132" rx="32" ry="4" fill="#070b1a" opacity=".6"/><path d="M${x - 26} 80q0 -14 16 -20v-14h20v14q16 6 16 20v44q0 7 -7 7h-38q-7 0 -7 -7z" fill="#d6e6ff" fill-opacity=".14" stroke="#d6e6ff" stroke-width="1.6"/><path d="M${x - 24} 82h48v41q0 6 -6 6h-36q-6 0 -6 -6z" fill="${c}" fill-opacity=".6"/><path d="M${x - 19} 80v42" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/><rect x="${x - 12}" y="30" width="24" height="17" rx="3" fill="${['#3f6fc0', '#c0302a', '#2f9a5a'][i]}"/><rect x="${x - 13}" y="92" width="30" height="22" rx="2" fill="#f4f1ea"/>` + (i === 2 ? [[-12, 80], [-3, 77], [7, 80], [15, 78]].map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="5" fill="#fff" fill-opacity=".5" stroke="#d6e6ff"/>`).join('') : ''); const z = sv('g', {}); if (i === 1) { ghsIn(z, 'flamme', x + 2, 103, 20); } else z.innerHTML = `<path d="M${x + 2} 95c-6 8 -6 14 0 15c6 -1 6 -7 0 -15z" fill="${i ? '#2f9a5a' : '#3f6fc0'}"/>`; g.append(q, z); } s.append(g); tx(s, x, 152, n, 'sm'); tap(g, () => { fl.style.transition = 'none'; fl.setAttribute('opacity', 0.8); tr.setAttribute('fill', c === '#eef2fb' ? '#c8d2e6' : c); tr.setAttribute('cx', x); tr.setAttribute('cy', 140); tr.setAttribute('opacity', 1); tr.style.transform = ''; requestAnimationFrame(() => { tr.style.transform = `translate(${210 - x}px, 56px)`; }); ctx.later(() => { tr.setAttribute('opacity', 0); fl.style.transition = 'opacity 1.2s'; fl.setAttribute('opacity', i ? 0.08 : 0.8); ctx.cap(`${n}: ${h}. ${i ? 'Der Fleck verschwindet.' : 'Der Fleck bleibt.'}`); }, 750); }, n); });
          return s;
        },
        ui: Task.classify({ cats: ['löst den Fleck', 'löst ihn nicht'],
          items: [{ t: 'Wasser', a: 1 }, { t: 'Waschbenzin', a: 0 }, { t: 'Spülwasser', a: 0 }],
          ok: 'Gleiches löst sich in Gleichem: Unpolares Benzin löst das unpolare Fett. Spülwasser schafft es über Micellen.' })
      },
      {
        id: 'k9', pts: 2, erst: 1,
        q: 'Margarine wird aus flüssigen Pflanzenölen hergestellt. Was geschieht bei der Fetthärtung?',
        how: 'Gib Wasserstoff zu.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine C=C-Doppelbindung nimmt Wasserstoff auf');
          const L = ftx(s, 210, 70, '–CH=CH–', 'big'); const R = ftx(s, 210, 124, '', 'big');
          sbtn(ctx, 'Wasserstoff zugeben', b => { b.disabled = true; R.remove(); ftx(s, 210, 124, '–CH₂–CH₂–', 'big g'); ctx.cap('Vergleiche die Kette mit vorher.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wasserstoff wird an Doppelbindungen addiert.', ok: 1 }, { t: 'Das Öl wird gekühlt.', fb: 'Gekühltes Öl wird beim Erwärmen wieder flüssig.' }, { t: 'Glycerin wird aus dem Fettmolekül abgespalten.', fb: 'Das Fettmolekül bleibt ein Triglycerid.' }],
          ok: 'Aus ungesättigten werden gesättigte Fettsäure-Reste. Die Ketten liegen dichter, die Schmelztemperatur steigt.' })
      }
    ]
  },
  {
    block: 5, title: 'Zucker', sub: 'C10 SG 6',
    steps: [
      /*@ein*/
      { id: 'zl1e1', pts: 1, ein: 1, erst: { max: 1 }, vor: { q: 'Brot schmeckt am Anfang kaum süß. Was geschieht, wenn man es eine Minute lang kaut?', o: ['Es schmeckt süßer.', 'Es bleibt gleich.', 'Es schmeckt sauer.'] },
        q: 'Kaut man ein Stück Brot lange, schmeckt es plötzlich süß. Warum?',
        how: 'Kaue länger.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Stück Brot und eine Geschmacksanzeige von neutral bis süß');
          { const b = sv('g', {}); b.innerHTML = '<ellipse cx="124" cy="150" rx="82" ry="9" fill="#d4dcf0"/><ellipse cx="124" cy="147" rx="62" ry="5" fill="#8f9cc0"/><path d="M66 144V92q-16 -8 -8 -28q10 -22 66 -22t66 22q8 20 -8 28v52z" fill="#9a5a24"/><path d="M74 138V87q-15 -6 -8 -20q9 -17 58 -17t58 17q7 14 -8 20v51z" fill="#f0d8a4"/>' + [...Array(26)].map((_, i) => `<ellipse cx="${82 + (i * 31) % 86}" cy="${62 + (i * 19) % 70}" rx="${1.6 + i % 3}" ry="${1.2 + i % 2}" fill="#d0ac6c"/>`).join(''); s.append(b); }
          s.append(sv('rect', { x: 230, y: 80, width: 160, height: 16, rx: 8, fill: '#2c2080' })); const bar = sv('rect', { x: 230, y: 80, height: 16, rx: 8, fill: '#ffc52e' }); s.append(bar); tx(s, 230, 118, 'neutral', 'dim sm', 'start'); tx(s, 390, 118, 'süß', 'dim sm', 'end');
          const set = t => bar.setAttribute('width', 10 + t * 2.5); slider(ctx, { label: 'Kauzeit', min: 0, max: 60, step: 10, value: 0, fmt: v => v + ' s', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ein Enzym im Speichel spaltet Stärke in süße Zuckerbausteine.', ok: 1 }, { t: 'Im Brot ist Zucker versteckt, der erst später schmeckt.', fb: 'Brot enthält kaum Zucker, aber viel Stärke.' }, { t: 'Die Zunge wird müde.', fb: 'Dann schmeckte man weniger, nicht süßer.' }],
          ok: 'Stärke ist ein Vielfachzucker aus Glucose. Ihre Riesenmoleküle schmecken nicht süß, die abgespaltenen kleinen Zucker schon.' })
      },
      /*@/ein*/
      {
        id: 'zu1', pts: 2, erst: 1,
        q: 'Haushaltszucker, Saccharose, ist aus kleineren Zuckerbausteinen zusammengesetzt. Aus wie vielen?',
        how: 'Verbinde die beiden Ringe.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Glucose-Ring und Fructose-Ring verbinden sich unter Abspaltung von Wasser zu Saccharose');
          /* Ringe mit Ring-Sauerstoff (Norbert, 12.12.2026: „Auch das ist falsch“): Glucose-Sechsring, O zwischen C5 und C1; Fructose-Fünfring, O zwischen C2 und C5. Verknüpft wird C1 der Glucose über ein O-Atom mit C2 der Fructose. */
          const poly = (g, cx, cy, r, n, a0) => [...Array(n).keys()].map(i => { const a = a0 + i * 2 * Math.PI / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
          const ringO = (g, p) => { g.append(sv('circle', { cx: p[0], cy: p[1], r: 9, fill: '#1b1070' })); const t = tx(g, p[0], p[1] + 5, 'O', 'r sm'); t.setAttribute('style', 'font-weight:700'); };
          const G = sv('g', {}), F = sv('g', { style: 'transition:transform 1.2s' }); s.append(G, F);
          const PG = poly(G, 130, 95, 40, 6, -Math.PI / 2); G.append(sv('polygon', { points: PG.map(p => p.join(',')).join(' '), fill: 'rgba(127,176,255,.1)', stroke: '#eef2fb', 'stroke-width': 2.4 })); ringO(G, PG[1]); tx(G, 130, 164, 'Glucose', 'y sm');
          const PF = poly(F, 300, 100, 34, 5, -Math.PI / 2); F.append(sv('polygon', { points: PF.map(p => p.join(',')).join(' '), fill: 'rgba(127,176,255,.1)', stroke: '#eef2fb', 'stroke-width': 2.4 })); ringO(F, PF[0]); tx(F, 300, 164, 'Fructose', 'y sm');
          const c1 = PG[2], c2 = PF[4], oh = sv('g', { style: 'transition:opacity .6s' }), ho = sv('g', { style: 'transition:opacity .6s' }); s.append(oh); F.append(ho);
          oh.append(sv('line', { x1: c1[0], y1: c1[1], x2: c1[0] + 16, y2: c1[1] + 10, stroke: '#eef2fb', 'stroke-width': 2.4 })); grp(oh, c1[0], c1[1], c1[0] + 16, c1[1] + 10, 'OH', 'sm');
          ho.append(sv('line', { x1: c2[0], y1: c2[1], x2: c2[0] - 16, y2: c2[1] + 4, stroke: '#eef2fb', 'stroke-width': 2.4 })); grp(ho, c2[0], c2[1], c2[0] - 16, c2[1] + 4, 'OH', 'sm');
          tx(s, c1[0] - 8, c1[1] - 4, 'C1', 'dim sm', 'end'); tx(F, c2[0] + 8, c2[1] + 18, 'C2', 'dim sm', 'start');
          const B = sv('g', { opacity: 0, style: 'transition:opacity .8s' }), w = tx(s, 210, 186, '', 'b sm'); s.append(B);
          const c2n = [c2[0] - 40, c2[1]], om = [(c1[0] + c2n[0]) / 2, (c1[1] + c2n[1]) / 2 + 8];
          B.append(sv('path', { d: `M${c1[0].toFixed(1)} ${c1[1].toFixed(1)}L${om[0].toFixed(1)} ${om[1].toFixed(1)}L${c2n[0].toFixed(1)} ${c2n[1].toFixed(1)}`, fill: 'none', stroke: '#eef2fb', 'stroke-width': 2.4 })); ringO(B, om);
          sbtn(ctx, 'Verbinden', bt => { bt.disabled = true; oh.setAttribute('opacity', 0); ho.setAttribute('opacity', 0); F.style.transform = 'translate(-40px,0)';
            ctx.later(() => { B.setAttribute('opacity', 1); w.textContent = 'H₂O wird abgespalten'; ctx.cap('C1 der Glucose und C2 der Fructose sind jetzt über ein O-Atom verbunden: Saccharose, ein Zweifachzucker.'); }, REDUCED ? 50 : 1200); });
          return s;
        },
        ui: Task.num({ sym: 'Bausteine', v: 2, tol: 0, nopm: true, diag: v => v === 1 ? 'Verbinde die beiden Ringe und zähle.' : null,
          ok: 'Einfachzucker haben einen Baustein (Glucose, Fructose), Zweifachzucker zwei (Saccharose), Vielfachzucker sehr viele (Stärke).' })
      },
      {
        id: 'zl1', pts: 2, erst: 3,
        q: 'Einfachzucker oder Zweifachzucker?<span style="display:block;margin-top:.45em;font-weight:400;font-size:.86em;color:var(--ink2)">Einfachzucker heißen Monosaccharide, Zweifachzucker Disaccharide.</span>',
        how: 'Tippe auf einen Zucker.',
        scene: ctx => { const s = board(ctx, 420, 200, 'Glucose als Sechsring, Fructose als Fünfring, Saccharose aus beiden Ringen'); ring(s, 70, 80, 36, 6, 'Glucose'); ring(s, 190, 80, 32, 5, 'Fructose'); ring(s, 300, 80, 30, 6); ring(s, 383, 80, 28, 5, '', 0); s.append(sv('path', { d: 'M326 95L334.7 92.7M346 84.7L356.4 71.3', fill: 'none', stroke: '#eef2fb', 'stroke-width': 2.4 })); tx(s, 341, 96, 'O', 'r sm').setAttribute('style', 'font-weight:700'); tx(s, 340, 140, 'Saccharose', 'y');
          [[20, 100, 'Glucose: ein Sechsring'], [146, 90, 'Fructose: ein Fünfring'], [262, 156, 'Saccharose: zwei Ringe, über ein O-Atom verbunden']].forEach(([x, w, t]) => { const r = sv('rect', { x, y: 30, width: w, height: 120, rx: 10, fill: '#ffc52e', opacity: 0, style: 'transition:opacity .3s' }); s.insertBefore(r, s.firstChild); const h = sv('rect', { x, y: 30, width: w, height: 120, fill: 'transparent' }); s.append(h); tap(h, () => { [...s.querySelectorAll('rect[fill="#ffc52e"]')].forEach(q => q.setAttribute('opacity', q === r ? 0.1 : 0)); ctx.cap(t); }, t.split(':')[0]); }); return s; },
        ui: Task.classify({ cats: ['Monosaccharid', 'Disaccharid'],
          items: [{ t: 'Glucose (Traubenzucker)', a: 0 }, { t: 'Fructose (Fruchtzucker)', a: 0 }, { t: 'Saccharose (Haushaltszucker)', a: 1 }],
          ok: 'Saccharose besteht aus je einem Glucose- und einem Fructose-Baustein. Die Ringe bilden sich, wenn eine OH-Gruppe die eigene Carbonylgruppe angreift.' })
      },
      {
        id: 'zu2', pts: 2, erst: 1,
        q: 'Fehling-Lösung ist tiefblau. Erhitzt man sie mit einem Stoff, der eine Aldehydgruppe –CHO trägt, entsteht ein ziegelroter Niederschlag. Welche Probe ist positiv?',
        how: 'Erhitze die beiden Reagenzgläser.',
        scene: ctx => {
          const s = XBILD(ctx, 'Zwei Reagenzgläser mit Fehling-Lösung im Wasserbad auf der Heizplatte: links mit Ethanal, rechts mit Ethanol', 110, 330);
          const d = xg(s, ''); let an = false;
          const z = () => { d.innerHTML = XHEIZ(90, 350, 340, an) + XBECHER(100, 250, 320, 100, 0.65, '#7fb0ff', 0.35) + XRG(190, 190, 150, 40, 0.55, an ? '#c0502a' : '#2a6fd8', 0.85) + XRG(330, 190, 150, 40, 0.55, '#2a6fd8', 0.85)
              + `<text x="190" y="176" font-size="13" fill="#dfe6f5" text-anchor="middle">Ethanal, CH₃–CHO</text><text x="330" y="160" font-size="13" fill="#dfe6f5" text-anchor="middle">Ethanol, CH₃–CH₂–OH</text>` + XL(440, 420, 'Heizplatte', 430, 380) + XL(440, 300, 'Wasserbad', 418, 320); };
          z();
          sbtn(ctx, 'Erhitzen', b => { b.disabled = true; an = true; z(); ctx.cap('Nur links entsteht der ziegelrote Niederschlag.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ethanal: Es trägt eine Aldehydgruppe.', ok: 1 }, { t: 'Ethanol: Es ist ein Alkohol.', fb: 'Ethanol hat eine Hydroxygruppe, keine Aldehydgruppe.' }, { t: 'Beide gleich', fb: 'Erhitze und vergleiche die Farben.' }],
          ok: 'Die Fehling-Probe zeigt Aldehydgruppen an. Glucose ist positiv: In Wasser öffnet sich ein Teil ihrer Ringe zu einer Kette mit Aldehydgruppe.' })
      },
      {
        id: 'zl2', pts: 2, erst: 2,
        q: 'Glucose reduziert Fehling-Lösung, Saccharose nicht. Warum?',
        how: 'Tippe auf ein Reagenzglas.',
        scene: ctx => { const s = XBILD(ctx, 'Fehling-Probe in zwei Reagenzgläsern im Ständer: mit Glucose ziegelrot, mit Saccharose blau', 130, 310);
          xg(s, XRGST(160, 2, 200)); const mk = XMARK(s);
          [[160, '#b8461e', 0.9, 'Glucose', 'Ein Teil der Ringe öffnet sich: Eine Aldehydgruppe –CHO liegt frei.'], [360, '#3a8fd8', 0.6, 'Saccharose', 'Hier bleibt jeder Ring geschlossen.']].forEach(([x, c, op, n, t]) => { const g = sv('g', {}); g.append(sv('rect', { x: x - 50, y: 210, width: 100, height: 186, fill: 'transparent' })); xg(g, XRG(x, 220, 172, 46, 0.55, c, op) + `<text x="${x}" y="428" font-size="14" fill="#dfe6f5" text-anchor="middle">${n}</text>`); s.append(g); tap(g, () => { mk(x - 50, 206, 100, 232); ctx.cap(t); }, n); }); return s; },
        ui: Task.mc({ opts: [{ t: 'Saccharose hat keine offene Aldehydgruppe.', ok: 1 }, { t: 'Saccharose ist nicht süß.', fb: 'Der Geschmack sagt nichts über die Reaktion.' }, { t: 'Saccharose löst sich überhaupt nicht in Wasser.', fb: 'Haushaltszucker löst sich sehr gut.' }],
          ok: 'Im Wasser öffnet sich ein kleiner Teil der Glucose-Ringe zur Kette mit Aldehydgruppe. Bei Saccharose ist das blockiert.' })
      },
      {
        id: 'zl3', pts: 2, erst: 4,
        q: 'Iod-Kaliumiodid-Lösung färbt sich mit Stärke blauviolett. In welchen Proben?',
        how: 'Tippe auf eine Probe.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Vier Proben mit Iod-Lösung');
          [['Kartoffel', '#2a1a5a'], ['Nudel', '#2a1a5a'], ['Traubenzucker', '#b8862a'], ['Haushaltszucker', '#b8862a']].forEach(([n, c], i) => { const x = 66 + i * 96, g = sv('g', {}); { const q = sv('g', {}); q.innerHTML = `<ellipse cx="${x}" cy="108" rx="43" ry="14" fill="#8f9cc0" fill-opacity=".35" stroke="#d6e6ff" stroke-width="1.6"/>` + ['<path d="M-32 96q-4 -22 18 -30q28 -8 42 8q10 16 -2 28q-16 12 -36 8q-18 -2 -22 -14z" fill="#a8763c"/><path d="M-27 95q-2 -18 16 -24q24 -6 35 7q8 13 -2 21q-14 9 -31 6q-15 -1 -18 -10z" fill="#f2e2a8"/>', '<path d="M-34 70l14 8l12 4h16l12 -4l14 -8l-4 16l4 18l-14 -8l-12 -4h-16l-12 4l-14 8l4 -18z" fill="#f0d078"/><path d="M-8 82v10M-3 82v10M3 82v10M8 82v10M-30 78l12 6M30 78l-12 6M-30 96l12 -5M30 96l-12 -5" stroke="#c89a3a" stroke-width="1.6"/>', '<path d="M-34 106q12 -30 34 -34q22 4 34 34q-34 12 -68 0z" fill="#f4f4f8"/>' + [...Array(18)].map((_, i) => `<circle cx="${-22 + (i * 17) % 44}" cy="${92 + (i * 7) % 16}" r="1.2" fill="#b9c0cc"/>`).join(''), '<path d="M-22 78l22 -10l22 10l-22 10z" fill="#fcfcff"/><path d="M-22 78l22 10v24l-22 -10z" fill="#d8dce8"/><path d="M22 78l-22 10v24l22 -10z" fill="#b4bacb"/>'][i].replace(/^/, `<g transform="translate(${x} 0)">`) + '</g>'; g.append(q); } const d = sv('ellipse', { cx: x, cy: [88, 88, 86, 79][i], rx: 13, ry: [8, 7, 7, 5][i], fill: '#c89040', opacity: 0.92, style: 'transition:fill .8s' }); g.append(d); s.append(g); tx(s, x, 146, n, 'sm'); tap(g, () => { d.setAttribute('fill', c); ctx.cap(c === '#2a1a5a' ? `${n}: blauviolett` : `${n}: bleibt braun`); }, n); });
          return s;
        },
        ui: Task.classify({ cats: ['blauviolett', 'bleibt braun'],
          items: [{ t: 'Kartoffel', a: 0 }, { t: 'Nudel', a: 0 }, { t: 'Traubenzucker', a: 1 }, { t: 'Haushaltszucker', a: 1 }],
          ok: 'Stärke-Moleküle sind zu Schrauben gewunden. In diese Schrauben lagern sich die Iod-Teilchen ein, das ergibt die Farbe.' })
      },
      {
        id: 'zl4', pts: 2, erst: 1,
        q: 'Stärke und Cellulose sind beide aus Glucose gebaut. Warum kann der Mensch Cellulose nicht verdauen?',
        how: 'Vergleiche die Verknüpfungen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Zwei Ketten aus Glucose-Ringen: Stärke gewunden, Cellulose gestreckt');
          tx(s, 40, 60, 'Stärke', 'y', 'start'); tx(s, 40, 130, 'Cellulose', 'g', 'start');
          const ringF = (x, y) => { const P = []; for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + k * Math.PI / 3; P.push([x + 14 * Math.cos(a), y - 14 * Math.sin(a)]); } s.append(sv('polygon', { points: P.map(p => p.join(',')).join(' '), fill: 'rgba(127,176,255,.1)', stroke: '#eef2fb', 'stroke-width': 2.4 }), sv('circle', { cx: P[1][0], cy: P[1][1], r: 9, fill: '#1b1070' })); tx(s, P[1][0], P[1][1] + 5, 'O', 'r sm').setAttribute('style', 'font-weight:700'); };
          /* Brücke C1–O–C4 zwischen zwei Ringen */
          const bo = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), dx = (x2 - x1) / L * 7, dy = (y2 - y1) / L * 7, mx = (x1 + x2) / 2, my = (y1 + y2) / 2; [[x1, y1, mx - dx, my - dy], [mx + dx, my + dy, x2, y2]].forEach(p => s.append(sv('line', { x1: p[0].toFixed(1), y1: p[1].toFixed(1), x2: p[2].toFixed(1), y2: p[3].toFixed(1), stroke: '#eef2fb', 'stroke-width': 2 }))); tx(s, mx.toFixed(1), (my + 5).toFixed(1), 'O', 'r sm').setAttribute('style', 'font-weight:700'); };
          for (let i = 0; i < 5; i++) { const x = 182 + i * 54, y1 = 60 - Math.sin(i * 0.9) * 14, y0 = 60 - Math.sin((i - 1) * 0.9) * 14; ring(s, x, y1, 14, 6); if (i) bo(x - 54 + 12.1, y0 + 7, x - 12.1, y1 - 7); if (i % 2) ringF(x, 126); else ring(s, x, 126, 14, 6); if (i) { const yy = i % 2 ? 133 : 119; bo(x - 54 + 12.1, yy, x - 12.1, yy); } }
          tx(s, 40, 82, 'gewunden', 'dim sm', 'start'); tx(s, 40, 152, 'jeder 2. Ring gedreht', 'dim sm', 'start');
          tx(s, 210, 176, 'gleiche Bausteine, andere Verknüpfung', 'dim sm');
          sbtn(ctx, 'Verdauungsenzym ansetzen', b => { b.disabled = true; [...s.querySelectorAll('line')].filter(l => +l.getAttribute('y1') < 100).forEach(l => { l.setAttribute('stroke', '#ff8a80'); l.setAttribute('stroke-dasharray', '3 4'); }); ctx.cap('Vergleiche: Wo hat das Enzym gespalten, wo nicht?'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Uns fehlt das passende Enzym zum Spalten.', ok: 1 }, { t: 'Cellulose besteht in Wahrheit aus Fructose.', fb: 'Auch Cellulose ist aus Glucose gebaut.' }, { t: 'Cellulose ist giftig.', fb: 'Als Ballaststoff ist sie sogar nützlich.' }],
          ok: 'Rinder können Cellulose nutzen, weil Mikroorganismen in ihrem Magen das passende Enzym besitzen.' })
      },
      {
        id: 'l5', pts: 2, erst: 1,
        q: 'Bei der Fotosynthese gilt: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂. Wie viel Gramm CO₂ braucht eine Pflanze für 180 g Glucose? M(CO₂) = 44 g/mol.',
        how: 'Lass die Sonne scheinen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Blatt in der Sonne nimmt CO₂ auf');
          const sun = sv('circle', { cx: 60, cy: 50, r: 24, fill: '#ffc52e', opacity: 0.3, style: 'transition:opacity 1s' }); s.append(sun);
          s.append(sv('path', { d: 'M120 150q60 -100 150 -60q-40 80 -150 60z', fill: '#4fa060' }), sv('path', { d: 'M120 150q70 -40 150 -60', fill: 'none', stroke: '#2a6a3a', 'stroke-width': 2 }));
          qbox(ctx, s, 300, 120, 110, 'CO₂ für 180 g', 'm = ?', 'm = 264 g');
          sbtn(ctx, 'Sonne', b => { b.disabled = true; sun.setAttribute('opacity', 1); ctx.cap('Das Blatt baut Glucose auf.'); });
          return s;
        },
        done: REV,
        ui: Task.num({ sym: '<i>m</i>', post: 'g', v: 264, tol: 0.5, nopm: true, diag: v => v === 44 ? 'Für 1 mol Glucose braucht man 6 mol CO₂.' : v === 180 ? 'Die Masse der Glucose ist nicht die Masse des CO₂.' : null,
          ok: `${Z('6 mol CO₂ = 6 · 44 g = 264 g')}. Die Glucose wiegt weniger, weil Sauerstoff frei wird. Wasser liefert den Rest der Masse.` })
      },
      {
        id: 'zl6', pts: 2, erst: 1,
        q: 'Saccharose wird mit verdünnter Säure erhitzt. Danach fällt die Fehling-Probe positiv aus. Was ist geschehen?',
        how: 'Erhitze die Lösung.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Saccharose wird in zwei Ringe gespalten');
          const a = sv('g', { style: 'transition:transform 1.2s' }), b = sv('g', { style: 'transition:transform 1.2s' }); ring(a, 170, 80, 28, 6); ring(b, 256, 80, 26, 5, '', 0); s.append(a, b);
          /* C1 der Glucose –O– C2 der Fructose; nach der Spaltung trägt jeder Ring dort eine OH-Gruppe */
          const br = sv('g', {}); br.append(sv('path', { d: 'M194.2 94L204.7 91.7M218.3 84.5L231.3 72', fill: 'none', stroke: '#eef2fb', 'stroke-width': 2.4 })); tx(br, 212.5, 95, 'O', 'r sm').setAttribute('style', 'font-weight:700'); s.append(br);
          const oh = (g, x1, y1, x2, y2) => { g.append(sv('line', { x1, y1, x2, y2, stroke: '#eef2fb', 'stroke-width': 2.4 })); grp(g, x1, y1, x2, y2, 'OH', 'sm'); };
          sbtn(ctx, 'Erhitzen', b2 => { b2.disabled = true; br.remove(); oh(a, 194.2, 94, 210.2, 104); oh(b, 231.3, 72, 215.3, 68); a.setAttribute('transform', 'translate(-40 0)'); b.setAttribute('transform', 'translate(40 0)'); ctx.cap('Die Verbindung zwischen den Ringen ist gespalten.'); });
          return s;
        },
        ui: Task.slots({ sym: false, html: 'Saccharose + Wasser → [[0]] + [[1]]',
          chips: [C('g', 'Glucose'), C('f', 'Fructose'), C('st', 'Stärke'), C('e', 'Ethanol')], want: [['g', 'f'], ['g', 'f']], distinct: [[0, 1]],
          ok: 'Die Säure katalysiert eine Hydrolyse. Die freie Glucose hat wieder eine offene Aldehydform und reduziert Fehling-Lösung.' })
      },
      {
        id: 'zl7', pts: 2, erst: 2,
        q: 'Zucker löst sich sehr gut in Wasser, Fett gar nicht. Woran liegt das?',
        how: 'Tippe auf ein Molekül.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Glucose-Ring mit OH-Gruppen, daneben eine lange Fettsäurekette');
          const g1 = sv('g', {}); ring(g1, 110, 86, 34, 6); [[139, 103, 160, 115, 'OH', 174, 122], [110, 120, 110, 142, 'OH', 110, 158], [81, 103, 60, 115, 'OH', 46, 122], [81, 69, 60, 57, 'OH', 46, 57], [110, 52, 110, 34, 'CH₂OH', 110, 28]].forEach(([x1, y1, x2, y2, t, x, y]) => { g1.append(sv('line', { x1, y1, x2, y2, stroke: '#eef2fb', 'stroke-width': 2 })); grp(g1, x1, y1, x2, y2, t, 'r sm', t === 'CH₂OH' ? 'HOH₂C' : undefined); }); g1.append(sv('rect', { x: 26, y: 14, width: 170, height: 150, fill: 'transparent' })); s.append(g1); tap(g1, () => ctx.cap('Glucose: fünf OH-Gruppen, vier am Ring und eine in der CH₂OH-Gruppe'), 'Glucose');
          const g2 = sv('g', {}); skel(g2, zig(240, 86, 10, 16, 8), '#ffc52e', 3); s.append(g2); tap(g2, () => ctx.cap('Fettsäure-Rest: lange unpolare Kette'), 'Fett');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'OH-Gruppen bilden Wasserstoffbrücken mit Wasser.', ok: 1 }, { t: 'Zucker-Moleküle sind geladen und ziehen Wasser an.', fb: 'Glucose ist ein Molekül, kein Ion.' }, { t: 'Fett ist schwerer als Wasser.', fb: 'Fett schwimmt sogar oben.' }],
          ok: 'Polare Gruppen machen ein Molekül hydrophil, lange Kohlenwasserstoffketten lipophil.' })
      }
    ]
  }
];