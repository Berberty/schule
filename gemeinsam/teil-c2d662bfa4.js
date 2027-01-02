'use strict';/*teil*/

const LB3 = [
  {
    block: 2, title: 'Bilder von Gott', sub: 'R5 3',
    steps: [
      { id: 'ga1e', pts: 1, ein: 1,
        q: 'Viele Kinder malen Gott als alten Mann mit Bart. Warum kann kein Bild Gott ganz zeigen?',
        how: 'Versuche, das Licht in den Rahmen zu bringen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein goldener Bilderrahmen; ein Licht ist so groß, dass es über den Rahmen hinausstrahlt');
          buehne(s, 420, 190, .9);
          const light = put(s, `<circle cx="210" cy="92" r="40" fill="${U('glowb')}"/><circle cx="210" cy="92" r="10" fill="#fff"/>`); const lc = light.firstChild;
          put(s, `<rect x="150" y="40" width="120" height="104" fill="none" stroke="${U('gold')}" stroke-width="12"/><rect x="144" y="34" width="132" height="116" fill="none" stroke="#6a4a10" stroke-width="1.5"/>`);
          sbtn(ctx, 'Ins Bild holen', b => { b.disabled = true; play(ctx, 2, k => lc.setAttribute('r', (40 + 180 * ease(k)).toFixed(1)), () => ctx.cap('Das Licht ist größer als jeder Rahmen.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil Gott größer ist als jedes Bild.', ok: 1 }, { t: 'Weil niemand gut genug malen kann.', fb: 'Auch der beste Maler kann Gott nicht ganz zeigen. Es liegt an Gott, nicht am Pinsel.' }, { t: 'Weil Gott unsichtbar klein ist.', fb: 'Eher im Gegenteil: Gott ist größer als die ganze Welt.' }],
          ok: 'Bilder und Vergleiche helfen, über Gott zu sprechen. Aber Gott ist immer noch größer.' })
      },
      { id: 'ga1', pts: 2,
        q: 'Die Bibel spricht in Bildern von Gott. Was sagen sie?',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Vier Bilder: eine Sonne, ein Fels im Sturm, eine Quelle und eine Burg');
          s.append(sv('rect', { width: 420, height: 180, fill: U('wall') })); const K = kacheln(s, 4, 10, 140);
          put(s, `<rect x="${K[0].x + 1}" y="11" width="${K[0].w - 2}" height="138" rx="9" fill="${U('day')}"/>`); const sun = put(s, `<circle r="34" fill="${U('glow')}"/><circle r="16" fill="${U('sun')}"/>` + Array.from({ length: 12 }, (_, i) => { const a = i / 12 * 6.283; return `<path d="M${(22 * Math.cos(a)).toFixed(1)} ${(22 * Math.sin(a)).toFixed(1)}L${(32 * Math.cos(a)).toFixed(1)} ${(32 * Math.sin(a)).toFixed(1)}" stroke="#fff4c8" stroke-width="2.5" stroke-linecap="round"/>`; }).join(''), { transform: `translate(${K[0].cx} 70)` });
          put(s, `<rect x="${K[1].x + 1}" y="11" width="${K[1].w - 2}" height="138" rx="9" fill="#1a2030"/>`); wellen(ctx, s, K[1].x + 1, 112, K[1].w - 2, 36); put(s, `<path d="M${K[1].x + 18} 140L${K[1].cx - 8} 70L${K[1].cx + 14} 80L${K[1].x + K[1].w - 16} 140Z" fill="${U('stone')}"/>`);
          const spray = put(s, Array.from({ length: 8 }, (_, i) => `<circle cx="${K[1].x + 16 + i * 8}" cy="${104 - (i % 3) * 6}" r="2" fill="#e0f0ff"/>`).join(''), { opacity: 0 });
          put(s, `<rect x="${K[2].x + 1}" y="11" width="${K[2].w - 2}" height="138" rx="9" fill="#2a3a2a"/><path d="M${K[2].x + 1} 60L${K[2].cx} 46L${K[2].x + K[2].w - 1} 60V149H${K[2].x + 1}Z" fill="${U('stone')}"/>`);
          const spring = put(s, `<path d="M${K[2].cx} 70C${K[2].cx - 4} 100 ${K[2].cx + 6} 120 ${K[2].cx} 140" stroke="#7fc0ff" stroke-width="6" fill="none" stroke-dasharray="6 6"/><ellipse cx="${K[2].cx}" cy="142" rx="30" ry="6" fill="${U('water')}"/>`);
          put(s, `<rect x="${K[3].x + 1}" y="11" width="${K[3].w - 2}" height="138" rx="9" fill="${U('dusk')}"/><path d="M${K[3].x + 10} 148V80h${K[3].w - 20}V148Z" fill="${U('stonev')}"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${K[3].x + 10 + i * ((K[3].w - 26) / 5)}" y="72" width="8" height="10" fill="${U('stonev')}"/>`).join('') + `<path d="M${K[3].cx - 10} 148v-26a10 10 0 0 1 20 0v26Z" fill="#1a1428"/><rect x="${K[3].cx - 14}" y="44" width="28" height="36" fill="${U('stone')}"/><path d="M${K[3].cx} 44V26" stroke="#9aa7c7"/><path d="M${K[3].cx} 26l14 4-14 4Z" fill="#ff8a4c"/>`);
          let t = 0; ctx.add({ tick(dt) { t += dt; if (REDUCED) return; sun.setAttribute('transform', `translate(${K[0].cx} 70) rotate(${(t * 12).toFixed(1)})`); spring.firstChild.setAttribute('stroke-dashoffset', (-t * 20).toFixed(1)); } });
          const CAP = ['Die Sonne schenkt Licht und Wärme.', 'Der Fels steht fest, auch wenn die Wellen schlagen.', 'Eine Quelle versiegt nicht.', 'In der Burg ist man geschützt.'];
          K.forEach((k, i) => { const h = sv('rect', { x: k.x, y: k.y, width: k.w, height: k.h, rx: 10, fill: 'transparent' }); s.append(h); tap(h, () => { markiere(K, i); ctx.cap(CAP[i]); if (i === 1) { spray.setAttribute('opacity', 1); ctx.later(() => spray.setAttribute('opacity', 0), 500); } }, ['Sonne', 'Fels', 'Quelle', 'Burg'][i]); });
          return s;
        },
        ui: Task.match({
          pairs: [['Gott ist wie die Sonne.', 'Er schenkt Leben, Licht und Wärme.'], ['Gott ist mein Fels.', 'Bei ihm finde ich festen Halt.'], ['Gott ist die Quelle des Lebens.', 'Was er schenkt, geht nie zu Ende.'], ['Gott ist meine Burg.', 'Bei ihm bin ich geschützt.']],
          ok: 'Fels, Quelle und Burg sind Bilder aus den Psalmen. Jedes zeigt eine Seite Gottes, keines zeigt ihn ganz.' })
      },
      { id: 'ga2', pts: 2,
        q: 'Ein Symbol sagt: Gott ist wie die Sonne. Was ist damit gemeint?',
        how: 'Schiebe den Regler: Was die Sonne bewirkt.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Sonne geht auf; ein Feld wird hell und Pflanzen wachsen');
          const sk = sv('rect', { width: 420, height: 180, fill: U('night') }); s.append(sk); const d = put(s, `<rect width="420" height="180" fill="${U('day')}"/>`, { opacity: 0 });
          const sun = put(s, `<circle r="50" fill="${U('glow')}"/><circle r="18" fill="${U('sun')}"/>`);
          put(s, `<path d="M0 140Q210 124 420 140V180H0Z" fill="#3a2a1a"/>`);
          const P = Array.from({ length: 9 }, (_, i) => put(s, `<path d="M0 0V-26" stroke="#4a8a54" stroke-width="3"/><ellipse cx="-6" cy="-16" rx="6" ry="3" fill="#5fd17a" transform="rotate(-30 -6 -16)"/><ellipse cx="6" cy="-22" rx="6" ry="3" fill="#5fd17a" transform="rotate(30 6 -22)"/>`, { transform: `translate(${30 + i * 45} 146) scale(1 0)` }));
          const set = v => { const k = v / 10; sun.setAttribute('transform', `translate(210 ${(150 - 110 * k).toFixed(1)})`); d.setAttribute('opacity', k); P.forEach(p => p.setAttribute('transform', p.getAttribute('transform').replace(/scale\(1 [\d.]+\)/, `scale(1 ${k.toFixed(2)})`))); ctx.cap(v === 10 ? 'Licht, Wärme, Wachstum: Ohne Sonne kein Leben.' : ''); };
          slider(ctx, { label: 'Sonne', min: 0, max: 10, step: 1, value: 0, fmt: v => v * 10 + ' %', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Gott schenkt Leben, so wie die Sonne.', ok: 1 }, { t: 'Gott wohnt hoch oben in der Sonne.', fb: 'Ein Symbol vergleicht nur: Gott ist wie die Sonne, nicht in ihr.' }, { t: 'Gott ist rund und gelb.', fb: 'Ein Symbol meint nicht das Aussehen, sondern das, was die Sonne bewirkt.' }],
          ok: 'Das Wörtchen „wie“ ist wichtig: Ein Symbol zeigt etwas von Gott, ist aber nicht Gott selbst.' })
      }
    ]
  },
  {
    block: 2, title: 'Götter der alten Völker', sub: 'R5 3',
    steps: [
      { id: 'gb1e', pts: 1, ein: 1,
        q: 'Was glaubten die alten Ägypter über die Sonne?',
        how: 'Schiebe den Regler durch einen Tag.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Sonnenscheibe fährt in einem Boot über den Himmel, über Pyramiden und den Nil');
          const sk = sv('rect', { width: 420, height: 190, fill: U('day') }); s.append(sk);
          put(s, `<path d="M0 150H420V190H0Z" fill="${U('sand')}"/><path d="M80 150L140 80L200 150Z" fill="#d9b456"/><path d="M140 80L200 150H140Z" fill="#a8844a"/><path d="M190 150L230 104L270 150Z" fill="#d9b456"/><path d="M230 104L270 150H230Z" fill="#a8844a"/>`); wellen(ctx, s, 0, 170, 420, 20);
          const boat = put(s, `<path d="M-30 6Q0 18 30 6L26 0H-26Z" fill="${U('gold')}"/><path d="M-30 6q-8 -10 -4 -16M30 6q8 -10 4 -16" stroke="${U('gold')}" stroke-width="3" fill="none"/><circle cx="0" cy="-12" r="26" fill="${U('glow')}"/><circle cx="0" cy="-12" r="12" fill="${U('sun')}"/>`);
          const set = v => { const k = v / 12, x = lerp(20, 400, k), y = 140 - 110 * Math.sin(Math.PI * k); boat.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); sk.setAttribute('fill', v === 0 || v === 12 ? U('dusk') : U('day')); ctx.cap(v === 12 ? 'Am Abend fährt die Barke in die Unterwelt, am Morgen kommt sie zurück.' : ''); };
          slider(ctx, { label: 'Tageszeit', min: 0, max: 12, step: 1, value: 0, fmt: v => (6 + v) + ' Uhr', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Sonne ist der Gott Re, der im Boot fährt.', ok: 1 }, { t: 'Die Sonne ist eine Lampe, die Gott angezündet hat.', fb: 'So erzählt die Bibel. Die Ägypter sahen in der Sonne selbst einen Gott.' }, { t: 'Die Sonne ist eine große Kugel aus Gas.', fb: 'Das weiß die Naturwissenschaft heute. Die alten Ägypter dachten anders.' }],
          ok: 'Für die Ägypter war die Sonne ein Gott. Viele Völker verehrten Naturkräfte als Götter.' })
      },
      { id: 'gb1', pts: 2,
        q: 'Welche Götter verehrten die Völker rund um Israel und in Europa?',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Fünf Bilder: Pyramide mit Sonne, Berg Olymp mit Tempel, römische Münze mit Adler, Hammer mit Blitz, Gewitterwolke über einem Feld');
          s.append(sv('rect', { width: 420, height: 180, fill: U('wall') })); const K = kacheln(s, 5, 10, 136, 420, 6);
          put(s, `<rect x="${K[0].x + 1}" y="11" width="${K[0].w - 2}" height="134" rx="9" fill="${U('day')}"/><path d="M${K[0].x + 8} 132L${K[0].cx} 84L${K[0].x + K[0].w - 8} 132Z" fill="#d9b456"/><path d="M${K[0].cx} 84L${K[0].x + K[0].w - 8} 132H${K[0].cx}Z" fill="#a8844a"/><circle cx="${K[0].cx}" cy="46" r="16" fill="${U('sun')}"/>`);
          put(s, `<rect x="${K[1].x + 1}" y="11" width="${K[1].w - 2}" height="134" rx="9" fill="${U('day')}"/><path d="M${K[1].x + 4} 140L${K[1].cx} 52L${K[1].x + K[1].w - 4} 140Z" fill="#6a7a8a"/><path d="M${K[1].cx - 12} 72L${K[1].cx} 52L${K[1].cx + 12} 72Z" fill="#eef2fb"/><ellipse cx="${K[1].cx - 16}" cy="64" rx="18" ry="6" fill="#fff" opacity=".8"/><ellipse cx="${K[1].cx + 18}" cy="70" rx="14" ry="5" fill="#fff" opacity=".7"/>`);
          muenze(s, K[2].cx, 76, 30, false); put(s, `<path d="M${K[2].cx} 62c-6 -2 -14 2 -18 10l10 -2 -4 10 12 -6 12 6 -4 -10 10 2c-4 -8 -12 -12 -18 -10Z" fill="#4a5060"/><text x="${K[2].cx}" y="98" text-anchor="middle" style="font:700 8px var(--f-display);fill:#3a4050">ROMA</text>`);
          put(s, `<rect x="${K[3].x + 1}" y="11" width="${K[3].w - 2}" height="134" rx="9" fill="#1a2030"/>`); const bolt = put(s, `<path d="M${K[3].cx + 4} 20l-14 34h12l-8 30 22 -40h-12l10 -24Z" fill="#ffe9a0"/>`, { opacity: .25 }); put(s, `<rect x="${K[3].cx - 4}" y="88" width="8" height="44" fill="${U('wood')}"/><rect x="${K[3].cx - 18}" y="74" width="36" height="18" rx="2" fill="${U('silver')}"/>`);
          put(s, `<rect x="${K[4].x + 1}" y="11" width="${K[4].w - 2}" height="134" rx="9" fill="#3a4a5a"/><ellipse cx="${K[4].cx}" cy="44" rx="34" ry="16" fill="#2a3040"/><path d="M${K[4].x + 1} 118H${K[4].x + K[4].w - 1}V145H${K[4].x + 1}Z" fill="#4a7a3a"/>`); const rain = put(s, Array.from({ length: 10 }, (_, i) => `<path d="M${K[4].x + 10 + i * 7} ${62 + (i % 3) * 8}l-3 10" stroke="#9cc0ff" stroke-width="1.4"/>`).join(''), { opacity: 0 });
          const V = ['Ägypten', 'Griechenland', 'Rom', 'Germanen', 'Kanaan'];
          const lab = K.map(k => tx(s, k.cx, 162, '?', 'dim sm'));
          K.forEach((k, i) => { const h = sv('rect', { x: k.x, y: k.y, width: k.w, height: k.h, rx: 10, fill: 'transparent' }); s.append(h); tap(h, () => { markiere(K, i); lab[i].textContent = V[i]; if (i === 3) { bolt.setAttribute('opacity', 1); ctx.later(() => bolt.setAttribute('opacity', .25), 250); } if (i === 4) rain.setAttribute('opacity', 1); }, V[i]); });
          return s;
        },
        ui: Task.match({
          pairs: [['Ägypter', 'Re, der Sonnengott'], ['Griechen', 'Zeus, der oberste Gott auf dem Olymp'], ['Römer', 'Jupiter, der Hauptgott des römischen Staates'], ['Germanen', 'Donar mit dem Hammer, Gott des Donners'], ['Kanaaniter', 'Baal, Gott des Wetters und der Fruchtbarkeit']],
          ok: 'Viele Götter, jeder für einen Bereich der Natur oder des Lebens. Der Donnerstag trägt bis heute Donars Namen.' })
      },
      { id: 'gb2', pts: 2,
        q: 'Was unterscheidet den Gott der Bibel von den Göttern der alten Völker?',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Links Götterbilder: ein goldenes Stierbild, eine Sonnensäule und eine Mondsäule; rechts ein einziges Licht, das sich in kein Bild fassen lässt');
          buehne(s, 420, 170, .84);
          put(s, `<rect x="20" y="140" width="164" height="8" fill="${U('stone')}"/>`
            + `<g transform="translate(56 138)"><rect x="-26" y="-8" width="52" height="8" fill="${U('marble')}"/><path d="M-20 -28c0 -10 8 -14 22 -14s20 4 22 12l6 -4c4 -2 6 2 4 6l-4 6c2 4 0 8 -4 8H-16c-4 0 -6 -6 -4 -14Z" fill="${U('gold')}"/><path d="M-16 -8v-12M-6 -8v-12M10 -8v-12M18 -8v-12" stroke="${U('gold')}" stroke-width="4"/><path d="M26 -40q4 -8 10 -6M20 -40q-2 -8 4 -10" stroke="${U('goldv')}" stroke-width="2.4" fill="none"/></g>`
            + `<g transform="translate(118 138)"><rect x="-6" y="-46" width="12" height="38" fill="${U('stone')}"/><circle cy="-56" r="13" fill="${U('sun')}"/><rect x="-14" y="-8" width="28" height="8" fill="${U('marble')}"/></g>`
            + `<g transform="translate(160 138)"><path d="M-6 -8V-44l6 -8 6 8V-8Z" fill="${U('stonev')}"/><circle cy="-60" r="12" fill="${U('moon')}"/><circle cx="-4" cy="-62" r="2.4" fill="#b8b8c8"/><circle cx="4" cy="-56" r="1.8" fill="#b8b8c8"/><rect x="-12" y="-8" width="24" height="8" fill="${U('marble')}"/></g>`);
          tx(s, 96, 164, 'viele Götter', 'sm');
          put(s, `<circle cx="310" cy="80" r="70" fill="${U('glowb')}"/><circle cx="310" cy="80" r="12" fill="#fff"/>`); tx(s, 310, 164, 'ein Gott', 'y sm');
          return s;
        },
        ui: Task.classify({ cats: ['alte Völker', 'Bibel'],
          items: [{ t: 'viele Götter, die miteinander streiten', a: 0 }, { t: 'ein einziger Gott', a: 1 }, { t: 'Sonne und Mond sind selbst Götter.', a: 0 }, { t: 'Gott hat Sonne und Mond erschaffen.', a: 1 }, { t: 'Götterstatuen aus Gold und Stein', a: 0 }, { t: 'Gott lässt sich in kein Bild fassen.', a: 1 }],
          ok: 'Israel glaubt an einen einzigen Gott, der alles erschaffen hat. Das war damals etwas ganz Ungewöhnliches.' })
      },
      { id: 'gb3', pts: 2,
        q: 'In der Schöpfungserzählung heißen Sonne und Mond nur „Lichter“, Lampen am Himmel (nach Gen 1,14–18). Was sagt das gegen die Götter der Nachbarvölker?',
        how: 'Hänge die Lichter auf.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein dunkler Himmel, an dem eine große und eine kleine Lampe aufgehängt werden: Sonne und Mond');
          const sk = sv('rect', { width: 420, height: 180, fill: '#050a1c' }); s.append(sk); put(s, `<path d="M0 150Q210 136 420 150V180H0Z" fill="${U('hilln')}"/>`);
          const sun = put(s, `<path d="M0 -140V-30" stroke="${U('gold')}" stroke-width="1.5"/><circle r="40" fill="${U('glow')}"/><circle r="20" fill="${U('sun')}"/>`, { transform: 'translate(130 -60)' });
          const moon = put(s, `<path d="M0 -140V-18" stroke="${U('silver')}" stroke-width="1.5"/><circle r="26" fill="${U('glowb')}" opacity=".5"/><circle r="12" fill="${U('moon')}"/><circle cx="5" cy="-3" r="10" fill="#050a1c"/>`, { transform: 'translate(300 -60)' });
          sbtn(ctx, 'Lichter aufhängen', b => { b.disabled = true; play(ctx, 1.6, k => { sun.setAttribute('transform', `translate(130 ${lerp(-60, 70, ease(k)).toFixed(1)})`); moon.setAttribute('transform', `translate(300 ${lerp(-60, 56, ease(k)).toFixed(1)})`); }, () => { sk.setAttribute('fill', '#14244a'); ctx.cap('Ein großes Licht für den Tag, ein kleines für die Nacht.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sonne und Mond sind keine Götter.', ok: 1 }, { t: 'Sonne und Mond sind unwichtig.', fb: 'Sie sind wichtig: Sie geben Licht und ordnen die Zeit. Nur Götter sind sie nicht.' }, { t: 'Die Bibel kennt keine Sonne.', fb: 'Sie nennt sie, nur eben schlicht „großes Licht“.' }],
          ok: 'Was andere Völker anbeteten, ist in der Bibel ein Geschenk Gottes an die Menschen.' })
      }
    ]
  },
  {
    block: 2, title: 'Der Gott der Bibel', sub: 'R5 3',
    steps: [
      { id: 'gc1e', pts: 1, ein: 1,
        q: 'Das Volk Israel muss in Ägypten als Sklaven schwer arbeiten. Gott führt es durch das Meer hinaus (nach Ex 14). Wovon befreit Gott Israel?',
        how: 'Schiebe den Regler: Das Wasser weicht zurück.',
        scene: ctx => {
          const W = 420, H = 190, s = board(ctx, W, H, 'Das Schilfmeer am frühen Morgen. Mit dem Regler weicht das Wasser zu hohen Wänden zurück, und ein trockener Weg entsteht. Mose, ein alter Mann mit weißem Bart, geht mit erhobenem Stab voran. Ihm folgt das Volk Israel: ein junger Mann mit Bündel, eine Mutter mit ihrem Kind, ein Mann mit einem bepackten Esel und ein alter Mann am Stock, von Ägypten links hinüber in die Freiheit rechts.');
          put(s, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#7ea8de'], [.5, '#c6daf0'], [1, '#f2e6c8']])}"/><circle cx="150" cy="30" r="120" fill="${RG(s, [[0, '#fff', .8], [.3, '#fffbe8', .3], [1, '#fff', 0]])}"/><circle cx="150" cy="30" r="10" fill="#fffdf0"/>`
            + `<path d="M300 92L332 56L352 72L374 44L404 80L420 74V120H290Z" fill="#b8a888"/><path d="M332 56L340 66L352 72M374 44L384 60" stroke="#d8ccae" stroke-width="2" fill="none"/>`
            + `<path d="M0 104H70V122H0Z" fill="#cdb98a"/><path d="M8 104v-10h14v10M26 104v-16h10v16M40 104v-8h18v8" fill="#b8a070"/>`
            + `<path d="M0 118C30 116 60 120 76 132V190H0Z" fill="${LG(s, [[0, '#dcc590'], [1, '#bfa06a']])}"/><path d="M420 112C390 114 360 122 346 134V190H420Z" fill="${LG(s, [[0, '#e2cc96'], [1, '#c4a470']])}"/>`);
          /* Meeresgrund: der Weg */
          put(s, `<path d="M60 134H360V166H60Z" fill="${LG(s, [[0, '#cdb282'], [1, '#a88a5a']])}"/>` + Array.from({ length: 40 }, (_, i) => `<ellipse cx="${(64 + (i * 53.7) % 292).toFixed(1)}" cy="${(138 + (i * 7.3) % 26).toFixed(1)}" rx="${(1 + i % 3 * .6).toFixed(1)}" ry=".7" fill="#8a7048" opacity=".6"/>`).join(''));
          const wand = put(s, ''), deck = put(s, `<path d="M56 132H364V168H56Z" fill="${LG(s, [[0, '#4a8ac8'], [1, '#2a5a98']])}"/><path d="M60 136q10 -2 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke="#d8ecff" stroke-width=".8" fill="none" opacity=".6"/>`);
          const zug = put(s, ''), WG = LG(s, [[0, '#9ad0f4'], [.25, '#4a8ac8'], [1, '#1e4a88']]);
          tx(s, 30, 24, 'Ägypten', 'sm fs-h', 'start'); tx(s, 390, 24, 'Freiheit', 'y sm fs-h', 'end');
          /* vorderes Wasser */
          put(s, `<path d="M40 190V170C120 164 300 164 380 170V190Z" fill="${LG(s, [[0, '#3a7ab8'], [1, '#1a3e78']])}"/><path d="M40 170C120 164 300 164 380 170" stroke="#e8f6ff" stroke-width="2.2" fill="none"/>`);
          /* Mose und das Volk */
          const esel = sv('g', {}); zug.append(esel); esel.innerHTML = `${ESEL3(s)}${LAST}`;
          const alt = FIGUR(zug, { kleid: '#7a6a5a', umhang: '#4a4a3a', bart: '#d8d2c6', bartS: 'voll', hairC: '#d8d2c6', skin: '#c89070', alter: .9, nase: 1.25, psi: 30 });
          const treiber = FIGUR(zug, { kleid: '#7a4a3a', bart: '#2a1a10', bartS: 'kurz', hairC: '#2a1a10', skin: '#b87a54', nase: 1.1, psi: 18 });
          const kind = FIGUR(zug, { kleid: '#6a8a4a', hairC: '#4a2e1c', skin: '#e0b088', ks: .9, psi: 40 });
          const mutter = FIGUR(zug, { kleid: '#4a6a8a', umhang: '#a86a3a', haarLang: 1, hairC: '#3a2616', skin: '#d8a880', nase: .95, borte: '#e0c890', psi: 34 });
          const jung = FIGUR(zug, { kleid: '#8a7a4a', hairC: '#1a1410', skin: '#a86e4a', psi: 26 });
          const mose = FIGUR(zug, { kleid: '#a89070', umhang: '#6a3a2a', bart: '#ece8e0', bartS: 'voll', hairC: '#ece8e0', skin: '#c89070', alter: .95, nase: 1.3, borte: '#d8b050', guertel: '#5a3a1e' });
          const stab = MENSCH.sv('path', { stroke: '#7a5a32', 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' }); mose.g.gArm.prepend(stab);
          const stock = MENSCH.sv('path', { stroke: '#7a5a32', 'stroke-width': 1.4, fill: 'none', 'stroke-linecap': 'round' }); alt.g.gArm.prepend(stock);
          const bund = MENSCH.sv('g', {}); jung.g.gArm.append(bund);
          const set = v => { const k = v / 10, e = ease(k), h = 84 * e, y0 = 152, K = .64;
            const top = Array.from({ length: 34 }, (_, i) => { const x = 56 + i * 9.3, t = clamp((x - 56) / 44, 0, 1) * clamp((364 - x) / 44, 0, 1); return [x, 134 - h * Math.sqrt(t) + Math.sin(i * 1.7) * 2.4 * e]; });
            wand.innerHTML = `<path d="M56 134${top.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join('')}L364 134Z" fill="${WG}"/><path d="M${top.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}" stroke="#f0faff" stroke-width="2.4" fill="none" stroke-linejoin="round" opacity="${e.toFixed(2)}"/>`
              + top.filter((_, i) => i % 3 === 1).map(([x, y]) => `<path d="M${x.toFixed(1)} ${(y + 8).toFixed(1)}q4 ${(h * .3).toFixed(1)} -2 ${(h * .7).toFixed(1)}" stroke="#bfe2fa" stroke-width=".9" fill="none" opacity="${(.5 * e).toFixed(2)}"/>`).join('');
            deck.setAttribute('opacity', (1 - clamp(k * 1.6, 0, 1)).toFixed(2));
            const L = lerp(-40, 338, clamp((k - .3) / .7, 0, 1)), ph = k * 40, X = d => L - d;
            mose.geh(ph, { wristF: [10, -100], wristB: [10, -54], head: -6, sp: [4, 4, 2] }).at(X(0), y0, K); const M = mose.J.WF; stab.setAttribute('d', `M${M[0] + 2.4} ${M[1] - 24}L${M[0] - 1.8} ${M[1] + 18}`);
            jung.geh(ph + 1.1, { wristF: [6, -84], wristB: [8, -52] }).at(X(44), y0 + 2, K); const B = jung.J.WF; bund.innerHTML = `<ellipse cx="${B[0] - 4}" cy="${B[1] - 2}" rx="9" ry="6" fill="#c8b48a"/><path d="M${B[0] - 12} ${B[1] - 3}q8 -4 16 0" stroke="#8a7450" stroke-width=".8" fill="none"/>`;
            mutter.geh(ph + 2.2, { wristF: [18, -48], wristB: [8, -50] }).at(X(84), y0, K);
            kind.geh(ph + 2.9, { wristB: [-4, -54] }).at(X(66), y0 + 3, K * .58);
            esel.setAttribute('transform', `translate(${X(128).toFixed(1)} ${y0 + 2}) scale(${K})`);
            treiber.geh(ph + .5, { wristF: [22, -56] }).at(X(162), y0 + 1, K);
            alt.geh(ph * .8 + 3.6, { wristF: [16, -56], sp: [10, 12, 8], head: 4 }).at(X(200), y0, K); const A = alt.J.WF; stock.setAttribute('d', `M${A[0] + 1} ${A[1] - 4}L${A[0] + 4} ${-1}`);
            ctx.cap(v === 10 ? 'Ein Weg in die Freiheit.' : ''); };
          slider(ctx, { label: 'Wasser', min: 0, max: 10, step: 1, value: 0, fmt: v => v * 10 + ' %', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'aus der Sklaverei in Ägypten', ok: 1 }, { t: 'aus einer Hungersnot in Kanaan', fb: 'Es geht um harte Zwangsarbeit für den Pharao.' }, { t: 'aus der Gefangenschaft in Rom', fb: 'Rom spielt erst viel später eine Rolle.' }],
          ok: 'Bis heute feiern Juden diese Befreiung am Paschafest. Gott ist ein Gott, der befreit.' })
      },
      { id: 'gc1', pts: 2,
        q: 'Die Bibel beschreibt Gott mit verschiedenen Bildern. Was zeigt welches?',
        how: 'Tippe auf die Zeichen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Fünf Zeichen: die Erde im Licht, eine Krone, ein geteiltes Meer, ein Haus mit offener Tür und ein Regenbogen');
          s.append(sv('rect', { width: 420, height: 170, fill: U('wall') })); const K = kacheln(s, 5, 10, 126, 420, 6);
          put(s, `<circle cx="${K[0].cx}" cy="70" r="28" fill="${U('water')}"/><path d="M${K[0].cx - 18} 60c8 -6 18 -2 20 6s-10 12 -16 8 -8 -10 -4 -14ZM${K[0].cx + 4} 76c8 -4 16 2 14 10s-12 6 -16 2 -2 -10 2 -12Z" fill="#4f7a52"/><circle cx="${K[0].cx + 22}" cy="44" r="10" fill="${U('sun')}"/>`);
          put(s, `<path d="M${K[1].cx - 26} 92l-6 -34 18 14 14 -24 14 24 18 -14 -6 34Z" fill="${U('gold')}" stroke="#6a4a10"/><rect x="${K[1].cx - 28}" y="90" width="56" height="10" rx="2" fill="${U('goldv')}"/><circle cx="${K[1].cx}" cy="95" r="3.5" fill="${U('redglass')}"/>`);
          put(s, `<rect x="${K[2].x + 6}" y="30" width="${K[2].w / 2 - 14}" height="80" fill="${U('water')}"/><rect x="${K[2].cx + 8}" y="30" width="${K[2].w / 2 - 14}" height="80" fill="${U('water')}"/><rect x="${K[2].cx - 8}" y="30" width="16" height="80" fill="${U('sand')}"/>`);
          put(s, `<circle cx="${K[3].cx}" cy="80" r="34" fill="${U('glow')}"/><path d="M${K[3].cx - 26} 108V70L${K[3].cx} 48L${K[3].cx + 26} 70V108Z" fill="${U('stonev')}"/><path d="M${K[3].cx - 8} 108V82h16v26Z" fill="#ffcf6a"/>`);
          put(s, ['#ff6f6f', '#ffb04a', '#ffe14a', '#5fd17a', '#5aa2ff', '#a58bff'].map((c, i) => `<path d="M${K[4].x + 6 + i * 3} 104a${K[4].w / 2 - 6 - i * 3} ${K[4].w / 2 - 6 - i * 3} 0 0 1 ${K[4].w - 12 - i * 6} 0" stroke="${c}" stroke-width="3" fill="none"/>`).join(''));
          const N = ['Schöpfer', 'König', 'Befreier', 'Vater', 'Bundespartner']; const lab = K.map(k => tx(s, k.cx, 152, '?', 'dim sm'));
          K.forEach((k, i) => { const h = sv('rect', { x: k.x, y: k.y, width: k.w, height: k.h, rx: 10, fill: 'transparent' }); s.append(h); tap(h, () => { markiere(K, i); lab[i].textContent = N[i]; }, N[i]); });
          return s;
        },
        ui: Task.match({
          pairs: [['Schöpfer', 'hat Himmel und Erde gemacht.'], ['König', 'herrscht gerecht über die ganze Erde.'], ['Befreier', 'führt sein Volk aus der Sklaverei.'], ['Vater', 'liebt jeden Menschen wie sein Kind.'], ['Bundespartner', 'bleibt seinem Volk treu.']],
          ok: 'Jedes Bild zeigt eine Seite Gottes. Zusammen ergeben sie mehr als jedes einzelne.' })
      },
      { id: 'gc2', pts: 2,
        q: 'Jesus erzählt vom barmherzigen Vater (nach Lk 15,11–32). Bringe die Geschichte in die richtige Reihenfolge.',
        how: 'Spiele die Geschichte ab.',
        scene: ctx => {
          const W = 420, H = 180, s = board(ctx, W, H, 'Ein Gehöft aus Stein mit offener Tür, ein Weg in die Ferne. Der jüngere Sohn zieht fort, hungert und kehrt um. Der alte Vater sieht ihn von Weitem, läuft ihm entgegen, und der Sohn kniet vor ihm nieder. Der Vater beugt sich über ihn und legt ihm die Hände auf den Rücken.');
          put(s, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#86aee0'], [.6, '#cadcf0'], [1, '#f0e6cc']])}"/><circle cx="40" cy="28" r="110" fill="${RG(s, [[0, '#fff', .75], [.3, '#fffbe8', .3], [1, '#fff', 0]])}"/><circle cx="40" cy="28" r="9" fill="#fffdf0"/>`
            + `<path d="M0 112C80 96 170 102 250 108S370 94 420 100V180H0Z" fill="#b4b48c"/>` + OELB2(286, 108, .28, 4) + OELB2(372, 104, .24, 8)
            + `<path d="M0 140Q140 124 260 136T420 130V180H0Z" fill="${LG(s, [[0, '#cdbb88'], [1, '#a8925e']])}"/>` + GRAS(0, 420, 146, 50, 9)
            + `<path d="M90 158Q210 142 380 148" stroke="#e8d6a8" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/>`
            /* Gehöft des Vaters: Steinhaus mit flachem Dach, Treppe, offene Tür */
            + `<g transform="translate(-6 160) scale(1.42) translate(0 -160)">` + QUADERWAND(s, 12, 94, 160, 44, 9) + `<path d="M8 112H98V119H8Z" fill="#7a5a3a"/>` + [14, 30, 46, 62, 78, 92].map(x => `<circle cx="${x}" cy="119.5" r="1.6" fill="#5a3e24"/>`).join('')
            + `<path d="M10 112V106H96V112" fill="none" stroke="#c8b48c" stroke-width="3"/><path d="M94 160L104 160L104 154L100 154L100 140L94 140" fill="#bca47a"/>`
            + `<path d="M50 160V142a8 8 0 0 1 16 0V160Z" fill="#ffd88a"/><path d="M50 160V142a8 8 0 0 1 16 0" fill="none" stroke="#8a6a44" stroke-width="1.6"/><path d="M24 130h10v8h-10Z" fill="#5a4030"/></g>` + OELB2(160, 160, .34, 2));
          tx(s, 70, 176, 'Vaterhaus', 'sm'); tx(s, 384, 170, 'fernes Land', 'sm');
          const road = sv('path', { d: 'M90 160Q210 144 380 150', fill: 'none' }); s.append(road); const Lr = road.getTotalLength(), at = k => road.getPointAtLength(Lr * clamp(k, 0, 1));
          const son = put(s, '<g></g>'), dad = put(s, '<g></g>', { opacity: 0 });
          const SF = FIGUR(son, { kleid: '#8a7a5a', hairC: '#3a2616', skin: '#d4a07a', nase: 1 }), VF = FIGUR(dad, { kleid: '#c8b89a', rock: '#c8b89a', umhang: '#9a3428', bart: '#e0dcd2', bartS: 'voll', hairC: '#e0dcd2', alter: .9, nase: 1.25, borte: '#d8b050' });
          const K = .82, fig = (F, ph, links, P) => F.geh(ph, P).at(0, 0, K, links), knie = (F, links, P) => F.p(P).at(0, 0, K, links);
          const pos = (g, k) => { const p = at(k); g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`); }; pos(son, .04); fig(SF, 0, 0); fig(VF, 0, 0);
          sbtn(ctx, 'Geschichte abspielen', b => { b.disabled = true; play(ctx, 8, k => {
            if (k < .12) { ctx.cap('Der jüngere Sohn verlangt sein Erbe.'); } else if (k < .32) { pos(son, .04 + (k - .12) / .2 * .92); fig(SF, k * 60, 0); ctx.cap('Er zieht in ein fernes Land und verprasst alles.'); } else if (k < .46) { fig(SF, 0, 0, { sp: [18, 22, 18], head: 20, wristF: [10, -40], wristB: [6, -40] }); ctx.cap('Er hungert und hütet Schweine.'); } else if (k < .56) { fig(SF, 0, 1, { head: 6 }); ctx.cap('Er kehrt um: Ich gehe zu meinem Vater.'); }
            else if (k < .8) { const q = (k - .56) / .24; pos(son, .96 - q * .44); fig(SF, k * 60, 1, { sp: [10, 12, 10], head: 10 }); dad.setAttribute('opacity', 1); pos(dad, .1 + q * .34); fig(VF, k * 80, 0, { sp: [10, 12, 8], wristF: [24, -66], wristB: [20, -62] }); ctx.cap('Der Vater sieht ihn von Weitem und läuft ihm entgegen.'); }
            else { pos(dad, .42); pos(son, .51); knie(SF, 1, { hip: [0, -30], ankleF: -14, ankleB: -18, sp: [6, 8, 6], head: -4, wristF: [17, -56], wristB: [14, -54] }); knie(VF, 0, { sp: [10, 12, 8], head: 16, wristF: [31, -62], wristB: [27, -66] }); ctx.cap('Der Vater schließt ihn in die Arme und feiert ein Fest.'); } }); });
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]<br>5. [[4]]',
          chips: [C('e', 'verlangt sein Erbe'), C('v', 'verprasst alles in der Fremde'), C('h', 'hungert bei den Schweinen'), C('u', 'kehrt um'), C('f', 'Der Vater läuft ihm entgegen: ein Fest.')], want: ['e', 'v', 'h', 'u', 'f'],
          ok: 'Der Vater macht keine Vorwürfe. Er hat gewartet und läuft dem Sohn entgegen.' })
      },
      { id: 'gc3', pts: 2,
        q: 'Was zeigt Jesus mit diesem Gleichnis über Gott?',
        how: 'Öffne die Tür.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Tür öffnet sich, warmes Licht fällt heraus auf einen festlich gedeckten Tisch');
          buehne(s, 420, 180, .84);
          const glow = put(s, `<path d="M150 150L270 150L340 180H80Z" fill="#ffcf6a" opacity=".35"/><circle cx="210" cy="90" r="90" fill="${U('glow')}"/>`, { opacity: 0, style: 'transition:opacity .8s' });
          put(s, `<rect x="150" y="30" width="120" height="122" fill="#ffcf6a"/>`); tisch(s, 170, 120, 80, 32); kelch(s, 190, 120, .45); put(s, `<ellipse cx="226" cy="116" rx="12" ry="5" fill="#d9a85a"/>`);
          const door = put(s, `<rect x="150" y="30" width="120" height="122" fill="${U('woodv')}"/><circle cx="258" cy="96" r="4" fill="${U('gold')}"/><path d="M160 40h100v50h-100ZM160 96h100v48h-100Z" fill="none" stroke="#3a2210" stroke-width="2"/>`, { style: 'transform-box:fill-box;transform-origin:left center;transition:transform 1.2s' });
          put(s, `<rect x="140" y="22" width="140" height="10" fill="${U('stonev')}"/><rect x="140" y="22" width="10" height="132" fill="${U('stonev')}"/><rect x="270" y="22" width="10" height="132" fill="${U('stonev')}"/>`);
          sbtn(ctx, 'Tür öffnen', b => { b.disabled = true; door.style.transform = 'perspective(400px) rotateY(-75deg)'; glow.setAttribute('opacity', 1); ctx.cap('Willkommen zu Hause.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Gott wartet und vergibt wie ein liebender Vater.', ok: 1 }, { t: 'Gott bestraft jeden, der einen Fehler macht.', fb: 'Der Vater im Gleichnis straft nicht. Er läuft dem Sohn entgegen.' }, { t: 'Gott liebt nur die Kinder, die immer brav waren.', fb: 'Der Vater liebt beide Söhne, auch den, der weggelaufen ist.' }],
          ok: 'Der erste Johannesbrief sagt es in drei Worten: Gott ist Liebe (nach 1 Joh 4,16).' })
      }
    ]
  },
  {
    block: 2, title: 'Mythen und die Bibel', sub: 'R5 3',
    steps: [
      { id: 'gm1e', pts: 1, ein: 1,
        q: 'Nach der griechischen Sage stiehlt Prometheus den Göttern das Feuer und bringt es den Menschen. Zeus lässt ihn zur Strafe an einen Felsen schmieden. Was sagt das über die Götter der Sage?',
        how: 'Bring das Feuer zu den Menschen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Der Berg Olymp mit einer Feuerschale; eine Fackel wandert hinab zu einem dunklen Dorf, dann zuckt ein Blitz');
          s.append(sv('rect', { width: 420, height: 200, fill: U('night') })); sky(ctx, s, 40, 0, 0, 420, 120, 131);
          put(s, `<path d="M20 200L130 40L250 200Z" fill="#3a4660"/><path d="M110 70L130 40L150 70Z" fill="#eef2fb" opacity=".7"/><ellipse cx="96" cy="66" rx="40" ry="10" fill="#fff" opacity=".2"/><path d="M118 40h24l-4 8h-16Z" fill="${U('gold')}"/>`);
          feuer(ctx, s, 130, 40, .45); tx(s, 130, 196, 'Olymp', 'sm');
          [[300, 186, 28, 26], [332, 186, 24, 32], [360, 186, 30, 22]].forEach(([x, y, w, h]) => haus(s, x, y, w, h, false)); tx(s, 345, 198, 'Menschen', 'sm');
          const torch = put(s, `<circle r="16" fill="${U('glow')}"/><path d="M0 -10c4 5 5 8 5 10a5 5 0 0 1-10 0c0-2 1-5 5-10Z" fill="${U('flame')}"/>`, { opacity: 0 });
          const bolt = put(s, `<path d="M220 0l-20 50h16l-12 44 34 -60h-18l14 -34Z" fill="#fff4c8"/>`, { opacity: 0 }); const lit = put(s, `<circle cx="345" cy="170" r="50" fill="${U('glow')}"/>`, { opacity: 0, style: 'transition:opacity .8s' });
          sbtn(ctx, 'Feuer bringen', b => { b.disabled = true; torch.setAttribute('opacity', 1); play(ctx, 2.2, k => torch.setAttribute('transform', `translate(${lerp(130, 345, k).toFixed(1)} ${(lerp(40, 160, k) - 40 * Math.sin(Math.PI * k)).toFixed(1)})`), () => { lit.setAttribute('opacity', 1); bolt.setAttribute('opacity', 1); ctx.later(() => bolt.setAttribute('opacity', 0), 300); ctx.cap('Die Menschen haben Licht, und Zeus straft Prometheus.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie gönnen den Menschen das Licht nicht.', ok: 1 }, { t: 'Sie verschenken ihr Feuer gern an alle.', fb: 'Prometheus muss das Feuer stehlen. Freiwillig gibt Zeus es nicht her.' }, { t: 'Sie wohnen mitten unter den Menschen.', fb: 'Die Götter der Sage thronen fern auf dem Olymp.' }],
          ok: 'Die Sage erzählt von Göttern, die eifersüchtig über ihre Macht wachen.' })
      },
      { id: 'gm1', pts: 2,
        q: 'Und der Gott der Bibel? Wie verhält er sich zu den Menschen und zum Licht?',
        how: 'Lass das Licht kommen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Licht kommt vom Himmel herab ins Dorf, ein Fenster nach dem anderen wird hell');
          nightLand(ctx, s, 420, 190, 150, 141);
          const H = [[60, 178, 34, 30], [100, 178, 30, 40], [140, 178, 36, 26], [250, 178, 34, 34], [292, 178, 30, 26], [330, 178, 38, 36]].map(([x, y, w, h]) => { haus(s, x, y, w, h, false); return put(s, `<rect x="${x + w * .2}" y="${y - h * .62}" width="${w * .22}" height="${h * .26}" fill="#ffcf6a"/><circle cx="${x + w * .31}" cy="${y - h * .5}" r="${w * .5}" fill="${U('glow')}" opacity=".4"/>`, { opacity: 0, style: 'transition:opacity .6s' }); });
          const b = put(s, `<circle r="30" fill="${U('glowb')}"/><circle r="6" fill="#fff"/>`, { transform: 'translate(210 10)' });
          const set = v => { b.setAttribute('transform', `translate(210 ${lerp(10, 150, v / 10).toFixed(1)})`); H.forEach((h, i) => h.setAttribute('opacity', v === 10 ? 1 : 0)); ctx.cap(v === 10 ? 'Kein Diebstahl, kein Zorn: Das Licht ist ein Geschenk.' : ''); };
          slider(ctx, { label: 'Licht', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 10 ? 'angekommen' : '…', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er schenkt das Licht von sich aus.', ok: 1 }, { t: 'Er versteckt das Licht wie Zeus.', fb: 'Schon am ersten Schöpfungstag sagt Gott: Es werde Licht, für alle.' }, { t: 'Die Menschen müssen es ihm abringen.', fb: 'Gott verschenkt sich, niemand muss ihm etwas stehlen.' }],
          ok: 'Johannes nennt Jesus das wahre Licht, das jeden Menschen erleuchtet (nach Joh 1,9). Der Gott der Bibel gönnt den Menschen alles Gute.' })
      },
      { id: 'gm2', pts: 2,
        q: 'Die Germanen hörten im Donner den Gott Donar. Der Prophet Elija erlebt am Berg Horeb Sturm, Erdbeben und Feuer, doch Gott ist nicht darin, sondern in einem leisen, sanften Säuseln (nach 1 Kön 19,11–13). Was lernt Elija über Gott?',
        how: 'Lass alles nacheinander geschehen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Berg mit einer Höhle: erst Sturm, dann Erdbeben, dann Feuer, schließlich Stille und ein sanftes Licht');
          const sk = sv('rect', { width: 420, height: 200, fill: '#1a2030' }); s.append(sk);
          const berg = put(s, `<path d="M40 200L210 40L380 200Z" fill="${U('stone')}"/><path d="M190 200v-40a20 20 0 0 1 40 0v40Z" fill="#0a0a14"/>`);
          const storm = put(s, Array.from({ length: 12 }, (_, i) => `<path d="M${-40 + i * 40} ${30 + (i % 3) * 30}q30 -10 60 0" stroke="#cfe3ff" stroke-width="2" fill="none" opacity=".6"/>`).join(''), { opacity: 0 });
          const fire = put(s, Array.from({ length: 7 }, (_, i) => `<path d="M${120 + i * 30} 200c-14 -20 -6 -50 10 -70c4 20 18 30 14 50c-2 14 -12 20 -24 20Z" fill="${U('flame')}" opacity=".85"/>`).join(''), { opacity: 0 });
          const still = put(s, `<circle cx="210" cy="150" r="60" fill="${U('glowb')}"/><circle cx="210" cy="150" r="5" fill="#fff"/>`, { opacity: 0, style: 'transition:opacity 1.5s' });
          const step = [() => { storm.setAttribute('opacity', 1); ctx.cap('Ein gewaltiger Sturm. Aber Gott ist nicht im Sturm.'); play(ctx, 1.5, k => storm.setAttribute('transform', `translate(${(k * 80).toFixed(1)} 0)`), () => storm.setAttribute('opacity', 0)); },
            () => { ctx.cap('Ein Erdbeben. Aber Gott ist nicht im Erdbeben.'); play(ctx, 1.2, k => berg.setAttribute('transform', `translate(${(6 * Math.sin(k * 60)).toFixed(1)} 0)`), () => berg.setAttribute('transform', '')); },
            () => { fire.setAttribute('opacity', 1); ctx.cap('Ein Feuer. Aber Gott ist nicht im Feuer.'); ctx.later(() => fire.setAttribute('opacity', 0), 1400); },
            () => { sk.setAttribute('fill', '#0c0640'); still.setAttribute('opacity', 1); ctx.cap('Dann: ein leises, sanftes Säuseln. Elija verhüllt sein Gesicht. Gott ist da.'); }];
          let n = 0; sbtn(ctx, 'Was kommt?', b => { step[n++](); if (n >= 4) b.disabled = true; });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Gott begegnet leise, nicht mit Gewalt.', ok: 1 }, { t: 'Gott ist der stärkste Donnergott von allen.', fb: 'Gerade nicht: Im Donner und Sturm ist Gott nicht.' }, { t: 'Gott ist gar nicht gekommen.', fb: 'Doch: im leisen Säuseln.' }],
          ok: 'Der Gott der Bibel braucht keinen Donner, um mächtig zu sein. Darum gehört die Stille zum Beten.' })
      },
      { id: 'gm3', pts: 2,
        q: 'In der nordischen Sage stirbt Baldur, der strahlende Gott, und muss bis zum Weltende im Totenreich bleiben. Am Ende, in der Götterdämmerung, fallen sogar die Götter. Was gehört zur Sage, was zum christlichen Glauben?',
        how: 'Schiebe den Regler von der Götterdämmerung zum Ostermorgen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein brennender Abendhimmel geht über in einen hellen Ostermorgen mit einem offenen Grab');
          const sk = sv('rect', { width: 420, height: 180, fill: '#3a1010' }); s.append(sk);
          const fl = put(s, Array.from({ length: 9 }, (_, i) => `<path d="M${i * 50} 150c-16 -20 -6 -60 14 -80c4 30 24 40 18 64c-4 12 -16 16 -32 16Z" fill="${U('flame')}" opacity=".7"/>`).join(''));
          const sun = put(s, `<circle cx="300" cy="110" r="60" fill="${U('glow')}"/><circle cx="300" cy="110" r="20" fill="${U('sun')}"/>`, { opacity: 0 });
          put(s, `<path d="M0 140Q210 124 420 140V180H0Z" fill="#1a1a2a"/><path d="M90 150a40 34 0 0 1 80 0Z" fill="${U('stone')}"/><path d="M112 150a18 18 0 0 1 36 0Z" fill="#0a0a14"/>`);
          const stone = put(s, `<circle cx="130" cy="138" r="16" fill="${U('stonev')}"/>`);
          const set = v => { const k = v / 10; sk.setAttribute('fill', `rgb(${Math.round(lerp(58, 140, k))},${Math.round(lerp(16, 170, k))},${Math.round(lerp(16, 220, k))})`); fl.setAttribute('opacity', 1 - k); sun.setAttribute('opacity', k); stone.setAttribute('transform', `translate(${(k * 40).toFixed(1)} 0)`); ctx.cap(v === 0 ? 'Götterdämmerung' : v === 10 ? 'Ostermorgen: Das Grab ist leer.' : ''); };
          slider(ctx, { label: 'Zeit', min: 0, max: 10, step: 1, value: 0, fmt: v => v < 5 ? 'Sage' : 'Ostern', on: set }); set(0);
          return s;
        },
        ui: Task.classify({ cats: ['nordische Sage', 'christlicher Glaube'],
          items: [{ t: 'Baldur bleibt bis zum Weltende im Totenreich.', a: 0 }, { t: 'Christus stirbt und steht am dritten Tag auf.', a: 1 }, { t: 'Am Ende fallen auch die Götter im Kampf.', a: 0 }, { t: 'Gott bleibt in Ewigkeit und hat das letzte Wort.', a: 1 }, { t: 'Gott wischt alle Tränen ab, es gibt keinen Tod mehr.', a: 1 }],
          ok: 'Auch die Sage kennt nach dem Weltbrand eine neue Erde, auf die Baldur zurückkehrt. Doch ihre Götter sind dem Untergang ausgeliefert. Der Gott der Bibel ist Herr über Anfang und Ende (nach Offb 21,4–6).' })
      }
    ]
  },
  {
    block: 2, title: 'Der dreieine Gott', sub: 'R5 3',
    steps: [
      { id: 'gd1e', pts: 1, ein: 1,
        q: 'Bei der Taufe wird dreimal Wasser über den Kopf gegossen: im Namen des Vaters und des Sohnes und des Heiligen Geistes. Woher stammen diese Worte?',
        how: 'Gieße dreimal Wasser.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Taufbecken aus Stein; aus einer silbernen Schale wird Wasser gegossen');
          buehne(s, 420, 190, .9); put(s, `<circle cx="210" cy="110" r="80" fill="${U('glowb')}" opacity=".35"/>`); taufbecken(s, 210, 176, 1.4);
          const jug = put(s, `<path d="M-18 0h36l-6 18h-24Z" fill="${U('silver')}"/><path d="M18 2q10 -2 12 -8" stroke="${U('silver')}" stroke-width="4" fill="none"/><path d="M36 -8L200 -40" stroke="#e0b890" stroke-width="11" stroke-linecap="round"/><circle cx="32" cy="-6" r="8" fill="#e0b890"/>`, { transform: 'translate(250 50)', style: 'transition:transform .4s' });
          const stream = put(s, `<path d="M276 56C270 80 236 100 226 124" stroke="#9cd0ff" stroke-width="4" fill="none" stroke-linecap="round"/>`, { opacity: 0 });
          let n = 0; const cnt = tx(s, 360, 60, '', 'y big');
          sbtn(ctx, 'Wasser gießen', b => { n++; jug.setAttribute('transform', 'translate(250 50) rotate(30 18 0)'); stream.setAttribute('opacity', 1); cnt.textContent = n + '×'; ctx.later(() => { jug.setAttribute('transform', 'translate(250 50)'); stream.setAttribute('opacity', 0); }, 600); if (n >= 3) { b.disabled = true; ctx.cap('Vater, Sohn und Heiliger Geist.'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie stehen im Taufauftrag Jesu bei Matthäus.', ok: 1 }, { t: 'Ein Papst hat sie im Mittelalter erfunden.', fb: 'Die Worte stehen schon im Matthäusevangelium.' }, { t: 'Sie stammen aus dem Alten Testament.', fb: 'Sie stehen am Ende des Matthäusevangeliums.' }],
          ok: 'Am Ende des Matthäusevangeliums sendet der auferstandene Jesus die Jünger in die ganze Welt.' })
      },
      { id: 'gd1', pts: 2,
        q: 'Christen glauben an den einen Gott: Vater, Sohn und Heiliger Geist. Was sagen sie von wem?',
        how: 'Tippe auf die Ringe.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Drei goldene Ringe, die ineinander verschlungen sind; in der Mitte ein Licht');
          buehne(s, 420, 190, 1);
          put(s, `<circle cx="210" cy="96" r="60" fill="${U('glow')}" opacity=".5"/>`);
          const C = [[210, 70, 'Vater'], [186, 112, 'Sohn'], [234, 112, 'Heiliger Geist']], R = [];
          const grp = sv('g', {}); s.append(grp);
          C.forEach(([x, y, n]) => { const r = put(grp, `<circle cx="${x}" cy="${y}" r="38" fill="none" stroke="${U('gold')}" stroke-width="7"/><circle cx="${x}" cy="${y}" r="38" fill="none" stroke="#6a4a10" stroke-width="1" opacity=".6"/>`); R.push(r); });
          put(s, `<circle cx="210" cy="98" r="6" fill="#fff"/>`); tx(s, 210, 180, 'drei Personen, ein Gott', 'y sm');
          if (!REDUCED) { let t = 0; ctx.add({ tick(dt) { t += dt; grp.setAttribute('transform', `rotate(${(4 * Math.sin(t * .8)).toFixed(2)} 210 96)`); } }); }
          const lab = tx(s, 360, 100, '', 'y');
          C.forEach(([, , n], i) => tap(R[i], () => { R.forEach((r, j) => r.firstChild.setAttribute('stroke-width', j === i ? 10 : 7)); lab.textContent = n; }, n));
          return s;
        },
        ui: Task.match({
          pairs: [['Gott Vater', 'der Schöpfer, der alles ins Dasein ruft'], ['Gott Sohn', 'Jesus Christus: Gott wird Mensch.'], ['Gott Heiliger Geist', 'Gottes Kraft in uns, die tröstet und stärkt']],
          ok: 'Drei Personen, die einander ganz lieben, und doch ein einziger Gott.' })
      },
      { id: 'gd2', pts: 2,
        q: 'Das Glaubensbekenntnis hat drei Teile. Zu wem gehört welche Aussage?',
        how: 'Tippe auf die Fenster.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Drei bunte Kirchenfenster nebeneinander, die nacheinander aufleuchten');
          buehne(s, 420, 170, 1); const W = [];
          [['#ffc52e', 'Vater'], ['#ff6f6f', 'Sohn'], ['#5aa2ff', 'Geist']].forEach(([c, n], i) => { const x = 90 + i * 120; W.push(put(s, `<path d="M${x - 34} 150V50a34 34 0 0 1 68 0V150Z" fill="${c}" opacity=".35"/><path d="M${x - 34} 150V50a34 34 0 0 1 68 0V150Z" fill="none" stroke="${U('stone')}" stroke-width="6"/><path d="M${x} 20V150M${x - 34} 90h68" stroke="#2a2a3a" stroke-width="3"/>`)); tx(s, x, 166, n, 'sm'); });
          W.forEach((w, i) => tap(w, () => { W.forEach((v, j) => v.firstChild.setAttribute('opacity', j === i ? .9 : .35)); }, ['Vater', 'Sohn', 'Geist'][i]));
          return s;
        },
        ui: Task.classify({ cats: ['Vater', 'Sohn', 'Heiliger Geist'],
          items: [{ t: 'der Allmächtige', a: 0 }, { t: 'Schöpfer des Himmels und der Erde', a: 0 }, { t: 'geboren von der Jungfrau Maria', a: 1 }, { t: 'gelitten unter Pontius Pilatus', a: 1 }, { t: 'die Gemeinschaft der Heiligen', a: 2 }, { t: 'die Vergebung der Sünden', a: 2 }],
          ok: 'Das Glaubensbekenntnis fasst in drei Teilen zusammen, was Christen über Gott glauben. Es wird in der Messe und bei der Taufe gesprochen.' })
      },
      { id: 'gd3', pts: 2,
        q: 'Was meinen Christen, wenn sie vom dreieinen Gott sprechen?',
        how: 'Tippe auf die drei Lichter.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Drei Lichter, die sich einander zuwenden und gemeinsam leuchten');
          s.append(sv('rect', { width: 420, height: 170, fill: U('night') })); sky(ctx, s, 30, 0, 0, 420, 170, 91);
          const P = [[150, 110], [270, 110], [210, 50]].map(([x, y]) => put(s, `<circle cx="${x}" cy="${y}" r="34" fill="${U('glow')}" opacity=".6"/><circle cx="${x}" cy="${y}" r="9" fill="#fff4c8"/>`));
          const lines = put(s, `<path d="M150 110L270 110L210 50Z" fill="none" stroke="#ffe9a0" stroke-width="2" stroke-dasharray="4 5"/>`, { opacity: 0, style: 'transition:opacity .6s' });
          let n = 0; P.forEach(p => tap(p, () => { p.firstChild.setAttribute('opacity', 1); if (++n >= 3) { lines.setAttribute('opacity', 1); ctx.cap('Jede Person liebt die beiden anderen. Diese Liebe ist Gott.'); } }, 'Licht'));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'einen einzigen Gott in drei Personen', ok: 1 }, { t: 'drei verschiedene Götter', fb: 'Christen glauben an einen einzigen Gott, wie Israel.' }, { t: 'einen Gott, der abwechselnd drei Masken aufsetzt', fb: 'Vater, Sohn und Geist sind keine Masken. Sie sind wirklich drei Personen, die einander lieben.' }],
          ok: 'Darum kann die Bibel sagen: Gott ist die Liebe. Schon in Gott selbst gibt es Liebe, die sich verschenkt.' })
      }
    ]
  },
  {
    block: 2, title: 'Gott begegnen', sub: 'R5 3',
    steps: [
      { id: 'ge1e', pts: 1, ein: 1,
        q: 'Jedes Jahr gehen Tausende zu Fuß nach Altötting zur Gnadenkapelle. Was ist eine Wallfahrt?',
        how: 'Schiebe den Regler: Der Weg führt zur Kapelle.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Weg durch eine bayerische Hügellandschaft führt zu einer Kapelle mit Lichtern');
          s.append(sv('rect', { width: 420, height: 190, fill: U('day') }));
          put(s, `<path d="M0 120Q100 96 200 116T420 108V190H0Z" fill="#4a8a54"/><path d="M0 150Q160 132 300 150T420 146V190H0Z" fill="#3f7a4a"/><path d="M20 176C120 160 220 160 330 136" stroke="#e8d8b0" stroke-width="8" fill="none" stroke-linecap="round"/>`);
          put(s, `<g transform="translate(350 136)"><ellipse cx="0" cy="4" rx="40" ry="5" fill="${U('shadow')}"/><path d="M-26 0V-34h52V0Z" fill="#f4f1ea"/><path d="M-30 -34L0 -58L30 -34Z" fill="#5a3a3a"/><rect x="-6" y="-80" width="12" height="24" fill="#f4f1ea"/><path d="M-8 -80c0 -8 4 -10 8 -14 4 4 8 6 8 14Z" fill="#3a6a4a"/><path d="M-6 0v-16a6 6 0 0 1 12 0v16Z" fill="#3a2a1a"/></g>`);
          const road = sv('path', { d: 'M20 176C120 160 220 160 330 136', fill: 'none' }); s.append(road); const L = road.getTotalLength();
          const P = [0, 1, 2, 3, 4].map(() => put(s, `<circle r="8" fill="${U('glow')}"/><circle r="2.6" fill="#fff4c8"/>`));
          const set = v => { P.forEach((p, i) => { const q = road.getPointAtLength(L * clamp(v / 10 - i * .05, 0, 1)); p.setAttribute('transform', `translate(${q.x.toFixed(1)} ${(q.y - 6).toFixed(1)})`); }); ctx.cap(v === 10 ? 'Angekommen: Die Pilger beten und danken.' : v > 3 && v < 8 ? 'Unterwegs wird gesungen und gebetet.' : ''); };
          slider(ctx, { label: 'Weg', min: 0, max: 10, step: 1, value: 0, fmt: v => v * 10 + ' %', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'ein Weg zu einem heiligen Ort', ok: 1 }, { t: 'ein Wettlauf, wer zuerst ankommt', fb: 'Bei einer Wallfahrt zählt nicht die Zeit, sondern das Gebet unterwegs.' }, { t: 'ein Schulausflug ohne Ziel', fb: 'Eine Wallfahrt hat ein Ziel: einen Ort, an dem Menschen Gott besonders nahe sind.' }],
          ok: 'Altötting ist der bekannteste Wallfahrtsort Bayerns. Pilger kommen seit über 500 Jahren zur Gnadenkapelle.' })
      },
      { id: 'ge1', pts: 2,
        q: 'Christen reisen auch ins Heilige Land. Welcher Ort erinnert woran?',
        how: 'Tippe auf die Orte der Karte.',
        scene: ctx => {
          const m = landMap(ctx, { orte: ['Kafarnaum', 'Jerusalem', 'Betlehem'] });
          const ring = sv('circle', { r: 11, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4, opacity: 0 }); m.s.append(ring);
          const INFO = { Kafarnaum: 'Kafarnaum am See Gennesaret', Jerusalem: 'Jerusalem', Betlehem: 'Betlehem' };
          Object.entries(m.P).forEach(([n, p]) => tap(p.g, () => { ring.setAttribute('cx', ORTE[n][0]); ring.setAttribute('cy', ORTE[n][1]); ring.setAttribute('opacity', 1); ctx.cap(INFO[n]); }, n));
          return m.s;
        },
        ui: Task.match({
          pairs: [['Betlehem', 'Geburtskirche über dem Ort der Geburt Jesu'], ['Jerusalem', 'Grabeskirche: Ort von Kreuz und Auferstehung'], ['See Gennesaret', 'Hier lehrte und heilte Jesus.']],
          ok: 'An diesen Orten wird die Bibel greifbar. Man nennt sie Orte der Erinnerung.' })
      },
      { id: 'ge2', pts: 2,
        q: 'Wo können Menschen Gott begegnen?',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Vier Bilder: eine brennende Kerze in der Stille, ein Kirchenraum, ein aufgeschlagenes Buch und zwei Lichter, die einander nahe sind');
          s.append(sv('rect', { width: 420, height: 170, fill: U('wall') })); const K = kacheln(s, 4, 10, 130);
          const f1 = candle(s, K[0].cx, 124, 50, null, 14); flicker(ctx, [f1]);
          put(s, `<path d="M${K[1].x + 12} 134V60L${K[1].cx} 30L${K[1].x + K[1].w - 12} 60V134Z" fill="${U('stonev')}"/><path d="M${K[1].cx - 12} 134V94a12 12 0 0 1 24 0V134Z" fill="#ffcf6a"/><path d="M${K[1].cx} 30V14M${K[1].cx - 6} 20h12" stroke="${U('gold')}" stroke-width="2"/>`);
          bookO(s, K[2].cx, 74, K[2].w - 24, 40, 7);
          put(s, [[-16, 0], [16, 0]].map(([dx]) => `<circle cx="${K[3].cx + dx}" cy="80" r="26" fill="${U('glow')}" opacity=".7"/><circle cx="${K[3].cx + dx}" cy="80" r="6" fill="#fff4c8"/>`).join(''));
          const N = ['im Gebet und in der Stille', 'im Gottesdienst', 'in der Bibel', 'in anderen Menschen'];
          K.forEach((k, i) => { tx(s, k.cx, 156, N[i].split(' ').slice(-1)[0], 'sm'); const h = sv('rect', { x: k.x, y: k.y, width: k.w, height: k.h, rx: 10, fill: 'transparent' }); s.append(h); tap(h, () => { markiere(K, i); ctx.cap(N[i]); }, N[i]); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'im Gebet, in der Bibel und im Nächsten', ok: 1 }, { t: 'nur in Jerusalem, der heiligen Stadt', fb: 'Gott ist überall nahe, nicht nur an einem einzigen Ort.' }, { t: 'nur in der Kirche, wenn man Priester ist', fb: 'Jeder Mensch kann Gott begegnen.' }],
          ok: 'Gott ist nicht weit weg. Wer ihn sucht, kann ihm an vielen Orten begegnen.' })
      }
    ]
  }
];