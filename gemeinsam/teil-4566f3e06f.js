'use strict';/*teil*/

const ALLCOURSE = [
  /* ================= Lernbereich 1: Wahrnehmung und Bedürfnisse ================= */
  {
    block: 0, title: 'Mit allen Sinnen', sub: 'E5 1',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Mit welchem Sinnesorgan nimmst du was wahr?',
        how: 'Tippe auf die Dinge.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Fünf Dinge: eine Glocke, eine Rose, eine Zitrone, eine Kastanie in der Schale und eine Laterne');
          const X = [48, 130, 212, 294, 376], N = ['Glocke', 'Rose', 'Zitrone', 'Kastanie', 'Laterne'];
          X.forEach((x, i) => { s.append(sv('rect', { x: x - 38, y: 8, width: 76, height: 136, rx: 10, fill: '#0c0640', stroke: '#3f44a0' })); tx(s, x, 166, N[i], 'dim sm'); });
          /* Glocke */
          const bell = sv('g', { style: 'transition:transform .25s' }); bell.append(sv('path', { d: 'M48 40v8', stroke: '#c8a060', 'stroke-width': 3 }), sv('path', { d: 'M30 92C30 66 36 50 48 50S66 66 66 92L72 100H24Z', fill: '#e0b44a', stroke: '#8a6a1c', 'stroke-width': 2, 'stroke-linejoin': 'round' }), sv('circle', { cx: 48, cy: 106, r: 6, fill: '#8a6a1c' })); s.append(bell);
          const wav = sv('path', { d: 'M14 70q-6 16 0 32M82 70q6 16 0 32M8 62q-10 24 0 48M88 62q10 24 0 48', fill: 'none', stroke: '#7fb0ff', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0 }); s.append(wav);
          /* Rose */
          s.append(sv('path', { d: 'M130 132V78', stroke: '#4fa45f', 'stroke-width': 3 }), sv('path', { d: 'M130 112q-16 -4 -18 -16q14 0 18 16Z', fill: '#4fa45f' }));
          [[-9, 0, 11], [9, 0, 11], [0, -8, 11], [0, 6, 10]].forEach(([a, b, r]) => s.append(sv('circle', { cx: 130 + a, cy: 66 + b, r, fill: '#d94a6a', stroke: '#8a1f3a', 'stroke-width': 1.2 }))); s.append(sv('path', { d: 'M124 64q6 -8 12 0q-6 6 -12 0Z', fill: '#8a1f3a' }));
          const duft = [0, 1, 2].map(i => { const p = sv('path', { d: 'M0 0c-6 -6 6 -10 0 -16c-6 -6 6 -10 0 -16', fill: 'none', stroke: '#ff9fb8', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0 }); s.append(p); return p; });
          /* Zitrone */
          s.append(sv('path', { d: 'M186 82C186 64 200 56 212 56S238 64 238 82S226 108 212 108S186 100 186 82Z', fill: '#ffd75e', stroke: '#c8a020', 'stroke-width': 2 }), sv('path', { d: 'M182 82l6 -2M242 82l-6 -2', stroke: '#c8a020', 'stroke-width': 3, 'stroke-linecap': 'round' }));
          const drop = sv('path', { d: 'M0 -6c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8Z', fill: '#fff4a0', opacity: 0 }); s.append(drop);
          /* Kastanie */
          const shell = sv('g', {}); for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9; shell.append(sv('path', { d: `M${(294 + 26 * Math.cos(a)).toFixed(1)} ${(80 + 26 * Math.sin(a)).toFixed(1)}l${(9 * Math.cos(a)).toFixed(1)} ${(9 * Math.sin(a)).toFixed(1)}`, stroke: '#6fbf5a', 'stroke-width': 2, 'stroke-linecap': 'round' })); }
          shell.append(sv('circle', { cx: 294, cy: 80, r: 26, fill: '#4f8f3f', stroke: '#6fbf5a', 'stroke-width': 2 }), sv('circle', { cx: 294, cy: 82, r: 15, fill: '#7a3f1c', stroke: '#4a2410', 'stroke-width': 1.5 }), sv('path', { d: 'M286 88q8 6 16 0', fill: '#d9b48a' })); s.append(shell);
          /* Laterne */
          const lg = sv('circle', { cx: 376, cy: 80, r: 40, fill: glowDef(s, '#ffe9a0', gid('l')), opacity: 0 }); s.append(lg);
          s.append(sv('path', { d: 'M376 30v10', stroke: '#c8a060', 'stroke-width': 3 }), sv('rect', { x: 360, y: 40, width: 32, height: 8, rx: 2, fill: '#8a5a2c' }), sv('rect', { x: 360, y: 104, width: 32, height: 8, rx: 2, fill: '#8a5a2c' }));
          const glas = sv('rect', { x: 362, y: 48, width: 28, height: 56, fill: '#2a3560', stroke: '#c8a060', 'stroke-width': 2 }); s.append(glas);
          let t = 0, on = { r: 0 }; ctx.add({ tick(dt) { t += dt; if (!on.r) return; duft.forEach((p, i) => { const k = REDUCED ? 0.4 : (t * 0.4 + i / 3) % 1; p.setAttribute('transform', `translate(${124 + i * 6} ${52 - k * 30})`); p.setAttribute('opacity', (0.9 * (1 - k)).toFixed(2)); }); } });
          const hit = (i, cap, f) => { const r = sv('rect', { x: X[i] - 38, y: 8, width: 76, height: 136, rx: 10, fill: 'transparent' }); s.append(r); tap(r, () => { ctx.cap(cap); f(); }, N[i]); };
          hit(0, 'Bim, bam! Die Glocke klingt.', () => { wav.setAttribute('opacity', 1); bell.style.transformOrigin = '48px 44px'; bell.style.transform = 'rotate(14deg)'; ctx.later(() => { bell.style.transform = 'rotate(-10deg)'; }, 250); ctx.later(() => { bell.style.transform = ''; wav.setAttribute('opacity', 0); }, 600); });
          hit(1, 'Die Rose duftet.', () => { on.r = 1; });
          hit(2, 'Sauer! Schon beim Hinsehen läuft einem das Wasser im Mund zusammen.', () => { drop.setAttribute('opacity', 1); play(ctx, 0.8, k => drop.setAttribute('transform', `translate(212 ${lerp(108, 138, k * k).toFixed(1)})`), () => drop.setAttribute('opacity', 0)); });
          hit(3, 'Außen stachelig, innen glatt und glänzend.', () => { shell.style.transition = 'transform .2s'; shell.style.transformOrigin = '294px 80px'; shell.style.transform = 'scale(1.08)'; ctx.later(() => { shell.style.transform = ''; }, 220); });
          hit(4, 'Ein warmes, helles Licht.', () => { const a = lg.getAttribute('opacity') === '1'; lg.setAttribute('opacity', a ? 0 : 1); glas.setAttribute('fill', a ? '#2a3560' : '#ffcf6a'); });
          return s;
        },
        ui: Task.match({
          pairs: [['Augen', 'Farben, Formen, Licht'], ['Ohren', 'Töne und Geräusche'], ['Nase', 'Düfte'], ['Zunge', 'süß, sauer, salzig, bitter'], ['Haut', 'warm, kalt, weich, stachelig']],
          ok: 'Fünf Sinne, fünf Wege, auf denen die Welt zu uns kommt.' })
      },
      { id: 'a1', pts: 2,
        q: 'Mit zugehaltener Nase schmecken ein Stück Apfel und ein Stück rohe Kartoffel fast gleich. Woran liegt das?',
        how: 'Halte die Nase zu und beobachte, was ankommt.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Duftteilchen steigen von einem Apfelstück zur Nase und zur Zunge; mit einer Klammer an der Nase kommt dort nichts mehr an');
          /* Apfel */
          s.append(sv('path', { d: 'M70 70C40 60 24 90 32 118C40 146 60 156 74 148C88 156 108 146 116 118C124 90 108 60 78 70Z', fill: '#d94a4a', stroke: '#8a1f2a', 'stroke-width': 2 }), sv('path', { d: 'M76 70q-2 -14 6 -22', stroke: '#6b4422', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }), sv('path', { d: 'M82 54q14 -10 24 0q-12 8 -24 0Z', fill: '#4fa45f' }));
          s.append(sv('path', { d: 'M116 104C104 100 102 120 116 124', fill: '#f3ead6', stroke: '#f3ead6' }));
          const box = (y, n) => { s.append(sv('rect', { x: 270, y, width: 130, height: 56, rx: 10, fill: '#1b1070', stroke: '#5058b0', 'stroke-width': 1.6 })); tx(s, 335, y + 22, n, 'b'); return tx(s, 335, y + 44, '', 'y'); };
          const rN = box(18, 'Nase'), rZ = box(116, 'Zunge');
          const clip = sv('g', { opacity: 0, style: 'transition:opacity .3s' }); clip.append(sv('rect', { x: 256, y: 30, width: 22, height: 32, rx: 4, fill: '#9aa6c4', stroke: '#5b6788', 'stroke-width': 1.5 }), sv('path', { d: 'M262 30v32M272 30v32', stroke: '#5b6788', 'stroke-width': 1.5 })); s.append(clip);
          const eind = tx(s, 170, 182, '', 'dim sm');
          const P = []; for (let i = 0; i < 12; i++) { const c = sv('circle', { r: 3.2, fill: i % 2 ? '#ff9fb8' : '#ffd75e' }); s.append(c); P.push(c); }
          let zu = false, t = 0;
          const upd = () => { rN.textContent = zu ? '— nichts —' : 'Apfelduft'; rZ.textContent = 'etwas süß'; eind.textContent = zu ? 'Eindruck: irgendetwas Süßes …' : 'Eindruck: eindeutig Apfel!'; };
          ctx.add({ tick(dt) { t += dt; P.forEach((c, i) => { const nase = i % 2 === 0, k = REDUCED ? 0.6 : (t * 0.35 + i / 12) % 1, x0 = 120, y0 = 100, x1 = 268, y1 = nase ? 46 : 144;
            let k2 = k; if (nase && zu) k2 = Math.min(k, 0.9);
            const x = lerp(x0, x1, k2), y = lerp(y0, y1, k2) + (nase ? -26 : 18) * Math.sin(Math.PI * k2);
            c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('opacity', nase && zu && k > 0.88 ? 0 : 1); }); } });
          sbtn(ctx, 'Nase zuhalten', b => { zu = !zu; clip.setAttribute('opacity', zu ? 1 : 0); b.textContent = zu ? 'Nase frei' : 'Nase zuhalten'; upd(); ctx.cap(zu ? 'Die Zunge meldet nur noch: süß.' : 'Nase und Zunge melden zusammen: Apfel.'); });
          upd(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ein großer Teil des Geschmacks kommt über die Nase.', ok: 1 }, { t: 'Die Zunge schläft ein, wenn die Nase zu ist.', fb: 'Die Zunge arbeitet weiter: Süß schmeckt sie noch. Es fehlt etwas anderes.' }, { t: 'Apfel und Kartoffel bestehen aus demselben Stoff.', fb: 'Mit offener Nase unterscheidet man sie sofort. Es liegt an der Wahrnehmung, nicht am Stoff.' }],
          ok: 'Die Sinne arbeiten zusammen. Fällt einer aus, nehmen wir die Welt anders wahr.' })
      },
      { id: 'a2', pts: 2,
        q: 'Ein Wahrnehmungsspiel: In der Tastkiste liegt etwas. Was ist es?',
        how: 'Fass immer wieder hinein.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Holzkiste mit einem runden Loch; nach und nach erscheinen Tasteindrücke');
          s.append(sv('path', { d: 'M40 70L90 40H250L200 70Z', fill: '#c8955a', stroke: '#6b4422', 'stroke-width': 2, 'stroke-linejoin': 'round' }), sv('path', { d: 'M200 70L250 40V140L200 170Z', fill: '#8a5a2c', stroke: '#6b4422', 'stroke-width': 2, 'stroke-linejoin': 'round' }), sv('rect', { x: 40, y: 70, width: 160, height: 100, fill: '#a8723c', stroke: '#6b4422', 'stroke-width': 2 }));
          for (let i = 0; i < 4; i++) s.append(sv('path', { d: `M44 ${92 + i * 20}h152`, stroke: '#8a5a2c', 'stroke-width': 1.2, opacity: 0.6 }));
          s.append(sv('ellipse', { cx: 120, cy: 118, rx: 30, ry: 26, fill: '#0c0640', stroke: '#6b4422', 'stroke-width': 3 })); tx(s, 120, 124, '?', 'y big');
          const F = ['rund, etwas länglich', 'glatt und hart', 'oben eine raue Kappe', 'etwa so groß wie ein Fingerglied'], Z = [];
          F.forEach((f, i) => { const g = zettel(s, 262, 14 + i * 42, 150, 34, [f], { cls: 'sm' }); g.setAttribute('opacity', 0); g.style.transition = 'opacity .4s'; Z.push(g); });
          const obj = sv('g', { opacity: 0, style: 'transition:opacity .6s' }); obj.append(sv('path', { d: 'M104 118C104 140 112 154 120 154S136 140 136 118Z', fill: '#c8955a', stroke: '#6b4422', 'stroke-width': 2 }), sv('path', { d: 'M100 120C100 104 110 98 120 98S140 104 140 120Z', fill: '#7a5a3a', stroke: '#4a3420', 'stroke-width': 2 }), sv('path', { d: 'M120 98v-8', stroke: '#4a3420', 'stroke-width': 3, 'stroke-linecap': 'round' })); for (let i = 0; i < 5; i++) obj.append(sv('path', { d: `M${104 + i * 8} ${112 - (i % 2) * 4}l3 3`, stroke: '#4a3420', 'stroke-width': 1.5 })); s.append(obj);
          let n = 0; sbtn(ctx, 'Hineinfassen', b => { if (n < F.length) { Z[n].setAttribute('opacity', 1); n++; ctx.cap(n === F.length ? 'Alles ertastet. Was könnte es sein?' : 'Du tastest weiter …'); } if (n === F.length) b.disabled = true; });
          ctx.reveal = () => { obj.setAttribute('opacity', 1); ctx.cap('Eine Eichel, frisch vom Waldboden.'); };
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'eine Eichel', ok: 1 }, { t: 'eine Murmel', fb: 'Eine Murmel ist rund und glatt, aber sie hat keine raue Kappe.' }, { t: 'eine Erdbeere', fb: 'Eine Erdbeere ist weich und nicht glatt. Achte auf „glatt und hart“.' }],
          ok: 'Ohne die Augen achtet man auf Dinge, die man sonst übersieht.' })
      },
      { id: 'a3', pts: 2,
        q: 'Im Klassenzimmer wird es ganz still. Was geschieht dann mit deiner Wahrnehmung?',
        how: 'Dreh den Lärm herunter.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Klassenzimmer mit Uhr und Fenster; je leiser es wird, desto mehr leise Dinge werden hörbar');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#0c0640' }), sv('rect', { x: 0, y: 160, width: 420, height: 30, fill: '#1b2a52' }));
          /* Fenster mit Regen und Vogel */
          s.append(sv('rect', { x: 250, y: 22, width: 140, height: 100, fill: '#16346b', stroke: '#c8a060', 'stroke-width': 3 }), sv('path', { d: 'M320 22v100M250 72h140', stroke: '#c8a060', 'stroke-width': 2 }));
          s.append(sv('path', { d: 'M282 56v-12h18', stroke: '#8a5a2c', 'stroke-width': 3, fill: 'none' }));
          const bird = sv('g', {}); bird.append(sv('ellipse', { cx: 360, cy: 104, rx: 11, ry: 8, fill: '#8a5a2c' }), sv('circle', { cx: 369, cy: 98, r: 5, fill: '#8a5a2c' }), sv('path', { d: 'M374 98l5 1-5 2Z', fill: '#ffc52e' }), sv('path', { d: 'M350 104l-8 -2', stroke: '#8a5a2c', 'stroke-width': 3 })); s.append(bird);
          const drops = []; const r = RND(3); for (let i = 0; i < 10; i++) { const d = sv('path', { d: 'M0 0v7', stroke: '#9fc4ff', 'stroke-width': 1.6, 'stroke-linecap': 'round' }); s.append(d); drops.push([d, 256 + r() * 128, r()]); }
          /* Uhr */
          s.append(sv('circle', { cx: 110, cy: 58, r: 34, fill: '#eef2fb', stroke: '#8a6a1c', 'stroke-width': 3 })); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s.append(sv('path', { d: `M${(110 + 28 * Math.cos(a)).toFixed(1)} ${(58 + 28 * Math.sin(a)).toFixed(1)}L${(110 + 32 * Math.cos(a)).toFixed(1)} ${(58 + 32 * Math.sin(a)).toFixed(1)}`, stroke: '#1a1f30', 'stroke-width': 2 })); }
          s.append(sv('path', { d: 'M110 58L110 36M110 58L124 64', stroke: '#1a1f30', 'stroke-width': 3, 'stroke-linecap': 'round' }));
          const sec = sv('path', { d: 'M110 58L110 30', stroke: '#d94a4a', 'stroke-width': 1.6 }); s.append(sec);
          /* Lärm und leise Dinge */
          const laerm = sv('g', {}); const r2 = RND(9); for (let i = 0; i < 14; i++) { const x = 20 + r2() * 380, y = 110 + r2() * 46; laerm.append(sv('path', { d: `M${x.toFixed(0)} ${y.toFixed(0)}l6 -8l6 10l6 -12l6 10l6 -6`, fill: 'none', stroke: '#ff8a80', 'stroke-width': 2, 'stroke-linejoin': 'round' })); } s.append(laerm);
          const q1 = tx(s, 110, 112, 'tick … tick …', 'b sm'), q2 = tx(s, 330, 144, 'Vogel zwitschert', 'b sm'), q3 = tx(s, 320, 16, 'Regen am Fenster', 'b sm');
          const bars = []; for (let i = 0; i < 10; i++) { const b = sv('rect', { x: 12 + i * 9, y: 176 - i * 1.2, width: 7, height: 8 + i * 1.2, rx: 1, fill: i < 6 ? '#5fd17a' : i < 8 ? '#ffc52e' : '#ff8a80' }); s.append(b); bars.push(b); }
          tx(s, 120, 184, 'Lautstärke', 'dim sm', 'start');
          let v = 10, t = 0;
          ctx.add({ tick(dt) { t += dt; if (REDUCED) return; sec.setAttribute('transform', `rotate(${(Math.floor(t) * 6) % 360} 110 58)`); drops.forEach(([d, x, p]) => { const y = 26 + ((t * 0.6 + p) % 1) * 90; d.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); }); bird.setAttribute('transform', `translate(0 ${(Math.abs(Math.sin(t * 3)) * -3).toFixed(1)})`); laerm.setAttribute('transform', `translate(${(v / 10 * 2 * Math.sin(t * 30)).toFixed(1)} 0)`); } });
          const set = w => { v = w; laerm.setAttribute('opacity', (w / 10).toFixed(2)); bars.forEach((b, i) => b.setAttribute('opacity', i < w ? 1 : 0.15)); q1.setAttribute('opacity', w <= 3 ? 1 : 0); q2.setAttribute('opacity', w <= 2 ? 1 : 0); q3.setAttribute('opacity', w === 0 ? 1 : 0); ctx.cap(w === 0 ? 'Jetzt hörst du sogar den Regen.' : w <= 3 ? 'Leise Geräusche tauchen auf.' : ''); };
          slider(ctx, { label: 'Lärm', min: 0, max: 10, step: 1, value: 10, fmt: v => v === 0 ? 'Stille' : v + ' von 10', on: set }); set(10);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Man bemerkt leise Dinge, die der Lärm verdeckt hat.', ok: 1 }, { t: 'Man nimmt gar nichts mehr wahr, weil ja nichts zu hören ist.', fb: 'Dreh den Lärm ganz herunter: Es kommt etwas dazu, nicht weg.' }, { t: 'Stille macht müde, man schläft ein.', fb: 'Achte auf das Bild: In der Stille werden die Sinne eher wacher.' }],
          ok: 'Stille ist kein Nichts. Sie macht die Sinne wach.' })
      }
    ]
  },
  {
    block: 0, title: 'Wenn die Augen sich täuschen', sub: 'E5 1',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Welche der beiden Linien ist länger?',
        how: 'Dreh die Pfeilspitzen um und vergleiche noch einmal.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Zwei waagrechte Linien, eine mit Pfeilspitzen nach außen, eine mit Spitzen nach innen');
          const A = sv('g', {}), B = sv('g', {}); s.append(A, B);
          const fins = (g, y, aus) => { g.innerHTML = ''; const d = aus ? 1 : -1; g.append(sv('path', { d: `M130 ${y}H290`, stroke: '#eef2fb', 'stroke-width': 4, 'stroke-linecap': 'round' }), sv('path', { d: `M${130 + 22 * d} ${y - 18}L130 ${y}L${130 + 22 * d} ${y + 18}M${290 - 22 * d} ${y - 18}L290 ${y}L${290 - 22 * d} ${y + 18}`, fill: 'none', stroke: '#7fb0ff', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })); };
          let umg = false; const set = () => { fins(A, 60, !umg); fins(B, 136, umg); };
          tx(s, 70, 66, 'oben', 'dim sm'); tx(s, 70, 142, 'unten', 'dim sm');
          const ref = sv('g', { opacity: 0 }); ref.append(sv('path', { d: 'M130 30V166M290 30V166', stroke: '#ffc52e', 'stroke-width': 1.6, 'stroke-dasharray': '5 5' })); tx(ref, 210, 178, 'genau gleich lang', 'y sm'); s.append(ref);
          sbtn(ctx, 'Spitzen umdrehen', () => { umg = !umg; set(); ctx.cap(umg ? 'Jetzt wirkt die andere Linie länger.' : ''); });
          ctx.reveal = () => ref.setAttribute('opacity', 1);
          set(); return s;
        },
        done: REV,
        ui: Task.mc({ keep: true, opts: [{ t: 'die obere Linie' , fb: 'Prüfe mit dem Knopf: Wenn du die Spitzen umdrehst, scheint plötzlich die andere länger.' }, { t: 'die untere Linie', fb: 'Prüfe mit dem Knopf: Wenn du die Spitzen umdrehst, scheint plötzlich die andere länger.' }, { t: 'keine von beiden', ok: 1 }],
          ok: 'Die Spitzen lenken das Auge. Man nennt so etwas eine optische Täuschung.' })
      },
      { id: 'b1', pts: 2,
        q: 'Stelle den rechten Kreis so ein, dass er genauso groß aussieht wie der linke. Miss dann nach. Was zeigt der Versuch?',
        how: 'Regler einstellen, dann „Nachmessen“.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Links ein oranger Kreis zwischen großen Kreisen, rechts ein oranger Kreis zwischen kleinen Kreisen');
          const ringL = sv('g', {}), ringR = sv('g', {}); s.append(ringL, ringR);
          for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ringL.append(sv('circle', { cx: (110 + 62 * Math.cos(a)).toFixed(1), cy: (96 + 62 * Math.sin(a)).toFixed(1), r: 26, fill: '#5aa2ff', opacity: 0.8 })); }
          for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ringR.append(sv('circle', { cx: (310 + 36 * Math.cos(a)).toFixed(1), cy: (96 + 36 * Math.sin(a)).toFixed(1), r: 8, fill: '#5aa2ff', opacity: 0.8 })); }
          s.append(sv('circle', { cx: 110, cy: 96, r: 18, fill: '#ff8a4c' }));
          const R = sv('circle', { cx: 310, cy: 96, r: 12, fill: '#ff8a4c' }); s.append(R);
          const out = tx(s, 210, 186, '', 'y sm');
          let r = 12, gemessen = false;
          const set = v => { r = v; R.setAttribute('r', v); if (gemessen) zeig(); };
          const zeig = () => { out.textContent = `links 36 · rechts ${2 * r}` + (r === 18 ? ' · genau gleich' : r < 18 ? ` · rechts ${36 - 2 * r} kleiner` : ` · rechts ${2 * r - 36} größer`); };
          slider(ctx, { label: 'Rechter Kreis', min: 8, max: 26, step: 1, value: 12, fmt: v => 'Durchmesser ' + 2 * v, on: set });
          sbtn(ctx, 'Nachmessen', () => { gemessen = true; zeig(); ctx.cap('Gemessen in Bildpunkten.'); });
          sbtn(ctx, 'Ringe weg', b => { const w = ringL.getAttribute('opacity') === '0'; [ringL, ringR].forEach(g => g.setAttribute('opacity', w ? 1 : 0)); b.textContent = w ? 'Ringe weg' : 'Ringe her'; });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Auge vergleicht: Neben großen Kreisen wirkt ein Kreis kleiner.', ok: 1 }, { t: 'Die Kreise wachsen, während man hinschaut.', fb: 'Die Kreise ändern sich nur, wenn du den Regler bewegst.' }, { t: 'Wer nur genau genug hinschaut, lässt sich von so etwas nie täuschen.', fb: 'Auch genaues Hinschauen hilft hier wenig. Erst das Nachmessen zeigt die Wahrheit.' }],
          ok: 'Was wir sehen, hängt von der Umgebung ab. Messen ist genauer als Schätzen.' })
      },
      { id: 'b2', pts: 2,
        q: 'Schau lange auf den Drahtwürfel. Welche Fläche ist vorn?',
        how: 'Wechsle die Ansicht.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Würfel aus Draht, bei dem man nicht weiß, welche Fläche vorn ist');
          const a = [[150, 70], [250, 70], [250, 170], [150, 170]], b = a.map(([x, y]) => [x + 56, y - 44]);
          const fa = sv('polygon', { points: a.map(p => p.join(',')).join(' '), fill: '#5aa2ff', opacity: 0, style: 'transition:opacity .5s' }), fb = sv('polygon', { points: b.map(p => p.join(',')).join(' '), fill: '#a58bff', opacity: 0, style: 'transition:opacity .5s' });
          s.append(fb, fa);
          const E = []; for (let i = 0; i < 4; i++) E.push([a[i], a[(i + 1) % 4]], [b[i], b[(i + 1) % 4]], [a[i], b[i]]);
          E.forEach(([p, q]) => s.append(sv('path', { d: `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`, stroke: '#eef2fb', 'stroke-width': 3, 'stroke-linecap': 'round' })));
          [...a, ...b].forEach(([x, y]) => s.append(sv('circle', { cx: x, cy: y, r: 3.5, fill: '#ffc52e' })));
          let v = 0; sbtn(ctx, 'Ansicht wechseln', () => { v = v % 2 + 1; fa.setAttribute('opacity', v === 1 ? 0.45 : 0); fb.setAttribute('opacity', v === 2 ? 0.45 : 0); ctx.cap(v === 1 ? 'So gesehen ist die blaue Fläche vorn: Du blickst von oben auf den Würfel.' : 'So gesehen ist die violette Fläche vorn: Du blickst von unten auf den Würfel.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beide Ansichten passen, das Gehirn wechselt hin und her.', ok: 1 }, { t: 'Nur die untere linke Fläche kann vorn sein, alles andere ist falsch.', fb: 'Wechsle die Ansicht: Auch die andere Deutung passt zu denselben Linien.' }, { t: 'Keine, denn der Würfel ist falsch gezeichnet.', fb: 'Die Zeichnung ist in Ordnung. Sie lässt nur zwei Deutungen zu.' }],
          ok: 'Dasselbe Bild, zwei Deutungen: Wahrnehmen heißt immer auch deuten.' })
      },
      { id: 'b3', pts: 2,
        q: 'Nachts steht im Flur eine dunkle Gestalt mit glänzenden Augen. Mit Licht ist es nur ein Mantel am Haken. Was hat sich geändert?',
        how: 'Mach langsam das Licht an.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein dunkler Flur mit einer Gestalt; mit mehr Licht wird sie zum Mantel am Haken mit Hut, Schal und Knöpfen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 210, fill: '#2a3560' }), sv('rect', { x: 0, y: 186, width: 420, height: 24, fill: '#6b4422' }));
          s.append(sv('rect', { x: 310, y: 40, width: 80, height: 146, fill: '#3a2a20', stroke: '#8a5a2c', 'stroke-width': 3 }), sv('circle', { cx: 378, cy: 118, r: 4, fill: '#c8a060' }));
          s.append(sv('rect', { x: 150, y: 30, width: 120, height: 10, rx: 3, fill: '#8a5a2c' }), sv('path', { d: 'M210 40v10q0 6 6 6', stroke: '#c8a060', 'stroke-width': 3, fill: 'none' }));
          s.append(sv('path', { d: 'M210 56C176 60 166 80 168 110L160 186H260L252 110C254 80 244 60 210 56Z', fill: '#4a5a8a', stroke: '#2a3560', 'stroke-width': 2 }));
          s.append(sv('path', { d: 'M180 44h60l-8 -18h-44Z', fill: '#3a4a6a', stroke: '#2a3560', 'stroke-width': 2 }), sv('rect', { x: 170, y: 42, width: 80, height: 6, rx: 3, fill: '#3a4a6a' }));
          s.append(sv('path', { d: 'M190 64q20 12 40 0l-4 14q-16 8 -32 0Z', fill: '#d94a4a' }), sv('path', { d: 'M222 72l6 40', stroke: '#d94a4a', 'stroke-width': 8, 'stroke-linecap': 'round' }));
          s.append(sv('path', { d: 'M210 80V184', stroke: '#2a3560', 'stroke-width': 2 }), sv('rect', { x: 176, y: 130, width: 22, height: 18, rx: 3, fill: 'none', stroke: '#2a3560', 'stroke-width': 2 }));
          const knoepfe = [[200, 94], [220, 94]].map(([x, y]) => { s.append(sv('circle', { cx: x, cy: y, r: 4, fill: '#c8a060' })); const g = sv('circle', { cx: x, cy: y, r: 7, fill: '#fff4c8' }); s.append(g); return g; });
          const dunkel = sv('rect', { x: 0, y: 0, width: 420, height: 210, fill: '#02040c' }); s.append(dunkel);
          const umriss = sv('path', { d: 'M210 30C170 30 166 60 168 110L160 186H260L252 110C254 60 250 30 210 30Z', fill: 'none', stroke: '#5058b0', 'stroke-width': 2 }); s.append(umriss);
          const augen = knoepfe.map(k => { const c = sv('circle', { cx: k.getAttribute('cx'), cy: k.getAttribute('cy'), r: 3, fill: '#fff4c8' }); s.append(c); return c; });
          const lamp = lampe(s, 60, 34, 0.9);
          let t = 0, v = 0; ctx.add({ tick(dt) { t += dt; if (REDUCED || v > 3) return; augen.forEach(a => a.setAttribute('opacity', (0.6 + 0.4 * Math.sin(t * 2.4)).toFixed(2))); } });
          const set = w => { v = w; dunkel.setAttribute('opacity', (0.96 * (1 - w / 10)).toFixed(2)); umriss.setAttribute('opacity', w < 5 ? 1 : 0); augen.forEach(a => a.setAttribute('opacity', w <= 3 ? 1 : 0)); knoepfe.forEach(k => k.setAttribute('opacity', 0)); lamp.glow.setAttribute('opacity', w / 10); ctx.cap(w === 0 ? 'Wer steht da?' : w === 10 ? 'Ein Mantel, ein Hut, ein Schal und zwei Knöpfe.' : ''); };
          slider(ctx, { label: 'Licht', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'aus' : v === 10 ? 'ganz an' : v + ' von 10', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nicht der Mantel, sondern das, was ich über ihn weiß.', ok: 1 }, { t: 'Der Mantel ist im Licht ein anderer geworden.', fb: 'Am Haken hängt die ganze Zeit derselbe Mantel.' }, { t: 'Im Dunkeln sieht man immer etwas, das nicht da ist.', fb: 'Da war ja etwas. Nur die Deutung war falsch, weil Information fehlte.' }],
          ok: 'Was wir wahrnehmen, hängt davon ab, wie viel wir wissen. Die „Augen“ waren zwei Knöpfe.' })
      },
      { id: 'b5', pts: 2,
        q: 'Nordische Sage: Thor soll ein Trinkhorn leeren und schafft es nicht. Später erfährt er: Das Horn reichte bis ins Meer. Was lehrt die Sage?',
        how: 'Lass Thor trinken, dann schau hinter die Wand.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein großes Trinkhorn in einer Halle; hinter der Wand führt es bis ins Meer');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#0c0640' }));
          const meer = sv('rect', { x: 300, y: 120, width: 120, height: 80, fill: '#2f66c4' }); s.append(meer);
          const welle = sv('path', { fill: 'none', stroke: '#9fc4ff', 'stroke-width': 2 }); s.append(welle);
          s.append(sv('path', { d: 'M196 112C240 112 262 150 300 150', fill: 'none', stroke: '#d9c08a', 'stroke-width': 14, 'stroke-linecap': 'round' }), sv('path', { d: 'M196 112C240 112 262 150 300 150', fill: 'none', stroke: '#2f66c4', 'stroke-width': 7, 'stroke-linecap': 'round' }));
          const wand = sv('g', { style: 'transition:opacity 1s' }); wand.append(sv('rect', { x: 200, y: 0, width: 220, height: 200, fill: '#3a2a20' })); for (let i = 0; i < 7; i++) wand.append(sv('path', { d: `M${210 + i * 30} 0V200`, stroke: '#2a1a10', 'stroke-width': 3 })); s.append(wand);
          const sch = tx(s, 310, 30, 'Wand der Halle', 'dim sm');
          s.append(sv('path', { d: 'M30 60C40 130 110 150 196 128V96C130 104 70 84 52 52Z', fill: '#d9c08a', stroke: '#8a6a3c', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
          const fl = sv('path', { fill: '#2f66c4' }); s.append(fl);
          s.append(sv('ellipse', { cx: 41, cy: 56, rx: 13, ry: 7, fill: '#2a1a10', stroke: '#8a6a3c', 'stroke-width': 2.5, transform: 'rotate(-30 41 56)' }));
          [0, 1, 2].forEach(i => s.append(sv('path', { d: `M${70 + i * 40} ${92 + i * 10}l6 30`, stroke: '#b8975a', 'stroke-width': 2 })));
          const st = tx(s, 110, 180, '', 'y sm');
          let k = 0, t = 0;
          const set = () => { const y = 64 + 26 * k; fl.setAttribute('d', `M${44 + 8 * k} ${y}C60 ${y + 50} 120 ${y + 52} 192 ${112 + 4 * k}V${118 + 4 * k}C120 ${y + 60} 56 ${y + 50} ${40 + 8 * k} ${y + 4}Z`); meer.setAttribute('y', 120 + 30 * k); st.textContent = k ? `Das Horn ist kaum leerer.` : ''; };
          ctx.add({ tick(dt) { t += dt; const y = 120 + 30 * k; welle.setAttribute('d', `M300 ${y}q15 ${(-4 * Math.sin(t * 2)).toFixed(1)} 30 0t30 0 30 0 30 0`); } });
          sbtn(ctx, 'Trinken', b => { b.disabled = true; play(ctx, 2, q => { k = 0.25 * ease(q); set(); }, () => ctx.cap('Drei mächtige Züge, und doch …')); });
          sbtn(ctx, 'Hinter die Wand schauen', b => { b.disabled = true; wand.style.opacity = 0.12; sch.textContent = ''; ctx.cap('Das Horn hängt am Meer. Der Meeresspiegel ist gesunken: So erklärte die Sage die Ebbe.'); });
          set(); return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Schein kann trügen: Thor war viel stärker, als er glaubte.', ok: 1 }, { t: 'Thor war eben doch schwach und hat sich selbst überschätzt.', fb: 'Schau hinter die Wand: Er hat Gewaltiges geschafft.' }, { t: 'Man soll keine Wettkämpfe mit Fremden annehmen.', fb: 'Darum geht es nicht. Es geht darum, was Thor sah und was wirklich war.' }],
          ok: 'Nach der Edda des Snorri Sturluson. Der Riese Utgard-Loki hatte ihn getäuscht. Wer nur den Schein sieht, urteilt falsch, auch über sich selbst.' })
      },
      { id: 'b4', pts: 2,
        q: 'Auf den Pausenhof ist eine Zahl gemalt. Mia liest 6, Ben liest 9. Wer hat recht?',
        how: 'Schau mit Mias und mit Bens Augen.',
        scene: ctx => {
          const s = board(ctx, 420, 220, 'Blick von oben auf den Pausenhof: eine aufgemalte Zahl, auf der einen Seite Mias Schuhe, auf der anderen Bens Schuhe');
          const hof = sv('g', { style: 'transition:transform .9s;transform-origin:210px 110px' }); s.append(hof);
          hof.append(sv('rect', { x: 60, y: 10, width: 300, height: 200, rx: 12, fill: '#3a4258' }));
          for (let i = 0; i < 9; i++) hof.append(sv('circle', { cx: 80 + (i * 37) % 280, cy: 22 + (i * 53) % 176, r: 1.6, fill: '#5a6278' }));
          hof.append(sv('text', { x: 210, y: 146, 'text-anchor': 'middle', style: 'font:700 104px var(--f-display);fill:#ffc52e', text: '6' }));
          const schuhe = (y, col, flip) => { const g = sv('g', { transform: `translate(210 ${y}) rotate(${flip ? 180 : 0})` }); [-12, 12].forEach(x => { g.append(sv('path', { d: `M${x - 8} 0C${x - 8} -16 ${x + 8} -16 ${x + 8} 0V14H${x - 8}Z`, fill: col, stroke: '#0d1630', 'stroke-width': 1.5 }), sv('path', { d: `M${x - 4} -4h8M${x - 4} 1h8`, stroke: '#eef2fb', 'stroke-width': 1.5 })); }); hof.append(g); };
          schuhe(186, '#ff6f9f', false); schuhe(34, '#5fd17a', true);
          const lab = tx(s, 210, 216, 'Mias Blick', 'dim sm'); tx(s, 30, 200, 'Mia', 'r sm'); tx(s, 30, 24, 'Ben', 'g sm');
          const nm = [s.lastChild.previousSibling, s.lastChild];
          sbtn(ctx, 'Mias Blick', () => { hof.style.transform = ''; lab.textContent = 'Mias Blick'; ctx.cap('Mia steht unten und liest: 6.'); nm[0].setAttribute('y', 200); nm[1].setAttribute('y', 24); });
          sbtn(ctx, 'Bens Blick', () => { hof.style.transform = 'rotate(180deg)'; lab.textContent = 'Bens Blick'; ctx.cap('Ben steht auf der anderen Seite und liest: 9.'); nm[0].setAttribute('y', 24); nm[1].setAttribute('y', 200); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beide, jeder von seinem Standpunkt aus.', ok: 1 }, { t: 'Mia, weil sie zuerst an der Zahl stand.', fb: 'Wer zuerst da war, sagt nichts darüber, wie die Zahl aussieht. Wechsle zu Bens Blick.' }, { t: 'Keiner von beiden.', fb: 'Schau mit beiden Augenpaaren: Jeder liest genau, was vor ihm liegt.' }],
          ok: 'Zur Wahrnehmung gehört der Standpunkt. Im Streit hilft es, die Seite zu wechseln.' })
      }
    ]
  },
  {
    block: 0, title: 'Vorurteile', sub: 'E5 1',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Eine Schachtel glänzt, die andere ist zerknautscht. In welcher steckt das Schönere?',
        how: 'Schüttle die Schachteln.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine glänzende Geschenkschachtel mit Schleife und eine zerknautschte Pappschachtel mit Klebeband');
          const gd = sv('defs', {}), lg = sv('linearGradient', { id: gid('g'), x1: 0, y1: 0, x2: 1, y2: 1 }); lg.append(sv('stop', { offset: 0, 'stop-color': '#ffe08a' }), sv('stop', { offset: 0.5, 'stop-color': '#e0a82a' }), sv('stop', { offset: 1, 'stop-color': '#fff0b8' })); gd.append(lg); s.append(gd);
          const A = sv('g', { style: 'transition:transform .12s' }), B = sv('g', { style: 'transition:transform .12s' });
          const inA = sv('g', { opacity: 0 }), inB = sv('g', { opacity: 0 });
          inA.append(sv('path', { d: 'M100 112q-10 -10 4 -14q6 -10 16 -2q12 -4 10 8q8 8 -4 12q-6 8 -16 2q-12 4 -10 -6Z', fill: '#d4dcf0', stroke: '#8f9cc0' }));
          inB.append(sv('circle', { cx: 300, cy: 104, r: 30, fill: glowDef(s, '#a58bff', gid('k')) }), sv('path', { d: 'M286 98l14 -14 14 14 -14 22Z', fill: '#a58bff', stroke: '#eef2fb', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }), sv('path', { d: 'M286 98h28M300 84l-6 14 6 22 6 -22Z', stroke: '#eef2fb', 'stroke-width': 1, fill: 'none' }));
          s.append(inA, inB);
          const lidA = sv('g', { style: 'transition:transform .6s' }), lidB = sv('g', { style: 'transition:transform .6s' });
          A.append(sv('rect', { x: 60, y: 90, width: 100, height: 70, fill: `url(#${lg.id})`, stroke: '#8a6a1c', 'stroke-width': 2 }), sv('path', { d: 'M110 90v70', stroke: '#d94a6a', 'stroke-width': 8 }));
          lidA.append(sv('rect', { x: 54, y: 74, width: 112, height: 18, fill: `url(#${lg.id})`, stroke: '#8a6a1c', 'stroke-width': 2 }), sv('path', { d: 'M110 74v18', stroke: '#d94a6a', 'stroke-width': 8 }), sv('path', { d: 'M110 74c-20 -20 -30 0 0 0c30 0 20 -20 0 0Z', fill: '#ff6f9f', stroke: '#d94a6a', 'stroke-width': 2 }));
          B.append(sv('path', { d: 'M252 92L346 88L350 160L250 162Z', fill: '#a8723c', stroke: '#6b4422', 'stroke-width': 2, 'stroke-linejoin': 'round' }), sv('path', { d: 'M266 120l10 6M320 140l12 -4M288 150l6 -8', stroke: '#6b4422', 'stroke-width': 1.5 }));
          lidB.append(sv('path', { d: 'M246 78L352 74L350 92L250 94Z', fill: '#c8955a', stroke: '#6b4422', 'stroke-width': 2, 'stroke-linejoin': 'round' }), sv('rect', { x: 290, y: 72, width: 22, height: 24, fill: '#d9c08a', opacity: 0.8, transform: 'rotate(-4 300 84)' }));
          A.append(lidA); B.append(lidB); s.append(A, B);
          tx(s, 110, 182, 'glänzend', 'dim sm'); tx(s, 300, 182, 'zerknautscht', 'dim sm');
          const shake = (g, cap) => { ctx.cap(cap); if (REDUCED) return; let n = 0; const f = () => { g.style.transform = `translateX(${n % 2 ? 4 : -4}px)`; if (++n < 6) ctx.later(f, 90); else g.style.transform = ''; }; f(); };
          tap(A, () => shake(A, 'Es raschelt leise.'), 'glänzende Schachtel'); tap(B, () => shake(B, 'Es klackert hell.'), 'zerknautschte Schachtel');
          ctx.reveal = () => { lidA.style.transform = 'translate(-30px,-40px) rotate(-20deg)'; lidB.style.transform = 'translate(30px,-40px) rotate(16deg)'; inA.setAttribute('opacity', 1); inB.setAttribute('opacity', 1); ctx.cap('Glänzend: zerknülltes Papier. Zerknautscht: ein Edelstein.'); };
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'Das weiß ich erst nach dem Öffnen.', ok: 1 }, { t: 'In der glänzenden, sie sieht wertvoller aus.', fb: 'Die Verpackung verrät nicht, was drin ist.' }, { t: 'In der zerknautschten, das ist ein Trick.', fb: 'Die Verpackung verrät nicht, was drin ist, auch eine zerknautschte nicht.' }],
          ok: 'Wer nach der Verpackung urteilt, urteilt zu früh. Daher kommt das Wort „Vorurteil“.' })
      },
      { id: 'c1', pts: 2,
        q: 'Vorurteil oder begründetes Urteil? Sortiere.',
        how: 'Sortiere die Formen in die Schubladen ein.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Schrank mit drei beschrifteten Schubladen; verschiedene Formen passen nicht hinein');
          s.append(sv('rect', { x: 210, y: 20, width: 180, height: 170, rx: 6, fill: '#8a5a2c', stroke: '#6b4422', 'stroke-width': 2 }));
          const N = ['„die Lauten“', '„die Streber“', '„die Sportlichen“'], D = [];
          N.forEach((n, i) => { const g = sv('g', { style: 'transition:transform .4s' }); g.append(sv('rect', { x: 222, y: 30 + i * 52, width: 156, height: 44, rx: 4, fill: '#a8723c', stroke: '#6b4422', 'stroke-width': 2 }), sv('rect', { x: 284, y: 64 + i * 52, width: 32, height: 5, rx: 2, fill: '#c8a060' })); tx(g, 300, 54 + i * 52, n, 'sm').setAttribute('style', 'fill:#2a1a0c;font-weight:700'); s.append(g); D.push(g); });
          const F = [
            () => sv('path', { d: starPath(0, 0, 22, 10, 5), fill: '#ffc52e' }),
            () => sv('path', { d: 'M0 16C-26 0 -16 -20 0 -8C16 -20 26 0 0 16Z', fill: '#ff6f9f' }),
            () => sv('path', { d: 'M-22 10l8 -20 8 14 8 -18 8 16 8 -6v14Z', fill: '#5fd17a' }),
            () => sv('circle', { r: 18, fill: '#5aa2ff' })];
          let n = 0, busy = false; const keep = [];
          const P = F.map((f, i) => { const g = sv('g', { transform: `translate(${60 + (i % 2) * 70} ${60 + Math.floor(i / 2) * 80})` }); g.append(f()); s.append(g); return g; });
          sbtn(ctx, 'Einsortieren', () => { if (busy) return; busy = true; const i = n % 4, d = n % 3, g = P[i], x0 = 60 + (i % 2) * 70, y0 = 60 + Math.floor(i / 2) * 80; n++;
            D[d].style.transform = 'translateX(30px)';
            play(ctx, 0.8, k => g.setAttribute('transform', `translate(${lerp(x0, 296, k).toFixed(1)} ${lerp(y0, 52 + d * 52, k).toFixed(1)}) scale(${lerp(1, 0.8, k).toFixed(2)})`), () => {
              ctx.cap('Passt nicht! Die Form ist viel reicher als die Schublade.');
              play(ctx, 0.6, k => g.setAttribute('transform', `translate(${lerp(296, x0, k).toFixed(1)} ${(lerp(52 + d * 52, y0, k) - 30 * Math.sin(Math.PI * k)).toFixed(1)})`), () => { D[d].style.transform = ''; busy = false; }); }); });
          return s;
        },
        ui: Task.classify({ cats: ['Vorurteil', 'begründet'],
          items: [{ t: 'Alle aus der 5b sind laut.', a: 0 }, { t: 'Der Hund knurrt und zeigt die Zähne. Ich halte Abstand.', a: 1 }, { t: 'Wer eine Brille trägt, ist ein Streber.', a: 0 }, { t: 'Tim hat mir schon dreimal geholfen. Er ist hilfsbereit.', a: 1 }, { t: 'Mädchen können nicht Fußball spielen.', a: 0 }, { t: 'Die Herdplatte glüht rot. Sie ist heiß.', a: 1 }],
          ok: 'Ein begründetes Urteil stützt sich auf das, was man wirklich beobachtet hat. Ein Vorurteil steckt eine ganze Gruppe in eine Schublade.' })
      },
      { id: 'c2', pts: 2,
        q: 'Die Limo ist umgekippt. Max saß als Einziger am Tisch. Was ist fair?',
        how: 'Spule die Zeit zurück und lass sie wieder laufen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Tisch mit umgekipptem Glas und einer Pfütze, daneben ein offenes Fenster mit Vorhang');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#0c0640' }), sv('rect', { x: 0, y: 176, width: 420, height: 24, fill: '#2a2136' }));
          s.append(sv('rect', { x: 270, y: 16, width: 120, height: 110, fill: '#16346b', stroke: '#c8a060', 'stroke-width': 3 }));
          const wind = sv('g', { opacity: 0 }); [40, 60, 80].forEach((y, i) => wind.append(sv('path', { d: `M380 ${y}q-20 -6 -40 0t-40 0`, fill: 'none', stroke: '#cfe3ff', 'stroke-width': 2, 'stroke-linecap': 'round' }))); s.append(wind);
          const vh = sv('path', { fill: '#d94a6a', opacity: 0.9 }); s.append(vh);
          s.append(sv('rect', { x: 60, y: 120, width: 200, height: 10, fill: '#a8723c' }), sv('path', { d: 'M74 130v46M246 130v46', stroke: '#8a5a2c', 'stroke-width': 6 }));
          s.append(sv('path', { d: 'M30 96v80M30 136h34v40', stroke: '#6b4422', 'stroke-width': 5, fill: 'none' })); tx(s, 44, 90, 'Max', 'dim sm');
          const pf = sv('ellipse', { cx: 210, cy: 122, rx: 0, ry: 3, fill: '#ffd75e', opacity: 0.8 }); s.append(pf);
          const cup = sv('g', {}); cup.append(sv('path', { d: 'M-9 0L-7 -26H7L9 0Z', fill: '#cfe3ff', stroke: '#eef2fb', 'stroke-width': 1.5, opacity: 0.85 }), sv('path', { d: 'M-8 -2L-7 -16H7L8 -2Z', fill: '#ffd75e' })); s.append(cup);
          const set = v => { const t = 1 - v / 10, c = Math.sin(Math.PI * clamp((t - 0.15) / 0.5, 0, 1)), tilt = t > 0.5 ? 90 * ease((t - 0.5) / 0.15) : 0, p = t > 0.6 ? ease((t - 0.6) / 0.35) : 0;
            const x = 270 - 70 * c; vh.setAttribute('d', `M270 18C${(x + 10).toFixed(1)} 50 ${x.toFixed(1)} 90 ${(x + 6).toFixed(1)} 120L284 120C282 80 280 40 284 18Z`);
            wind.setAttribute('opacity', c > 0.2 ? c.toFixed(2) : 0); cup.setAttribute('transform', `translate(212 120) rotate(${tilt.toFixed(1)} 9 0)`); pf.setAttribute('rx', (46 * p).toFixed(1));
            ctx.cap(v === 0 ? 'So sieht es jetzt aus.' : c > 0.6 ? 'Ein Windstoß bläht den Vorhang auf!' : v === 10 ? 'Zehn Sekunden vorher.' : ''); };
          slider(ctx, { label: 'Zeit', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'jetzt' : v + ' s vorher', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Erst fragen, was passiert ist, bevor ich ihm die Schuld gebe.', ok: 1 }, { t: 'Max war es, wer denn sonst?', fb: 'Spule die Zeit zurück: Es gibt noch eine andere Erklärung.' }, { t: 'Ich erzähle gleich allen, dass Max ungeschickt ist.', fb: 'So entsteht ein Gerücht. Vorher sollte man die Lage kennen.' }],
          ok: 'Erst die Lage einschätzen, dann urteilen. Oft gibt es eine Erklärung, an die man nicht gedacht hat.' })
      },
      { id: 'c3', pts: 2,
        q: 'Lea ist neu in der Klasse und spricht wenig. Einige sagen: „Die ist eingebildet.“ Was hilft wirklich?',
        how: 'Mach am Tisch Platz.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Blick von oben auf einen runden Tisch mit sechs Stühlen; ein Stuhl steht allein am Rand');
          s.append(sv('circle', { cx: 190, cy: 100, r: 54, fill: '#a8723c', stroke: '#6b4422', 'stroke-width': 3 }));
          const col = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a', '#5058b0'];
          const stuhl = c => { const g = sv('g', {}); g.append(sv('rect', { x: -13, y: -13, width: 26, height: 26, rx: 6, fill: c, stroke: '#0d1630', 'stroke-width': 1.5 }), sv('rect', { x: 9, y: -13, width: 6, height: 26, rx: 3, fill: '#0d1630', opacity: 0.4 })); s.append(g); return g; };
          const C = col.map(stuhl), lea = stuhl('#ffc52e');
          const place = (g, a, R = 80) => g.setAttribute('transform', `translate(${(190 + R * Math.cos(a)).toFixed(1)} ${(100 + R * Math.sin(a)).toFixed(1)}) rotate(${(a * 180 / Math.PI).toFixed(1)})`);
          const A0 = C.map((_, i) => i * Math.PI / 3 + Math.PI / 6), A1 = C.map((_, i) => (i + 1) * 2 * Math.PI / 7);
          C.forEach((g, i) => place(g, A0[i])); lea.setAttribute('transform', 'translate(380 100) rotate(0)'); const leaT = tx(s, 380, 134, 'Lea', 'y sm');
          sbtn(ctx, 'Platz machen', b => { b.disabled = true; play(ctx, 1.4, k => { C.forEach((g, i) => place(g, lerp(A0[i], A1[i], ease(k)))); const aL = 0, xe = 270, ye = 100; lea.setAttribute('transform', `translate(${lerp(380, xe, ease(k)).toFixed(1)} ${lerp(100, ye, ease(k)).toFixed(1)}) rotate(${lerp(0, aL * 180 / Math.PI, ease(k)).toFixed(1)})`); leaT.setAttribute('x', lerp(380, 318, ease(k)).toFixed(1)); leaT.setAttribute('y', lerp(134, 104, ease(k)).toFixed(1)); }, () => ctx.cap('Jetzt sitzt Lea mit am Tisch.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie ansprechen und kennenlernen, bevor man über sie urteilt.', ok: 1 }, { t: 'Abwarten, bis sie von selbst kommt.', fb: 'Wer neu ist, traut sich oft nicht. Ein Schritt auf sie zu hilft mehr.' }, { t: 'Den anderen zustimmen, damit man selbst dazugehört.', fb: 'Dann wird aus dem Vorurteil ein Ausschluss.' }],
          ok: 'Wer neu ist, ist oft einfach schüchtern. Ein Vorurteil kann jemanden ausschließen, bevor er eine Chance hatte.' })
      }
    ]
  },
  {
    block: 0, title: 'Ich und die anderen', sub: 'E5 1',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Gefühle sind wie Wetter. Welches Wetter passt zu welchem Gefühl?',
        how: 'Lass das Wetter wechseln.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Himmel, an dem das Wetter wechselt: Sonne, Regen, Gewitter, Nebel');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#16346b', style: 'transition:fill .6s' }); s.append(sk);
          s.append(sv('path', { d: 'M0 160Q210 140 420 160V190H0Z', fill: '#2f6a3f' }));
          const sonne = sv('g', { style: 'transition:opacity .6s' }); sonne.append(sv('circle', { cx: 210, cy: 74, r: 54, fill: glowDef(s, '#ffd75e', gid('s')) }), sv('circle', { cx: 210, cy: 74, r: 26, fill: '#ffd75e' })); s.append(sonne);
          const wolke = (x, y, k, f) => { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); [[-26, 6, 18], [0, -6, 24], [26, 6, 18], [0, 10, 20]].forEach(([a, b, r]) => g.append(sv('circle', { cx: a, cy: b, r, fill: f }))); return g; };
          const wolken = sv('g', { style: 'transition:opacity .6s' }); wolken.append(wolke(130, 60, 1.1, '#6a7598'), wolke(290, 50, 1.3, '#5a6588')); s.append(wolken);
          const regen = sv('g', { style: 'transition:opacity .6s' }); const R = []; for (let i = 0; i < 22; i++) { const d = sv('path', { d: 'M0 0l-3 9', stroke: '#9fc4ff', 'stroke-width': 1.8, 'stroke-linecap': 'round' }); regen.append(d); R.push([d, 100 + (i * 41) % 240, (i * 0.37) % 1]); } s.append(regen);
          const blitz = sv('path', { d: 'M240 70l-24 40h18l-14 40 32 -52h-18l14 -28Z', fill: '#ffc52e', opacity: 0 }); s.append(blitz);
          const nebel = sv('g', { style: 'transition:opacity .6s' }); [60, 96, 132].forEach((y, i) => nebel.append(sv('rect', { x: -40, y, width: 500, height: 22, rx: 11, fill: '#c8d0e0', opacity: 0.35 }))); s.append(nebel);
          const W = ['Sonne', 'Regen', 'Gewitter', 'Nebel']; let w = 0, t = 0;
          ctx.add({ tick(dt) { t += dt; if (REDUCED) return; R.forEach(([d, x, p]) => d.setAttribute('transform', `translate(${x} ${(70 + ((t * 1.4 + p) % 1) * 90).toFixed(1)})`)); blitz.setAttribute('opacity', w === 2 && (t % 2.2) < 0.18 ? 1 : 0); nebel.setAttribute('transform', `translate(${(14 * Math.sin(t * 0.5)).toFixed(1)} 0)`); } });
          const set = v => { w = v; sonne.setAttribute('opacity', v === 0 ? 1 : 0); wolken.setAttribute('opacity', v === 1 || v === 2 ? 1 : 0); regen.setAttribute('opacity', v === 1 || v === 2 ? 1 : 0); nebel.setAttribute('opacity', v === 3 ? 1 : 0); sk.setAttribute('fill', ['#2a66c8', '#2a3560', '#141a30', '#4a5470'][v]); if (REDUCED) blitz.setAttribute('opacity', v === 2 ? 1 : 0); };
          slider(ctx, { label: 'Wetter', min: 0, max: 3, step: 1, value: 0, fmt: v => W[v], on: set }); set(0);
          return s;
        },
        ui: Task.match({
          pairs: [['Sonne', 'Freude'], ['Regen', 'Traurigkeit'], ['Gewitter', 'Wut'], ['Nebel', 'Unsicherheit']],
          ok: 'Wie das Wetter wechseln Gefühle. Jedes darf sein, und jedes zieht weiter.' })
      },
      { id: 'd2', pts: 2,
        q: 'Beim Spiel „Zettel am Rücken“ schreiben die anderen dir eine Stärke auf den Rücken. Du selbst kannst sie nicht lesen. Was zeigt das Spiel?',
        how: 'Dreh die Jacke um.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Eine Jacke am Kleiderbügel vor einem Spiegel; auf dem Rücken klebt ein Zettel');
          s.append(sv('rect', { x: 20, y: 30, width: 120, height: 160, rx: 60, fill: '#16346b', stroke: '#c8a060', 'stroke-width': 4 }), sv('path', { d: 'M44 70q12 -20 30 -24', stroke: '#eef2fb', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', opacity: 0.5 }));
          tx(s, 80, 204, 'Spiegel: das sehe ich', 'dim sm');
          const mini = sv('g', { transform: 'translate(80 112) scale(.45)' }); s.append(mini);
          const jacke = (g, rueck) => { g.innerHTML = ''; g.append(sv('path', { d: 'M-24 -70h48l40 24-14 30-16 -8V80H-36V-24l-16 8-14 -30Z', fill: '#5aa2ff', stroke: '#2a4a8a', 'stroke-width': 3, 'stroke-linejoin': 'round' })); if (!rueck) { g.append(sv('path', { d: 'M0 -70V80', stroke: '#2a4a8a', 'stroke-width': 3 }), sv('path', { d: 'M-24 -70L0 -50L24 -70', fill: 'none', stroke: '#2a4a8a', 'stroke-width': 3 }), sv('rect', { x: -30, y: 20, width: 20, height: 16, rx: 3, fill: 'none', stroke: '#2a4a8a', 'stroke-width': 2.5 }), sv('rect', { x: 10, y: 20, width: 20, height: 16, rx: 3, fill: 'none', stroke: '#2a4a8a', 'stroke-width': 2.5 })); } else { g.append(sv('path', { d: 'M-24 -70Q0 -60 24 -70', fill: 'none', stroke: '#2a4a8a', 'stroke-width': 3 })); const z = sv('g', { transform: 'rotate(-4)' }); z.append(sv('rect', { x: -32, y: -26, width: 64, height: 50, rx: 3, fill: '#ffe08a', stroke: '#c8a020', 'stroke-width': 1.5 })); tx(z, 0, -6, 'hilfsbereit', 'ink sm'); tx(z, 0, 12, 'lacht schön', 'ink sm'); g.append(z); } };
          jacke(mini, false);
          s.append(sv('path', { d: 'M300 6v12M280 32q20 -18 40 0', stroke: '#c8a060', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }), sv('path', { d: 'M256 38L300 20L344 38', stroke: '#c8a060', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }));
          const j = sv('g', {}), wrap = sv('g', { transform: 'translate(300 106)' }), inner = sv('g', { style: 'transition:transform .35s' }); inner.append(j); wrap.append(inner); s.append(wrap); jacke(j, false);
          const lab = tx(s, 300, 204, 'Vorderseite', 'dim sm');
          let r = false; sbtn(ctx, 'Jacke umdrehen', () => { inner.style.transform = 'scaleX(0)'; ctx.later(() => { r = !r; jacke(j, r); inner.style.transform = 'scaleX(1)'; lab.textContent = r ? 'Rückseite: das sehen die anderen' : 'Vorderseite'; ctx.cap(r ? 'Den Rücken sieht nur, wer hinter dir steht.' : 'Im Spiegel siehst du nur die Vorderseite.'); }, REDUCED ? 0 : 360); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Andere nehmen an mir Seiten wahr, die ich selbst nicht sehe.', ok: 1 }, { t: 'Man soll anderen nichts auf den Rücken kleben.', fb: 'Im Spiel ist das erlaubt. Es geht um etwas anderes: Wer sieht was?' }, { t: 'Andere wissen immer besser, wer ich bin.', fb: '„Immer“ ist zu viel. Manches weiß nur ich selbst, manches sehen nur die anderen.' }],
          ok: 'Selbstbild und Fremdbild sind nicht gleich. Rückmeldungen zeigen mir neue Seiten an mir.' })
      },
      { id: 'd2n', pts: 2,
        q: 'Sage nach Ovid: Narziss sieht sein Spiegelbild im Wasser und kann den Blick nicht mehr abwenden. Was fehlt ihm?',
        how: 'Lass die Zeit vergehen und achte auf alles ringsum.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine Blume beugt sich über einen Teich und sieht ihr Spiegelbild; ringsum geschieht vieles, das sie nicht bemerkt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#16346b' }), sv('rect', { x: 0, y: 120, width: 420, height: 80, fill: '#2f6a3f' }));
          s.append(sv('ellipse', { cx: 230, cy: 162, rx: 120, ry: 36, fill: '#1c4a8a', stroke: '#5a86d6', 'stroke-width': 2 }));
          const blume = (g, refl) => { g.append(sv('path', { d: 'M0 0C0 -30 10 -50 30 -60', fill: 'none', stroke: '#4fa45f', 'stroke-width': 3.5 })); const k = sv('g', { transform: 'translate(30 -60)' }); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; k.append(sv('ellipse', { cx: (9 * Math.cos(a)).toFixed(1), cy: (9 * Math.sin(a)).toFixed(1), rx: 7, ry: 4, fill: '#eef2fb', transform: `rotate(${(a * 180 / Math.PI).toFixed(0)} ${(9 * Math.cos(a)).toFixed(1)} ${(9 * Math.sin(a)).toFixed(1)})` })); } k.append(sv('circle', { r: 5, fill: '#ffc52e' })); g.append(k); if (refl) g.setAttribute('opacity', 0.45); };
          const b1 = sv('g', {}), b2 = sv('g', {}); blume(b1); blume(b2, 1); /* Spiegelbild nur auf der Teichfläche */ const tid = gid('t'), df = sv('defs', {}), tc = sv('clipPath', { id: tid }), imTeich = sv('g', { 'clip-path': `url(#${tid})` }); tc.append(sv('ellipse', { cx: 230, cy: 162, rx: 119, ry: 35 })); df.append(tc); imTeich.append(b2); s.append(df, imTeich, b1);
          const fl = sv('g', {}); fl.append(sv('path', { d: 'M0 0C-10 -12 -18 -4 -10 4C-18 12 -6 16 0 6C6 16 18 12 10 4C18 -4 10 -12 0 0Z', fill: '#ff8a4c' })); s.append(fl);
          const echo = [0, 1, 2].map(i => tx(s, 112 - i * 26, 68 - i * 14, 'Ach!', 'dim sm')); echo.forEach(e => e.setAttribute('opacity', 0));
          let v = 0, t = 0;
          const set = w => { v = w; const k = w / 10, a = 15 + 45 * k; b1.setAttribute('transform', `translate(140 128) rotate(${a.toFixed(0)})`); b2.setAttribute('transform', `translate(140 128) scale(1 -1) rotate(${a.toFixed(0)})`); echo.forEach((e, i) => e.setAttribute('opacity', w >= 3 + i * 2 ? 0.9 - i * 0.25 : 0)); ctx.cap(w === 10 ? 'Von ihm blieb nur eine Blume am Ufer: die Narzisse.' : w >= 3 ? 'Die Nymphe Echo liebt ihn, kann aber nur sein „Ach!“ wiederholen. Er achtet nicht auf sie.' : ''); };
          ctx.add({ tick(dt) { t += dt; if (REDUCED) { fl.setAttribute('transform', 'translate(330 60)'); return; } fl.setAttribute('transform', `translate(${(210 + 140 * Math.sin(t * 0.4)).toFixed(1)} ${(60 + 20 * Math.sin(t * 1.3)).toFixed(1)}) scale(${(0.6 + 0.4 * Math.abs(Math.sin(t * 8))).toFixed(2)} 1)`); } });
          slider(ctx, { label: 'Zeit', min: 0, max: 10, step: 1, value: 0, fmt: w => w === 0 ? 'jetzt' : w === 10 ? 'viel später' : w === 1 ? '1 Tag' : w + ' Tage', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Blick auf die anderen.', ok: 1 }, { t: 'Ein besserer Spiegel.', fb: 'Er sieht sich ja schon zu viel. Schau, was um ihn herum geschieht.' }, { t: 'Nichts, er ist eben schön.', fb: 'Schön ist er. Aber schau, was er alles verpasst.' }],
          ok: 'Wer sich nur um sich selbst dreht, kennt sich am Ende nicht. Nach dieser Sage sagt man heute „narzisstisch“.' })
      },
      { id: 'd2k', pts: 2,
        q: 'Märchen nach Andersen: Alle loben die neuen Kleider des Kaisers, die es gar nicht gibt. Nur ein Kind ruft: „Er hat ja gar nichts an!“ Warum schweigen die Erwachsenen?',
        how: 'Lass erst das Volk reden, dann das Kind.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein leerer Kleiderständer mit einer Krone obendrauf; ringsum Menschen mit Sprechblasen');
          s.append(sv('path', { d: 'M210 40V176M180 176h60M176 66h68', stroke: '#c8a060', 'stroke-width': 5, 'stroke-linecap': 'round' }), sv('path', { d: 'M196 66q14 -12 28 0', fill: 'none', stroke: '#c8a060', 'stroke-width': 4 }));
          s.append(sv('path', { d: 'M192 34l-4 -18 11 8 11 -14 11 14 11 -8 -4 18Z', fill: '#ffc52e', stroke: '#8a6a1c', 'stroke-width': 1.5 }));
          tx(s, 210, 120, '?', 'dim big');
          s.append(sv('rect', { x: 0, y: 150, width: 420, height: 50, fill: '#3a3446' }));
          const P = [[34, 193], [112, 195], [306, 194], [386, 192], [70, 166], [350, 164]], col = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a', '#94a4ff'];
          P.forEach(([x, y], i) => i % 3 === 1 ? figur(s, x, y, col[i], y > 180 ? 1.3 : 1.18, { antik: { rock: col[i], lang: 1 } }) : figurSeite(s, x, y, col[i], y > 180 ? 1.3 : 1.18, 'steht', { links: x > 210, antik: { rock: col[i], umhang: i % 2 ? '#6a4a2a' : 0 } }));
          const W = ['Prächtig!', 'Herrlich!', 'So edel!', 'Ganz neu!', 'Welch ein Stoff!', 'Wunderbar!'], B = [];
          const blase = (x, y, t, c = '#eef2fb') => { const g = sv('g', { opacity: 0, style: 'transition:opacity .3s' }), w = t.length * 7 + 16; g.append(sv('rect', { x: x - w / 2, y: y - 40, width: w, height: 22, rx: 8, fill: c }), sv('path', { d: `M${x - 4} ${y - 18}l4 8 4 -8Z`, fill: c })); const tt = tx(g, x, y - 25, t, 'ink sm'); s.append(g); g.t = tt; return g; };
          P.forEach(([x, y], i) => B.push(blase(x, y - 64, W[i])));
          const kind = figur(s, 236, 198, '#ffc52e', 0.85, { tilt: -6, kind: 1, antik: { rock: '#c8a060', tilt: -6 } }); kind.setAttribute('opacity', 0); const kb = blase(250, 150, 'Da ist doch nichts!', '#ffe08a');
          sbtn(ctx, 'Das Volk redet', b => { b.disabled = true; B.forEach((g, i) => ctx.later(() => g.setAttribute('opacity', 1), REDUCED ? 0 : i * 300)); ctx.cap('Niemand will als dumm gelten.'); });
          sbtn(ctx, 'Das Kind spricht', b => { b.disabled = true; kind.setAttribute('opacity', 1); kb.setAttribute('opacity', 1); ctx.later(() => { B.forEach(g => { g.t.textContent = 'Stimmt …'; const r = g.firstChild, w = 72, cx = +r.getAttribute('x') + +r.getAttribute('width') / 2; r.setAttribute('x', cx - w / 2); r.setAttribute('width', w); }); ctx.cap('Ein ehrlicher Satz, und alle sehen es.'); }, REDUCED ? 0 : 1200); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Keiner will vor den anderen als dumm gelten.', ok: 1 }, { t: 'Die Kleider waren wirklich da, nur sehr dünn.', fb: 'Das Kind sieht es richtig: Da ist nichts.' }, { t: 'Erwachsene sehen schlechter als Kinder.', fb: 'Alle sehen dasselbe. Nur eines traut sich, es zu sagen.' }],
          ok: 'Ehrliche Rückmeldung braucht Mut. Wer nur nachredet, hilft niemandem, auch dem Kaiser nicht.' })
      },
      { id: 'd3e', pts: 1, ein: 1,
        q: 'Jemand hat dir in der Pause einfach den Ball weggenommen. Baue eine Rückmeldung, die nicht verletzt.',
        how: 'Bau den Turm und sieh, was hält.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Drei Bausteine stapeln sich zu einem Turm, ein stacheliger Baustein fällt herunter');
          s.append(sv('rect', { x: 0, y: 184, width: 420, height: 16, fill: '#2a3560' }));
          const B = [['beobachten', '#5aa2ff'], ['Gefühl nennen', '#a58bff'], ['Wunsch sagen', '#5fd17a']].map(([n, c], i) => { const g = sv('g', {}); g.append(sv('rect', { x: -70, y: -18, width: 140, height: 36, rx: 6, fill: c, stroke: '#0d1630', 'stroke-width': 1.5 })); tx(g, 0, 6, n, 'ink'); s.append(g); g.setAttribute('transform', `translate(${62 + i * 98} 34) scale(.62)`); return g; });
          const V = sv('g', {}); V.append(sv('path', { d: 'M-60 -18l10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10v36l-10 10 -10 -10 -10 10 -10 -10 -10 10 -10 -10 -10 10 -10 -10Z', fill: '#ff6f9f', stroke: '#0d1630', 'stroke-width': 1.5 })); tx(V, 0, 6, 'Vorwurf', 'ink'); s.append(V); V.setAttribute('transform', 'translate(360 34) scale(.62)');
          tx(s, 360, 70, '„Du bist immer …“', 'r sm');
          sbtn(ctx, 'Turm bauen', b => { b.disabled = true; B.forEach((g, i) => ctx.later(() => play(ctx, 0.7, k => g.setAttribute('transform', `translate(${lerp(62 + i * 98, 160, k).toFixed(1)} ${lerp(34, 166 - i * 36, k * k).toFixed(1)}) scale(${lerp(.62, 1, k).toFixed(2)})`)), REDUCED ? 0 : i * 750));
            ctx.later(() => play(ctx, 1.4, k => { const q = Math.min(1, k / 0.5), y = k < 0.5 ? lerp(34, 166 - 3 * 36, q * q) : 166 - 3 * 36 + (k - 0.5) * 2 * 140, x = k < 0.5 ? lerp(360, 160, q) : 160 + (k - 0.5) * 2 * 140, r = k < 0.5 ? 0 : (k - 0.5) * 2 * 120, sc = k < 0.5 ? lerp(.62, 1, q) : 1; V.setAttribute('transform', `translate(${x.toFixed(1)} ${Math.min(166, y).toFixed(1)}) rotate(${r.toFixed(0)}) scale(${sc.toFixed(2)})`); }, () => ctx.cap('Ein Vorwurf hält nicht. Die drei anderen Steine schon.')), REDUCED ? 0 : 2400); });
          return s;
        },
        ui: SL({ sym: false,
          html: 'beobachten: [[0]]<br>Gefühl nennen: [[1]]<br>Wunsch sagen: [[2]]',
          chips: [C('b', '„Du hast mir den Ball weggenommen.“'), C('g', '„Das hat mich geärgert.“'), C('w', '„Frag mich bitte vorher.“'), C('x', '„Du bist immer so gemein.“')], want: ['b', 'g', 'w'],
          ok: 'So spricht man von sich, statt den anderen anzuklagen. Das nennt man eine Ich-Botschaft.' })
      },
      { id: 'd3', pts: 2,
        q: 'Nach einem Referat gibt die Klasse Rückmeldung. Was ist hilfreich, was verletzend?',
        how: 'Gieße die Pflanze.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine kleine Pflanze im Topf, die mit jedem Gießen wächst; daneben eine Gießkanne');
          s.append(sv('path', { d: 'M150 196l-10 -40h80l-10 40Z', fill: '#c8704a', stroke: '#8a4a2a', 'stroke-width': 2 }), sv('rect', { x: 134, y: 148, width: 92, height: 12, rx: 3, fill: '#d9805a', stroke: '#8a4a2a', 'stroke-width': 2 }));
          const stem = sv('path', { stroke: '#4fa45f', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }); s.append(stem);
          const leaves = [0, 1, 2, 3].map(i => { const l = sv('path', { d: i % 2 ? 'M0 0q18 -14 30 -4q-14 12 -30 4Z' : 'M0 0q-18 -14 -30 -4q14 12 30 4Z', fill: '#5fd17a', opacity: 0, style: 'transition:opacity .4s' }); s.append(l); return l; });
          const bl = sv('g', { opacity: 0, style: 'transition:opacity .6s' }); [0, 1, 2, 3, 4].forEach(i => { const a = i * 2 * Math.PI / 5; bl.append(sv('circle', { cx: (180 + 11 * Math.cos(a)).toFixed(1), cy: (34 + 11 * Math.sin(a)).toFixed(1), r: 8, fill: '#ff6f9f' })); }); bl.append(sv('circle', { cx: 180, cy: 34, r: 6, fill: '#ffc52e' })); s.append(bl);
          const kanne = sv('g', { style: 'transition:transform .5s;transform-origin:320px 110px' }); kanne.append(sv('path', { d: 'M290 96h56v50h-56Z', fill: '#5aa2ff', stroke: '#2a4a8a', 'stroke-width': 2 }), sv('path', { d: 'M290 104L246 78', stroke: '#5aa2ff', 'stroke-width': 7, 'stroke-linecap': 'round' }), sv('path', { d: 'M346 104q22 4 0 32', fill: 'none', stroke: '#2a4a8a', 'stroke-width': 4 }), sv('path', { d: 'M440 138L362 121', stroke: '#e0b890', 'stroke-width': 11, 'stroke-linecap': 'round' }), sv('circle', { cx: 359, cy: 120, r: 8, fill: '#e0b890' })); s.append(kanne); /* eine Hand hält die Kanne am Griff */
          const tropf = [0, 1, 2].map(() => { const d = sv('circle', { r: 2.6, fill: '#9fc4ff', opacity: 0 }); s.append(d); return d; });
          let h = 0; const draw = () => { const top = 148 - 26 - h * 22; stem.setAttribute('d', `M180 150V${top}`); leaves.forEach((l, i) => { l.setAttribute('opacity', i < h ? 1 : 0); l.setAttribute('transform', `translate(180 ${140 - i * 22})`); }); bl.setAttribute('opacity', h >= 4 ? 1 : 0); };
          draw();
          sbtn(ctx, 'Gießen', b => { if (h >= 4) return; kanne.style.transform = 'rotate(-24deg)'; play(ctx, 0.9, k => tropf.forEach((d, i) => { d.setAttribute('opacity', 1); d.setAttribute('cx', (232 - i * 6).toFixed(1)); d.setAttribute('cy', (90 + ((k + i * 0.3) % 1) * 56).toFixed(1)); }), () => { tropf.forEach(d => d.setAttribute('opacity', 0)); kanne.style.transform = ''; h++; draw(); if (h >= 4) { b.disabled = true; ctx.cap('Gutes Feedback ist wie Wasser: Es hilft beim Wachsen.'); } }); });
          return s;
        },
        ui: Task.classify({ cats: ['hilfreich', 'verletzend'],
          items: [{ t: 'Deine Bilder haben mir geholfen, alles zu verstehen.', a: 0 }, { t: 'Das war voll langweilig.', a: 1 }, { t: 'Am Ende warst du mir zu schnell. Langsamer könnte ich besser folgen.', a: 0 }, { t: 'Du redest immer so komisch.', a: 1 }, { t: 'Alle fanden es doof.', a: 1 }, { t: 'Mir hat gefallen, dass du uns angeschaut hast.', a: 0 }],
          ok: 'Gutes Feedback ist genau und freundlich. Es beschreibt, was man beobachtet hat, und urteilt nicht über den ganzen Menschen.' })
      }
    ]
  },
  {
    block: 0, title: 'Was wir brauchen', sub: 'E5 1',
    steps: [
      { id: 'e1e', pts: 1, ein: 1,
        q: 'Ohne was hält es ein Mensch am kürzesten aus? Ordne nach der Dringlichkeit.',
        how: 'Starte die drei Sanduhren.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Drei Sanduhren, die verschieden schnell ablaufen');
          const X = [90, 210, 330], col = ['#5aa2ff', '#a58bff', '#5fd17a'], U = [];
          X.forEach((x, i) => { s.append(sv('path', { d: `M${x - 30} 20h60M${x - 30} 150h60M${x - 24} 20c0 46 22 46 22 65s-22 19 -22 65M${x + 24} 20c0 46 -22 46 -22 65s22 19 22 65`, fill: 'none', stroke: '#c8a060', 'stroke-width': 3 }));
            const top = sv('path', { fill: col[i] }), bot = sv('path', { fill: col[i] }); s.append(top, bot); U.push([top, bot, x]); });
          const lab = X.map(x => tx(s, x, 176, '?', 'dim sm'));
          const set = (i, k) => { const [top, bot, x] = U[i], h = 44 * (1 - k), b = 44 * k; top.setAttribute('d', `M${(x - 20 * (1 - k)).toFixed(1)} ${(84 - h).toFixed(1)}h${(40 * (1 - k)).toFixed(1)}L${x} 84Z`); bot.setAttribute('d', `M${x - 22} 148h44L${(x + b * 0.25).toFixed(1)} ${(148 - b).toFixed(1)}h${(-b * 0.5).toFixed(1)}Z`); };
          [0, 1, 2].forEach(i => set(i, 0));
          sbtn(ctx, 'Starten', b => { b.disabled = true; [1.2, 3.2, 6].forEach((d, i) => play(ctx, d, k => set(i, k), () => ctx.cap(i === 0 ? 'Die erste ist schon durch!' : i === 2 ? 'Die letzte hält am längsten.' : ''))); });
          tx(s, 400, 186, 'nicht maßstäblich', 'dim sm', 'end');
          ctx.reveal = () => { ['Luft · 3 Minuten', 'Wasser · 3 Tage', 'Essen · 3 Wochen'].forEach((n, i) => { lab[i].textContent = n; lab[i].setAttribute('class', 't y sm'); }); };
          return s;
        },
        done: REV,
        ui: SL({ sym: false,
          html: '1. am dringendsten: [[0]]<br>2. [[1]]<br>3. [[2]]',
          chips: [C('l', 'Luft'), C('w', 'Wasser'), C('e', 'Essen')], want: ['l', 'w', 'e'],
          ok: 'Faustregel: 3 Minuten ohne Luft, 3 Tage ohne Wasser, 3 Wochen ohne Essen. Das sind Grundbedürfnisse.' })
      },
      { id: 'e1', pts: 2,
        q: 'Bedürfnisse kann man sortieren: materielle, soziale und Wünsche. Wohin gehört was?',
        how: 'Bau das Haus der Bedürfnisse.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein Haus entsteht: Fundament, Wände, Dach und eine Fahne');
          s.append(sv('rect', { x: 0, y: 196, width: 420, height: 14, fill: '#2a3560' }));
          const T = [];
          const f = sv('g', {}); f.append(sv('rect', { x: 110, y: 168, width: 200, height: 28, fill: '#8f9cc0', stroke: '#5b6788', 'stroke-width': 2 }), sv('path', { d: 'M150 182c-8 0 -10 -10 0 -12h20c10 2 8 12 0 12Z', fill: '#e8c66a' }), sv('path', { d: 'M250 174c4 5 6 8 6 10a6 6 0 0 1-12 0c0-2 2-5 6-10Z', fill: '#5aa2ff' })); T.push([f, 'Das Fundament: Essen, Trinken, Schlaf. Ohne das geht nichts.']);
          const w = sv('g', {}); w.append(sv('rect', { x: 124, y: 98, width: 172, height: 70, fill: '#ff8a4c', stroke: '#8a4a2a', 'stroke-width': 2 }), sv('rect', { x: 146, y: 112, width: 34, height: 28, fill: '#ffcf6a', stroke: '#8a4a2a', 'stroke-width': 2 }), sv('rect', { x: 240, y: 124, width: 30, height: 44, fill: '#6b4422' })); T.push([w, 'Die Wände: ein Zuhause, Wärme, Sicherheit.']);
          const d = sv('g', {}); d.append(sv('path', { d: 'M110 100L210 40L310 100Z', fill: '#a58bff', stroke: '#5a3a9a', 'stroke-width': 2, 'stroke-linejoin': 'round' }), sv('path', { d: 'M198 80c-4 -8 -14 -6 -14 1c0 6 14 12 14 12s14 -6 14 -12c0 -7 -10 -9 -14 -1Z', fill: '#ff6f9f' }), sv('path', { d: 'M226 80c-3 -6 -11 -5 -11 1c0 5 11 10 11 10s11 -5 11 -10c0 -6 -8 -7 -11 -1Z', fill: '#ff6f9f' })); T.push([d, 'Das Dach: Menschen, die zu einem halten. Familie, Freunde, Anerkennung.']);
          const fa = sv('g', {}); fa.append(sv('path', { d: 'M210 40V8', stroke: '#c8a060', 'stroke-width': 3 }), sv('path', { d: 'M210 10h30l-8 8 8 8h-30Z', fill: '#ffc52e' })); T.push([fa, 'Die Fahne: schön zu haben, aber man kann auch ohne sie gut leben.']);
          T.forEach(([g]) => { g.setAttribute('opacity', 0); s.append(g); });
          let n = 0; sbtn(ctx, 'Weiterbauen', b => { if (n >= T.length) return; const [g, cap] = T[n]; g.setAttribute('opacity', 1); play(ctx, 0.5, k => g.setAttribute('transform', `translate(0 ${(-30 * (1 - k) * (1 - k)).toFixed(1)})`)); ctx.cap(cap); n++; if (n === T.length) b.disabled = true; });
          return s;
        },
        ui: Task.classify({ cats: ['materiell', 'sozial', 'Wunsch'],
          items: [{ t: 'Essen und Trinken', a: 0 }, { t: 'ein Dach über dem Kopf', a: 0 }, { t: 'Freunde', a: 1 }, { t: 'dazugehören', a: 1 }, { t: 'gelobt werden', a: 1 }, { t: 'die neuesten Turnschuhe', a: 2 }, { t: 'ein eigener Fernseher', a: 2 }],
          ok: 'Materielle und soziale Bedürfnisse hat jeder Mensch. Wünsche sind schön, aber nicht lebensnotwendig.' })
      },
      { id: 'e1m', pts: 2,
        q: 'Sage nach Ovid: König Midas wünscht sich, dass alles zu Gold wird, was er berührt. Warum wird der Wunsch zum Fluch?',
        how: 'Tippe auf die Dinge auf dem Tisch.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Tisch mit Brot, Apfel, Wasserbecher und Rose; was man antippt, wird zu Gold');
          const gd = sv('defs', {}), lg = sv('linearGradient', { id: gid('g'), x1: 0, y1: 0, x2: 1, y2: 1 }); lg.append(sv('stop', { offset: 0, 'stop-color': '#fff0b8' }), sv('stop', { offset: 0.5, 'stop-color': '#e0a82a' }), sv('stop', { offset: 1, 'stop-color': '#ffe08a' })); gd.append(lg); s.append(gd);
          const G = `url(#${lg.id})`;
          s.append(sv('rect', { x: 20, y: 140, width: 380, height: 12, rx: 3, fill: '#a8723c' }), sv('path', { d: 'M40 152v30M380 152v30', stroke: '#8a5a2c', 'stroke-width': 7 }));
          const D = [
            ['Brot', [sv('path', { d: 'M40 140C40 112 62 102 80 102S120 112 120 140Z', fill: '#c8955a', stroke: '#6b4422', 'stroke-width': 2 }), sv('path', { d: 'M60 116l8 8M78 110l8 8M96 116l8 8', stroke: '#6b4422', 'stroke-width': 2 })]],
            ['Apfel', [sv('path', { d: 'M160 108C144 102 136 118 140 130C144 142 154 144 162 140C170 144 180 142 184 130C188 118 180 102 164 108Z', fill: '#d94a4a', stroke: '#8a1f2a', 'stroke-width': 2 }), sv('path', { d: 'M162 108q0 -8 4 -12', stroke: '#6b4422', 'stroke-width': 2.5, fill: 'none' })]],
            ['Wasser', [sv('path', { d: 'M220 96h36l-4 44h-28Z', fill: '#cfe3ff', stroke: '#eef2fb', 'stroke-width': 2, opacity: 0.9 }), sv('path', { d: 'M223 110h30l-3 28h-24Z', fill: '#5a9cff' })]],
            ['Rose', [sv('path', { d: 'M320 140V96', stroke: '#4fa45f', 'stroke-width': 3 }), sv('circle', { cx: 320, cy: 90, r: 12, fill: '#d94a6a', stroke: '#8a1f3a', 'stroke-width': 1.5 })]]];
          let n = 0;
          const Z = { Brot: [36, 98, 88, 42], Apfel: [132, 92, 60, 48], Wasser: [210, 90, 56, 50], Rose: [292, 74, 56, 66] };
          D.forEach(([name, parts]) => { const g = sv('g', {}), [zx, zy, zw, zh] = Z[name]; g.append(sv('rect', { x: zx, y: zy, width: zw, height: zh, fill: 'transparent' })); parts.forEach(p => g.append(p)); s.append(g); tap(g, () => { if (g.dataset.gold) return; g.dataset.gold = 1; parts.forEach(p => { if (p.getAttribute('fill') && p.getAttribute('fill') !== 'none') p.setAttribute('fill', G); p.setAttribute('stroke', '#8a6a1c'); p.setAttribute('opacity', 1); }); const bb = g.getBBox(), gl = sv('path', { d: starPath(bb.x + bb.width / 2, bb.y + 4, 10, 2, 4), fill: '#fff' }); s.append(gl); ctx.later(() => gl.remove(), 600); n++; ctx.cap(n === 4 ? 'Alles Gold. Und nichts mehr zu essen, nichts zu trinken.' : `${name}: Gold!`); }, name); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Auch Brot und Wasser werden zu Gold, er muss hungern.', ok: 1 }, { t: 'Er hatte immer noch nicht genug Gold und wollte ständig mehr.', fb: 'Gold hat er bald mehr als genug. Probier aus, was mit dem Essen geschieht.' }, { t: 'Gold ist viel zu schwer, um es mit sich zu tragen.', fb: 'Das Gewicht ist nicht das Problem. Tippe auf Brot und Wasser.' }],
          ok: 'Ein Wunsch, der die Grundbedürfnisse vergisst, macht unglücklich. Midas bat die Götter, ihn wieder davon zu befreien.' })
      },
      { id: 'e2e', pts: 1, ein: 1,
        q: 'Ole wünscht sich einen Fußball für 40 €. Er legt jede Woche 5 € zurück. Nach wie vielen Wochen kann er ihn kaufen?',
        how: 'Schiebe den Regler Woche für Woche.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Sparschwein füllt sich Woche für Woche mit Münzen; daneben der Umriss eines Fußballs');
          fachMarke(s, 6, 6, 'Mathematik 5 · Größen');
          const sch = sv('g', {}); sch.append(sv('ellipse', { cx: 120, cy: 120, rx: 70, ry: 50, fill: '#ff9fb8', stroke: '#d94a6a', 'stroke-width': 2.5 }), sv('ellipse', { cx: 186, cy: 118, rx: 14, ry: 16, fill: '#ff9fb8', stroke: '#d94a6a', 'stroke-width': 2.5 }), sv('circle', { cx: 182, cy: 114, r: 2.4, fill: '#8a1f3a' }), sv('circle', { cx: 190, cy: 114, r: 2.4, fill: '#8a1f3a' }), sv('circle', { cx: 160, cy: 100, r: 3, fill: '#1a1f30' }), sv('path', { d: 'M94 70l10 -14 12 14', fill: '#ff9fb8', stroke: '#d94a6a', 'stroke-width': 2.5 }), sv('rect', { x: 104, y: 72, width: 30, height: 5, rx: 2, fill: '#8a1f3a' }), sv('path', { d: 'M80 164v12M110 168v12M140 168v12M164 164v12', stroke: '#d94a6a', 'stroke-width': 7, 'stroke-linecap': 'round' })); s.append(sch);
          const M = []; for (let i = 0; i < 10; i++) { const c = muenze(s, 90 + (i % 5) * 16, 146 - Math.floor(i / 5) * 14, 7); c.setAttribute('opacity', 0); M.push(c); }
          const ball = sv('g', {}), bc = sv('circle', { cx: 320, cy: 80, r: 34, fill: 'none', stroke: '#8f9cc0', 'stroke-width': 2.5, 'stroke-dasharray': '5 5' }); ball.append(bc); const pat = sv('g', { opacity: 0 }); pat.append(sv('path', { d: starPath(320, 80, 12, 10, 5), fill: '#1a1f30' }), sv('path', { d: 'M320 68L320 46M331 76l20 -8M327 90l12 18M313 90l-12 18M309 76l-20 -8', stroke: '#1a1f30', 'stroke-width': 2 })); ball.append(pat); s.append(ball);
          const geld = tx(s, 320, 136, '', 'y');
          qbox(ctx, s, 268, 146, 104, 'Ziel erreicht nach', '? Wochen', '8 Wochen');
          const set = v => { M.forEach((c, i) => c.setAttribute('opacity', i < v ? 1 : 0)); const e = 5 * v; geld.textContent = e > 40 ? `${e} €, genug für 40 €` : `${e} € von 40 €`; const voll = e >= 40; bc.setAttribute('fill', voll ? '#eef2fb' : 'none'); bc.setAttribute('stroke-dasharray', voll ? '' : '5 5'); pat.setAttribute('opacity', voll ? 1 : 0); };
          slider(ctx, { label: 'Wochen', min: 0, max: 10, step: 1, value: 0, fmt: v => v + (v === 1 ? ' Woche' : ' Wochen'), on: set }); set(0);
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Wochen', post: 'Wochen', v: 8, tol: 0, nopm: true, diag: v => v === 45 ? 'Hier wurde addiert. Wie oft passen 5 € in 40 €?' : v === 200 ? 'Hier wurde malgenommen. Wie oft passen 5 € in 40 €?' : v === 7 ? 'Nach 7 Wochen sind es erst 35 €.' : null,
          ok: `${Z(F('40 €', '5 €') + ' = 8')}. Acht Wochen Geduld, dann gehört der Ball ihm.` })
      },
      { id: 'e2', pts: 2,
        q: 'Ole könnte die 5 € auch jede Woche gleich für Süßigkeiten ausgeben. Was gewinnt er, wenn er wartet?',
        how: 'Lass acht Wochen vergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Links verschwinden Woche für Woche Süßigkeiten, rechts wächst ein Münzstapel, bis ein Fußball daraus wird');
          s.append(sv('path', { d: 'M210 14V186', stroke: '#3f44a0', 'stroke-width': 2 })); tx(s, 105, 24, 'sofort ausgeben', 'b sm'); tx(s, 315, 24, 'sparen', 'b sm');
          const papier = sv('g', {}); s.append(papier);
          const bon = sv('g', { opacity: 0 }); bon.append(sv('ellipse', { cx: 105, cy: 100, rx: 16, ry: 10, fill: '#ff6f9f' }), sv('path', { d: 'M89 100l-12 -8v16ZM121 100l12 -8v16Z', fill: '#ff6f9f' })); s.append(bon);
          const st = sv('g', {}); s.append(st);
          const ball = sv('g', { opacity: 0, style: 'transition:opacity .6s' }); ball.append(sv('circle', { cx: 315, cy: 100, r: 36, fill: '#eef2fb', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('path', { d: starPath(315, 100, 12, 10, 5), fill: '#1a1f30' }), sv('path', { d: 'M315 88L315 64M326 96l22 -8M322 110l14 20M308 110l-14 20M304 96l-22 -8', stroke: '#1a1f30', 'stroke-width': 2 })); s.append(ball);
          const wk = tx(s, 210, 196, '', 'dim sm');
          sbtn(ctx, 'Acht Wochen vergehen', b => { b.disabled = true; let n = 0; const step = () => { n++; wk.textContent = `Woche ${n}`; bon.setAttribute('opacity', 1); bon.setAttribute('transform', 'scale(1)');
              ctx.later(() => { bon.setAttribute('opacity', 0); papier.append(sv('path', { d: `M${60 + (n % 4) * 26} ${160 - Math.floor((n - 1) / 4) * 10}l8 -4 6 6 -10 2Z`, fill: '#8f9cc0' })); muenze(st, 315, 170 - n * 8, 12); if (n < 8) step(); else { st.setAttribute('opacity', 0.25); ball.setAttribute('opacity', 1); ctx.cap('Links: acht leere Papiere. Rechts: ein neuer Ball.'); } }, REDUCED ? 0 : 520); }; step(); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er kann sich einen größeren Wunsch erfüllen.', ok: 1 }, { t: 'Nichts, Warten lohnt sich nie.', fb: 'Schau ans Ende: Rechts liegt etwas, das links fehlt.' }, { t: 'Er lernt, dass Genießen verboten ist.', fb: 'Genießen ist nicht verboten. Es kommt auf das Maß und den Zeitpunkt an.' }],
          ok: 'Genuss und Verzicht gehören zusammen. Manchmal ist es klug, eine Freude aufzuschieben.' })
      },
      { id: 'e2f', pts: 2,
        q: 'Märchen nach Grimm: Die Frau des Fischers wünscht sich vom Zauberfisch erst ein Haus, dann ein Schloss, dann eine Krone und immer mehr. Was ist ihr Fehler?',
        how: 'Schiebe den Regler: Wunsch um Wunsch.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Am Ufer wird aus einer Hütte ein Haus, ein Schloss, ein Palast; das Meer wird immer dunkler und wilder');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#16346b' }); s.append(sk);
          const meer = sv('path', { fill: '#2f66c4' }); s.append(meer);
          s.append(sv('path', { d: 'M0 140H220L240 200H0Z', fill: '#c8a060' }));
          const bau = sv('g', {}); s.append(bau);
          const fisch = sv('path', { d: 'M0 0C10 -10 26 -10 34 0C26 10 10 10 0 0ZM34 0l10 -8v16Z', fill: '#ffc52e', stroke: '#8a6a1c', 'stroke-width': 1.5 }); s.append(fisch);
          const N = ['eine Hütte', 'ein Haus', 'ein Schloss', 'ein Königsschloss', 'einen Kaiserpalast', 'wieder die Hütte'];
          const draw = v => { bau.innerHTML = ''; const H = [[60, 30], [80, 50], [120, 58], [140, 65], [170, 72], [60, 30]][v], [w, h] = H, x = 110 - w / 2, y = 140 - h;
            bau.append(sv('rect', { x, y, width: w, height: h, fill: v === 0 || v === 5 ? '#6b4422' : '#9aa6c4', stroke: '#0d1630', 'stroke-width': 1.5 }), sv('path', { d: `M${x - 6} ${y}L110 ${y - h * 0.5}L${x + w + 6} ${y}Z`, fill: v === 0 || v === 5 ? '#8a5a2c' : '#5a6a9a' }));
            if (v >= 2 && v <= 4) [x, x + w - 16].forEach(tx0 => bau.append(sv('rect', { x: tx0, y: y - 30, width: 16, height: 30, fill: '#9aa6c4', stroke: '#0d1630', 'stroke-width': 1.5 })));
            if (v >= 3 && v <= 4) bau.append(sv('path', { d: `M96 ${y - h * 0.5 - 6}l-2 -12 7 5 7 -9 7 9 7 -5 -2 12Z`, fill: '#ffc52e' }));
            for (let i = 0; i < (v > 4 ? 0 : v * 2); i++) bau.append(sv('rect', { x: x + 8 + (i % 4) * (w - 16) / 4, y: y + 10 + Math.floor(i / 4) * 20, width: 8, height: 10, fill: '#ffcf6a' }));
            sk.setAttribute('fill', ['#16346b', '#1a2f5c', '#221873', '#151f40', '#0d1530', '#050a1c'][v]); ctx.cap(`Jetzt hat sie ${N[v]}.` + (v === 4 ? ' Sie will noch mehr: so mächtig sein wie Gott.' : v === 5 ? ' Alles ist weg.' : '')); };
          let v = 0, t = 0;
          ctx.add({ tick(dt) { t += dt; const a = 3 + v * 5, r = REDUCED ? 0 : 1; let d = 'M220 140'; for (let x = 220; x <= 420; x += 10) d += `L${x} ${(140 + a * Math.sin(x / 18 + t * (1 + v * 0.5) * r)).toFixed(1)}`; meer.setAttribute('d', d + 'L420 200H240Z'); meer.setAttribute('fill', ['#2f66c4', '#2a5ab0', '#2a4a90', '#24407a', '#1c3060', '#142448'][v]); fisch.setAttribute('transform', `translate(330 ${(150 - 20 * Math.abs(Math.sin(t * 1.2 * r))).toFixed(1)})`); } });
          slider(ctx, { label: 'Wunsch', min: 0, max: 5, step: 1, value: 0, fmt: w => w === 0 ? 'Anfang' : w === 5 ? 'Ende' : w + '. Wunsch', on: w => { v = w; draw(w); } }); draw(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie ist nie zufrieden, egal wie viel sie bekommt.', ok: 1 }, { t: 'Sie hat sich zu wenig gewünscht.', fb: 'Sie wünscht sich immer mehr. Schau, wohin das führt.' }, { t: 'Der Fischer hätte den Fisch nicht freilassen dürfen.', fb: 'Er lässt ihn aus Güte frei. Der Fehler liegt bei seiner Frau.' }],
          ok: 'Genuss braucht ein Maß. Wer nie zufrieden ist, verliert auch, was er hat.' })
      },
      { id: 'e3', pts: 2,
        q: 'Auf dem Spielplatz gibt es eine Schaukel, aber fünf Kinder wollen schaukeln. Was hilft?',
        how: 'Führe eine Regel ein.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine Schaukel; fünf Kinder warten, wer an der Reihe ist');
          s.append(sv('rect', { x: 0, y: 180, width: 420, height: 20, fill: '#2f6a3f' }), sv('path', { d: 'M118 180L150 64M302 180L270 64M140 64H280', stroke: '#c8a060', 'stroke-width': 6, 'stroke-linecap': 'round' }));
          const sw = sv('g', {}); sw.append(sv('path', { d: 'M196 64V132M224 64V132', stroke: '#9aa6c4', 'stroke-width': 2 }), sv('rect', { x: 188, y: 131, width: 44, height: 8, rx: 3, fill: '#8a5a2c' })); s.append(sw);
          const col = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a'];
          figStart(s); const K = col.map(c => { const n0 = FIGN, st = figur(s, 0, 0, c, 1.2); FIGN = n0; const si = figurSeite(sw, 212, 143, c, 1.15, 'bank', { pose: { ankleF: 16, ankleB: 13, wristF: [4, -52], wristB: [2, -52] } }); FIGN = n0 + 1; si.style.display = 'none'; return { st, si }; });
          let order = [0, 1, 2, 3, 4], regel = false, t = 0, next = 2 * Math.PI, cnt = 0; /* sin(3t): in dieser Zeit genau dreimal hin und her */
          const cnTx = tx(s, 360, 40, '', 'y sm');
          ctx.add({ tick(dt) { t += dt; const a = REDUCED ? 0 : 18 * Math.sin(t * 3); sw.setAttribute('transform', `rotate(${a.toFixed(1)} 210 64)`);
            const r = a * Math.PI / 180, sx = 210 - 108 * Math.sin(r), sy = 20 + 108 * Math.cos(r) - 2;
            order.forEach((k, i) => { K[k].si.style.display = i === 0 ? '' : 'none'; K[k].st.style.display = i === 0 ? 'none' : ''; if (i > 0) { const j = REDUCED || regel ? 0 : 3 * Math.sin(t * 9 + i); K[k].st.setAttribute('transform', `translate(${(316 + (i - 1) * 30 + j).toFixed(1)} ${181 - (i % 2)}) scale(1.2)`); } });
            if (regel && !REDUCED) { cnt = Math.floor((t % next) / next * 3) + 1; cnTx.textContent = `${cnt}. Mal hin und her`; if (t >= next) { t = 0; order.push(order.shift()); ctx.cap('Wechsel! Der Nächste ist dran.'); } } } });
          ctx.cap('Ohne Regel: Einer schaukelt, die anderen drängeln.');
          sbtn(ctx, 'Regel einführen', b => { b.disabled = true; regel = true; t = 0; cnTx.textContent = '1. Mal hin und her'; ctx.cap('Regel: dreimal hin und her, dann wird gewechselt.'); if (REDUCED) { order.push(order.shift()); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Eine Regel, zum Beispiel: Jeder darf dreimal schaukeln.', ok: 1 }, { t: 'Wer am stärksten ist, darf zuerst und am längsten.', fb: 'Dann zählen nur die Wünsche des Stärksten.' }, { t: 'Keiner darf schaukeln, dann gibt es keinen Streit.', fb: 'Dann hat niemand etwas davon. Eine Regel kann allen helfen.' }],
          ok: 'Regeln sorgen dafür, dass die Bedürfnisse aller zählen, nicht nur die des Stärksten.' })
      }
    ]
  },
  {
    block: 0, title: 'Die Goldene Regel', sub: 'E5 1',
    steps: [
      { id: 'f1e', pts: 1, ein: 1,
        q: 'Zwei teilen sich einen Kuchen: Einer schneidet, der andere sucht sich zuerst ein Stück aus. Wie schneidet der eine?',
        how: 'Setze den Schnitt und lass den anderen wählen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein runder Kuchen von oben; ein Schnitt teilt ihn in zwei Stücke');
          const cx = 160, cy = 100, r = 74;
          const cid = gid('k'), d = sv('defs', {}), cpL = sv('clipPath', { id: cid + 'L' }), cpR = sv('clipPath', { id: cid + 'R' }), rL = sv('rect', { x: 0, y: 0, height: 200 }), rR = sv('rect', { y: 0, height: 200, width: 420 }); cpL.append(rL); cpR.append(rR); d.append(cpL, cpR); s.append(d);
          const kuchen = () => { const g = sv('g', {}); g.append(sv('circle', { cx, cy, r, fill: '#c8704a', stroke: '#8a4a2a', 'stroke-width': 3 }), sv('circle', { cx, cy, r: r - 8, fill: '#f3ead6' })); const q = RND(5); for (let i = 0; i < 24; i++) { const a = q() * 6.283, rr = q() * (r - 14); g.append(sv('rect', { x: (cx + rr * Math.cos(a)).toFixed(1), y: (cy + rr * Math.sin(a)).toFixed(1), width: 6, height: 2.4, rx: 1, fill: ['#ff6f9f', '#5aa2ff', '#ffc52e', '#5fd17a'][i % 4], transform: `rotate(${(q() * 180).toFixed(0)} ${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)})` })); } [[cx - 20, cy - 20], [cx + 24, cy + 10], [cx - 10, cy + 30]].forEach(([x, y]) => g.append(sv('circle', { cx: x, cy: y, r: 7, fill: '#d94a4a' }))); return g; };
          const L = kuchen(), R = kuchen(); L.setAttribute('clip-path', `url(#${cid}L)`); R.setAttribute('clip-path', `url(#${cid}R)`); const gL = sv('g', { style: 'transition:transform .8s' }), gR = sv('g', { style: 'transition:transform .8s' }); gL.append(L); gR.append(R); s.append(gL, gR);
          const cut = sv('path', { stroke: '#eef2fb', 'stroke-width': 2, 'stroke-dasharray': '6 4' }); s.append(cut);
          const anteil = x => { const dd = x - cx; const seg = (dd2) => r * r * Math.acos(clamp(dd2 / r, -1, 1)) - dd2 * Math.sqrt(Math.max(0, r * r - dd2 * dd2)); return 1 - seg(dd) / (Math.PI * r * r); };
          const out = tx(s, 340, 60, '', 'y'), out2 = tx(s, 340, 84, '', 'dim sm');
          let x = cx - 30, done = false;
          const set = v => { if (done) return; x = cx + v * r / 10; rL.setAttribute('width', x); rR.setAttribute('x', x); cut.setAttribute('d', `M${x} 14V186`); const a = Math.round(anteil(x) * 100); out.textContent = `links ${a} % · rechts ${100 - a} %`; out2.textContent = ''; };
          slider(ctx, { label: 'Schnitt', min: -6, max: 6, step: 1, value: -4, fmt: v => v === 0 ? 'Mitte' : v < 0 ? 'weiter links' : 'weiter rechts', on: set }); set(-4);
          sbtn(ctx, 'Der andere wählt', b => { const a = Math.round(anteil(x) * 100); const links = a >= 50; (links ? gL : gR).style.transform = `translate(${links ? -120 : 120}px,0)`; out2.textContent = `Er nimmt das ${a === 50 ? 'eine' : 'größere'} Stück. Dir bleiben ${links ? 100 - a : a} %.`; ctx.cap(a === 50 ? 'Gerecht geteilt: Keiner kommt zu kurz.' : 'Wer schief schneidet, bekommt selbst das kleinere Stück.'); ctx.later(() => { gL.style.transform = ''; gR.style.transform = ''; }, 2200); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'genau in der Mitte, sonst bekommt er selbst das kleinere Stück', ok: 1 }, { t: 'möglichst schief, damit ein großes Stück entsteht', fb: 'Probier es aus: Das große Stück nimmt sich der andere.' }, { t: 'irgendwie, es kommt nicht darauf an', fb: 'Probier es aus: Es kommt sehr darauf an, wo geschnitten wird.' }],
          ok: 'Wer sich an die Stelle des anderen versetzt, handelt fair. Genau darum geht es bei der Goldenen Regel.' })
      },
      { id: 'f1', pts: 2,
        q: 'Welcher Satz ist die Goldene Regel?',
        how: 'Tausche die Plätze.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Drehteller mit zwei Tellern: auf einem ein großes, auf dem anderen ein kleines Stück Kuchen; die Plätze „ich“ und „du“ tauschen');
          s.append(sv('circle', { cx: 210, cy: 104, r: 90, fill: '#1b1070', stroke: '#5058b0', 'stroke-width': 2 }));
          const plate = sv('g', { style: 'transition:transform 1s;transform-origin:210px 104px' }); s.append(plate);
          const teller = (x, gross) => { plate.append(sv('circle', { cx: x, cy: 104, r: 40, fill: '#eef2fb', stroke: '#8f9cc0', 'stroke-width': 2 })); const a = gross ? 1.1 : 0.4; plate.append(sv('path', { d: `M${x} 104L${(x + 34 * Math.cos(-a)).toFixed(1)} ${(104 + 34 * Math.sin(-a)).toFixed(1)}A34 34 0 0 1 ${(x + 34 * Math.cos(a)).toFixed(1)} ${(104 + 34 * Math.sin(a)).toFixed(1)}Z`, fill: '#c8704a', stroke: '#8a4a2a', 'stroke-width': 2, transform: `rotate(${gross ? 180 : 0} ${x} 104)` })); };
          teller(140, true); teller(280, false);
          tx(s, 70, 190, 'ich', 'y'); tx(s, 350, 190, 'du', 'b');
          let r = 0; sbtn(ctx, 'Plätze tauschen', () => { r += 180; plate.style.transform = `rotate(${r}deg)`; ctx.cap(r % 360 ? 'Jetzt liegt das kleine Stück vor dir. Wie fühlt sich das an?' : 'Das große Stück liegt wieder vor dir.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Behandle andere so, wie du behandelt werden willst.', ok: 1 }, { t: 'Behandle andere so, wie sie dich behandelt haben.', fb: 'Das ist Vergeltung: Ich zahle heim. Die Goldene Regel fängt selbst mit dem Guten an.' }, { t: 'Jeder ist sich selbst der Nächste.', fb: 'Hier zählt nur einer. Die Goldene Regel denkt an beide.' }],
          ok: 'Als altes Sprichwort: „Was du nicht willst, dass man dir tu, das füg auch keinem andern zu.“' })
      },
      { id: 'f2', pts: 2,
        q: 'Die Goldene Regel findet man bei Konfuzius in China, im Judentum, bei Jesus und im Islam. Was zeigt das?',
        how: 'Fahre durch die Zeit und tippe auf die Lichter.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Zeitstrahl von 600 vor Christus bis 700 nach Christus; nacheinander leuchten vier Lichter auf');
          const X = j => 30 + (j + 600) * 360 / 1300;
          s.append(sv('path', { d: `M${X(-600)} 130H${X(700)}`, stroke: '#8f9cc0', 'stroke-width': 3 }));
          [[-500, '500 v. Chr.'], [0, 'Christi Geburt'], [600, '600 n. Chr.']].forEach(([j, n]) => { s.append(sv('path', { d: `M${X(j)} 124v12`, stroke: '#8f9cc0', 'stroke-width': 2 })); tx(s, X(j), 152, n, 'dim sm'); });
          const L = [
            [-500, 'Konfuzius', 70, '„Was du selbst nicht willst, das tu auch anderen nicht an.“ (nach Konfuzius)'],
            [-30, 'Rabbi Hillel', 96, '„Was dir verhasst ist, das tu auch deinem Nächsten nicht.“ (nach Rabbi Hillel)'],
            [30, 'Jesus', 48, '„Was ihr von anderen erwartet, das tut auch ihnen.“ (nach Mt 7,12)'],
            [630, 'Islam', 70, '„Keiner glaubt wirklich, solange er nicht dem anderen wünscht, was er sich selbst wünscht.“ (nach einem Ausspruch Mohammeds)']];
          const G = L.map(([j, n, y, z]) => { const g = sv('g', { opacity: 0.15, style: 'transition:opacity .5s' }); g.append(sv('path', { d: `M${X(j)} 130V${y + 10}`, stroke: '#ffc52e', 'stroke-width': 1.4, 'stroke-dasharray': '3 3' }), sv('circle', { cx: X(j), cy: y, r: 22, fill: glowDef(s, '#ffe9a0', gid('g')) }), sv('circle', { cx: X(j), cy: y, r: 6, fill: '#fff4c8' })); if (y > 90) tx(g, X(j) - 10, y + 5, n, 'y sm', 'end'); else tx(g, X(j), y - 14, n, 'y sm'); s.append(g); tap(g, () => { if (+g.getAttribute('opacity') > 0.5) ctx.cap(z); }, n); return [g, j]; });
          const set = v => { const j = -600 + v * 100; G.forEach(([g, jj]) => g.setAttribute('opacity', jj <= j ? 1 : 0.15)); };
          slider(ctx, { label: 'Zeit', min: 0, max: 13, step: 1, value: 0, fmt: v => { const j = -600 + v * 100; return j < 0 ? -j + ' v. Chr.' : j === 0 ? 'Christi Geburt' : j + ' n. Chr.'; }, on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Verschiedene Kulturen sind auf dieselbe Grundregel gekommen.', ok: 1 }, { t: 'Alle haben voneinander abgeschrieben.', fb: 'Konfuzius lebte weit weg in China, Jahrhunderte vor den anderen.' }, { t: 'Die Regel gilt nur für Menschen, die an einen Gott glauben.', fb: 'Konfuzius war ein Lehrer der Weisheit, kein Prophet. Die Regel überzeugt auch ohne Religion.' }],
          ok: 'Die Goldene Regel verbindet Menschen über Länder, Zeiten und Religionen hinweg. Darüber kann man sich verständigen.' })
      },
      { id: 'f4', pts: 2,
        q: 'Märchen nach Grimm: Bei Frau Holle ruft das Brot „Zieh mich raus!“ und der Apfelbaum „Schüttel mich!“. Goldmarie hilft, Pechmarie geht vorbei. Was macht Pechmarie falsch?',
        how: 'Hilf dem Brot und dem Baum.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Backofen mit Broten und ein Apfelbaum voller Äpfel; wer hilft, wird mit Gold belohnt');
          fachMarke(s, 6, 6, 'Deutsch 5 · Märchen');
          s.append(sv('rect', { x: 0, y: 170, width: 420, height: 30, fill: '#2f6a3f' }));
          s.append(sv('path', { d: 'M30 170V100C30 70 130 70 130 100V170Z', fill: '#a8723c', stroke: '#6b4422', 'stroke-width': 2.5 }), sv('path', { d: 'M54 170V128a26 22 0 0 1 52 0V170Z', fill: '#2a1a10' }));
          const glut = sv('rect', { x: 56, y: 150, width: 48, height: 18, fill: '#ff8a4c', opacity: 0.7 }); s.append(glut);
          const brote = [0, 1, 2].map(i => { const b = sv('ellipse', { cx: 66 + i * 14, cy: 146, rx: 9, ry: 6, fill: '#c8955a', stroke: '#6b4422', 'stroke-width': 1.5 }); s.append(b); return b; });
          const ruf1 = tx(s, 80, 60, '„Zieh mich raus!“', 'y sm');
          s.append(sv('path', { d: 'M300 170V110', stroke: '#8a5a2c', 'stroke-width': 9 }));
          const krone = sv('g', {}); [[300, 80, 40], [270, 96, 26], [330, 96, 26]].forEach(([x, y, r]) => krone.append(sv('circle', { cx: x, cy: y, r, fill: '#4f8f3f' }))); s.append(krone);
          const AP = [[280, 72], [310, 66], [322, 92], [270, 100], [296, 98], [336, 80]].map(([x, y]) => { const a = sv('circle', { cx: x, cy: y, r: 5, fill: '#d94a4a' }); s.append(a); return [a, x, y]; });
          const ruf2 = tx(s, 300, 30, '„Schüttel mich!“', 'y sm');
          const gold = sv('g', {}); s.append(gold);
          let n = 0; const fertig = () => { if (++n < 2) return; for (let i = 0; i < 26; i++) { const c = sv('circle', { cx: 20 + (i * 53) % 380, cy: -10, r: 3, fill: '#ffc52e' }); gold.append(c); } const C = [...gold.children]; play(ctx, 2.2, k => C.forEach((c, i) => c.setAttribute('cy', (-10 + (k * 1.4 - i * 0.02) * 170).toFixed(1))), () => ctx.cap('Wer hilft, ohne an Lohn zu denken, wird reich beschenkt.')); };
          tap(s.querySelector('path[d^="M30 170"]'), () => { if (ruf1.textContent === '') return; ruf1.textContent = ''; glut.setAttribute('opacity', 0.3); play(ctx, 0.8, k => brote.forEach((b, i) => b.setAttribute('cx', (66 + i * 14 + k * (120 + i * 6)).toFixed(1)))); ctx.cap('Das Brot ist gerettet, bevor es verbrennt.'); fertig(); }, 'Backofen');
          tap(krone, () => { if (ruf2.textContent === '') return; ruf2.textContent = ''; if (!REDUCED) { krone.style.transition = 'transform .1s'; [0, 1, 2, 3].forEach(i => ctx.later(() => { krone.style.transform = `translateX(${i % 2 ? 4 : -4}px)`; }, i * 110)); ctx.later(() => { krone.style.transform = ''; }, 460); } play(ctx, 1, k => AP.forEach(([a, x, y], i) => a.setAttribute('cy', Math.min(166, y + k * k * 120 * (1 + i * 0.1)).toFixed(1)))); ctx.cap('Die Äpfel liegen auf einem Haufen.'); fertig(); }, 'Apfelbaum');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie sieht nicht, was andere brauchen.', ok: 1 }, { t: 'Sie arbeitet zu langsam.', fb: 'Sie fängt gar nicht erst an.' }, { t: 'Nichts, Brot und Äpfel gehen sie nichts an.', fb: 'Genau so denkt Pechmarie. Das Märchen sieht es anders.' }],
          ok: 'Goldmarie handelt nach der Goldenen Regel, ohne an Lohn zu denken. Pechmarie denkt nur an den Lohn und wird mit Pech übergossen.' })
      },
      { id: 'f3', pts: 2,
        q: 'Passt das Verhalten zur Goldenen Regel?',
        how: 'Bring die Wippe in Schwung.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Wippe mit zwei Kindern, die abwechselnd auf und ab gehen');
          s.append(sv('rect', { x: 0, y: 170, width: 420, height: 20, fill: '#2f6a3f' }), sv('path', { d: 'M190 170L210 120L230 170Z', fill: '#c8a060', stroke: '#8a6a3c', 'stroke-width': 2 }));
          const w = sv('g', {}); w.append(sv('rect', { x: 50, y: 114, width: 320, height: 10, rx: 4, fill: '#a8723c', stroke: '#6b4422', 'stroke-width': 2 })); s.append(w);
          const KI = [[78, '#ffc52e', 0], [342, '#6ea0ff', 1]].map(([x, c, l]) => [x, figurSeite(s, 0, 0, c, 1.45, 'bank', { links: l, pose: { ankleF: 8, ankleB: 6, wristF: [12, -32], wristB: [10, -31] } })]);
          const lage = a => { w.setAttribute('transform', `rotate(${a.toFixed(1)} 210 119)`); const r = a * Math.PI / 180; KI.forEach(([x, f]) => { const px = 210 + (x - 210) * Math.cos(r) - (-5) * Math.sin(r), py = 119 + (x - 210) * Math.sin(r) + (-5) * Math.cos(r); f.setAttribute('transform', `translate(${px.toFixed(1)} ${(py + 10.3 * 1.45).toFixed(1)}) scale(1.45)`); }); };
          tx(s, 74, 186, 'ich', 'y sm'); tx(s, 346, 186, 'du', 'b sm');
          lage(10);
          sbtn(ctx, 'Wippen', b => { b.disabled = true; play(ctx, 6, k => lage(10 * Math.cos(k * 6 * Math.PI)), () => { b.disabled = false; ctx.cap('Eine Wippe geht nur, wenn beide aufeinander achten.'); }); });
          return s;
        },
        ui: Task.classify({ cats: ['passt', 'passt nicht'],
          items: [{ t: 'Ich erzähle ein Geheimnis meiner Freundin nicht weiter.', a: 0 }, { t: 'Ich lache über jemanden, der beim Sport hinfällt.', a: 1 }, { t: 'Ich leihe meinem Banknachbarn einen Stift.', a: 0 }, { t: 'Ich drängle mich in der Pause vor.', a: 1 }, { t: 'Ich sage Bescheid, wenn ich mich verspäte.', a: 0 }, { t: 'Ich schreibe etwas Gemeines über jemanden in den Klassenchat.', a: 1 }],
          ok: 'Vor dem Handeln kurz fragen: Wie fände ich das, wenn man es mit mir machte?' })
      }
    ]
  }
];