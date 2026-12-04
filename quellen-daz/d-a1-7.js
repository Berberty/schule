BLOCKS = ['Hallo! Wer bist du?', 'Meine Schule', 'Familie und Freunde', 'Essen und Einkaufen', 'Mein Tag', 'In der Stadt', 'Körper und Gesundheit'];
function HERO(host) { heroWoerter(host, [['pflaster', 'das Pflaster'], ['tablette', 'die Tablette'], ['wasser', 'das Wasser'], ['bett', 'das Bett'], ['herz', 'gesund']], 'Was tut dir weh? Gute Besserung!', { oben: '#1a3a5a', unten: '#8ab0c8' }); }
const ROAD_ALL = [];
const KT = [['kopf', 'der Kopf'], ['ohr', 'das Ohr'], ['nase', 'die Nase'], ['arm', 'der Arm'], ['bauch', 'der Bauch'], ['bein', 'das Bein']];

const ALLCOURSE = [
  {
    block: 6, title: 'Der Körper', sub: 'A1 7',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Womit hörst du?',
        how: 'Tippe auf den Teddybären.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Teddybär; beim Antippen leuchtet ein Körperteil auf und man hört seinen Namen');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#121a36' }));
          const t = teddy(s, 210, 100, 1.05);
          KT.forEach(([k, w]) => { const e = t.T[k]; tap(e, () => { e.setAttribute('fill', '#e8a860'); ctx.later(() => e.setAttribute('fill', k === 'nase' ? '#3a2414' : '#b8844a'), 600); if (!sag(w)) ctx.cap(w); else ctx.cap(w); }, w); });
          loop(ctx, tt => t.T.auge.forEach(a => a.setAttribute('r', Math.sin(tt * 1.3) > 0.97 ? 0.6 : 3.2)));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'mit den Ohren', ok: 1 }, { t: 'mit der Nase', fb: 'Mit der Nase riechst du.' }, { t: 'mit dem Bauch', fb: 'Mit dem Bauch hört man nicht.' }],
          ok: 'Mit den Ohren hörst du, mit den Augen siehst du, mit der Nase riechst du.' })
      },
      { id: 'a1', pts: 2,
        q: 'der, die oder das?',
        how: 'Tippe noch einmal auf den Teddybären.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Der Teddybär; beim Antippen hört man das Körperteil mit Artikel');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#121a36' }));
          const t = teddy(s, 210, 100, 1.05);
          KT.forEach(([k, w]) => tap(t.T[k], () => sag(w), w));
          ['ohr2', 'arm2', 'bein2'].forEach((k, i) => tap(t.T[k], () => sag(KT[[1, 3, 5][i]][1]), KT[[1, 3, 5][i]][1]));
          return s;
        },
        ui: Task.classify({ cats: ['<b style="color:#5aa2ff">der</b>', '<b style="color:#ff6f9f">die</b>', '<b style="color:#5fd17a">das</b>'],
          items: [{ t: 'Kopf', a: 0 }, { t: 'Arm', a: 0 }, { t: 'Bauch', a: 0 }, { t: 'Nase', a: 1 }, { t: 'Ohr', a: 2 }, { t: 'Bein', a: 2 }],
          ok: 'der Kopf, der Arm, der Bauch · die Nase · das Ohr, das Bein, das Auge.' })
      }
    ]
  },
  {
    block: 6, title: 'Was tut dir weh?', sub: 'A1 7',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Der Teddy hat Kopfschmerzen. Was sagt er?',
        how: 'Klebe ein Pflaster auf.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Der Teddybär; um seinen Kopf leuchten rote Blitze, ein Pflaster lässt sich aufkleben');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#121a36' }));
          const t = teddy(s, 210, 104, 1.05); const B = [0, 1, 2].map(i => { const p = sv('path', { d: 'M0 0l6 -8 2 6 8 -6', stroke: '#ff5a4c', 'stroke-width': 2.5, fill: 'none' }); s.append(p); return p; });
          const pf = ding(s, 'pflaster', 360, 60, 0.7); let weg = 0;
          loop(ctx, tt => B.forEach((p, i) => { const a = -Math.PI / 2 + (i - 1) * 0.8; p.setAttribute('transform', `translate(${(210 + 44 * Math.cos(a)).toFixed(1)} ${(72 + 40 * Math.sin(a) - 4 * Math.sin(tt * 8 + i)).toFixed(1)})`); p.setAttribute('opacity', weg ? 0 : 1); }));
          sbtn(ctx, 'Pflaster aufkleben', b => { b.disabled = true; play(ctx, 1, k => pf.setAttribute('transform', `translate(${lerp(360, 222, k).toFixed(1)} ${lerp(60, 56, k).toFixed(1)}) scale(${lerp(0.7, 0.45, k).toFixed(2)})`), () => { weg = 1; ctx.cap('Schon besser!'); }); });
          hoer(ctx, 'Hör zu', 'Aua! Mir tut der Kopf weh.');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Mir tut der Kopf weh.', ok: 1 }, { t: 'Ich tut Kopf weh.', fb: 'Es heißt: Mir tut … weh.' }, { t: 'Mein Kopf ist weh.', fb: 'Man sagt: Der Kopf tut weh.' }],
          ok: '„Mir tut der Kopf weh.“ oder: „Ich habe Kopfschmerzen.“' })
      },
      { id: 'b1', pts: 2,
        q: 'Was gehört zusammen?',
        how: 'Wähle eine Stelle: Der Teddy zeigt, wo es wehtut.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Der Teddybär; die gewählte Stelle pulsiert rot, beim Fieber zeigt ein Thermometer 39 Grad');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#121a36' }));
          const t = teddy(s, 180, 104, 1.05), glow = sv('circle', { r: 26, fill: '#ff5a4c', opacity: 0 }); s.append(glow);
          const th = sv('g', { opacity: 0 }); th.append(sv('rect', { x: 336, y: 40, width: 14, height: 90, rx: 7, fill: '#eef2fb' }), sv('rect', { x: 340, y: 60, width: 6, height: 70, fill: '#e84a3c' }), sv('circle', { cx: 343, cy: 136, r: 12, fill: '#e84a3c' })); const tt = tx(th, 343, 30, '39 °C', 'y'); s.append(th);
          const W = [['Kopf', 180, 74, 'Mir tut der Kopf weh.'], ['Bauch', 180, 124, 'Mir tut der Bauch weh.'], ['Ohren', 156, 54, 'Mir tun die Ohren weh.'], ['Fieber', 0, 0, 'Ich habe Fieber.']]; let k = 0;
          loop(ctx, q => glow.setAttribute('opacity', W[k][1] ? (0.25 + 0.2 * Math.sin(q * 6)).toFixed(2) : 0));
          slider(ctx, { label: 'Was tut weh?', min: 0, max: 3, step: 1, value: 0, fmt: v => W[v][0], on: v => { k = v; glow.setAttribute('cx', W[v][1]); glow.setAttribute('cy', W[v][2]); th.setAttribute('opacity', v === 3 ? 1 : 0); sag(W[v][3]); } }); glow.setAttribute('cx', 180); glow.setAttribute('cy', 74);
          return s;
        },
        ui: Task.match({
          pairs: [['Kopfschmerzen', 'Mir tut der Kopf weh.'], ['Bauchschmerzen', 'Mir tut der Bauch weh.'], ['Ohrenschmerzen', 'Mir tun die Ohren weh.'], ['Halsschmerzen', 'Mir tut der Hals weh.'], ['Fieber', 'Ich habe 39 Grad.']],
          ok: 'Einzahl: Mir tut … weh. Mehrzahl: Mir tun die Ohren weh.' })
      },
      { id: 'b2', pts: 2,
        q: 'Der griechische Held Achilles war fast unverwundbar, nur an einer Stelle nicht. Wo?',
        how: 'Lass die Sage erzählen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein dunkler Zauberfluss; ein Sportschuh taucht ein, nur die Ferse bleibt trocken und leuchtet auf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#0b1430' })); sky(ctx, s, 20, 0, 0, 420, 70, 2);
          const fl = sv('path', { d: 'M0 120Q105 108 210 120T420 120V180H0Z', fill: '#2a1a4a' }); s.append(fl);
          const glanz = sv('path', { d: 'M0 130Q105 118 210 130T420 130', stroke: '#a58bff', 'stroke-width': 1.5, fill: 'none', 'stroke-dasharray': '10 20', opacity: 0.7 }); s.append(glanz);
          const schuh = sv('g', {}); schuh.append(sv('path', { d: 'M-50 20V-4c8 0 16-2 22-10l10 6c8 6 20 10 34 12c8 1 12 6 12 12v4Z', fill: '#5aa2ff', stroke: '#eef2fb', 'stroke-width': 2 }), sv('path', { d: 'M-50 24H28', stroke: '#eef2fb', 'stroke-width': 4 })); const ferse = sv('path', { d: 'M-50 -4v24h14V-2c-4-1-9-2-14-2Z', fill: '#ffc52e', opacity: 0 }); schuh.append(ferse); s.append(schuh);
          schuh.setAttribute('transform', 'translate(220 60)');
          ctx.reveal = () => ferse.setAttribute('opacity', 1);
          loop(ctx, t => glanz.setAttribute('stroke-dashoffset', (-t * 14).toFixed(1)));
          sbtn(ctx, 'Erzählen', b => { b.disabled = true; ctx.cap('Seine Mutter tauchte ihn als Baby in einen Zauberfluss. Sie hielt ihn dabei fest …'); play(ctx, 2, k => schuh.setAttribute('transform', `translate(220 ${(60 + 60 * Math.sin(Math.PI * k)).toFixed(1)})`)); });
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'an der Ferse', ok: 1 }, { t: 'am Knie', fb: 'Das Knie war im Wasser.' }, { t: 'an der Nase', fb: 'Die Nase war im Wasser.' }],
          ok: 'An der Ferse hielt ihn die Mutter fest; dort kam kein Wasser hin. Darum sagt man bis heute „Achillesferse“ für eine schwache Stelle. Die Sehne über der Ferse heißt Achillessehne.' })
      }
    ]
  },
  {
    block: 6, title: 'Sich krank melden', sub: 'A1 7',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Du bist krank und kannst nicht in die Schule kommen. Was sagst du am Telefon?',
        how: 'Ruf in der Schule an.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Handy klingelt; auf dem Bildschirm steht Sekretariat; daneben ein Bett und ein Thermometer');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#1a2550' }));
          ding(s, 'bett', 300, 110, 1.6); const h = ding(s, 'handy', 110, 80, 1.6); const r = [0, 1].map(i => { const p = sv('path', { d: `M${140 + i * 10} ${50 - i * 6}a${20 + i * 10} ${20 + i * 10} 0 0 1 0 ${40 + i * 12}`, stroke: '#ffc52e', 'stroke-width': 2.5, fill: 'none', opacity: 0 }); s.append(p); return p; });
          const lab = tx(s, 110, 66, 'Sekretariat', 'sm'); lab.setAttribute('style', 'font:700 9px var(--f-body);fill:#eef2fb');
          let an = 0; loop(ctx, t => { h.setAttribute('transform', `translate(110 80) rotate(${an ? (6 * Math.sin(t * 30)).toFixed(1) : 0}) scale(1.6)`); r.forEach(p => p.setAttribute('opacity', an && Math.sin(t * 8) > 0 ? 1 : 0)); });
          sbtn(ctx, 'Anrufen', b => { b.disabled = true; an = 1; ctx.later(() => { an = 0; sag('Gymnasium, Sekretariat, guten Morgen!'); ctx.cap('„Gymnasium, Sekretariat, guten Morgen!“'); }, 1800); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich bin krank. Ich kann heute nicht kommen.', ok: 1 }, { t: 'Ich habe keine Lust.', fb: 'Das ist kein Grund, zu Hause zu bleiben.' }, { t: 'Tschüs, bis morgen!', fb: 'Erst sagst du, wer du bist und warum du anrufst.' }],
          ok: 'Bei Schülern unter 18 Jahren rufen meist die Eltern an. Wichtig sind: Name, Klasse, Grund.' })
      },
      { id: 'c1', pts: 2,
        q: 'Ergänze das Telefongespräch.',
        how: 'Hör dir das Gespräch an.',
        scene: ctx => {
          const s = board(ctx, 420, 110, 'Zwei Handys mit Sprechblasen: links das Sekretariat, rechts der kranke Schüler');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 110, fill: '#1a2550' }));
          ding(s, 'handy', 60, 56, 1.2); ding(s, 'handy', 360, 56, 1.2); ding(s, 'tablette', 300, 30, 0.5);
          const w = sv('path', { d: 'M100 56H320', stroke: '#6ea0ff', 'stroke-width': 2, 'stroke-dasharray': '4 8' }); s.append(w); loop(ctx, t => w.setAttribute('stroke-dashoffset', (-t * 30).toFixed(1)));
          hoer(ctx, 'Gespräch anhören', ['Gymnasium, Sekretariat, guten Morgen!', 'Guten Morgen, hier ist Emir aus der Klasse 6b. Ich bin krank. Ich habe Fieber. Ich kann heute nicht kommen.', 'Gute Besserung, Emir!'], 0.85);
          mitlesen(ctx, '– Gymnasium, Sekretariat, guten Morgen!<br>– Guten Morgen, hier ist Emir aus der Klasse 6b. Ich bin krank. Ich habe Fieber. Ich kann heute nicht kommen.<br>– Gute Besserung, Emir!');
          return s;
        },
        ui: SL({ sym: false,
          html: '– Guten Morgen, hier ist Emir aus der Klasse 6b.<br>Ich bin [[0]]. Ich habe [[1]].<br>Ich [[2]] heute nicht kommen.<br>– Gute [[3]], Emir!',
          chips: [C('a', 'krank'), C('b', 'Fieber'), C('c', 'kann'), C('d', 'Besserung'), C('e', 'gesund'), C('f', 'kannst')], want: ['a', 'b', 'c', 'd'],
          ok: '„Gute Besserung!“ wünscht man jemandem, der krank ist.' })
      }
    ]
  },
  {
    block: 6, title: 'Beim Arzt', sub: 'A1 7',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Die Ärztin sagt: „Nehmen Sie die Tabletten dreimal am Tag.“ Wie oft nimmst du eine Tablette?',
        how: 'Lass den Tag ablaufen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Tablettenpackung und drei Fenster für morgens, mittags und abends, die nacheinander aufleuchten');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#121a36' }));
          ding(s, 'tablette', 70, 74, 1.4);
          const F = [['morgens', 'sonne'], ['mittags', 'apfel'], ['abends', 'bett']].map(([w, a], i) => { const g = sv('g', { opacity: 0.3 }); g.append(sv('rect', { x: 150 + i * 88, y: 30, width: 76, height: 90, rx: 10, fill: '#2a3560', stroke: '#ffc52e', 'stroke-width': 2 })); ding(g, a, 188 + i * 88, 66, 0.6); tx(g, 188 + i * 88, 110, w, 'sm'); s.append(g); return g; });
          sbtn(ctx, 'Tag ablaufen', b => { b.disabled = true; F.forEach((g, i) => ctx.later(() => { g.setAttribute('opacity', 1); sag(['morgens', 'mittags', 'abends'][i]); }, 400 + i * 1100)); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'dreimal am Tag', ok: 1 }, { t: 'einmal am Tag', fb: 'drei-mal: drei Mal.' }, { t: 'dreimal in der Woche', fb: 'Hier heißt es: am Tag.' }],
          ok: 'dreimal am Tag: morgens, mittags und abends.' })
      },
      { id: 'd1', pts: 2,
        q: 'Was sagt die Ärztin, was bedeutet das?',
        how: 'Tippe auf die Bilder im Wartezimmer.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Wartezimmer mit Stühlen und einem Schild Kinderärztin; vier Bilder an der Wand');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#dfe8ee' }), sv('rect', { x: 0, y: 120, width: 420, height: 30, fill: '#9aa7b8' }));
          s.append(sv('rect', { x: 150, y: 8, width: 120, height: 24, rx: 4, fill: '#2d5fb4' })); const sc = tx(s, 210, 25, 'Praxis Dr. Berger', ''); sc.setAttribute('style', 'font:700 12px var(--f-body);fill:#fff');
          [['wasser', 'Trinken Sie viel Wasser!'], ['bett', 'Bleiben Sie zwei Tage im Bett!'], ['tablette', 'Nehmen Sie die Tabletten nach dem Essen!'], ['uhr', 'Kommen Sie am Freitag wieder!']].forEach(([a, z], i) => { const x = 60 + i * 100, g = sv('g', {}); g.append(sv('rect', { x: x - 36, y: 40, width: 72, height: 62, rx: 4, fill: '#fff', stroke: '#9aa7c7' })); ding(g, a, x, 71, 0.6); s.append(g); tap(g, () => { sag(z); ctx.cap(z); }, z); });
          return s;
        },
        ui: Task.match({
          pairs: [['Trinken Sie viel Wasser!', 'Ich soll viel trinken.'], ['Bleiben Sie zwei Tage im Bett!', 'Ich soll zu Hause bleiben und schlafen.'], ['Nehmen Sie die Tabletten nach dem Essen!', 'Erst essen, dann die Tablette.'], ['Kommen Sie am Freitag wieder!', 'Ich gehe am Freitag noch einmal zur Ärztin.'], ['Machen Sie den Mund auf!', 'Die Ärztin will in den Hals sehen.']],
          ok: 'Beim Arzt hört man oft den Imperativ mit Sie: Trinken Sie …! Nehmen Sie …! Das ist höflich gemeint.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
