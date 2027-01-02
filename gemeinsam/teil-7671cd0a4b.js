'use strict';/*teil*/

const LB1 = [
  {
    block: 0, title: 'Die Bibel im Alltag', sub: 'R5 1',
    steps: [
      { id: 'ba1e', pts: 1, ein: 1,
        q: 'Viele Vornamen stammen aus der Bibel. Welcher dieser Namen kommt nicht aus der Bibel?',
        how: 'Tippe auf die Namensschilder: Was bedeutet der Name?',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine Pinnwand mit vier Namensschildern: Jonas, Hanna, Finn und Elias');
          buehne(s, 420, 200, .92); put(s, `<rect x="30" y="16" width="360" height="164" rx="6" fill="#b98a52"/><rect x="30" y="16" width="360" height="164" rx="6" fill="none" stroke="${U('wood')}" stroke-width="8"/>` + Array.from({ length: 60 }, (_, i) => { const r = RND(i + 2); return `<circle cx="${(40 + r() * 340).toFixed(0)}" cy="${(24 + r() * 150).toFixed(0)}" r=".9" fill="#7a5a2c"/>`; }).join(''));
          const N = [['Jonas', 'hebräisch: Taube'], ['Hanna', 'hebräisch: Gnade'], ['Finn', 'der Helle, Blonde'], ['Elias', 'hebräisch: Mein Gott ist der Herr']], C = ['#fff6d0', '#d8eaff', '#ffe0e8', '#e0f6e4'];
          N.forEach(([n, b], i) => { const x = 54 + (i % 2) * 176, y = 30 + Math.floor(i / 2) * 76, card = sv('g', { style: 'transform-box:fill-box;transform-origin:center top;transition:transform .3s' });
            card.innerHTML = `<rect x="${x + 3}" y="${y + 4}" width="140" height="60" rx="3" fill="#000" opacity=".3"/><rect x="${x}" y="${y}" width="140" height="60" rx="3" fill="${C[i]}"/><circle cx="${x + 70}" cy="${y + 7}" r="4.5" fill="${U('redglass')}"/>`;
            const t = tx(card, x + 70, y + 36, n, ''); t.setAttribute('style', 'font:700 22px var(--f-display);fill:#1a2240'); const sub = tx(card, x + 70, y + 53, '', 'sm'); sub.setAttribute('style', 'fill:#3a4a70;font-size:10px'); s.append(card);
            tap(card, () => { sub.textContent = b; if (!REDUCED) { card.style.transform = 'rotate(-4deg)'; ctx.later(() => { card.style.transform = ''; }, 300); } }, n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Finn', ok: 1 }, { t: 'Jonas', fb: 'Jona ist ein Prophet, den ein großer Fisch verschluckt.' }, { t: 'Hanna', fb: 'Hanna ist in der Bibel die Mutter des Propheten Samuel.' }, { t: 'Elias', fb: 'Elija ist einer der großen Propheten Israels.' }],
          ok: 'Jonas, Hanna und Elias tragen Namen aus der Bibel, oft mit einer hebräischen Bedeutung. Finn kommt aus dem Irischen und Nordischen.' })
      },
      { id: 'ba1', pts: 2,
        q: 'Auch Redewendungen kommen aus der Bibel. Was bedeuten sie?',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Vier Bilder: eine Rolle mit sieben Siegeln, eine Öllampe unter einem Gefäß, ein Haus auf Sand und Perlen, die in einen Trog fallen');
          s.append(sv('rect', { width: 420, height: 200, fill: U('wall') }));
          const K = kacheln(s, 4, 10, 156);
          /* 1 Rolle mit sieben Siegeln */
          scrollR(s, K[0].cx - 26, 40, 52, 96); const seals = Array.from({ length: 7 }, (_, i) => put(s, `<circle cx="${K[0].cx + (i % 2 ? 10 : -10)}" cy="${50 + i * 12}" r="5.5" fill="${U('redglass')}"/><path d="M${K[0].cx + (i % 2 ? 10 : -10) - 3} ${50 + i * 12}h6" stroke="#5a0a14"/>`, { style: 'transition:opacity .3s,transform .3s' }));
          /* 2 Öllampe unter dem Scheffel */
          const lampx = K[1].cx; const halo = put(s, `<circle cx="${lampx}" cy="110" r="56" fill="${U('glow')}"/>`, { opacity: 0, style: 'transition:opacity .6s' });
          put(s, `<path d="M${lampx - 22} 132c0 -12 14 -16 26 -12l14 -6c-2 8 -6 12 -10 14c6 8 -4 14 -16 14c-8 0 -14 -4 -14 -10Z" fill="#b8743a"/><path d="M${lampx + 16} 114c3 -6 5 -9 5 -12" stroke="#ffc52e" stroke-width="5" stroke-linecap="round"/>`);
          const sch = put(s, `<path d="M${lampx - 30} 142L${lampx - 24} 86H${lampx + 24}L${lampx + 30} 142Z" fill="${U('woodv')}"/><path d="M${lampx - 26} 100h52M${lampx - 28} 120h56" stroke="#3a2210" stroke-width="2"/>`, { style: 'transition:transform .6s' });
          /* 3 Haus auf Sand */
          put(s, `<path d="M${K[2].x + 2} 132Q${K[2].cx} 120 ${K[2].x + K[2].w - 2} 132V166H${K[2].x + 2}Z" fill="${U('sand')}"/>`); const hs = sv('g', { style: `transform-origin:${K[2].cx}px 130px;transition:transform 1.2s` }); s.append(hs); haus(hs, K[2].cx - 22, 130, 44, 44, false);
          const rain = put(s, Array.from({ length: 14 }, (_, i) => `<path d="M${K[2].x + 8 + i * 6} ${30 + (i % 3) * 12}l-3 10" stroke="#9cc0ff" stroke-width="1.4"/>`).join(''), { opacity: 0 });
          /* 4 Perlen und Trog */
          put(s, `<path d="M${K[3].x + 14} 150h${K[3].w - 28}l-8 -26H${K[3].x + 22}Z" fill="${U('wood')}"/><path d="M${K[3].x + 22} 130h${K[3].w - 44}" stroke="#5a4a2a" stroke-width="6"/>`);
          const pearls = Array.from({ length: 6 }, (_, i) => put(s, `<circle r="5" fill="#f4f1ea"/><circle r="5" fill="${U('sheen')}"/><circle cx="-1.5" cy="-1.5" r="1.4" fill="#fff"/>`, { transform: `translate(${K[3].cx - 15 + i * 6} 44)` }));
          tx(s, K[0].cx, 182, 'Siegel', 'sm'); tx(s, K[1].cx, 182, 'Scheffel', 'sm'); tx(s, K[2].cx, 182, 'Sand', 'sm'); tx(s, K[3].cx, 182, 'Perlen', 'sm');
          const act = [
            () => { seals.forEach((g, i) => ctx.later(() => { g.style.opacity = 0; }, REDUCED ? 0 : i * 140)); ctx.cap('Eine Rolle, versiegelt mit sieben Siegeln (nach Offb 5).'); },
            () => { sch.style.transform = 'translateY(-46px)'; halo.setAttribute('opacity', 1); ctx.cap('Die Lampe gehört nicht unter ein Gefäß, sondern auf den Leuchter (nach Mt 5,15).'); },
            () => { rain.setAttribute('opacity', 1); hs.style.transform = 'rotate(12deg) translateY(10px)'; ctx.cap('Regen kommt, und das Haus auf Sand gerät ins Wanken (nach Mt 7,26).'); },
            () => { play(ctx, 1.2, k => pearls.forEach((p, i) => p.setAttribute('transform', `translate(${K[3].cx - 15 + i * 6} ${lerp(44, 128, clamp(k * 1.4 - i * .08, 0, 1) ** 2).toFixed(1)})`))); ctx.cap('Kostbare Perlen landen im Futtertrog (nach Mt 7,6).'); }];
          K.forEach((k, i) => { const h = sv('rect', { x: k.x, y: k.y, width: k.w, height: k.h, rx: 10, fill: 'transparent' }); s.append(h); tap(h, () => { markiere(K, i); act[i](); }, ['Siegel', 'Scheffel', 'Sand', 'Perlen'][i]); });
          return s;
        },
        ui: Task.match({
          pairs: [['ein Buch mit sieben Siegeln', 'etwas, das man nicht versteht'], ['sein Licht unter den Scheffel stellen', 'seine Begabung verstecken'], ['auf Sand gebaut', 'ohne festen Grund, unsicher'], ['Perlen vor die Säue werfen', 'Wertvolles jemandem geben, der es nicht schätzt']],
          ok: 'Die Bibel steckt mitten in unserer Sprache, oft ohne dass man es merkt.' })
      },
      { id: 'ba2', pts: 2,
        q: 'Warum hat unsere Woche sieben Tage mit einem Ruhetag?',
        how: 'Schiebe den Regler durch die Woche.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Sieben Kalenderblätter von Sonntag bis Samstag; am siebten Tag, dem Sabbat, brennt eine Kerze');
          buehne(s, 420, 180, .9);
          const T = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], P = [];   /* biblische Zählung: Der siebte Tag ist der Sabbat (Samstag) */
          T.forEach((d, i) => { const x = 14 + i * 57; P.push(put(s, `<rect x="${x + 3}" y="44" width="50" height="76" rx="4" fill="#000" opacity=".3"/><rect x="${x}" y="40" width="50" height="76" rx="4" fill="#f4f1ea"/><rect x="${x}" y="40" width="50" height="18" rx="4" fill="${i === 6 ? '#c43a4a' : '#3a5aa8'}"/><text x="${x + 25}" y="53" text-anchor="middle" style="font:700 11px var(--f-display);fill:#fff">${d}</text><text x="${x + 25}" y="94" text-anchor="middle" style="font:700 26px var(--f-display);fill:#1a2240">${i + 1}</text>`, { opacity: .35, style: 'transition:opacity .3s' })); });
          const fl = candle(s, 381, 40, 16, null, 8); fl.style.opacity = 0;
          const sun = put(s, `<circle r="12" fill="${U('glow')}"/><circle r="6" fill="${U('sun')}"/>`);
          const set = v => { P.forEach((p, i) => p.setAttribute('opacity', i < v ? 1 : .35)); sun.setAttribute('transform', `translate(${(14 + Math.max(0, v - 1) * 57 + 25)} 140)`); sun.setAttribute('opacity', v ? 1 : 0); fl.style.opacity = v === 7 ? 1 : 0; ctx.cap(v === 7 ? 'Am siebten Tag, dem Sabbat, ruht Gott und segnet diesen Tag (nach Gen 2,2–3).' : v === 1 ? 'In der Bibel ist der Sonntag der erste Tag der Woche.' : v ? 'Ein Arbeitstag.' : ''); };
          slider(ctx, { label: 'Tag', min: 0, max: 7, step: 1, value: 0, fmt: v => v ? T[v - 1] : '–', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil Gott laut Bibel am siebten Tag ruht.', ok: 1 }, { t: 'Weil der Mond genau sieben Tage braucht.', fb: 'Die Mondphasen passen nicht genau auf sieben Tage. Die Bibel gibt der Woche ihren Ruhetag.' }, { t: 'Weil es die Schule so festgelegt hat.', fb: 'Die Woche ist viel älter als jede Schule.' }],
          ok: 'Der Ruhetag ist ein Geschenk: Der Mensch ist mehr als seine Arbeit. Juden feiern den Sabbat, Christen den Sonntag, den Tag der Auferstehung Jesu.' })
      }
    ]
  },
  {
    block: 0, title: 'Wie die Bibel entstand', sub: 'R5 1',
    steps: [
      { id: 'bb1e', pts: 1, ein: 1,
        q: 'Die ältesten Teile der Bibel entstanden um 1000 v. Chr., die jüngsten um 100 n. Chr. Wie viele Jahre liegen ungefähr dazwischen?',
        how: 'Schiebe den Regler über den Zeitstrahl.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Zeitstrahl von 1000 vor Christus bis 100 nach Christus mit einer Schriftrolle am Anfang und einem Buch am Ende');
          buehne(s, 420, 190, 1); fachMarke(s, 6, 6, 'Mathematik 5 · Ganze Zahlen');
          const X = j => 40 + (j + 1100) * 340 / 1300;
          put(s, `<path d="M30 110H400" stroke="#9aa7c7" stroke-width="2"/><path d="M400 110l-8 -5v10Z" fill="#9aa7c7"/>` + [-1000, -800, -600, -400, -200, 0, 100].map(j => `<path d="M${X(j)} 104v12" stroke="#eef2fb" stroke-width="${j === 0 ? 3 : 1.5}"/>`).join(''));
          [-1000, -500, 100].forEach(j => tx(s, X(j), 134, j < 0 ? `${-j} v. Chr.` : `${j} n. Chr.`, 'sm')); tx(s, X(0), 96, 'Christi Geburt', 'sm');
          scrollR(s, X(-1000) - 14, 60, 28, 30); bookC(s, X(100) - 9, 56, 18, 38, '#7a2030');
          const band = sv('rect', { x: X(-1000), y: 102, height: 16, rx: 4, fill: '#ffc52e', opacity: 0.45 }); s.insertBefore(band, s.children[2]);
          const m = put(s, `<circle r="9" fill="${U('glow')}"/><circle r="4" fill="#fff4c8"/>`);
          qbox(ctx, s, 160, 140, 100, 'Zeitspanne', '? Jahre', '1100 Jahre');
          const set = v => { const j = -1000 + v * 100; m.setAttribute('transform', `translate(${X(j)} 110)`); band.setAttribute('width', X(j) - X(-1000)); ctx.cap(v === 11 ? 'Am Ziel: um 100 n. Chr.' : ''); };
          slider(ctx, { label: 'Zeit', min: 0, max: 11, step: 1, value: 0, fmt: v => { const j = -1000 + v * 100; return j < 0 ? `${-j} v. Chr.` : j ? `${j} n. Chr.` : 'Christi Geburt'; }, on: set }); set(0);
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Zeitspanne', post: 'Jahre', v: 1100, tol: 0, nopm: true, diag: v => v === 900 ? 'Vor Christi Geburt liegen 1000 Jahre, danach noch 100 dazu.' : v === 1000 ? 'Die 100 Jahre nach Christi Geburt gehören auch dazu.' : null,
          ok: `${Z('1000 + 100 = 1100')}: Rund 1100 Jahre lang ist die Bibel gewachsen.` })
      },
      { id: 'bb1', pts: 2,
        q: 'So entstand die Bibel. Bringe die Schritte in die richtige Reihenfolge.',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Vier Bilder: ein Lagerfeuer, ein Schreibrohr aus Schilf über einer Rolle, ein Regal mit Rollen und eine Druckerpresse');
          s.append(sv('rect', { width: 420, height: 150, fill: U('wall') })); const K = kacheln(s, 4, 8, 120);
          const ord = [2, 0, 3, 1]; /* gemischte Reihenfolge der Bilder */
          const D = [
            k => { put(s, `<rect x="${k.x + 1}" y="${k.y + 1}" width="${k.w - 2}" height="${k.h - 2}" rx="9" fill="${U('night')}"/>`); feuer(ctx, s, k.cx, k.y + 98, .7); put(s, [1, 2].map(i => `<path d="M${k.cx - 16 - i * 8} ${k.y + 60 - i * 6}a${20 + i * 8} ${20 + i * 8} 0 0 1 ${32 + i * 16} 0" stroke="#ffd27a" stroke-opacity="${.5 - i * .15}" fill="none" stroke-width="1.5"/>`).join('')); },
            k => { scrollR(s, k.cx - 30, k.y + 50, 60, 40); const L = put(s, `<path d="M${k.cx - 22} ${k.y + 62}h40M${k.cx - 22} ${k.y + 70}h34M${k.cx - 22} ${k.y + 78}h38" stroke="#5a4430" stroke-width="1.6" stroke-dasharray="60" stroke-dashoffset="60"/>`); put(s, schreibrohr(k.cx + 18, k.y + 62, 54, 4.6, 24)); if (!REDUCED) { let t = 0; ctx.add({ tick(dt) { t = (t + dt * 30) % 90; L.firstChild.setAttribute('stroke-dashoffset', Math.max(0, 60 - t).toFixed(1)); } }); } },
            k => { put(s, `<rect x="${k.x + 10}" y="${k.y + 20}" width="${k.w - 20}" height="86" fill="${U('woodv')}"/>` + [0, 1, 2].map(j => `<rect x="${k.x + 12}" y="${k.y + 46 + j * 28}" width="${k.w - 24}" height="4" fill="#2a1608"/>`).join('') + Array.from({ length: 9 }, (_, i) => `<circle cx="${k.x + 20 + (i % 3) * 18}" cy="${k.y + 38 + Math.floor(i / 3) * 28}" r="7" fill="${U('parch')}" stroke="#b89a5a"/><circle cx="${k.x + 20 + (i % 3) * 18}" cy="${k.y + 38 + Math.floor(i / 3) * 28}" r="2" fill="${U('wood')}"/>`).join('')); },
            k => { const pr = put(s, `<rect x="${k.x + 12}" y="${k.y + 24}" width="8" height="84" fill="${U('wood')}"/><rect x="${k.x + k.w - 20}" y="${k.y + 24}" width="8" height="84" fill="${U('wood')}"/><rect x="${k.x + 10}" y="${k.y + 20}" width="${k.w - 20}" height="10" fill="${U('woodv')}"/><path d="M${k.cx} ${k.y + 30}v24" stroke="${U('silver')}" stroke-width="5"/><path d="M${k.cx - 22} ${k.y + 40}h44" stroke="${U('wood')}" stroke-width="4" stroke-linecap="round"/><rect x="${k.x + 16}" y="${k.y + 86}" width="${k.w - 32}" height="8" fill="${U('woodv')}"/><rect x="${k.x + 22}" y="${k.y + 80}" width="${k.w - 44}" height="6" fill="#f4f1ea"/>`);
              const pl = put(s, `<rect x="${k.x + 20}" y="${k.y + 54}" width="${k.w - 40}" height="10" fill="${U('silver')}"/>`, { style: 'transition:transform .4s' }); if (!REDUCED) { let t = 0; ctx.add({ tick(dt) { t += dt; pl.style.transform = `translateY(${(t % 2 < 1 ? 16 * ease(t % 1) : 16 * (1 - ease(t % 1))).toFixed(1)}px)`; } }); } } ];
          const NAME = ['erzählt', 'aufgeschrieben', 'gesammelt', 'übersetzt und gedruckt'];
          K.forEach((k, i) => { D[ord[i]](k); const h = sv('rect', { x: k.x, y: k.y, width: k.w, height: k.h, rx: 10, fill: 'transparent' }); s.append(h); tap(h, () => { markiere(K, i); ctx.cap(['Am Feuer werden Geschichten weitererzählt.', 'Mit Tinte und einem Schreibrohr aus Schilf entsteht eine Schriftrolle.', 'Viele Rollen kommen zusammen und werden gesammelt.', 'Die Druckerpresse macht viele Bibeln auf einmal.'][ord[i]]); }, 'Bild ' + (i + 1)); });
          tx(s, 210, 144, 'Die Bilder sind gemischt.', 'dim sm');
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]',
          chips: [C('e', 'mündlich weitererzählt'), C('a', 'aufgeschrieben'), C('s', 'zu einem Buch gesammelt'), C('u', 'übersetzt und gedruckt')], want: ['e', 'a', 's', 'u'],
          ok: 'Lange bevor es Bücher gab, wurden die Erfahrungen mit Gott erzählt. Erst später schrieb man sie auf und sammelte sie.' })
      },
      { id: 'bb2', pts: 2,
        q: 'Wer hat die Bibel geschrieben?',
        how: 'Lass die Zeit laufen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Zeitstrahl, auf dem nacheinander viele Schreibrohre erscheinen und mit verschiedenen Farben schreiben');
          buehne(s, 420, 170, 1); put(s, `<path d="M20 130H400" stroke="#9aa7c7" stroke-width="2"/>`);
          const COL = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a', '#ffc52e'], Q = [];
          for (let i = 0; i < 14; i++) { const x = 34 + i * 26, q = put(s, schreibrohr(x + 1, 124, 64, 5, 20, COL[i % 6]) + `<path d="M${x - 4} 126h14" stroke="${COL[i % 6]}" stroke-width="3" stroke-linecap="round"/>`, { opacity: 0, style: 'transition:opacity .4s' }); Q.push(q); }
          tx(s, 20, 152, 'um 1000 v. Chr.', 'sm', 'start'); tx(s, 400, 152, 'um 100 n. Chr.', 'sm', 'end');
          sbtn(ctx, 'Zeit laufen lassen', b => { b.disabled = true; Q.forEach((q, i) => ctx.later(() => q.setAttribute('opacity', 1), REDUCED ? 0 : i * 180)); ctx.later(() => ctx.cap('Viele Hände, viele Jahrhunderte, ein Buch.'), REDUCED ? 0 : 2600); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Viele Menschen über viele Jahrhunderte.', ok: 1 }, { t: 'Ein einziger Mensch in einem Jahr', fb: 'Die Bibel ist über rund 1100 Jahre gewachsen.' }, { t: 'Niemand: Sie fiel fertig vom Himmel.', fb: 'Menschen haben die Texte erzählt, aufgeschrieben und gesammelt.' }],
          ok: 'Christen glauben: Gott spricht durch diese Menschenworte. Darum heißt die Bibel Heilige Schrift oder Wort Gottes.' })
      },
      { id: 'bb3', pts: 2,
        q: 'In welcher Sprache wurde was geschrieben oder übersetzt?',
        how: 'Wechsle die Sprache: So beginnen das Buch Genesis und das Johannesevangelium.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Schriftrolle, auf der die Worte „Im Anfang“ in verschiedenen Sprachen erscheinen');
          buehne(s, 420, 170, 1); scrollR(s, 80, 30, 260, 100);
          const t = tx(s, 210, 92, '', ''); t.setAttribute('style', 'font:700 34px serif;fill:#3a2a14');
          const sub = tx(s, 210, 156, '', 'sm');
          const L = [['בְּרֵאשִׁית', 'Hebräisch (Gen 1,1)', 'rtl'], ['Ἐν ἀρχῇ', 'Griechisch (Joh 1,1)'], ['In principio', 'Latein'], ['Im Anfang', 'Deutsch']];
          const set = i => { t.textContent = L[i][0]; t.setAttribute('direction', L[i][2] || 'ltr'); sub.textContent = L[i][1]; };
          ['Hebräisch', 'Griechisch', 'Latein', 'Deutsch'].forEach((n, i) => sbtn(ctx, n, () => set(i))); set(0);
          return s;
        },
        ui: Task.match({
          pairs: [['Altes Testament', 'Hebräisch, wenige Teile Aramäisch und Griechisch'], ['Neues Testament', 'Griechisch'], ['Übersetzung des Hieronymus', 'Latein'], ['Luther, Einheitsübersetzung', 'Deutsch']],
          ok: 'Hieronymus übersetzte die Bibel um 400 n. Chr. ins Lateinische. Heute gibt es die ganze Bibel in fast 800 Sprachen.' })
      },
      { id: 'bb4', pts: 2,
        q: 'In Goethes „Faust“ will Faust den ersten Satz des Johannesevangeliums übersetzen: „Im Anfang war das Wort!“ Er versucht es mit „Sinn“, dann „Kraft“, dann „Tat“. Was zeigt das?',
        how: 'Lass Faust weiter übersetzen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Schreibtisch bei Nacht mit Kerze, aufgeschlagenem Buch und Feder; ein Wort wird immer wieder durchgestrichen und ersetzt');
          buehne(s, 420, 190, .78); fachMarke(s, 6, 6, 'Literatur: Goethe, Faust I');
          tisch(s, 30, 150, 360, 40); bookO(s, 150, 104, 150, 40, 21); const f = candle(s, 330, 150, 46); flicker(ctx, [f]); put(s, `<path d="M240 148L282 96l4 3L246 150Z" fill="#e8dcc0"/><path d="M282 96q10 -10 12 2" fill="#f4f1ea"/>`);
          put(s, `<rect x="70" y="40" width="280" height="44" rx="6" fill="${U('parch')}"/>`); const t0 = tx(s, 150, 70, 'Im Anfang war', ''); t0.setAttribute('style', 'font:700 18px serif;fill:#3a2a14');
          const W = ['das Wort', 'der Sinn', 'die Kraft', 'die Tat']; const w = tx(s, 280, 70, W[0], ''); w.setAttribute('style', 'font:700 18px serif;fill:#8a1a24');
          const strike = put(s, `<path d="M236 64h90" stroke="#3a2a14" stroke-width="2.4"/>`, { opacity: 0 });
          let n = 0; sbtn(ctx, 'Weiter übersetzen', b => { strike.setAttribute('opacity', 1); ctx.later(() => { strike.setAttribute('opacity', 0); n = Math.min(3, n + 1); w.textContent = W[n]; if (n === 3) { b.disabled = true; ctx.cap('Im Griechischen steht „Logos“: Wort, Sinn, Vernunft, schaffende Kraft.'); } }, REDUCED ? 0 : 500); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ein einziges deutsches Wort fasst das griechische kaum.', ok: 1 }, { t: 'Faust kann einfach kein Griechisch.', fb: 'Faust ist ein großer Gelehrter. Das Problem liegt im Wort selbst.' }, { t: 'In der Bibel steht an dieser Stelle jedes Mal etwas anderes.', fb: 'Der griechische Text ist immer derselbe. Nur die Übersetzungen ringen um das richtige Wort.' }],
          ok: 'Johannes meint mit dem „Wort“ Christus selbst: Gottes Wort, durch das alles geschaffen ist. Darum ist es mehr als ein Wort aus Buchstaben.' })
      }
    ]
  },
  {
    block: 0, title: 'Eine ganze Bibliothek', sub: 'R5 1',
    steps: [
      { id: 'bc1e', pts: 1, ein: 1,
        q: 'Die katholische Bibel hat 46 Bücher im Alten und 27 im Neuen Testament. Wie viele Bücher sind es zusammen?',
        how: 'Tippe auf die Regale.',
        scene: ctx => {
          const s = board(ctx, 420, 250, 'Zwei Regale: links 46 Bücher des Alten Testaments, rechts 27 Bücher des Neuen Testaments');
          buehne(s, 420, 250, .74);
          const A = regal(s, 20, 8, 220, [16, 15, 15], 5, (j, i) => ['#7a2030', '#6a1a28', '#8a2a3a'][(i + j) % 3]), B = regal(s, 270, 8, 130, [9, 9, 9], 7, (j, i) => ['#203a7a', '#1a3068', '#2a4a8a'][(i + j) % 3]);
          const la = tx(s, 130, 190, 'Altes Testament', 'sm'), lb = tx(s, 335, 190, 'Neues Testament', 'sm');
          qbox(ctx, s, 160, 196, 100, 'zusammen', '? Bücher', '73 Bücher');
          const zeig = (X, n, l) => { X.forEach(({ b }, i) => ctx.later(() => { b.style.transition = 'transform .2s'; b.style.transform = 'translateY(-4px)'; ctx.later(() => { b.style.transform = ''; }, 200); }, REDUCED ? 0 : i * 25)); l.textContent = l.textContent.split(':')[0] + ': ' + n; };
          const ha = sv('rect', { x: 14, y: 4, width: 232, height: 176, fill: 'transparent' }), hb = sv('rect', { x: 264, y: 4, width: 142, height: 176, fill: 'transparent' }); s.append(ha, hb);
          tap(ha, () => zeig(A, 46, la), 'Altes Testament'); tap(hb, () => zeig(B, 27, lb), 'Neues Testament');
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Bücher', v: 73, tol: 0, nopm: true, diag: v => v === 19 ? 'Hier wurde abgezogen. Gesucht sind alle Bücher zusammen.' : null,
          ok: `${Z('46 + 27 = 73')}. Die Bibel ist keine einzelne Schrift, sondern eine ganze Bibliothek.` })
      },
      { id: 'bc1', pts: 2,
        q: 'Altes oder Neues Testament?',
        how: 'Tippe auf einzelne Buchrücken.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Zwei Regale mit Büchern des Alten und des Neuen Testaments');
          buehne(s, 420, 200, .9);
          const A = regal(s, 20, 20, 220, [16, 15, 15], 5, (j, i) => ['#7a2030', '#6a1a28', '#8a2a3a'][(i + j) % 3]), B = regal(s, 270, 20, 130, [9, 9, 9], 7, (j, i) => ['#203a7a', '#1a3068', '#2a4a8a'][(i + j) % 3]);
          tx(s, 130, 196, 'Altes Testament', 'sm'); tx(s, 335, 196, 'Neues Testament', 'sm');
          /* jeder Buchrücken ein Buch, Reihenfolge der Einheitsübersetzung */
          const NA = ['Genesis', 'Exodus', 'Levitikus', 'Numeri', 'Deuteronomium', 'Josua', 'Richter', 'Rut', '1. Samuel', '2. Samuel', '1. Könige', '2. Könige', '1. Chronik', '2. Chronik', 'Esra', 'Nehemia', 'Tobit', 'Judit', 'Ester', '1. Makkabäer', '2. Makkabäer', 'Ijob', 'Psalmen', 'Sprichwörter', 'Kohelet', 'Hoheslied', 'Weisheit', 'Jesus Sirach', 'Jesaja', 'Jeremia', 'Klagelieder', 'Baruch', 'Ezechiel', 'Daniel', 'Hosea', 'Joel', 'Amos', 'Obadja', 'Jona', 'Micha', 'Nahum', 'Habakuk', 'Zefanja', 'Haggai', 'Sacharja', 'Maleachi'],
            NB = ['Matthäusevangelium', 'Markusevangelium', 'Lukasevangelium', 'Johannesevangelium', 'Apostelgeschichte', 'Römerbrief', '1. Korintherbrief', '2. Korintherbrief', 'Galaterbrief', 'Epheserbrief', 'Philipperbrief', 'Kolosserbrief', '1. Thessalonicherbrief', '2. Thessalonicherbrief', '1. Timotheusbrief', '2. Timotheusbrief', 'Titusbrief', 'Philemonbrief', 'Hebräerbrief', 'Jakobusbrief', '1. Petrusbrief', '2. Petrusbrief', '1. Johannesbrief', '2. Johannesbrief', '3. Johannesbrief', 'Judasbrief', 'Offenbarung des Johannes'];
          const GEFRAGT = ['Genesis', 'Psalmen', 'Jesaja', 'Markusevangelium', 'Apostelgeschichte', 'Römerbrief'];
          [[A, NA], [B, NB]].forEach(([X, N]) => X.forEach(({ b }, i) => tap(b, () => ctx.cap(GEFRAGT.includes(N[i]) ? 'Dieses Buch kommt in der Aufgabe vor.' : N[i]), 'Buch')));
          return s;
        },
        ui: Task.classify({ cats: ['Altes Testament', 'Neues Testament'],
          items: [{ t: 'Genesis', a: 0 }, { t: 'Psalmen', a: 0 }, { t: 'Jesaja', a: 0 }, { t: 'Markusevangelium', a: 1 }, { t: 'Apostelgeschichte', a: 1 }, { t: 'Römerbrief', a: 1 }],
          ok: 'Das Alte Testament erzählt vom Weg Gottes mit Israel, das Neue Testament von Jesus und den ersten Christen.' })
      },
      { id: 'bc2', pts: 2,
        q: 'Das Alte Testament hat drei große Gruppen. Was steht darin?',
        how: 'Tippe auf die Abteilungen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Regal des Alten Testaments in drei Abteilungen');
          buehne(s, 420, 180, .9);
          const G = [[21, '#7a2030'], [7, '#a8723c'], [18, '#4a2a6a']]; let x = 20; const H = [];
          G.forEach(([n, c], g) => { const w = n * 7.8; const B = regal(s, x, 30, w, [n], g + 3, () => c); const h = sv('rect', { x: x - 4, y: 24, width: w + 8, height: 62, fill: 'transparent' }); s.append(h); const l = tx(s, x + w / 2, 104, '', 'y sm'); H.push([h, B, n, l]); x += w + 16; });
          tx(s, 210, 160, 'Wie viele Bücher hat jede Abteilung?', 'dim sm');
          H.forEach(([h, B, n, l], g) => tap(h, () => { l.textContent = n + ' Bücher'; B.forEach(({ b }, i) => ctx.later(() => { b.style.transition = 'transform .2s'; b.style.transform = 'translateY(-4px)'; ctx.later(() => { b.style.transform = ''; }, 200); }, REDUCED ? 0 : i * 30)); }, 'Abteilung ' + (g + 1)));
          return s;
        },
        ui: Task.match({
          pairs: [['Geschichtsbücher', 'Israels Weg mit Gott, zuerst die fünf Bücher Mose'], ['Weisheitsbücher', 'Gebete, Lieder und Lebensweisheit, zum Beispiel die Psalmen'], ['Prophetenbücher', 'Botschaften von Propheten wie Jesaja und Jeremia']],
          ok: '21 + 7 + 18 = 46 Bücher. Die fünf Bücher Mose heißen bei den Juden Tora, die Weisung Gottes.' })
      },
      { id: 'bc3', pts: 2,
        q: 'Und das Neue Testament: Was steht in welchen Büchern?',
        how: 'Tippe auf die Abteilungen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Regal des Neuen Testaments in vier Abteilungen');
          buehne(s, 420, 180, .9);
          const G = [[4, '#c9961f'], [1, '#2f6a3f'], [21, '#203a7a'], [1, '#6a1a28']]; let x = 30; const H = [];
          G.forEach(([n, c], g) => { const w = Math.max(16, n * 11); const B = regal(s, x, 30, w, [n], g + 9, () => c); const h = sv('rect', { x: x - 4, y: 24, width: w + 8, height: 62, fill: 'transparent' }); s.append(h); const l = tx(s, x + w / 2, 104, '', 'y sm'); H.push([h, B, n, l]); x += w + 22; });
          tx(s, 210, 160, 'Tippe auf die Abteilungen.', 'dim sm');
          H.forEach(([h, B, n, l], g) => tap(h, () => { l.textContent = n === 1 ? '1 Buch' : n + ' Bücher'; B.forEach(({ b }, i) => ctx.later(() => { b.style.transition = 'transform .2s'; b.style.transform = 'translateY(-4px)'; ctx.later(() => { b.style.transform = ''; }, 200); }, REDUCED ? 0 : i * 30)); }, 'Abteilung ' + (g + 1)));
          return s;
        },
        ui: Task.match({
          pairs: [['Evangelien', 'Leben, Tod und Auferstehung Jesu'], ['Apostelgeschichte', 'die ersten Christen und ihre Gemeinden'], ['Briefe', 'Paulus und andere schreiben an Gemeinden.'], ['Offenbarung', 'Bilder der Hoffnung auf Gottes neue Welt']],
          ok: '4 Evangelien, 1 Apostelgeschichte, 21 Briefe und 1 Offenbarung: zusammen 27 Bücher.' })
      }
    ]
  },
  {
    block: 0, title: 'Bibelstellen finden', sub: 'R5 1',
    steps: [
      { id: 'bd1e', pts: 1, ein: 1,
        q: 'Eine Bibelstelle wird so angegeben: Lk 10,25. Was bedeutet das?',
        how: 'Tippe auf die drei Teile der Angabe.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Die Angabe Lk 10,25 in drei Farben, daneben eine aufgeschlagene Bibelseite');
          buehne(s, 420, 180, 1);
          const parts = [['Lk', 34, '#ff8a4c'], ['10', 92, '#5aa2ff'], [',25', 136, '#a58bff']].map(([w, x, c]) => { const t = tx(s, x, 104, w, ''); t.setAttribute('style', `font:700 46px var(--f-display);fill:${c}`); t.setAttribute('text-anchor', 'start'); return t; });
          const Y = bibelSeite(s, 230, 16, 170, 150, 'LUKAS', '10', 22, 6);
          const hl = sv('rect', { x: 236, y: 0, width: 158, height: 14, rx: 3, fill: '#ffc52e', opacity: 0 }); s.append(hl);
          const lab = tx(s, 110, 150, '', 'y');
          tap(parts[0], () => { lab.textContent = 'das Buch: Lukasevangelium'; }, 'Lk'); tap(parts[1], () => { lab.textContent = 'die große Zahl: Kapitel 10'; }, '10');
          tap(parts[2], () => { lab.textContent = 'nach dem Komma: Vers 25'; hl.setAttribute('y', Y[25] - 5); hl.setAttribute('opacity', .35); }, 'Vers');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Lukasevangelium, Kapitel 10, Vers 25', ok: 1 }, { t: 'Lukasevangelium, Seite 10, Zeile 25', fb: 'Seitenzahlen sind in jeder Bibelausgabe anders. Kapitel und Verse sind überall gleich.' }, { t: 'Kapitel 25, Vers 10', fb: 'Zuerst steht das Kapitel, nach dem Komma der Vers.' }],
          ok: 'Kapitel und Verse sind in jeder Bibel gleich, egal wie dick das Buch ist. So findet jeder dieselbe Stelle.' })
      },
      { id: 'bd1', pts: 2,
        q: 'Zerlege die Angabe Joh 3,16.',
        how: 'Schiebe den Leuchtstreifen über die Verse.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Bibelseite des Johannesevangeliums, Kapitel 3; ein Leuchtstreifen wandert über die Verse');
          buehne(s, 420, 180, 1);
          const Y = bibelSeite(s, 120, 10, 180, 160, 'JOHANNES', '3', 13, 6);
          const hl = sv('rect', { x: 126, y: 0, width: 168, height: 14, rx: 3, fill: '#ffc52e', opacity: 0.35 }); s.append(hl);
          const v = tx(s, 360, 96, '', 'y big');
          const set = n => { hl.setAttribute('y', Y[n] - 5); v.textContent = 'Vers ' + n; };
          slider(ctx, { label: 'Vers', min: 13, max: 18, step: 1, value: 13, fmt: n => 'Vers ' + n, on: set }); set(13);
          return s;
        },
        ui: SL({ sym: false,
          html: 'Buch: [[0]] · Kapitel: [[1]] · Vers: [[2]]',
          chips: [C('jo', 'Johannes'), C('js', 'Josua'), C('3', '3'), C('16', '16'), C('31', '31')], want: ['jo', '3', '16'],
          ok: 'Joh 3,16 gehört zu den bekanntesten Versen: Gott hat die Welt so sehr geliebt, dass er seinen Sohn hingab (nach Joh 3,16).' })
      },
      { id: 'bd2', pts: 2,
        q: 'Was bedeutet der Strich in Lk 10,25–37?',
        how: 'Markiere die Stelle.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Bibelseite des Lukasevangeliums; ein Leuchtstreifen markiert mehrere Verse hintereinander');
          buehne(s, 420, 190, 1);
          const Y = bibelSeite(s, 110, 8, 200, 176, 'LUKAS', '10', 25, 13);
          const hl = sv('rect', { x: 116, y: Y[25] - 5, width: 188, height: 0, rx: 3, fill: '#ffc52e', opacity: 0.32 }); s.append(hl);
          const lab = tx(s, 362, 100, '', 'y');
          sbtn(ctx, 'Stelle markieren', b => { b.disabled = true; play(ctx, 2, k => { const v = Math.round(25 + 12 * k); hl.setAttribute('height', (Y[v] - Y[25] + 12).toFixed(1)); lab.textContent = `bis Vers ${v}`; }, () => ctx.cap('Von Vers 25 bis Vers 37 – eine ganze Erzählung.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'von Vers 25 bis Vers 37', ok: 1 }, { t: 'Vers 25 und Vers 37, ohne die Verse dazwischen', fb: 'Dafür schreibt man einen Punkt: Lk 10,25.37.' }, { t: 'von Kapitel 25 bis Kapitel 37', fb: 'Das Kapitel steht vor dem Komma, hier also 10.' }],
          ok: 'Ein Punkt verbindet einzelne Verse, ein Strich meint alles dazwischen. Diese Stelle ist das Gleichnis vom barmherzigen Samariter.' })
      },
      { id: 'bd3', pts: 2,
        q: 'Im Anhang jeder Bibel stehen die Abkürzungen. Wofür stehen sie?',
        how: 'Tippe auf die Zeilen im Anhang.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Seite aus dem Anhang einer Bibel mit einer Liste von Abkürzungen');
          buehne(s, 420, 190, 1);
          put(s, `<rect x="104" y="8" width="212" height="176" fill="#000" opacity=".35"/><rect x="100" y="4" width="212" height="176" fill="${U('parch')}"/>`); const h = tx(s, 206, 22, 'ABKÜRZUNGEN', 'sm'); h.setAttribute('style', 'fill:#5a3a1a;font-weight:700;letter-spacing:.14em');
          const R = [['Ex', 'Exodus (2. Buch Mose)'], ['Jes', 'Jesaja'], ['Mk', 'Markusevangelium'], ['Röm', 'Brief an die Römer'], ['1 Kor', '1. Brief an die Korinther'], ['Jak', 'Jakobusbrief']];
          R.forEach(([a, l], i) => { const y = 42 + i * 22, g = sv('g', {}); g.innerHTML = `<rect x="108" y="${y - 12}" width="196" height="18" rx="3" fill="transparent"/>`; const ta = tx(g, 120, y, a, '', 'start'); ta.setAttribute('style', 'fill:#8a1a24;font-weight:700'); const tl = tx(g, 170, y, '…', 'sm', 'start'); tl.setAttribute('style', 'fill:#3a2a14'); s.append(g); tap(g, () => { tl.textContent = l; }, a); });
          return s;
        },
        ui: Task.match({
          pairs: [['Gen', 'Genesis (1. Buch Mose)'], ['Ps', 'Psalmen'], ['Mt', 'Matthäusevangelium'], ['Apg', 'Apostelgeschichte'], ['Offb', 'Offenbarung des Johannes']],
          ok: 'Die Abkürzungen sind in den katholischen Bibelausgaben einheitlich. Im Anhang findet man außerdem Karten und Zeittafeln.' })
      }
    ]
  },
  {
    block: 0, title: 'Gott schließt einen Bund', sub: 'R5 1',
    steps: [
      { id: 'be1e', pts: 1, ein: 1,
        q: 'Gott sagt zu Abram: Zieh fort aus deinem Land in ein Land, das ich dir zeigen werde (nach Gen 12,1–9). Was verspricht Gott ihm?',
        how: 'Lass die Karawane ziehen.',
        scene: ctx => {
          return SZ.abraham(ctx, {});
        },
        ui: Task.mc({ opts: [{ t: 'ein Land, viele Nachkommen und Segen', ok: 1 }, { t: 'viel Gold und einen prächtigen Palast', fb: 'Gott verspricht keinen Reichtum, sondern eine Zukunft.' }, { t: 'ein mächtiges Königreich in Ägypten', fb: 'Das versprochene Land ist Kanaan, nicht Ägypten.' }],
          ok: 'Abram vertraut und bricht auf. Später heißt er Abraham, „Vater vieler Völker“.' })
      },
      { id: 'be1', pts: 2,
        q: 'Gott schließt mit Abraham einen Bund. Was ist ein Bund?',
        how: 'Schiebe den Regler: Zwei Seile verbinden sich.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein goldenes und ein braunes Seil verknoten sich zu einem festen Knoten');
          buehne(s, 420, 170, 1);
          const A = sv('path', { fill: 'none', stroke: U('gold'), 'stroke-width': 9, 'stroke-linecap': 'round' }), B = sv('path', { fill: 'none', stroke: U('wood'), 'stroke-width': 9, 'stroke-linecap': 'round' }); s.append(A, B);
          tx(s, 40, 154, 'Gott', 'y sm'); tx(s, 380, 154, 'Mensch', 'sm');
          const knot = put(s, `<circle cx="210" cy="80" r="26" fill="${U('glow')}"/><path d="M196 70c10 -14 28 -4 22 10s-26 14 -24 0" stroke="${U('gold')}" stroke-width="9" fill="none"/><path d="M224 90c-10 14 -28 4 -22 -10s26 -14 24 0" stroke="${U('wood')}" stroke-width="9" fill="none"/>`, { opacity: 0, style: 'transition:opacity .5s' });
          const set = v => { const k = v / 10, xa = lerp(150, 200, k), xb = lerp(270, 220, k); A.setAttribute('d', `M20 80C60 40 100 120 ${xa} 80`); B.setAttribute('d', `M400 80C360 120 320 40 ${xb} 80`); knot.setAttribute('opacity', v === 10 ? 1 : 0); ctx.cap(v === 10 ? 'Fest verbunden: Darauf ist Verlass.' : ''); };
          slider(ctx, { label: 'Verbinden', min: 0, max: 10, step: 1, value: 0, fmt: v => v * 10 + ' %', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'eine feste Beziehung mit einem Versprechen', ok: 1 }, { t: 'ein Vertrag, den man jederzeit kündigen kann', fb: 'Gott bleibt treu, auch wenn Menschen untreu werden.' }, { t: 'ein Geschenk, das man einmal bekommt und dann vergisst', fb: 'Ein Bund gilt auf Dauer und prägt das ganze Leben.' }],
          ok: 'Die Bibel erzählt immer wieder: Gott hält seinen Bund, auch wenn die Menschen ihn brechen.' })
      },
      { id: 'be2', pts: 2,
        q: 'Beim letzten Abendmahl nimmt Jesus den Becher und spricht vom neuen Bund (nach Lk 22,20). Wo erinnern Christen bis heute daran?',
        how: 'Zünde die Kerzen an.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Tisch mit Brot und einem Kelch zwischen zwei Kerzen');
          buehne(s, 420, 180, .78);
          const glow = put(s, `<circle cx="210" cy="110" r="110" fill="${U('glow')}"/>`, { opacity: .15, style: 'transition:opacity .8s' });
          put(s, `<rect x="40" y="134" width="340" height="10" rx="2" fill="${U('woodv')}"/><path d="M34 134h352v18h-352Z" fill="${U('cloth')}"/>`);
          kelch(s, 236, 134, .9); put(s, `<ellipse cx="170" cy="126" rx="26" ry="10" fill="#c88a4a"/><ellipse cx="170" cy="122" rx="24" ry="8" fill="#e0a85a"/><path d="M152 120q18 -6 36 0" stroke="#8a5a2a" stroke-width="1.4" fill="none"/>`);
          const F = [candle(s, 100, 134, 46), candle(s, 320, 134, 46)]; F.forEach(f => { f.style.opacity = 0; }); flicker(ctx, F);
          sbtn(ctx, 'Kerzen anzünden', b => { b.disabled = true; F.forEach((f, i) => ctx.later(() => { f.style.opacity = 1; }, REDUCED ? 0 : i * 400)); glow.setAttribute('opacity', 1); ctx.cap('Brot und Wein: das Zeichen des neuen Bundes.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'in jeder Eucharistiefeier, der heiligen Messe', ok: 1 }, { t: 'nur einmal im Jahr an Weihnachten', fb: 'An das Abendmahl erinnert die Kirche in jeder Messe, nicht nur an Festtagen.' }, { t: 'gar nicht, das war nur ein Abschiedsessen', fb: 'Jesus selbst sagt: Tut dies zu meinem Gedächtnis.' }],
          ok: 'Der alte Bund mit Abraham und Israel gilt weiter. In Jesus erneuert Gott ihn für alle Menschen.' })
      }
    ]
  },
  {
    block: 0, title: 'Psalmen: beten mit der Bibel', sub: 'R5 1',
    steps: [
      { id: 'bf1e', pts: 1, ein: 1,
        q: '„Der Herr ist mein Hirte, mir wird nichts mangeln“ (Ps 23,1). Mit welchem Bild beschreibt der Beter Gott?',
        how: 'Führe die Herde durch die Landschaft.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine Landschaft mit grüner Wiese, einem Bach, einer dunklen Schlucht und einem gedeckten Tisch vor einem Haus');
          s.append(sv('rect', { width: 420, height: 200, fill: U('day') }));
          put(s, `<path d="M0 124Q90 104 180 126V200H0Z" fill="#4a8a54"/><path d="M0 150Q90 136 180 150V200H0Z" fill="#3f7a4a"/><path d="M206 200L232 110L252 124L250 200Z" fill="#0c0640"/><path d="M200 200L212 96L240 112L232 200Z" fill="${U('stone')}"/><path d="M300 200L298 104L268 90L250 200Z" fill="${U('stonev')}"/><path d="M232 200L240 120L262 100L268 200Z" fill="#060a18"/><path d="M296 126Q356 104 420 118V200H296Z" fill="#5a9a5a"/>`);
          wellen(ctx, s, 150, 156, 56, 44); haus(s, 360, 140, 44, 40, true); tisch(s, 300, 140, 50, 22); put(s, `<circle cx="314" cy="136" r="5" fill="${U('gold')}"/><ellipse cx="334" cy="137" rx="9" ry="4" fill="#d9a85a"/>`);
          const lantern = put(s, `<circle r="18" fill="${U('glow')}"/><circle r="3" fill="#fff4c8"/>`, { opacity: 0 });
          const flock = sv('g', {}); s.append(flock); sheep(flock, 0, 0, .5); sheep(flock, 18, 8, .45, true); sheep(flock, -14, 10, .45);
          const P = [[40, 140], [120, 150], [190, 160], [250, 170], [320, 160]], T = ['grüne Weide', 'frisches Wasser', 'frisches Wasser', 'finstere Schlucht', 'ein gedeckter Tisch'];
          const set = v => { const k = v / 4, i = Math.min(3, Math.floor(k * 4)), f = k * 4 - i, a = P[i], b = P[i + 1] || P[i]; const x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f); flock.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); lantern.setAttribute('opacity', v === 3 ? 1 : 0); lantern.setAttribute('transform', `translate(${x + 20} ${y - 30})`); ctx.cap(T[v]); };
          slider(ctx, { label: 'Weg', min: 0, max: 4, step: 1, value: 0, fmt: v => T[v], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Gott ist wie ein guter Hirte.', ok: 1 }, { t: 'Gott ist wie ein strenger Richter.', fb: 'Lies den Vers noch einmal: Es geht um einen, der sorgt.' }, { t: 'Gott ist wie ein ferner König.', fb: 'Lies den Vers noch einmal: Es geht um einen, der nahe ist.' }],
          ok: 'Ein Hirte kennt jedes Tier, führt es zu Futter und Wasser und lässt es in der Gefahr nicht allein.' })
      },
      { id: 'bf1', pts: 2,
        q: 'Der Psalm 23 malt Bilder. Was bedeuten sie?',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Vier Bilder: Wiese mit Bach, finsteres Tal mit Laterne, Hirtenstab und gedeckter Tisch mit überfließendem Becher');
          s.append(sv('rect', { width: 420, height: 180, fill: U('wall') })); const K = kacheln(s, 4, 10, 140);
          put(s, `<rect x="${K[0].x + 1}" y="11" width="${K[0].w - 2}" height="138" rx="9" fill="${U('day')}"/><path d="M${K[0].x + 1} 100Q${K[0].cx} 80 ${K[0].x + K[0].w - 1} 96V149H${K[0].x + 1}Z" fill="#4a8a54"/>`); wellen(ctx, s, K[0].x + 1, 124, K[0].w - 2, 24);
          put(s, `<rect x="${K[1].x + 1}" y="11" width="${K[1].w - 2}" height="138" rx="9" fill="#060a18"/><path d="M${K[1].x + 1} 11L${K[1].cx - 6} 149H${K[1].x + 1}ZM${K[1].x + K[1].w - 1} 11L${K[1].cx + 6} 149H${K[1].x + K[1].w - 1}Z" fill="#1a2240"/>`);
          const lt = put(s, `<circle cx="${K[1].cx}" cy="96" r="30" fill="${U('glow')}"/><rect x="${K[1].cx - 6}" y="88" width="12" height="16" rx="2" fill="#ffd27a" stroke="${U('silver')}"/><path d="M${K[1].cx - 4} 88a4 4 0 0 1 8 0" stroke="${U('silver')}" fill="none"/>`, { opacity: .3, style: 'transition:opacity .5s' });
          put(s, `<path d="M${K[2].cx} 140V48q0 -18 -14 -16q-10 2 -8 12" fill="none" stroke="${U('woodl')}" stroke-width="5" stroke-linecap="round"/><path d="M${K[2].cx + 14} 140V60" stroke="${U('wood')}" stroke-width="5" stroke-linecap="round"/>`);
          tisch(s, K[3].x + 8, 100, K[3].w - 16, 40); kelch(s, K[3].cx, 100, .55);
          const drops = put(s, [0, 1].map(i => `<path d="M${K[3].cx + 10 + i * 3} 72q2 10 0 26" stroke="#8a1a2a" stroke-width="2" fill="none"/>`).join(''), { opacity: 0 });
          const CAP = ['Grüne Aue und frisches Wasser', 'Ein finsteres Tal', 'Stecken und Stab des Hirten', 'Ein gedeckter Tisch, der Becher fließt über.'];
          K.forEach((k, i) => { const h = sv('rect', { x: k.x, y: k.y, width: k.w, height: k.h, rx: 10, fill: 'transparent' }); s.append(h); tap(h, () => { markiere(K, i); ctx.cap(CAP[i]); if (i === 1) lt.setAttribute('opacity', 1); if (i === 3) drops.setAttribute('opacity', 1); }, CAP[i]); });
          return s;
        },
        ui: Task.match({
          pairs: [['grüne Aue, frisches Wasser', 'Gott schenkt, was ich zum Leben brauche.'], ['finsteres Tal', 'Auch in Angst und Not ist Gott bei mir.'], ['Stecken und Stab', 'Gott schützt mich und gibt mir Halt.'], ['gedeckter Tisch', 'Gott beschenkt mich mehr als genug.']],
          ok: 'Psalmen sind Gebete in Bildern. Jeder kann sein eigenes Leben darin wiederfinden.' })
      },
      { id: 'bf2', pts: 2,
        q: 'Psalm 3 ist ein Hilferuf in großer Not, Psalm 113 ein Loblied. Warum beten Menschen die Psalmen seit fast 3000 Jahren?',
        how: 'Schiebe den Regler von Psalm 3 zu Psalm 113.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Landschaft, deren Himmel vom Sturm in einen Sonnenaufgang übergeht');
          const sk = sv('rect', { width: 420, height: 180, fill: '#1a2030' }); s.append(sk);
          const sun = put(s, `<circle cx="300" cy="130" r="50" fill="${U('glow')}"/><circle cx="300" cy="130" r="20" fill="${U('sun')}"/>`, { opacity: 0 });
          const cl = put(s, `<ellipse cx="120" cy="50" rx="90" ry="30" fill="#2a3040"/><ellipse cx="280" cy="40" rx="110" ry="34" fill="#232838"/><path d="M180 70l-12 26h12l-8 24 22 -32h-12l10 -18Z" fill="#ffe9a0"/>`);
          const rain = put(s, Array.from({ length: 30 }, (_, i) => `<path d="M${10 + i * 14} ${70 + (i % 4) * 10}l-4 14" stroke="#9cc0ff" stroke-width="1.4" opacity=".7"/>`).join(''));
          put(s, `<path d="M0 140Q140 120 260 136T420 130V180H0Z" fill="${U('hilln')}"/>`);
          const lab = tx(s, 210, 172, '', 'y');
          const set = v => { const k = v / 10; sk.setAttribute('fill', `rgb(${Math.round(lerp(26, 120, k))},${Math.round(lerp(32, 150, k))},${Math.round(lerp(48, 210, k))})`); sun.setAttribute('opacity', k); cl.setAttribute('opacity', 1 - k); rain.setAttribute('opacity', 1 - k); lab.textContent = k < .5 ? 'Psalm 3: Hilf mir, Gott!' : 'Psalm 113: Lobt den Herrn!'; };
          slider(ctx, { label: 'Psalm', min: 0, max: 10, step: 1, value: 0, fmt: v => v < 5 ? 'Psalm 3' : 'Psalm 113', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil sie von Erfahrungen erzählen, die alle kennen.', ok: 1 }, { t: 'Weil man sie in der Schule auswendig lernen muss.', fb: 'Menschen beten die Psalmen freiwillig, in allen Lebenslagen.' }, { t: 'Weil sie nur fröhliche Lieder enthalten.', fb: 'Psalm 3 zeigt: Auch Angst und Klage dürfen vor Gott.' }],
          ok: 'In den Psalmen darf alles vor Gott: der Hilferuf genauso wie der Jubel.' })
      }
    ]
  },
  {
    block: 0, title: 'Die Bibel im Leben', sub: 'R5 1',
    steps: [
      { id: 'bg1e', pts: 1, ein: 1,
        q: 'Die Goldene Regel (nach Mt 7,12): Wie du willst, dass andere dich behandeln, so behandle auch sie. Welche Tat passt dazu?',
        how: 'Tippe auf den Spiegel.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein goldener Spiegel: Was man auf der einen Seite gibt, erscheint auf der anderen');
          buehne(s, 420, 170, .86);
          put(s, `<rect x="198" y="16" width="24" height="134" rx="4" fill="${U('gold')}"/><rect x="204" y="22" width="12" height="122" fill="#cfe3ff" opacity=".5"/>`);
          const g1 = put(s, `<rect x="110" y="70" width="44" height="40" rx="3" fill="${U('red')}"/><path d="M132 70v40M110 88h44" stroke="${U('gold')}" stroke-width="4"/><path d="M132 70c-10 -12 -22 -4 -10 0M132 70c10 -12 22 -4 10 0" stroke="${U('gold')}" stroke-width="3" fill="none"/>`);
          const g2 = put(s, `<rect x="266" y="70" width="44" height="40" rx="3" fill="${U('red')}"/><path d="M288 70v40M266 88h44" stroke="${U('gold')}" stroke-width="4"/><path d="M288 70c-10 -12 -22 -4 -10 0M288 70c10 -12 22 -4 10 0" stroke="${U('gold')}" stroke-width="3" fill="none"/>`, { opacity: 0, style: 'transition:opacity .6s' });
          tx(s, 132, 140, 'ich', 'sm'); tx(s, 288, 140, 'die anderen', 'sm');
          sbtn(ctx, 'Spiegeln', () => { g2.setAttribute('opacity', 1); ctx.cap('Was ich mir wünsche, schenke ich auch den anderen.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich helfe einem Mitschüler, der gestürzt ist.', ok: 1 }, { t: 'Ich warte, bis mir zuerst jemand hilft.', fb: 'Die Goldene Regel sagt: Fang selbst damit an.' }, { t: 'Ich bin nur zu meinen Freunden freundlich.', fb: 'Die Regel gilt gegenüber allen, nicht nur gegenüber Freunden.' }],
          ok: 'Die Goldene Regel kennen viele Religionen. Jesus sagt sie positiv: Tu selbst das Gute, das du dir wünschst.' })
      },
      { id: 'bg1', pts: 2,
        q: 'Passt das zur Goldenen Regel?',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine goldene Waage mit einem Herz und einem Stein');
          buehne(s, 420, 150, .88); put(s, `<path d="M206 40h8v86h-8Z" fill="${U('gold')}"/><path d="M184 132h52l-6 -8h-40Z" fill="${U('gold')}"/>`);
          const beam = put(s, `<rect x="120" y="36" width="180" height="6" rx="3" fill="${U('goldv')}"/>`);
          const L = put(s, `<path d="M0 0L-22 36M0 0L22 36" stroke="${U('gold')}" stroke-width="1.2"/><path d="M-28 36h56a28 10 0 0 1-56 0Z" fill="${U('goldv')}"/><path d="M0 34c-6 -10 -18 -4 -10 4l10 8 10 -8c8 -8 -4 -14 -10 -4Z" fill="${U('redglass')}"/>`), R = put(s, `<path d="M0 0L-22 36M0 0L22 36" stroke="${U('gold')}" stroke-width="1.2"/><path d="M-28 36h56a28 10 0 0 1-56 0Z" fill="${U('goldv')}"/><ellipse cx="0" cy="32" rx="12" ry="8" fill="${U('stone')}"/>`);
          const set = a => { const r = a * Math.PI / 180; beam.setAttribute('transform', `rotate(${a} 210 39)`); L.setAttribute('transform', `translate(${210 - 90 * Math.cos(r)} ${39 - 90 * Math.sin(r)})`); R.setAttribute('transform', `translate(${210 + 90 * Math.cos(r)} ${39 + 90 * Math.sin(r)})`); };
          set(0); if (!REDUCED) { let t = 0; ctx.add({ tick(dt) { t += dt; set(6 * Math.sin(t * 1.2)); } }); }
          return s;
        },
        ui: Task.classify({ cats: ['passt', 'passt nicht'],
          items: [{ t: 'Ich lasse ein neues Kind in der Pause mitspielen.', a: 0 }, { t: 'Ich lache über einen Fehler beim Vorlesen.', a: 1 }, { t: 'Ich leihe meinem Banknachbarn einen Stift.', a: 0 }, { t: 'Ich erzähle ein Geheimnis weiter.', a: 1 }],
          ok: 'Eine einfache Probe für jeden Tag: Würde ich mir das auch wünschen?' })
      },
      { id: 'bg2', pts: 2,
        q: 'Das Gleichnis vom barmherzigen Samariter (nach Lk 10,25–37): Bringe es in die richtige Reihenfolge.',
        how: 'Spiele die Geschichte ab.',
        scene: ctx => {
          return SZ.samariter(ctx, {});
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]<br>5. [[4]]',
          chips: [C('u', 'Ein Mann wird überfallen.'), C('p', 'Ein Priester geht vorbei.'), C('l', 'Ein Levit geht vorbei.'), C('s', 'Ein Samariter hilft.'), C('h', 'Herberge: Er sorgt weiter für ihn.')], want: ['u', 'p', 'l', 's', 'h'],
          ok: 'Ausgerechnet der Fremde, den viele mieden, hilft. Jesus erzählt das einem Gesetzeslehrer, der fragt: Wer ist mein Nächster?' })
      },
      { id: 'bg3', pts: 2,
        q: 'Am Ende fragt Jesus: Wer hat sich als Nächster erwiesen? Wer ist also mein Nächster?',
        how: 'Tippe auf die Lichter.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Viele verschiedene Lichter; eines leuchtet auf und breitet seinen Schein auf die anderen aus');
          s.append(sv('rect', { width: 420, height: 170, fill: U('night') })); sky(ctx, s, 30, 0, 0, 420, 170, 71);
          const r = RND(13), C = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a'], P = [];
          for (let i = 0; i < 12; i++) { const x = 40 + (i % 6) * 68 + r() * 10, y = 50 + Math.floor(i / 6) * 60 + r() * 10, g = put(s, `<circle cx="${x}" cy="${y}" r="20" fill="${U('glow')}" opacity="0"/><circle cx="${x}" cy="${y}" r="7" fill="${C[i % 5]}" opacity=".45"/>`); P.push(g); tap(g, () => { P.forEach((q, j) => ctx.later(() => { q.firstChild.setAttribute('opacity', 1); q.lastChild.setAttribute('opacity', 1); }, REDUCED ? 0 : Math.abs(j - i) * 90)); ctx.cap('Wer Hilfe braucht, ist mein Nächster, ob bekannt oder fremd.'); }, 'Licht'); }
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'jeder, der gerade meine Hilfe braucht', ok: 1 }, { t: 'nur meine Familie', fb: 'Im Gleichnis hilft einer, der mit dem Verletzten nicht verwandt ist.' }, { t: 'nur wer zu meiner Religion gehört', fb: 'Der Samariter gehörte zu einer anderen Gruppe und half trotzdem.' }],
          ok: 'Jesus dreht die Frage um: Nicht „Wer ist mein Nächster?“, sondern „Wem werde ich zum Nächsten?“ Geh und handle genauso.' })
      }
    ]
  }
];