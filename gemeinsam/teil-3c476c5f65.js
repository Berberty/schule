'use strict';/*teil*/

/* ================= Ethik 6 · Lernbereich 1: Judentum und Christentum ================= */
function HERO1(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Zwei Bäume wachsen aus einer gemeinsamen Wurzel; darüber ein Sternenhimmel');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 60, 10, 10, 580, 150, 13);
  s.append(sv('rect', { x: 0, y: 220, width: 600, height: 80, fill: '#2a1e18' }), sv('path', { d: 'M0 220H600', stroke: '#4fa45f', 'stroke-width': 4 }));
  const wurzel = sv('g', {}); [[-1, .9], [-0.5, 1], [0, 1.1], [0.5, 1], [1, .9]].forEach(([d, k]) => wurzel.append(sv('path', { d: `M300 222Q${300 + d * 60} ${240 + 10 * k} ${300 + d * 200} ${262 + 20 * k}`, stroke: '#c8955a', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }))); s.append(wurzel);
  s.append(sv('path', { d: 'M300 222C300 200 290 180 240 150M300 222C300 200 310 180 360 150', stroke: '#8a5a2c', 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' }));
  const K = [[230, 120, '#4f8f3f'], [370, 120, '#5a9f4f']].map(([x, y, c]) => { const g = sv('g', {}); [[0, 0, 46], [-30, 16, 32], [30, 16, 32], [0, -26, 30]].forEach(([a, b, r]) => g.append(sv('circle', { cx: x + a, cy: y + b, r, fill: c, opacity: 0.95 }))); s.append(g); return g; });
  const licht = sv('circle', { cx: 300, cy: 236, r: 40, fill: glowDef(s, '#ffe9a0', gid('w')) }); s.insertBefore(licht, wurzel);
  host.append(el('div', { class: 'sc-cap', text: 'Zwei Religionen, eine gemeinsame Wurzel.' }));
  if (REDUCED) return;
  ctx.add({ t: 0, tick(dt) { this.t += dt; K.forEach((g, i) => g.setAttribute('transform', `rotate(${(1.5 * Math.sin(this.t * 0.8 + i)).toFixed(2)} ${i ? 370 : 230} 200)`)); licht.setAttribute('r', (36 + 8 * Math.sin(this.t * 1.5)).toFixed(1)); } });
}

ALLCOURSE.push(
  {
    block: 0, title: 'Heilige Schriften', sub: 'E6 1',
    steps: [
      { id: 'm1a1e', pts: 1, ein: 1,
        q: 'Was haben die Heilige Schrift der Juden und die Bibel der Christen gemeinsam?',
        how: 'Schiebe die beiden Bücher übereinander.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Zwei Bücherstapel: die Heilige Schrift der Juden und die christliche Bibel mit Altem und Neuem Testament');
          const bibel = sv('g', {}); bibel.append(sv('rect', { x: 210, y: 70, width: 120, height: 60, rx: 4, fill: '#5a3a8a', stroke: '#a58bff', 'stroke-width': 2 }), sv('rect', { x: 330, y: 70, width: 60, height: 60, rx: 4, fill: '#2a4a8a', stroke: '#5aa2ff', 'stroke-width': 2 })); tx(bibel, 270, 104, 'Altes Testament', 'sm'); tx(bibel, 360, 104, 'Neues T.', 'sm'); s.append(bibel);
          tx(s, 300, 150, 'Bibel der Christen', 'dim sm');
          const tanach = sv('g', {}); tanach.append(sv('rect', { x: 0, y: 0, width: 120, height: 60, rx: 4, fill: '#8a6a2a', stroke: '#ffc52e', 'stroke-width': 2, opacity: 0.85 })); tx(tanach, 60, 28, 'Tanach', 'sm'); tx(tanach, 60, 44, 'Schrift der Juden', 'sm'); s.append(tanach);
          const passt = tx(s, 270, 50, '', 'y sm');
          const set = v => { const x = lerp(30, 210, v / 10), y = lerp(20, 70, v / 10); tanach.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); passt.textContent = v === 10 ? 'Deckt sich fast ganz!' : ''; };
          slider(ctx, { label: 'Verschieben', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 10 ? 'übereinander' : '…', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Die Schrift der Juden ist im Wesentlichen das Alte Testament.', ok: 1 }, { t: 'Nichts, es sind ganz verschiedene Bücher.', fb: 'Schieb die Bücher übereinander: Ein großer Teil ist derselbe.' }, { t: 'Beide enthalten die Evangelien, also die Berichte über Jesus.', fb: 'Die Evangelien stehen nur im Neuen Testament der Christen.' }],
          ok: 'Darum sagt man: Das Christentum ist aus dem Judentum herausgewachsen.' })
      },
      { id: 'm1a1', pts: 2,
        q: 'Wie heißen die Teile der Heiligen Schriften? Ordne zu.',
        how: 'Rolle die Tora auf.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Torarolle auf zwei Holzstäben wird aufgerollt; darin stehen Spalten aus Schriftzeilen');
          const cid = gid('c'), cp = sv('clipPath', { id: cid }), cr = sv('rect', { x: 110, y: 30, width: 0, height: 120 }); cp.append(cr); const d = sv('defs', {}); d.append(cp); s.append(d);
          const inn = sv('g', { 'clip-path': `url(#${cid})` }); inn.append(sv('rect', { x: 110, y: 34, width: 200, height: 112, fill: '#efe2c0' }));
          for (let c = 0; c < 4; c++) for (let z = 0; z < 8; z++) inn.append(sv('path', { d: `M${290 - c * 48} ${48 + z * 12}h${-30 - (z * 7 + c * 5) % 10}`, stroke: '#3a2a1a', 'stroke-width': 2, 'stroke-linecap': 'round' }));
          s.append(inn);
          const stab = x => { const g = sv('g', {}); g.append(sv('rect', { x: -8, y: 26, width: 16, height: 128, rx: 8, fill: '#efe2c0', stroke: '#b89a5a' }), sv('path', { d: 'M0 10V26M0 154V170', stroke: '#8a5a2c', 'stroke-width': 6, 'stroke-linecap': 'round' }), sv('circle', { cy: 10, r: 6, fill: '#c8a060' }), sv('circle', { cy: 170, r: 6, fill: '#c8a060' })); g.setAttribute('transform', `translate(${x} 0)`); s.append(g); return g; };
          const L = stab(110), R = stab(118);
          sbtn(ctx, 'Aufrollen', b => { b.disabled = true; play(ctx, 1.4, k => { cr.setAttribute('width', (200 * k).toFixed(1)); R.setAttribute('transform', `translate(${(118 + 192 * k).toFixed(1)} 0)`); }, () => ctx.cap('Die Tora wird von Hand geschrieben und von rechts nach links gelesen.')); });
          return s;
        },
        ui: Task.match({
          pairs: [['Tora', 'die fünf Bücher Mose, auf eine Rolle geschrieben'], ['Tanach', 'die ganze Heilige Schrift der Juden'], ['Altes Testament', 'der erste Teil der christlichen Bibel'], ['Neues Testament', 'Evangelien und Briefe über Jesus Christus']],
          ok: 'Die Tora ist das Herzstück: Aus ihr wird im Gottesdienst der Synagoge vorgelesen.' })
      },
      { id: 'm1a2', pts: 2,
        q: 'Juden und Christen sehen ihre Heiligen Schriften als Offenbarung Gottes. Was heißt das?',
        how: 'Lass das Licht auf die Schrift fallen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein aufgeschlagenes Buch, auf das von oben Licht fällt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#0c0640' }));
          const strahl = sv('path', { d: 'M180 0L240 0L300 140L120 140Z', fill: '#fff4c8', opacity: 0 }); s.append(strahl);
          buchAuf(s, 210, 110, 90, 50, '#efe2c0');
          for (let i = 0; i < 4; i++) { s.append(sv('path', { d: `M${136} ${124 + i * 9}h56M${228} ${124 + i * 9}h56`, stroke: '#6b5434', 'stroke-width': 1.8 })); }
          const set = v => { strahl.setAttribute('opacity', (v / 10 * 0.35).toFixed(2)); ctx.cap(v === 10 ? 'Gott zeigt sich, so glauben Juden und Christen, durch das, was Menschen aufgeschrieben haben.' : ''); };
          slider(ctx, { label: 'Licht', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'dunkel' : v === 10 ? 'hell' : '…', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie glauben, dass Gott sich darin den Menschen mitteilt.', ok: 1 }, { t: 'Sie glauben, dass die Bücher fertig vom Himmel gefallen sind.', fb: 'Die Texte wurden über viele Jahrhunderte von Menschen aufgeschrieben.' }, { t: 'Man darf sie nicht lesen, nur anschauen.', fb: 'Im Gegenteil: Sie werden jede Woche im Gottesdienst gelesen.' }],
          ok: 'Offenbarung heißt: Gott macht sich bekannt. Für Ethik zählt, was daraus für das Zusammenleben folgt.' })
      }
    ]
  },
  {
    block: 0, title: 'Schöpfung und Sabbat', sub: 'E6 1',
    steps: [
      { id: 'm1b1e', pts: 1, ein: 1,
        q: 'Die erste Schöpfungserzählung (nach Gen 1) erzählt von sieben Tagen. Was entsteht an welchem Tag?',
        how: 'Sprich das erste Wort.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Zuerst ist alles dunkel; nach und nach entsteht eine Welt mit Himmel, Land, Sonne, Tieren');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#03050c' }), hell = sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#8cc4ff', opacity: 0, style: 'transition:opacity 1s' }); s.append(sk, hell);
          const W = [sv('g', { opacity: 0 }), sv('g', { opacity: 0 }), sv('g', { opacity: 0 }), sv('g', { opacity: 0 }), sv('g', { opacity: 0 })];
          W[0].append(sv('rect', { x: 0, y: 120, width: 420, height: 70, fill: '#2f66c4' }));
          W[1].append(sv('path', { d: 'M0 140Q120 100 240 130T420 120V190H190C170 160 110 150 0 150Z', fill: '#4f8f3f' })); [60, 140, 300, 360].forEach(x => W[1].append(sv('path', { d: `M${x} 130v-20m-8 8l8 -12 8 12`, stroke: '#2f6a3f', 'stroke-width': 4, fill: 'none' })));
          W[2].append(sv('circle', { cx: 340, cy: 40, r: 18, fill: '#ffd75e' }), sv('path', { d: 'M72 28A15 15 0 1 0 72 56A17 17 0 0 1 72 28Z', fill: '#fff4c8' }), ...[[28, 26], [36, 62], [96, 24], [104, 56], [136, 32]].map(([x, y]) => sv('path', { d: starPath(x, y, 6, 2), fill: '#fff4c8' })));
          W[3].append(sv('path', { d: 'M150 60q8 -8 16 0q8 -8 16 0', stroke: '#eef2fb', 'stroke-width': 2, fill: 'none' }), sv('path', { d: 'M40 172c10 -6 20 -6 30 0c-10 6 -20 6 -30 0Zm30 0l8 -5v10Z', fill: '#ff8a4c' }));
          W[4].append(sv('ellipse', { cx: 250, cy: 128, rx: 16, ry: 9, fill: '#c8955a' }), sv('circle', { cx: 264, cy: 120, r: 6, fill: '#c8955a' })); figurSeiteErw(W[4], 186, 150, '#ff6f9f', 1.25, 'steht', { hair: 'zopf' }); figurErw(W[4], 222, 152, '#5aa2ff', 1.25, { bau: 'mann' });
          W.forEach(w => s.append(w));
          sbtn(ctx, '„Es werde Licht!“', b => { b.disabled = true; hell.setAttribute('opacity', 0.8); ctx.cap('Am ersten Tag wird es hell. Wie geht es weiter?'); });
          ctx.reveal = () => { hell.setAttribute('opacity', 0.8); W.forEach((w, i) => ctx.later(() => w.setAttribute('opacity', 1), REDUCED ? 0 : i * 350)); ctx.cap('Am siebten Tag ruht Gott.'); };
          return s;
        },
        done: REV,
        ui: SL({ sym: false,
          html: 'Tag 1: [[0]]<br>Tag 2: [[1]]<br>Tag 3: [[2]]<br>Tag 4: [[3]]<br>Tag 5: [[4]]<br>Tag 6: [[5]]<br>Tag 7: Gott ruht.',
          chips: [C('l', 'Licht'), C('h', 'Himmel über dem Wasser'), C('p', 'Land und Pflanzen'), C('s', 'Sonne, Mond und Sterne'), C('f', 'Fische und Vögel'), C('m', 'Landtiere und Menschen')], want: ['l', 'h', 'p', 's', 'f', 'm'],
          ok: 'Die Erzählung ist wie ein Lied gebaut: Sechs Tage enden mit „Es wurde Abend und es wurde Morgen“. Und immer wieder heißt es: Gott sah, dass es gut war.' })
      },
      { id: 'm1b1', pts: 2,
        q: 'Die Naturwissenschaft erklärt die Entstehung der Welt mit Urknall und Evolution. Widerspricht das der Schöpfungserzählung?',
        how: 'Fahre durch das Weltjahr.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Zeitstrahl, auf dem das ganze Alter des Weltalls auf ein Jahr verkürzt ist; die Menschen erscheinen erst in den letzten Minuten');
          s.append(sv('path', { d: 'M20 110H400', stroke: '#5058b0', 'stroke-width': 4 }));
          const M = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
          M.forEach((m, i) => { s.append(sv('path', { d: `M${20 + i * 31.7} 104v12`, stroke: '#5058b0', 'stroke-width': 2 })); tx(s, 36 + i * 31.7, 132, m, 'dim sm'); });
          const E = [[0, 'Urknall', '#ffc52e'], [3.5, 'Milchstraße', '#a58bff'], [8.1, 'Sonne und Erde', '#ff8a4c'], [8.7, 'erstes Leben', '#5fd17a'], [11.8, 'Dinosaurier', '#5aa2ff'], [12, 'Menschen', '#ff6f9f']];
          const G = E.map(([m, n, c], i) => { const x = 20 + m * 31.7, g = sv('g', { opacity: 0.15 }); g.append(sv('circle', { cx: x, cy: 110, r: 7, fill: c })); tx(g, i > 3 ? 416 : x, i % 2 ? 160 : 86, n, 'sm', i > 3 ? 'end' : 'middle'); s.append(g); return [g, m]; });
          const zeiger = sv('path', { d: 'M0 96v28', stroke: '#eef2fb', 'stroke-width': 3 }); s.append(zeiger);
          const set = v => { const m = v / 2; zeiger.setAttribute('transform', `translate(${(20 + m * 31.7).toFixed(1)} 0)`); G.forEach(([g, mm]) => g.setAttribute('opacity', mm <= m + 0.01 ? 1 : 0.15)); ctx.cap(v === 24 ? 'Die Menschen: erst am 31. Dezember, kurz vor Mitternacht.' : v === 0 ? 'Rund 14 Milliarden Jahre, gestaucht auf ein Jahr.' : ''); };
          slider(ctx, { label: 'Weltjahr', min: 0, max: 24, step: 1, value: 0, fmt: v => v === 24 ? '31. Dezember' : M[Math.min(11, Math.floor(v / 2))], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nicht unbedingt: Die eine fragt nach dem Wie, die andere nach dem Warum.', ok: 1 }, { t: 'Ja, eines von beiden muss falsch sein, denn es gibt nur eine Wahrheit.', fb: 'Viele Gläubige sehen keinen Widerspruch: Die beiden beantworten verschiedene Fragen.' }, { t: 'Nein, denn die Bibel ist auch ein Lehrbuch der Physik.', fb: 'Die Erzählung ist rund 2500 Jahre alt und will etwas anderes sagen als ein Lehrbuch.' }],
          ok: 'Naturwissenschaft beschreibt Abläufe. Die Schöpfungserzählung deutet: Die Welt ist gut und dem Menschen anvertraut.' })
      },
      { id: 'm1b2', pts: 2,
        q: 'Nach Gen 1,27 schuf Gott den Menschen als sein Abbild. Was folgt daraus für das Zusammenleben?',
        how: 'Tippe auf die Figuren.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Viele verschieden große und verschieden farbige Spielfiguren; jede leuchtet gleich hell auf');
          s.append(sv('rect', { x: 0, y: 160, width: 420, height: 20, fill: '#1b2a52' }));
          const P = [[46, 1.2, 0, 0], [101, 0.8, 1, 1], [152, 1.4, 2, 0], [202, 0.7, 3, 2], [251, 1.1, 4, 0], [306, 0.9, 5, 1], [356, 1.3, 1, 0]].map(([x, k, c, a]) => { const glow = sv('circle', { cx: x, cy: 160 - 24 * k, r: 0, fill: glowDef(s, '#fff4c8', gid('g')) }); s.append(glow); const f = a ? figurSeite(s, x, 160, FARB[c], k, 'steht', { links: a === 2, erw: k > 1 }) : figur(s, x, 160, FARB[c], k, { erw: k > 1 }); return [f, glow, k]; });
          let n = 0; P.forEach(([f, glow, k], i) => tapZone(s, [46, 101, 152, 202, 251, 306, 356][i] - 24, 150 - 47 * k, 48, 47 * k + 14, () => { play(ctx, 0.5, k => glow.setAttribute('r', (30 * k).toFixed(1))); n++; ctx.cap(n >= 7 ? 'Groß oder klein, jung oder alt: Das Licht ist bei allen gleich.' : 'Dieselbe Würde.'); }, 'Figur'));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Jeder Mensch hat eine besondere Würde, ganz gleich, wer er ist.', ok: 1 }, { t: 'Nur fromme Menschen haben Würde.', fb: 'Die Erzählung spricht vom Menschen überhaupt, nicht nur von den Frommen.' }, { t: 'Menschen dürfen mit der Schöpfung machen, was sie wollen.', fb: 'Im Gegenteil: Der Mensch soll die Erde bebauen und bewahren (nach Gen 2,15).' }],
          ok: 'Ähnlich sagt es Artikel 1 des Grundgesetzes: Die Würde des Menschen ist unantastbar.' })
      },
      { id: 'm1b3', pts: 2,
        q: 'Das Gebot sagt: Halte den Sabbat heilig (nach Ex 20,8–11). Woran erinnert der Sabbat?',
        how: 'Geh durch die Woche.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Woche aus sieben Tagen; sechs Tage dreht sich ein Zahnrad, am siebten steht es still und Kerzen brennen');
          const N = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
          const T = N.map((n, i) => { const r = sv('rect', { x: 18 + i * 56, y: 14, width: 48, height: 36, rx: 6, fill: '#1b1070', stroke: '#5058b0' }); s.append(r); tx(s, 42 + i * 56, 38, n, 'sm'); return r; });
          const rad = sv('g', { transform: 'translate(140 120)' }); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; rad.append(sv('rect', { x: -5, y: -42, width: 10, height: 12, fill: '#8f9cc0', transform: `rotate(${(a * 180 / Math.PI).toFixed(0)})` })); } rad.append(sv('circle', { r: 32, fill: '#8f9cc0' }), sv('circle', { r: 10, fill: '#0c0640' })); s.append(rad);
          const ker = sv('g', { opacity: 0, style: 'transition:opacity .6s' }); [290, 330].forEach(x => { ker.append(sv('rect', { x: x - 6, y: 110, width: 12, height: 50, fill: '#eef2fb' }), sv('path', { d: `M${x} 92c5 6 7 10 7 13a7 7 0 0 1-14 0c0-3 2-7 7-13Z`, fill: '#ffc52e' })); }); ker.append(sv('circle', { cx: 310, cy: 104, r: 50, fill: glowDef(s, '#ffe9a0', gid('k')) })); s.append(ker);
          let tag = 1, w = 0; ctx.add({ tick(dt) { if (tag !== 6 && !REDUCED) w += dt * 90; rad.setAttribute('transform', `translate(140 120) rotate(${w.toFixed(0)})`); } });
          const set = v => { tag = v; T.forEach((r, i) => r.setAttribute('fill', i === v ? (v === 6 ? '#8a6a2a' : '#2a4a8a') : '#1b1070')); ker.setAttribute('opacity', v === 6 ? 1 : 0); ctx.cap(v === 6 ? 'Sabbat: Die Arbeit ruht, von Freitagabend bis Samstagabend.' : ''); };
          slider(ctx, { label: 'Tag', min: 0, max: 6, step: 1, value: 1, fmt: v => ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag (Sabbat)'][v], on: set }); set(1);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'An Gottes Ruhe am siebten Tag.', ok: 1 }, { t: 'An einen Tag zum Einkaufen.', fb: 'Am Sabbat wird gerade nicht gearbeitet und nicht eingekauft.' }, { t: 'An den Geburtstag Abrahams.', fb: 'Der Sabbat erinnert an den siebten Schöpfungstag.' }],
          ok: 'Christen feiern stattdessen den Sonntag, den Tag der Auferstehung. Beide schützen einen Tag, der nicht der Arbeit gehört.' })
      }
    ]
  },
  {
    block: 0, title: 'Abraham und die Gebote', sub: 'E6 1',
    steps: [
      { id: 'm1c1e', pts: 1, ein: 1,
        q: 'Abram bricht in ein fremdes Land auf. Was verspricht Gott ihm (nach Gen 12 und 15)?',
        how: 'Zieh mit Abram los und schau dann zum Himmel.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Weg von Haran nach Kanaan durch die Steppe; am Ende erscheinen unzählige Sterne');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#5a4a30', style: 'transition:fill 1s' }); s.append(sk);
          const weg = sv('path', { d: 'M380 50C320 60 300 110 240 120S120 140 60 150', fill: 'none', stroke: '#e8c66a', 'stroke-width': 3, 'stroke-dasharray': '6 6' }); s.append(weg);
          tx(s, 380, 40, 'Haran', 'y sm'); tx(s, 60, 172, 'Kanaan', 'y sm');
          const zelt = sv('path', { d: 'M-14 0L0 -20L14 0Z', fill: '#c8955a', stroke: '#6b4422' }); s.append(zelt);
          const sterne = sv('g', { opacity: 0, style: 'transition:opacity 1.2s' }); const r = RND(17); for (let i = 0; i < 90; i++) sterne.append(sv('circle', { cx: (r() * 420).toFixed(1), cy: (r() * 110).toFixed(1), r: (0.6 + r() * 1.4).toFixed(1), fill: '#fff4c8' })); s.append(sterne);
          const L = weg.getTotalLength();
          const set = v => { const p = weg.getPointAtLength(L * v / 10); zelt.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`); sk.setAttribute('fill', v === 10 ? '#0c0640' : '#5a4a30'); sterne.setAttribute('opacity', v === 10 ? 1 : 0); ctx.cap(v === 10 ? '„Schau zum Himmel und zähle die Sterne, wenn du kannst.“ (nach Gen 15,5)' : ''); };
          slider(ctx, { label: 'Weg', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'Haran' : v === 10 ? 'Kanaan, nachts' : 'unterwegs', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ein Land und so viele Nachkommen wie Sterne.', ok: 1 }, { t: 'Viel Gold und einen Palast für seine Familie.', fb: 'Abram lebt in Zelten. Das Versprechen zielt in die Zukunft.' }, { t: 'Dass er nie mehr umziehen muss.', fb: 'Im Gegenteil: Er bricht auf in ein unbekanntes Land.' }],
          ok: 'Abraham gilt Juden, Christen und Muslimen als Stammvater des Glaubens.' })
      },
      { id: 'm1c1', pts: 2,
        q: 'Die Zehn Gebote (nach Ex 20,2–17) stehen auf zwei Tafeln. Betrifft das Gebot das Verhältnis zu Gott oder zu den Mitmenschen?',
        how: 'Tippe auf die Tafeln.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Zwei steinerne Tafeln mit abgerundeter Oberkante');
          const tafel = (x, n) => { const g = sv('g', {}), p = sv('path', { d: `M${x} 160V60a50 50 0 0 1 100 0V160Z`, fill: '#8f9cc0', stroke: '#5b6788', 'stroke-width': 3, style: 'transition:fill .4s' }); g.append(p); for (let i = 0; i < 5; i++) g.append(sv('path', { d: `M${x + 18} ${74 + i * 16}h64`, stroke: '#5b6788', 'stroke-width': 2.4 })); tx(g, x + 50, 173, n, 'b sm'); s.append(g); return [g, p]; };
          const [A, pa] = tafel(90, 'Gott'), [B, pb] = tafel(230, 'Mitmenschen');
          tap(A, () => { pa.setAttribute('fill', '#c8b4ff'); pb.setAttribute('fill', '#8f9cc0'); ctx.cap('Die ersten Gebote betreffen Gott: keine anderen Götter, Gottes Namen achten, den Sabbat heiligen.'); }, 'Tafel Gott');
          tap(B, () => { pb.setAttribute('fill', '#9fd8b0'); pa.setAttribute('fill', '#8f9cc0'); ctx.cap('Die übrigen betreffen das Zusammenleben: Eltern ehren, nicht töten, nicht stehlen, nicht lügen …'); }, 'Tafel Mitmenschen');
          return s;
        },
        ui: Task.classify({ cats: ['Gott', 'Mitmenschen'],
          items: [{ t: 'Du sollst keine anderen Götter neben mir haben.', a: 0 }, { t: 'Missbrauche den Namen Gottes nicht.', a: 0 }, { t: 'Halte den Sabbat heilig.', a: 0 }, { t: 'Ehre deinen Vater und deine Mutter.', a: 1 }, { t: 'Du sollst nicht stehlen.', a: 1 }, { t: 'Sage nichts Falsches über deinen Nächsten.', a: 1 }],
          ok: 'Viele dieser Gebote stehen heute ähnlich in unseren Gesetzen, etwa der Schutz des Lebens und des Eigentums.' })
      },
      { id: 'm1c2', pts: 2,
        q: 'Gott schließt mit Abram einen Bund (nach Gen 15). Was bedeutet das Wort „Bund“?',
        how: 'Knüpfe den Bund.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Zwei Seile werden zu einem festen Knoten verbunden');
          /* Kreuzknoten: Blau liegt oben, nur in den beiden Kreuzungen der Mitte (Ausschnitt) liegt Gelb darüber */
          const df = sv('defs', {}), mitte = [12, 15].map(r => { const id = gid('k'), cp = sv('clipPath', { id }); cp.append(sv('circle', { cx: 210, cy: 62, r }), sv('circle', { cx: 210, cy: 108, r })); df.append(cp); return id; }); s.append(df);
          const T = [], seil = (d, farbe, oben) => [['#0d1630', 13], [farbe, 8]].forEach(([c, w], i) => { const p = sv('path', { d, pathLength: 100, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round' }); if (oben) p.setAttribute('clip-path', `url(#${mitte[i]})`); s.append(p); T.push(p); });
          const gelb = 'M20 74H180C210 74 210 50 240 50C285 50 285 120 240 120C210 120 210 96 180 96H112';
          seil(gelb, '#ffc52e'); seil('M400 74H240C210 74 210 50 180 50C135 50 135 120 180 120C210 120 210 96 240 96H308', '#5aa2ff'); seil(gelb, '#ffc52e', 1);
          const set = k => T.forEach(p => p.setAttribute('stroke-dasharray', `${(24 + 76 * k).toFixed(1)} 200`));
          set(0);
          sbtn(ctx, 'Bund schließen', b => { b.disabled = true; play(ctx, 1.4, set, () => ctx.cap('Ein Knoten, der hält: Beide Seiten sind verbunden.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Eine feste Verbindung mit Zusagen auf beiden Seiten.', ok: 1 }, { t: 'Ein schriftlicher Vertrag über den Kauf eines Landes.', fb: 'Es geht um mehr als ein Geschäft: um Treue auf beiden Seiten.' }, { t: 'Ein Bündel Getreide als Opfergabe.', fb: 'Das Wort hat hier eine andere Bedeutung.' }],
          ok: 'Der Bund ist ein Grundgedanke des Judentums. Christen sprechen vom „Neuen Bund“ und knüpfen daran an.' })
      }
    ]
  },
  {
    block: 0, title: 'Jesus und die Nächstenliebe', sub: 'E6 1',
    steps: [
      { id: 'm1d1e', pts: 1, ein: 1,
        q: 'Ein Schriftgelehrter fragt Jesus nach dem wichtigsten Gebot. Was antwortet er (nach Mk 12,29–31)?',
        how: 'Füge die beiden Balken zusammen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein senkrechter Balken (zu Gott) und ein waagrechter Balken (zu den Menschen) fügen sich zusammen');
          const V = sv('rect', { x: -10, y: -70, width: 20, height: 140, rx: 4, fill: '#ffc52e' }), H = sv('rect', { x: -80, y: -10, width: 160, height: 20, rx: 4, fill: '#5aa2ff' });
          const gv = sv('g', {}), gh = sv('g', {}); gv.append(V); gh.append(H); s.append(gh, gv);
          const l1 = tx(s, 210, 20, '', 'y sm'), l2 = tx(s, 210, 186, '', 'b sm');
          const set = k => { gv.setAttribute('transform', `translate(${lerp(80, 210, ease(k)).toFixed(1)} 95)`); gh.setAttribute('transform', `translate(${lerp(320, 210, ease(k)).toFixed(1)} ${lerp(120, 75, ease(k)).toFixed(1)})`); };
          set(0);
          sbtn(ctx, 'Zusammenfügen', b => { b.disabled = true; play(ctx, 1.2, set, () => { l1.textContent = 'Gott lieben'; l2.textContent = 'den Nächsten lieben wie sich selbst'; ctx.cap('Zwei Richtungen, ein Gebot.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Gott lieben und den Nächsten lieben wie sich selbst.', ok: 1 }, { t: 'Jeden Tag drei Stunden beten und viel fasten.', fb: 'Jesus nennt zwei Gebote, die das ganze Leben betreffen.' }, { t: 'Vor allem die eigene Familie und die Freunde lieben.', fb: 'Der „Nächste“ ist mehr als die eigene Familie, wie das nächste Gleichnis zeigt.' }],
          ok: 'Beide Sätze stammen aus der Tora (nach Dtn 6,5 und Lev 19,18). Jesus verbindet sie zu einem Doppelgebot.' })
      },
      { id: 'm1d1', pts: 2,
        q: 'Jesus erzählt vom barmherzigen Samariter (nach Lk 10,30–37). Wer wurde dem Überfallenen zum Nächsten?',
        how: 'Lass die Zeit laufen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Weg zwischen Hügeln; ein Verletzter liegt am Rand; drei Figuren kommen nacheinander vorbei');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#c8a87a' }), sv('path', { d: 'M0 60Q100 20 200 50T420 40V0H0Z', fill: '#16346b' }), sv('path', { d: 'M0 130H420', stroke: '#a8885a', 'stroke-width': 30 }));
          tx(s, 30, 30, 'Jerusalem', 'b sm', 'start'); tx(s, 390, 30, 'Jericho', 'b sm', 'end');
          figStart(s); const n0 = FIGN, verl = figurSeite(s, 196, 150, '#9aa6c4', 1.4, 'liegt', { bau: 'mann', antik: { rock: '#b8ac94', guertel: '#7a6a54', borte: '#b8ac94' } }); FIGN = n0; const auf = figurSeite(s, 0, 0, '#9aa6c4', 1.4, 'geht', { bau: 'mann', antik: { rock: '#b8ac94', guertel: '#7a6a54', borte: '#b8ac94' }, pose: { sp: [6, 8, 14], neck: 10, head: 10, ankleF: 4, ankleB: -3 } }); auf.style.display = 'none';
          const herberge = sv('g', { opacity: 0.3 }); herberge.append(sv('rect', { x: 350, y: 80, width: 50, height: 36, fill: '#8a5a2c' }), sv('path', { d: 'M344 80L375 60L406 80Z', fill: '#6a3a1a' })); s.append(herberge);
          const P = figurSeite(s, 0, 0, '#eef2fb', 1.4, 'geht', { antik: { rock: '#eef2fb', umhang: '#3a4a8a', bart: '#5a5a5a', erw: 1 } }), L = figurSeite(s, 0, 0, '#a58bff', 1.4, 'geht', { antik: { rock: '#d8d0e8', guertel: '#8a6ac8', bart: '#2a1a10' } }), S = figurSeite(s, 0, 0, '#ffc52e', 1.4, 'geht', { antik: { rock: '#c8803a', umhang: '#6a4a24', bart: '#3a2414' } });
          const set = v => { const x = (a, b, k) => lerp(a, b, clamp(k, 0, 1));
            P.setAttribute('transform', `translate(${x(-20, 440, v / 3.5).toFixed(0)} ${v <= 3.5 && v > 1 ? 114 : 136}) scale(1.4)`); L.setAttribute('transform', `translate(${x(-20, 440, (v - 3.5) / 3).toFixed(0)} ${v > 4.5 && v <= 6.5 ? 114 : 136}) scale(1.4)`);
            const ks = clamp((v - 6.5) / 2, 0, 1); S.setAttribute('transform', `translate(${(v < 9 ? lerp(-20, 185, ks) : lerp(185, 330, (v - 9) / 1)).toFixed(0)} 136) scale(1.4)`);
            verl.style.display = v >= 9 ? 'none' : ''; auf.style.display = v >= 9 ? '' : 'none'; if (v >= 9) auf.setAttribute('transform', `translate(${(lerp(185, 330, (v - 9) / 1) - 22).toFixed(0)} 139) scale(1.4)`);
            herberge.setAttribute('opacity', v >= 10 ? 1 : 0.3);
            ctx.cap(v >= 1 && v <= 3 ? 'Ein Priester sieht ihn und geht auf der anderen Seite vorbei.' : v >= 4 && v <= 6 ? 'Ein Levit, ein Tempeldiener, geht ebenso vorbei.' : v >= 7 && v <= 9 ? 'Ein Samariter hat Mitleid, verbindet die Wunden …' : v === 10 ? '… und bringt ihn in eine Herberge.' : ''); };
          slider(ctx, { label: 'Zeit', min: 0, max: 10, step: 1, value: 0, fmt: v => v + ' von 10', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Der Samariter, den viele verachteten.', ok: 1 }, { t: 'Der Priester, weil er fromm war.', fb: 'Er ging vorbei. Fromm sein allein hilft dem Verletzten nicht.' }, { t: 'Keiner von ihnen, alle gingen vorbei.', fb: 'Einer hat geholfen. Lass die Zeit ganz laufen.' }],
          ok: 'Jesus dreht die Frage um: Nicht „Wer ist mein Nächster?“, sondern „Wem werde ich zum Nächsten?“' })
      },
      { id: 'm1d2', pts: 2,
        q: 'Was steht in der Bergpredigt (nach Mt 5–7), was nicht?',
        how: 'Steig auf den Berg.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Hügel am See; von oben breiten sich Kreise aus wie Worte, die weit tragen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#16346b' }), sv('path', { d: 'M0 150Q210 30 420 150V170H0Z', fill: '#4f8f3f' }), sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#2f66c4' }));
          const K = [0, 1, 2].map(() => { const c = sv('circle', { cx: 210, cy: 72, r: 0, fill: 'none', stroke: '#fff4c8', 'stroke-width': 2 }); s.append(c); return c; });
          [[84, 113, 0, '#8a6a4a'], [128, 101, 0, '#5a7ab8'], [296, 101, 1, '#a8503a'], [338, 112, 1, '#7a8a5a']].forEach(([x, y, l, c]) => figurSeite(s, x, y, c, 1.1, 'sitzt', { links: l, hair: l ? 'zopf' : '', antik: { rock: c } }));
          const f = figur(s, 210, 92, '#eef2fb', 1.3, { hair: 'lang', hairC: '#4a2e1c', antik: { rock: '#eef2fb', lang: 1, umhang: '#8a3a3a', bart: '#4a2e1c', hair: 'lang', hairC: '#4a2e1c', erw: 1 } });
          let t = 0; ctx.add({ tick(dt) { t += dt; K.forEach((c, i) => { const k = REDUCED ? 0.5 : (t * 0.3 + i / 3) % 1; c.setAttribute('r', (10 + 180 * k).toFixed(1)); c.setAttribute('opacity', (0.8 * (1 - k)).toFixed(2)); }); } });
          tapZone(s, 184, 24, 52, 72, () => ctx.cap('„Selig, die Frieden stiften“ (nach Mt 5,9)'), 'Figur auf dem Berg');
          return s;
        },
        ui: Task.classify({ cats: ['steht darin', 'steht nicht darin'],
          items: [{ t: 'Selig, die Frieden stiften.', a: 0 }, { t: 'Liebt eure Feinde.', a: 0 }, { t: 'Behandelt andere so, wie ihr behandelt werden wollt.', a: 0 }, { t: 'Wer zuerst zuschlägt, hat gewonnen.', a: 1 }, { t: 'Sammelt so viel Gold, wie ihr könnt.', a: 1 }, { t: 'Richtet nicht über andere.', a: 0 }],
          ok: 'Die Goldene Regel aus Ethik 5 steht auch hier (nach Mt 7,12).' })
      },
      { id: 'm1d3', pts: 2,
        q: 'Nibelungensage: Kriemhild rächt den Mord an Siegfried, bis am Ende fast alle tot sind. Was setzt Jesus dagegen (nach Mt 5,38–44)?',
        how: 'Stoße die Kette an, dann unterbrich sie.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Reihe von Dominosteinen; einer stößt den nächsten um, bis einer fehlt');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 30, fill: '#3a2a20' }));
          const D = []; for (let i = 0; i < 12; i++) { const g = sv('g', {}); g.append(sv('rect', { x: -6, y: -60, width: 12, height: 60, rx: 2, fill: i % 2 ? '#d94a4a' : '#a03a4a', stroke: '#0d1630' })); s.append(g); D.push(g); }
          let luecke = false;
          const stell = () => D.forEach((g, i) => { g.setAttribute('transform', `translate(${40 + i * 30} 140)`); g.setAttribute('opacity', luecke && i === 5 ? 0 : 1); });
          stell();
          let lauf = 0; const fall = () => { const my = ++lauf; stell(); const bis = luecke ? 4 : 11; play(ctx, 2.4, k => D.forEach((g, i) => { if (i > bis || my !== lauf) return; const q = clamp(k * 12 - i, 0, 1); g.setAttribute('transform', `translate(${40 + i * 30} 140) rotate(${(75 * q).toFixed(0)} 6 0)`); }), () => my === lauf && ctx.cap(luecke ? 'Die Kette ist unterbrochen. Der Rest bleibt stehen.' : 'Rache weckt neue Rache, bis alles am Boden liegt.')); };
          sbtn(ctx, 'Anstoßen', () => fall());
          sbtn(ctx, 'Kette unterbrechen', b => { luecke = true; lauf++; stell(); b.disabled = true; ctx.cap('Ein Stein ist weg. Stoß noch einmal an.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Böses nicht mit Bösem vergelten und sogar die Feinde lieben.', ok: 1 }, { t: '„Auge um Auge, Zahn um Zahn“ als Rache ohne Grenzen.', fb: 'Diesen alten Satz zitiert Jesus gerade, um darüber hinauszugehen.' }, { t: 'Die Rache einfach einem anderen überlassen.', fb: 'Dann dreht sich die Kette trotzdem weiter.' }],
          ok: 'Schon das alte „Auge um Auge“ wollte die Rache begrenzen. Jesus geht weiter: Er will die Kette ganz unterbrechen.' })
      },
      { id: 'm1d4', pts: 2,
        q: 'Jesus sagt sinngemäß: Du siehst den Splitter im Auge deines Bruders, aber den Balken im eigenen bemerkst du nicht (nach Mt 7,3). Was meint er?',
        how: 'Mach dein eigenes Fenster frei.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Zwei Fenster: am Nachbarfenster ein winziger Fleck, vor dem eigenen Fenster ein dicker Holzbalken');
          const fenster = (x, n) => { s.append(sv('rect', { x, y: 30, width: 140, height: 110, fill: '#9fc4ff', stroke: '#c8a060', 'stroke-width': 4 }), sv('path', { d: `M${x + 70} 30v110M${x} 85h140`, stroke: '#c8a060', 'stroke-width': 3 })); tx(s, x + 70, 164, n, 'dim sm'); };
          fenster(40, 'mein Fenster'); fenster(240, 'Fenster des Nachbarn');
          s.append(sv('circle', { cx: 330, cy: 60, r: 3, fill: '#5a4a3a' }));
          const lupe = sv('g', {}); lupe.append(sv('circle', { cx: 330, cy: 60, r: 16, fill: 'none', stroke: '#ffc52e', 'stroke-width': 3 }), sv('path', { d: 'M342 72l14 14', stroke: '#ffc52e', 'stroke-width': 4 })); s.append(lupe);
          const balken = sv('rect', { x: 20, y: 70, width: 180, height: 30, rx: 4, fill: '#8a5a2c', stroke: '#6b4422', 'stroke-width': 2, style: 'transition:transform .8s' }); s.append(balken);
          sbtn(ctx, 'Eigenen Balken entfernen', b => { b.disabled = true; balken.style.transform = 'translate(-260px,40px) rotate(-20deg)'; ctx.cap('Jetzt sieht man klar, auch auf den anderen.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Man soll zuerst die eigenen Fehler sehen.', ok: 1 }, { t: 'Man soll den Nachbarn nicht beobachten.', fb: 'Es geht um das Urteilen, nicht ums Hinschauen.' }, { t: 'Kleine Fehler sind schlimmer als große.', fb: 'Gerade umgekehrt: Wer den großen eigenen Fehler übersieht, sollte über kleine fremde schweigen.' }],
          ok: 'Ein Bild mit Humor: Wer andere kritisiert, sollte bei sich selbst anfangen.' })
      },
      { id: 'm1d5', pts: 2,
        q: 'Was ist für Christen die Mitte ihres Glaubens (nach 1 Kor 15,3–5)?',
        how: 'Lass den Morgen kommen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Felsengrab mit einem runden Stein davor; im Morgenlicht ist der Stein weggerollt und das Grab leer');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#0c0640' }), hell = sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#a4ccf8', opacity: 0 }); s.append(sk, hell);
          const horizont = gid('h'), cp = sv('clipPath', { id: horizont }), df = sv('defs', {}); cp.append(sv('rect', { x: 0, y: 0, width: 420, height: 180 })); df.append(cp); s.append(df);
          const sonne = sv('circle', { cx: 388, cy: 195, r: 20, fill: '#ffd75e', 'clip-path': `url(#${horizont})` }); s.append(sonne);
          s.append(sv('path', { d: 'M60 170C60 80 120 50 210 50S360 80 360 170Z', fill: '#6a6a7a', stroke: '#4a4a5a', 'stroke-width': 2 }), sv('rect', { x: 0, y: 170, width: 420, height: 20, fill: '#4a4a3a' }));
          s.append(sv('path', { d: 'M180 170V120a30 30 0 0 1 60 0V170Z', fill: '#1a1a24' }));
          const licht = sv('path', { d: 'M184 170V122a26 26 0 0 1 52 0V170Z', fill: '#fff4c8', opacity: 0 }); s.append(licht);
          const stein = sv('circle', { cx: 210, cy: 136, r: 34, fill: '#8a8a9a', stroke: '#5a5a6a', 'stroke-width': 3 }); s.append(stein);
          const set = v => { const k = v / 10; hell.setAttribute('opacity', (0.8 * k).toFixed(2)); sonne.setAttribute('cy', (195 - 35 * k).toFixed(1)); stein.setAttribute('cx', (210 + 90 * clamp((k - 0.6) / 0.4, 0, 1)).toFixed(1)); licht.setAttribute('opacity', k >= 1 ? 0.6 : 0); ctx.cap(v === 10 ? 'Der Stein ist weggewälzt, das Grab ist leer.' : v === 0 ? 'Früh am Morgen, nach dem Sabbat.' : ''); };
          slider(ctx, { label: 'Morgen', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'Nacht' : v === 10 ? 'Sonnenaufgang' : '…', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Dass Jesus von den Toten auferweckt wurde.', ok: 1 }, { t: 'Dass Jesus ein guter Lehrer und Erzähler war.', fb: 'Das sagen auch viele, die keine Christen sind. Für Christen ist er mehr.' }, { t: 'Dass man an Ostern Eier sucht.', fb: 'Das ist ein Brauch. Die Mitte des Glaubens ist etwas anderes.' }],
          ok: 'Paulus schreibt: Ohne die Auferstehung wäre der Glaube leer (nach 1 Kor 15,14). Darum ist Ostern das höchste Fest der Christen.' })
      },
      { id: 'm1d6', pts: 2,
        q: 'Wo wird Nächstenliebe heute ganz praktisch gelebt?',
        how: 'Tippe auf die Häuser.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Drei Häuser: eine Tafel mit Lebensmittelkisten, eine Kleiderkammer und ein Hospiz mit einer Kerze');
          const H = [[70, 'Tafel'], [210, 'Kleiderkammer'], [350, 'Hospiz']];
          H.forEach(([x, n]) => { s.append(sv('rect', { x: x - 50, y: 60, width: 100, height: 90, fill: '#2a2550', stroke: '#6b5a9a', 'stroke-width': 2 }), sv('path', { d: `M${x - 58} 60L${x} 22L${x + 58} 60Z`, fill: '#5a3a5a' })); tx(s, x, 172, n, 'dim sm'); });
          const I = [sv('g', { opacity: 0 }), sv('g', { opacity: 0 }), sv('g', { opacity: 0 })];
          [[40, 120], [70, 120], [55, 100]].forEach(([x, y], i) => { I[0].append(sv('rect', { x, y, width: 26, height: 20, fill: '#a8723c' })); I[0].append(sv('circle', { cx: x + 8 + i * 2, cy: y - 3, r: 5, fill: ['#d94a4a', '#ff8a4c', '#5fd17a'][i] })); });
          [-20, 0, 20].forEach((d, i) => I[1].append(sv('path', { d: `M${210 + d - 8} 90l8 -6 8 6 -2 30h-12Z`, fill: FARB[i] })));
          I[2].append(sv('rect', { x: 344, y: 100, width: 12, height: 40, fill: '#eef2fb' }), sv('path', { d: 'M350 84c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11Z', fill: '#ffc52e' }), sv('circle', { cx: 350, cy: 100, r: 30, fill: glowDef(s, '#ffe9a0', gid('h')) }));
          I.forEach(g => s.append(g));
          const N = ['Gespendete Lebensmittel für Menschen mit wenig Geld.', 'Kleidung für alle, die sie brauchen.', 'Begleitung für Schwerkranke bis zum Ende.'];
          H.forEach(([x], i) => { const r = sv('rect', { x: x - 58, y: 20, width: 116, height: 130, fill: 'transparent' }); s.append(r); tap(r, () => { I[i].setAttribute('opacity', 1); ctx.cap(N[i]); }, H[i][1]); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Zum Beispiel bei der Tafel, die Lebensmittel verteilt.', ok: 1 }, { t: 'Nur im Gottesdienst am Sonntag.', fb: 'Nächstenliebe zeigt sich vor allem im Alltag.' }, { t: 'Nirgends, das ist nur ein altes Gebot aus der Bibel.', fb: 'Tippe auf die Häuser: Es gibt sie in fast jeder Stadt.' }],
          ok: 'In solchen Einrichtungen arbeiten Christen, Juden, Muslime und Menschen ohne Religion oft Seite an Seite.' })
      }
    ]
  }
);