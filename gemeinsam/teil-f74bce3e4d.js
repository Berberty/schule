'use strict';/*teil*/

function HERO3(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Ein Spielbrett mit Feldern; Spielfiguren ziehen reihum, ein Würfel rollt');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: '#0c0640' }), sv('rect', { x: 40, y: 20, width: 520, height: 260, rx: 18, fill: '#8a5a2c', stroke: '#c8955a', 'stroke-width': 3 }));
  const P = brett(s, 80, 250, 40, 44, 10, '#2a3560');
  const F = [0, 1, 2].map(i => spielstein(s, 0, 0, FARB[i], 0.9)), pos = [0, 0, 0], W = wuerfel(s, 520, 60, 34);
  host.append(el('div', { class: 'sc-cap', text: 'Wer fair spielt, gewinnt immer etwas.' }));
  const put = () => F.forEach((f, i) => { const [x, y] = P[pos[i]]; f.setAttribute('transform', `translate(${x + (i - 1) * 8} ${y + 8}) scale(.9)`); });
  put(); if (REDUCED) return;
  let t = 0, z = 0, w = 1; ctx.add({ tick(dt) { t += dt; if (t > 1.1) { t = 0; w = 1 + Math.floor(Math.random() * 6); W.zeig(w); pos[z] = (pos[z] + w) % 40; put(); z = (z + 1) % 3; } W.setAttribute('transform', `translate(520 60) rotate(${t < 0.3 ? t * 900 : 0})`); } });
}

ALLCOURSE.push(
  {
    block: 2, title: 'Warum es Regeln gibt', sub: 'E5 3',
    steps: [
      { id: 'k3a1e', pts: 1, ein: 1,
        q: 'Was passiert bei einem Spiel ohne Regeln?',
        how: 'Spiel einmal ohne und einmal mit Regeln.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Spielbrett mit drei Figuren: ohne Regeln springen sie wild durcheinander, mit Regeln ziehen sie reihum');
          s.append(sv('rect', { x: 10, y: 10, width: 400, height: 180, rx: 14, fill: '#8a5a2c' }));
          const P = brett(s, 40, 160, 24, 46, 8);
          const F = [0, 1, 2].map(i => spielstein(s, 0, 0, FARB[i], 0.8)), pos = [0, 0, 0]; let modus = 0, t = 0, z = 0;
          const W = wuerfel(s, 380, 40, 28);
          const put = () => F.forEach((f, i) => { const [x, y] = P[pos[i]]; f.setAttribute('transform', `translate(${x + (i - 1) * 7} ${y + 8}) scale(.8)`); }); put();
          ctx.add({ tick(dt) { t += dt; if (!modus || t < (modus === 1 ? 0.35 : 0.9)) return; t = 0;
            if (modus === 1) { const i = Math.floor(Math.random() * 3); pos[i] = Math.floor(Math.random() * 24); if (Math.random() < 0.2) pos[i] = 23; put(); ctx.cap('Jeder springt, wohin er will. „Ich bin schon im Ziel!“ – „Gilt nicht!“'); }
            else { const w = 1 + Math.floor(Math.random() * 3); W.zeig(w); pos[z] = Math.min(23, pos[z] + w); put(); z = (z + 1) % 3; ctx.cap('Reihum würfeln, so weit ziehen, wie der Würfel zeigt.'); } } });
          sbtn(ctx, 'Ohne Regeln', () => { modus = 1; }); sbtn(ctx, 'Mit Regeln', () => { modus = 2; pos.fill(0); put(); z = 0; });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Jeder macht, was er will, und es gibt Streit.', ok: 1 }, { t: 'Es macht mehr Spaß, weil alles erlaubt ist.', fb: 'Schau aufs Brett: Keiner weiß mehr, wer gewonnen hat.' }, { t: 'Alle gewinnen gleichzeitig.', fb: 'Ohne Regeln gewinnt eher keiner, weil niemand weiß, was gilt.' }],
          ok: 'Regeln machen ein Spiel erst möglich. Sie sagen allen, was gilt.' })
      },
      { id: 'k3a1', pts: 2,
        q: 'Faire oder unfaire Spielregel? Sortiere.',
        how: 'Mach die Tore gleich groß.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Spielfeld von oben mit zwei Toren; ein Tor ist viel größer als das andere');
          s.append(sv('rect', { x: 20, y: 20, width: 380, height: 150, rx: 6, fill: '#2f6a3f', stroke: '#eef2fb', 'stroke-width': 2 }), sv('path', { d: 'M210 20V170', stroke: '#eef2fb', 'stroke-width': 2 }), sv('circle', { cx: 210, cy: 95, r: 24, fill: 'none', stroke: '#eef2fb', 'stroke-width': 2 }));
          const torL = sv('rect', { x: 8, width: 12, fill: '#eef2fb', style: 'transition:all .6s' }), torR = sv('rect', { x: 400, width: 12, fill: '#eef2fb', style: 'transition:all .6s' }); s.append(torL, torR);
          const ball = sv('circle', { r: 7, fill: '#eef2fb', stroke: '#1a1f30', 'stroke-width': 1.5 }); s.append(ball);
          const fair = v => { const hl = v ? 50 : 20, hr = v ? 50 : 120; torL.setAttribute('y', 95 - hl / 2); torL.setAttribute('height', hl); torR.setAttribute('y', 95 - hr / 2); torR.setAttribute('height', hr); ctx.cap(v ? 'Gleiche Tore: gleiche Chancen.' : 'Ein winziges Tor links, ein riesiges rechts: Wer das riesige hütet, hat fast keine Chance.'); };
          let t = 0; ctx.add({ tick(dt) { t += dt; const k = REDUCED ? 0.5 : (Math.sin(t * 0.9) + 1) / 2; ball.setAttribute('cx', (40 + 340 * k).toFixed(1)); ball.setAttribute('cy', (95 + 50 * Math.sin(t * 1.7)).toFixed(1)); } });
          let g = false; sbtn(ctx, 'Tore angleichen', b => { g = !g; fair(g); b.textContent = g ? 'Tore ungleich' : 'Tore angleichen'; }); fair(false);
          return s;
        },
        ui: Task.classify({ cats: ['fair', 'unfair'],
          items: [{ t: 'Wer würfelt, zieht so viele Felder, wie der Würfel zeigt.', a: 0 }, { t: 'Der Älteste gewinnt bei Gleichstand immer.', a: 1 }, { t: 'Alle kommen reihum dran.', a: 0 }, { t: 'Der Gastgeber darf zweimal würfeln.', a: 1 }, { t: 'Die Regeln werden vor dem Spiel erklärt.', a: 0 }, { t: 'Wer gerade verliert, darf die Regeln ändern.', a: 1 }],
          ok: 'Eine faire Regel gilt vorher fest und für alle gleich.' })
      },
      { id: 'k3a2', pts: 2,
        q: 'Mitten im Spiel will jemand eine Regel ändern, weil er sonst verliert. Wie geht man fair damit um?',
        how: 'Schau ins Regelheft.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein aufgeschlagenes Regelheft; eine neue Regel wird mitten im Spiel hineingekritzelt');
          s.append(sv('path', { d: 'M210 40C180 26 120 26 80 34V170C120 162 180 162 210 176C240 162 300 162 340 170V34C300 26 240 26 210 40Z', fill: '#eef2fb', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('path', { d: 'M210 40V176', stroke: '#8f9cc0', 'stroke-width': 2 }));
          tx(s, 145, 58, 'REGELN', 'ink sm');
          ['1. Reihum würfeln.', '2. Sechs: noch einmal.', '3. Wer zuerst im Ziel', '    ist, gewinnt.'].forEach((z, i) => tx(s, 92, 84 + i * 18, z, 'ink sm', 'start'));
          const kritz = sv('g', { opacity: 0, style: 'transition:opacity .5s' }); kritz.append(sv('path', { d: 'M226 80q20 -6 40 2t50 -4M226 100q30 4 60 -2', stroke: '#d94a4a', 'stroke-width': 2.4, fill: 'none' })); tx(kritz, 280, 130, '„Ab jetzt gewinnt,', 'r sm'); tx(kritz, 280, 146, 'wer hinten liegt!“', 'r sm'); s.append(kritz);
          sbtn(ctx, 'Neue Regel kritzeln', b => { b.disabled = true; kritz.setAttribute('opacity', 1); ctx.cap('Plötzlich soll gewinnen, wer verliert. Die anderen protestieren.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Eine neue Regel gilt erst beim nächsten Spiel, wenn alle zustimmen.', ok: 1 }, { t: 'Wer verliert, darf die Regeln ändern, damit er auch eine Chance hat.', fb: 'Dann gewinnt am Ende, wer am lautesten klagt.' }, { t: 'Man hört sofort auf zu spielen, damit es keinen Streit gibt.', fb: 'Das ist schade für alle. Es gibt einen besseren Weg.' }],
          ok: 'Regeln, die während des Spiels zu eigenen Gunsten geändert werden, zerstören das Spiel.' })
      }
    ]
  },
  {
    block: 2, title: 'Fair verlieren', sub: 'E5 3',
    steps: [
      { id: 'k3b1e', pts: 1, ein: 1,
        q: 'Deine Mannschaft verliert knapp mit 9 zu 10. Was ist fair?',
        how: 'Pfeif das Spiel ab.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Anzeigetafel mit 9 zu 10; nach dem Abpfiff gehen die Figuren beider Mannschaften aufeinander zu und verbeugen sich');
          s.append(sv('rect', { x: 130, y: 14, width: 160, height: 56, rx: 8, fill: '#1a1f30', stroke: '#8f9cc0', 'stroke-width': 2 }));
          tx(s, 175, 54, '9', 'b big'); tx(s, 210, 52, ':', 'dim big'); tx(s, 245, 54, '10', 'r big');
          const uhr = tx(s, 210, 88, '0:05', 'y sm');
          s.append(sv('rect', { x: 0, y: 170, width: 420, height: 20, fill: '#2f6a3f' }));
          const VB = [{ sp: [10, 26, 38], neck: 6, head: 8 }], A = [38, 90, 142].map(x => figurSeite(s, x, 168, '#5aa2ff', 1.4, 'geht', { posen: VB })), B = [278, 330, 382].map(x => figurSeite(s, x, 168, '#ff6f9f', 1.4, 'geht', { links: 1, posen: VB }));
          sbtn(ctx, 'Abpfiff', b => { b.disabled = true; let n = 5; const f = () => { uhr.textContent = `0:0${n}`; if (n-- > 0) ctx.later(f, REDUCED ? 0 : 300); else { uhr.textContent = 'Spielende'; play(ctx, 1.6, k => { A.forEach((g, i) => { g.setAttribute('transform', `translate(${lerp(38 + i * 52, 92 + i * 34, k).toFixed(1)} ${168 + (i % 2)}) scale(1.4)`); g.zeige(k > 0.85 ? 1 : 0); }); B.forEach((g, i) => { g.setAttribute('transform', `translate(${lerp(278 + i * 52, 260 + i * 34, k).toFixed(1)} ${168 - (i % 2)}) scale(1.4)`); g.zeige(k > 0.85 ? 1 : 0); }); }, () => ctx.cap('Beide Mannschaften verbeugen sich voreinander.')); } }; f(); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Den Gewinnern zum Sieg gratulieren.', ok: 1 }, { t: 'Dem Schiedsrichter die Schuld geben.', fb: 'Das ist bequem, aber nicht fair.' }, { t: 'Den Ball wegschießen und gehen.', fb: 'So verdirbt man allen das Spiel, auch das nächste.' }],
          ok: 'Fair verlieren ist schwer. Wer es kann, ist ein echter Sportsmann.' })
      },
      { id: 'k3b1', pts: 2,
        q: 'Was ist fair beim Verlieren, was nicht?',
        how: 'Tippe auf den kleinen Pokal.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Zwei Pokale, ein großer und ein kleiner; der kleine trägt die Aufschrift Fair Play');
          const pokal = (x, k, c, n) => { const g = sv('g', { transform: `translate(${x} 150) scale(${k})` }); g.append(sv('path', { d: 'M-24 -100h48v20c0 24 -14 34 -24 34s-24 -10 -24 -34Z', fill: c, stroke: '#8a6a1c', 'stroke-width': 2 }), sv('path', { d: 'M-24 -94q-16 0 -14 14t14 10M24 -94q16 0 14 14t-14 10', fill: 'none', stroke: c, 'stroke-width': 4 }), sv('path', { d: 'M-5 -46h10v20h14v8h-38v-8h14Z', fill: c, stroke: '#8a6a1c', 'stroke-width': 1.5 })); tx(g, 0, 14, n, 'b sm'); s.append(g); return g; };
          pokal(130, 1, '#ffc52e', 'Sieger'); const fp = pokal(290, 0.75, '#5aa2ff', 'Fair Play');
          const glanz = sv('circle', { cx: 290, cy: 80, r: 0, fill: glowDef(s, '#9fc4ff', gid('g')) }); s.insertBefore(glanz, fp);
          tap(fp, () => { play(ctx, 0.8, k => glanz.setAttribute('r', (70 * Math.sin(Math.PI * k)).toFixed(1))); ctx.cap('Bei großen Turnieren gibt es einen eigenen Preis für faires Verhalten.'); }, 'Fair-Play-Pokal');
          return s;
        },
        ui: Task.classify({ cats: ['fair', 'unfair'],
          items: [{ t: 'den Gewinnern gratulieren', a: 0 }, { t: 'eine Revanche vorschlagen', a: 0 }, { t: 'über Fehler der anderen lachen', a: 1 }, { t: 'das Spielbrett umwerfen', a: 1 }, { t: 'sagen: „Ihr habt gut gespielt.“', a: 0 }, { t: 'behaupten, das Spiel sei sowieso doof', a: 1 }],
          ok: 'Fairness zeigt sich gerade dann, wenn man verliert.' })
      },
      { id: 'k3b2', pts: 2,
        q: 'Märchen nach Grimm: Der Igel stellt seine Frau, die genauso aussieht, ans andere Ende des Ackers. Der Hase rennt und rennt. Ist das ein fairer Sieg?',
        how: 'Starte das Wettrennen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Zwei Furchen auf einem Acker; der Hase rennt hin und her, an beiden Enden sitzt ein Igel');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#5a3a20' }));
          [60, 110].forEach(y => s.append(sv('path', { d: `M40 ${y}H380`, stroke: '#3a2410', 'stroke-width': 14, 'stroke-linecap': 'round' })));
          const igel = x => { const g = sv('g', { transform: `translate(${x} 110)` }); for (let i = 0; i < 9; i++) g.append(sv('path', { d: `M${-14 + i * 3.5} -4l${(i - 4) * 0.8} -10`, stroke: '#4a3020', 'stroke-width': 2.4 })); g.append(sv('ellipse', { rx: 16, ry: 9, fill: '#7a5a3a' }), sv('circle', { cx: 15, cy: 2, r: 2, fill: '#1a1f30' })); s.append(g); return g; };
          igel(46); const i2 = igel(374); i2.setAttribute('transform', 'translate(374 110) scale(-1 1)');
          const hase = sv('g', {}); hase.append(sv('ellipse', { rx: 16, ry: 9, fill: '#c8a87a' }), sv('circle', { cx: 14, cy: -6, r: 7, fill: '#c8a87a' }), sv('ellipse', { cx: 12, cy: -20, rx: 3, ry: 10, fill: '#c8a87a' }), sv('ellipse', { cx: 18, cy: -19, rx: 3, ry: 10, fill: '#c8a87a' }), sv('circle', { cx: 17, cy: -7, r: 1.6, fill: '#1a1f30' })); s.append(hase);
          const ruf = tx(s, 210, 30, '', 'y'), z = tx(s, 210, 160, '', 'dim sm');
          hase.setAttribute('transform', 'translate(60 58)');
          sbtn(ctx, 'Rennen', b => { b.disabled = true; let n = 0; const lauf = () => { const hin = n % 2 === 0; play(ctx, 0.9, k => { const x = hin ? lerp(60, 360, k) : lerp(360, 60, k); hase.setAttribute('transform', `translate(${x.toFixed(1)} ${(58 - 6 * Math.abs(Math.sin(k * 20))).toFixed(1)}) scale(${hin ? 1 : -1} 1)`); }, () => { n++; ruf.textContent = '„Ich bin schon da!“'; z.textContent = `Läufe: ${n}`; if (n < 6) ctx.later(lauf, REDUCED ? 0 : 400); else ctx.cap('So geht es weiter, bis der Hase beim 74. Lauf zusammenbricht. Er hat nie gemerkt, dass es zwei Igel waren.'); }); }; lauf(); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nein, beide waren unfair: Der Hase spottet, der Igel trickst.', ok: 1 }, { t: 'Ja, der Igel war auf dem Acker einfach schneller als der Hase.', fb: 'Der Igel ist kein einziges Mal gerannt.' }, { t: 'Ja, Hauptsache gewonnen, egal wie.', fb: 'Ein Sieg durch Betrug ist kein echter Sieg.' }],
          ok: 'Das Märchen zeigt zweierlei: Wer andere verspottet, fordert sie heraus. Und ein Sieg durch einen Trick ist kein ehrlicher Sieg.' })
      },
      { id: 'k3b3', pts: 2,
        q: 'Nibelungensage: Brunhild heiratet nur den, der sie im Steinwurf besiegt. Gunther gewinnt, weil Siegfried ihm unsichtbar unter einer Tarnkappe hilft. Was folgt aus dem Betrug?',
        how: 'Lass werfen und nimm dann die Tarnkappe ab.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein schwerer Stein fliegt weit; erst ohne Tarnkappe sieht man den unsichtbaren Helfer');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#16346b' }), sv('rect', { x: 0, y: 160, width: 420, height: 30, fill: '#6a7a4a' }));
          for (let i = 1; i < 8; i++) { s.append(sv('path', { d: `M${40 + i * 48} 160v8`, stroke: '#eef2fb', 'stroke-width': 2 })); tx(s, 40 + i * 48, 182, i * 2 + ' m', 'sm fs-h'); }
          const brun = sv('path', { d: 'M180 160v6', stroke: '#ff6f9f', 'stroke-width': 6 }); s.append(brun); tx(s, 180, 150, 'Brunhild', 'r sm');
          const stein = sv('ellipse', { rx: 10, ry: 8, fill: '#8f9cc0' }); s.append(stein);
          const helfer = sv('g', { opacity: 0.06, style: 'transition:opacity .8s' }), g = figurSeite(s, 50, 160, '#5aa2ff', 1.5, 'steht', { hair: '', hairC: '#6a4a24', antik: { rock: '#3a5a9a', umhang: '#8a2a2a', krone: '#e0b44a', bart: '#6a4a24' }, pose: { ankleF: 6, ankleB: -3 } }); tx(s, 44, 78, 'Gunther', 'b sm');
          s.append(helfer); const h = figurSeite(helfer, 98, 160, '#a58bff', 1.5, 'steht', { links: 1, hair: '', hairC: '#c99a52', antik: { rock: '#5a6a3a', umhang: '#3a3a3a', helm: 1, busch: '#c8c8c8' }, pose: { ankleF: 7, ankleB: -4 } });
          const set = k => { const u = ease(Math.min(1, k / 0.25)), w = Math.max(0, (k - 0.25) / 0.75), p = w ? [lerp(74, 330, w), 98 - 230 * w + 284 * w * w] : [74, lerp(115, 98, u)]; stein.setAttribute('transform', `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`); const y = lerp(121, 104, u); greif(g, [(66 - 50) / 1.5, (y - 160) / 1.5], [(70 - 50) / 1.5, (y + 1 - 160) / 1.5], { offen: w > 0 }); greif(h, [(82 - 98) / 1.5, (y - 160) / 1.5], [(78 - 98) / 1.5, (y + 1 - 160) / 1.5], { offen: w > 0 }); }; set(0);
          sbtn(ctx, 'Werfen', b => { b.disabled = true; play(ctx, 2, set, () => ctx.cap('Weiter als Brunhild! Alle staunen über Gunthers Kraft.')); });
          sbtn(ctx, 'Tarnkappe abnehmen', b => { b.disabled = true; helfer.style.opacity = 1; ctx.cap('Siegfried stand unsichtbar daneben und warf für ihn.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ein Streit, der in einem großen Unglück endet.', ok: 1 }, { t: 'Nichts, denn niemand erfährt je davon.', fb: 'In der Sage kommt es heraus, Jahre später, beim Streit der Königinnen.' }, { t: 'Brunhild freut sich über den gelungenen Trick.', fb: 'Brunhild fühlt sich betrogen und gedemütigt.' }],
          ok: 'Nach dem Nibelungenlied, aufgeschrieben um 1200. Ein erschlichener Sieg rächt sich oft.' })
      }
    ]
  },
  {
    block: 2, title: 'Ehrlich spielen', sub: 'E5 3',
    steps: [
      { id: 'k3c1e', pts: 1, ein: 1,
        q: 'Du würfelst eine 2. Keiner hat hingeschaut. Was tust du?',
        how: 'Würfle.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Würfel rollt über den Tisch und bleibt bei der Zwei liegen; die anderen schauen weg');
          s.append(sv('rect', { x: 20, y: 30, width: 380, height: 130, rx: 16, fill: '#8a5a2c', stroke: '#c8955a', 'stroke-width': 3 }));
          figurSeite(s, 48, 177, FARB[1], 1.4, 'steht', { links: 1, pose: { head: -6 } }); figurSeite(s, 380, 176, FARB[2], 1.4, 'steht', { pose: { head: -8 } }); figur(s, 316, 179, FARB[3], 1.4, { tilt: -7 });
          const W = wuerfel(s, 120, 110, 36);
          sbtn(ctx, 'Würfeln', b => { b.disabled = true; play(ctx, 1.4, k => { const x = lerp(120, 260, ease(k)); W.setAttribute('transform', `translate(${x.toFixed(1)} ${(110 - 20 * Math.abs(Math.sin(k * 9)) * (1 - k)).toFixed(1)}) rotate(${(540 * (1 - k)).toFixed(0)})`); W.zeig(k < 0.95 ? 1 + Math.floor((k * 37) % 6) : 2); }, () => ctx.cap('Eine Zwei. Niemand hat es gesehen.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich sage die 2.', ok: 1 }, { t: 'Ich sage 6, merkt ja keiner.', fb: 'Du merkst es. Und ein Sieg mit falschen Zahlen ist nichts wert.' }, { t: 'Ich würfle heimlich noch einmal.', fb: 'Das ist auch Schummeln, nur leiser.' }],
          ok: 'Ehrlichkeit gilt auch, wenn keiner hinschaut. Gerade dann.' })
      },
      { id: 'k3c1', pts: 2,
        q: 'Nordische Sage: Loki wettet seinen Kopf, dass die Zwerge nichts Besseres schmieden können. Er verliert und ruft: „Den Kopf dürft ihr haben, aber nicht den Hals!“ Was macht er falsch?',
        how: 'Lass die Zwerge schmieden.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Amboss in einer dunklen Schmiede; nacheinander entstehen ein goldener Eber, ein Ring und ein Hammer');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#140c10' }));
          const feuer = sv('circle', { cx: 70, cy: 150, r: 50, fill: glowDef(s, '#ff8a4c', gid('f')) }); s.append(feuer);
          s.append(sv('path', { d: 'M160 150h100l-10 -20h-70l-20 -6h-20Z', fill: '#5b6788', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('path', { d: 'M190 150v30h40v-30', fill: '#3a4258' }));
          const funken = [0, 1, 2, 3, 4, 5].map(() => { const c = sv('circle', { r: 2, fill: '#ffc52e', opacity: 0 }); s.append(c); return c; });
          const SCH = [
            g => { g.append(sv('ellipse', { rx: 26, ry: 14, fill: '#ffc52e', stroke: '#8a6a1c', 'stroke-width': 2 }), sv('circle', { cx: 24, cy: -6, r: 9, fill: '#ffc52e', stroke: '#8a6a1c', 'stroke-width': 2 }), sv('path', { d: 'M30 -2l8 2', stroke: '#fff4c8', 'stroke-width': 3 })); for (let i = 0; i < 6; i++) g.append(sv('path', { d: `M${-18 + i * 7} -14l2 -7`, stroke: '#fff4c8', 'stroke-width': 2 })); },
            g => { g.append(sv('circle', { r: 16, fill: 'none', stroke: '#ffc52e', 'stroke-width': 7 }), sv('circle', { r: 16, fill: 'none', stroke: '#fff4c8', 'stroke-width': 1.5 })); },
            g => { g.append(sv('rect', { x: -22, y: -12, width: 44, height: 22, rx: 3, fill: '#8f9cc0', stroke: '#eef2fb', 'stroke-width': 2 }), sv('rect', { x: -4, y: 10, width: 8, height: 22, fill: '#8a5a2c' })); }];
          const N = ['ein goldener Eber', 'ein Ring, der Gold vermehrt', 'Thors Hammer'];
          let n = 0, t = 0, burst = 0;
          ctx.add({ tick(dt) { t += dt; burst = Math.max(0, burst - dt); feuer.setAttribute('r', (46 + 6 * Math.sin(t * 9)).toFixed(1)); funken.forEach((c, i) => { const k = (t * 2 + i / 6) % 1; c.setAttribute('cx', (210 + (i - 2.5) * 14 * k).toFixed(1)); c.setAttribute('cy', (124 - 50 * k + 40 * k * k).toFixed(1)); c.setAttribute('opacity', burst > 0 ? (1 - k).toFixed(2) : 0); }); } });
          sbtn(ctx, 'Schmieden', b => { if (n >= 3) return; burst = 1; const g = sv('g', { transform: `translate(${300 + n * 0} ${50 + n * 50}) scale(.1)` }); SCH[n](g); s.append(g); const nn = n; play(ctx, 0.6, k => g.setAttribute('transform', `translate(330 ${40 + nn * 52}) scale(${lerp(0.1, 0.9, k).toFixed(2)})`)); ctx.cap(N[n] + '.' + (n === 2 ? ' Die Zwerge haben die Wette gewonnen.' : '')); n++; if (n === 3) b.disabled = true; });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er steht nicht zu seiner Niederlage.', ok: 1 }, { t: 'Er hat viel zu wenig gewettet.', fb: 'Es geht nicht um den Einsatz, sondern darum, was er nach dem Verlieren tut.' }, { t: 'Die Zwerge haben schlecht geschmiedet.', fb: 'Sie schmiedeten sogar Thors Hammer. Sie haben gewonnen.' }],
          ok: 'Nach der Edda des Snorri Sturluson. Wer eine Wette eingeht, muss auch zum Verlieren bereit sein.' })
      },
      { id: 'k3c2', pts: 2,
        q: 'Ehrlich oder unehrlich? Sortiere.',
        how: 'Tippe auf die Karten.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Fächer aus Spielkarten liegt verdeckt auf dem Tisch');
          s.append(sv('rect', { x: 20, y: 20, width: 380, height: 130, rx: 16, fill: '#2f6a3f', stroke: '#5fd17a', 'stroke-width': 2 }));
          const K = [0, 1, 2, 3, 4].map(i => { const g = sv('g', { transform: `translate(210 140) rotate(${-30 + i * 15})`, style: 'transition:transform .4s' }), r = sv('rect', { x: -22, y: -100, width: 44, height: 64, rx: 5, fill: '#5a3a8a', stroke: '#eef2fb', 'stroke-width': 2 }), sym = sv('text', { x: 0, y: -60, 'text-anchor': 'middle', style: 'font:700 24px var(--f-display);fill:#d94a4a', opacity: 0, text: ['♥', '♦', '♥', '♦', '♥'][i] }); g.append(r, sym); s.append(g); tap(g, () => { const auf = sym.getAttribute('opacity') === '1'; r.setAttribute('fill', auf ? '#5a3a8a' : '#eef2fb'); sym.setAttribute('opacity', auf ? 0 : 1); ctx.cap(auf ? 'Wieder verdeckt.' : 'Eine eigene Karte darf man anschauen, die der anderen nicht.'); }, 'Karte ' + (i + 1)); return g; });
          return s;
        },
        ui: Task.classify({ cats: ['ehrlich', 'unehrlich'],
          items: [{ t: 'zugeben, dass man einen Fehler gemacht hat, auch wenn es Punkte kostet', a: 0 }, { t: 'heimlich eine Figur ein Feld weiterschieben', a: 1 }, { t: 'sagen, dass der Ball im Aus war', a: 0 }, { t: 'beim Verstecken mitzählen und dabei schon schauen', a: 1 }, { t: 'die Karten der anderen nicht anschauen', a: 0 }, { t: 'beim Zählen der Punkte etwas dazurechnen', a: 1 }],
          ok: 'Ehrliche Spieler machen ein Spiel erst schön. Man kann ihnen vertrauen.' })
      }
    ]
  },
  {
    block: 2, title: 'Spielen ohne Sieger', sub: 'E5 3',
    steps: [
      { id: 'k3d1e', pts: 1, ein: 1,
        q: 'Bei einem Spiel gewinnen alle zusammen oder keiner. Wie nennt man so ein Spiel?',
        how: 'Baut den Turm gemeinsam.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Vier Spielende tragen reihum Bausteine zu einem gemeinsamen Turm');
          s.append(sv('rect', { x: 0, y: 184, width: 420, height: 16, fill: '#3a2a20' }), sv('path', { d: 'M186 148H234V153H186ZM190 153V184H194V153ZM226 153V184H230V153Z', fill: '#8a5a34' })); const turm = sv('g', {}); s.append(turm);
          const X = [40, 96, 324, 380], F = X.map((x, i) => figurSeite(s, x, 184 + i % 2, FARB[i], 1.55, 'steht', { links: i > 1 })), st = (i, x, y) => sv('rect', { x: x - 14, y: y - 5.6, width: 28, height: 5.6, rx: 1, fill: FARB[i], stroke: '#0d1630', 'stroke-width': 1 });
          const B = F.map((f, i) => { const m = i > 1 ? -1 : 1, b = sv('rect', { x: m * 15 - 9, y: -30, width: 18, height: 3.8, rx: .7, fill: FARB[i] }); gegen(f, b); greif(f, [m * 12.5, -26], [m * 9.5, -25.6]); return b; }), hoch = tx(s, 210, 24, '', 'y'); let n = 0;
          sbtn(ctx, 'Weiterbauen', b => { if (n >= 8) return; b.disabled = true; const i = n % 4, m = i > 1 ? -1 : 1, f = F[i], zu = 210 - m * 23, top = 148 - n * 5.6, y1 = (top - 184) / 1.55, y0 = -26.2; let da = false; s.insertBefore(turm, null); s.append(f);
            play(ctx, 1.7, k => { const u = k < 0.45 ? ease(k / 0.45) : k < 0.6 ? 1 : 1 - ease((k - 0.6) / 0.4), x = lerp(X[i], zu, u), v = k < 0.45 ? k / 0.45 : k < 0.6 ? 1 : 0, y = lerp(y0, y1, ease(Math.max(0, (v - 0.4) / 0.6))); f.setAttribute('transform', `translate(${x.toFixed(1)} ${184 + i % 2}) scale(1.55)`);
              if (k < 0.6) { B[i].setAttribute('transform', `translate(0 ${(y - y0).toFixed(1)})`); greif(f, [m * 12.5, y + .3], [m * 9.5, y + .7]); } else { if (!da) { da = true; turm.append(st(i, 210, top)); B[i].style.display = 'none'; } greif(f, null); } },
              () => { n++; hoch.textContent = `${n} von 8 Steinen`; if (n + 3 < 8 || n <= 4) { B[i].style.display = ''; B[i].setAttribute('transform', ''); greif(f, [m * 12.5, -26], [m * 9.5, -25.6]); } if (n === 8) ctx.cap('Geschafft! Alle haben zusammen gewonnen.'); else b.disabled = false; }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'ein kooperatives Spiel', ok: 1 }, { t: 'ein Wettkampf', fb: 'Beim Wettkampf spielt man gegeneinander. Hier spielen alle miteinander.' }, { t: 'ein Glücksspiel', fb: 'Hier entscheidet nicht der Zufall, sondern die Zusammenarbeit.' }],
          ok: 'Kooperativ heißt: zusammenarbeiten. Gegner ist hier höchstens die Schwerkraft.' })
      },
      { id: 'k3d1', pts: 2,
        q: 'Es gibt viele Arten von Spielen. Was gehört zusammen?',
        how: 'Tippe auf die Kacheln.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Vier Kacheln: ein Spielbrett, ein Knobelwürfel, ein Pinsel und eine Theatermaske');
          const X = [55, 160, 265, 370]; X.forEach(x => s.append(sv('rect', { x: x - 46, y: 14, width: 92, height: 120, rx: 10, fill: '#0c0640', stroke: '#3f44a0' })));
          const G = [sv('g', {}), sv('g', {}), sv('g', {}), sv('g', {})];
          G[0].append(sv('rect', { x: 25, y: 44, width: 60, height: 60, fill: '#c8955a' })); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) G[0].append(sv('rect', { x: 25 + i * 15, y: 44 + j * 15, width: 15, height: 15, fill: '#6b4422' }));
          G[1].append(sv('path', { d: 'M140 60l20 -12 20 12v24l-20 12 -20 -12Z', fill: '#ff8a4c', stroke: '#0d1630', 'stroke-width': 1.5 }), sv('path', { d: 'M140 60l20 12 20 -12M160 72v24', stroke: '#0d1630', 'stroke-width': 1.5, fill: 'none' }), sv('path', { d: 'M140 60l20 12v24l-20 -12Z', fill: '#5aa2ff' }), sv('path', { d: 'M180 60l-20 12v24l20 -12Z', fill: '#5fd17a' }));
          G[2].append(sv('path', { d: 'M248 110L280 50', stroke: '#8a5a2c', 'stroke-width': 6, 'stroke-linecap': 'round' }), sv('path', { d: 'M276 46q8 -14 14 -4l-6 10Z', fill: '#ff6f9f' }));
          const malstrich = sv('path', { d: 'M236 118q20 -10 40 0', stroke: '#ff6f9f', 'stroke-width': 4, fill: 'none', opacity: 0 }); G[2].append(malstrich);
          G[3].append(sv('path', { d: 'M346 50q24 -8 48 0v24c0 20 -48 20 -48 0Z', fill: '#eef2fb', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('ellipse', { cx: 360, cy: 66, rx: 5, ry: 4, fill: '#1a1f30' }), sv('ellipse', { cx: 380, cy: 66, rx: 5, ry: 4, fill: '#1a1f30' }), sv('path', { d: 'M360 84q10 8 20 0', stroke: '#1a1f30', 'stroke-width': 2.5, fill: 'none' }));
          G.forEach((g, i) => { g.prepend(sv('rect', { x: X[i] - 46, y: 14, width: 92, height: 120, fill: 'transparent' })); s.append(g); });
          const N = ['Am Tisch nach festen Regeln: ein Brettspiel.', 'Knobeln: Wie dreht man den Würfel richtig?', 'Malen, bauen, erfinden.', 'In eine Rolle schlüpfen.'];
          G.forEach((g, i) => tap(g, () => { ctx.cap(N[i]); if (i === 2) malstrich.setAttribute('opacity', 1); if (i === 1) { g.style.transition = 'transform .5s'; g.style.transformOrigin = '160px 72px'; g.style.transform = 'rotate(120deg)'; ctx.later(() => { g.style.transform = ''; }, 600); } }, 'Kachel ' + (i + 1)));
          return s;
        },
        ui: Task.match({
          pairs: [['Gesellschaftsspiel', 'Mehrere spielen am Tisch nach festen Regeln.'], ['Denkspiel', 'Rätsel lösen, knobeln, Schach'], ['kreatives Spiel', 'malen, bauen, etwas Neues erfinden'], ['Theaterspiel', 'in eine Rolle schlüpfen und sie spielen']],
          ok: 'Nicht jedes Spiel braucht Sieger. Viele machen gerade deshalb Spaß.' })
      },
      { id: 'k3d2', pts: 2,
        q: 'Was ist das Besondere an Spielen ohne Wettbewerb?',
        how: 'Legt das Bild zusammen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Vier Figuren tragen je ein Puzzleteil und halten sie in der Mitte zu einem Stern zusammen');
          s.append(sv('rect', { x: 0, y: 176, width: 420, height: 14, fill: '#2a2a3a' })); const glanz = sv('circle', { cx: 210, cy: 116, r: 0, fill: glowDef(s, '#fff4c8', gid('g')) }); s.append(glanz);
          const Q = [[392, 178, 256, 1, 0, 238, 108], [330, 183, 240, 1, 1, 224, 136], [90, 183, 180, 0, 2, 196, 136], [28, 178, 164, 0, 3, 182, 108]];
          const T = Q.map(([x, y, x1, l, i]) => { const g = sv('g', {}), a0 = i * Math.PI / 2 - Math.PI / 2; let d = 'M0 0'; for (let j = 0; j <= 4; j++) { const a = a0 + j * Math.PI / 8, r = j % 2 ? 18 : 44; d += `L${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; } g.append(sv('path', { d: d + 'Z', fill: FARB[i], stroke: '#0d1630', 'stroke-width': 1.5 })); s.append(g); return g; });
          const F = [0, 3, 1, 2].reduce((o, i) => { const [x, y, , l] = Q[i]; o[i] = figurSeite(s, x, y, FARB[i], 1.6, 'steht', { links: l }); return o; }, []);
          const set = k => Q.forEach(([x, y, x1, l, i, hx, hy], n) => { const u = ease(k), X = lerp(x, x1, u), px = hx - x1, w = lerp((y - 44) - hy, 0, u); F[n].setAttribute('transform', `translate(${X.toFixed(1)} ${y}) scale(1.6)`); T[n].setAttribute('transform', `translate(${(210 + X - x1).toFixed(1)} ${(116 + w).toFixed(1)})`); greif(F[n], [px / 1.6, (hy + w - y) / 1.6]); }); set(0);
          sbtn(ctx, 'Zusammenlegen', b => { b.disabled = true; play(ctx, 2, set, () => { play(ctx, 0.8, k => glanz.setAttribute('r', (74 * k).toFixed(1))); ctx.cap('Ein Stern, den keiner allein hätte legen können.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Alle arbeiten zusammen, und keiner muss verlieren.', ok: 1 }, { t: 'Sie sind langweilig, weil es keine Sieger gibt.', fb: 'Viele finden gerade das schön: Man freut sich gemeinsam.' }, { t: 'Man darf schummeln.', fb: 'Auch hier gelten Regeln, und Ehrlichkeit zählt.' }],
          ok: 'Gemeinsam zu spielen stärkt die Gruppe. Jeder trägt etwas bei.' })
      }
    ]
  },
  {
    block: 2, title: 'Ein eigenes Spiel erfinden', sub: 'E5 3',
    steps: [
      { id: 'k3e1e', pts: 1, ein: 1,
        q: 'Ihr erfindet ein neues Spiel. In welcher Reihenfolge geht ihr vor?',
        how: 'Tippe auf die Zeichen im Kreislauf.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Kreislauf aus vier Zeichen: Glühbirne, Würfel, Werkzeug und Stern');
          const cx = 210, cy = 95, r = 66;
          s.append(sv('circle', { cx, cy, r, fill: 'none', stroke: '#5058b0', 'stroke-width': 3, 'stroke-dasharray': '6 6' }));
          const Z = [
            g => { g.append(sv('path', { d: 'M0 -14a10 10 0 0 1 6 18v4h-12v-4a10 10 0 0 1 6 -18Z', fill: '#ffc52e' }), sv('rect', { x: -5, y: 10, width: 10, height: 4, fill: '#9aa6c4' })); },
            g => { g.append(sv('rect', { x: -12, y: -12, width: 24, height: 24, rx: 4, fill: '#eef2fb' }), sv('circle', { cx: -5, cy: -5, r: 2.4, fill: '#1a1f30' }), sv('circle', { cx: 5, cy: 5, r: 2.4, fill: '#1a1f30' })); },
            g => { g.append(sv('path', { d: 'M-10 12L8 -6', stroke: '#9aa6c4', 'stroke-width': 5, 'stroke-linecap': 'round' }), sv('path', { d: 'M4 -14a8 8 0 1 0 10 10l-6 -2 -2 -6Z', fill: '#9aa6c4' })); },
            g => g.append(sv('path', { d: starPath(0, 0, 14, 6, 5), fill: '#ffc52e' }))];
          const G = Z.map((f, i) => { const a = -Math.PI / 2 + i * Math.PI / 2, g = sv('g', { transform: `translate(${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)})` }); g.append(sv('circle', { r: 22, fill: '#1b1070', stroke: '#5058b0', 'stroke-width': 2 })); f(g); s.append(g); return g; });
          const pfeil = sv('path', { d: starPath(0, 0, 7, 3, 3), fill: '#ff8a4c' }); s.append(pfeil);
          let t = 0; ctx.add({ tick(dt) { if (REDUCED) return; t += dt * 0.6; pfeil.setAttribute('transform', `translate(${(cx + r * Math.cos(t - Math.PI / 2)).toFixed(1)} ${(cy + r * Math.sin(t - Math.PI / 2)).toFixed(1)}) rotate(${(t * 180 / Math.PI + 90).toFixed(0)})`); } });
          G.forEach((g, i) => tap(g, () => ctx.cap(['Eine Idee!', 'Ausprobieren …', 'Etwas klappt nicht: nachbessern.', 'Am Ende: Wie gut ist es geworden?'][i]), 'Zeichen ' + (i + 1)));
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]',
          chips: [C('e', 'Spiel erfinden'), C('p', 'ausprobieren'), C('w', 'weiterentwickeln'), C('b', 'fertiges Spiel bewerten')], want: ['e', 'p', 'w', 'b'],
          ok: 'Und oft beginnt der Kreis von vorn: Aus der Bewertung entstehen neue Ideen.' })
      },
      { id: 'k3e1', pts: 2,
        q: 'Wie viele Regeln braucht ein gutes Spiel? Was macht ein gutes Spiel aus?',
        how: 'Verändere die Zahl der Regeln.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Messgerät für Spielfreude; die Nadel steigt und fällt mit der Zahl der Regeln');
          s.append(sv('path', { d: 'M90 170A120 120 0 0 1 330 170', fill: 'none', stroke: '#3f44a0', 'stroke-width': 22 }));
          s.append(sv('path', { d: 'M90 170A120 120 0 0 1 130 80', fill: 'none', stroke: '#ff8a80', 'stroke-width': 22, opacity: 0.6 }), sv('path', { d: 'M130 80A120 120 0 0 1 290 80', fill: 'none', stroke: '#5fd17a', 'stroke-width': 22, opacity: 0.6 }), sv('path', { d: 'M290 80A120 120 0 0 1 330 170', fill: 'none', stroke: '#ff8a80', 'stroke-width': 22, opacity: 0.6 }));
          tx(s, 210, 186, 'Spielfreude', 'b sm');
          const nadel = sv('path', { d: 'M210 170L210 70', stroke: '#ffc52e', 'stroke-width': 4, 'stroke-linecap': 'round', style: 'transition:transform .4s;transform-origin:210px 170px' }); s.append(nadel, sv('circle', { cx: 210, cy: 170, r: 8, fill: '#ffc52e' }));
          const karten = sv('g', {}); s.append(karten);
          const set = n => { const f = Math.exp(-((n - 4) ** 2) / 8); const a = n < 4 ? -80 + 80 * f : 80 - 80 * f; nadel.style.transform = `rotate(${a.toFixed(0)}deg)`;
            karten.innerHTML = ''; for (let i = 0; i < n; i++) karten.append(sv('rect', { x: 360 + (i % 3) * 14, y: 20 + Math.floor(i / 3) * 18, width: 12, height: 15, rx: 2, fill: '#eef2fb', stroke: '#8f9cc0' }));
            ctx.cap(n <= 1 ? 'Kaum Regeln: Jeder macht, was er will.' : n >= 9 ? 'So viele Regeln, dass keiner mehr durchblickt.' : n >= 3 && n <= 5 ? 'Genau richtig: klar und spannend.' : ''); };
          slider(ctx, { label: 'Regeln', min: 0, max: 12, step: 1, value: 0, fmt: n => n + (n === 1 ? ' Regel' : ' Regeln'), on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es lässt sich gut spielen und macht allen Spaß.', ok: 1 }, { t: 'Je mehr Regeln es gibt, desto besser wird das Spiel.', fb: 'Dreh den Regler ganz nach rechts: Die Spielfreude sinkt.' }, { t: 'Es muss möglichst lange dauern.', fb: 'Lange Spiele können langweilig werden. Auf etwas anderes kommt es an.' }],
          ok: 'Durchführbarkeit und Spielfreude: Daran misst man ein neues Spiel.' })
      },
      { id: 'k3e2', pts: 2,
        q: 'Ihr bewertet euer neues Spiel. Gehört das Merkmal zur Durchführbarkeit oder zur Spielfreude?',
        how: 'Vergib Sterne.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Zeilen mit je fünf Sternen: Durchführbarkeit und Spielfreude');
          [['Durchführbarkeit', 50], ['Spielfreude', 110]].forEach(([n, y], r) => { tx(s, 30, y + 5, n, 'b sm', 'start'); for (let i = 0; i < 5; i++) { const st = sv('path', { d: starPath(200 + i * 40, y, 14, 6, 5), fill: '#3f44a0', stroke: '#ffc52e', 'stroke-width': 1.5 }); s.append(st); tapZone(s, 180 + i * 40, y - 20, 40, 40, () => { [...s.querySelectorAll(`path[data-r="${r}"]`)].forEach((p, j) => p.setAttribute('fill', j <= i ? '#ffc52e' : '#3f44a0')); ctx.cap(`${n}: ${i + 1} von 5 Sternen`); }, `${n} ${i + 1} Sterne`); st.setAttribute('data-r', r); } });
          return s;
        },
        ui: Task.classify({ cats: ['Durchführbarkeit', 'Spielfreude'],
          items: [{ t: 'Die Regeln passen auf eine Karte.', a: 0 }, { t: 'Alle wollen gleich noch eine Runde.', a: 1 }, { t: 'Man braucht nur Würfel und Papier.', a: 0 }, { t: 'Auch wer verliert, hat viel gelacht.', a: 1 }, { t: 'Eine Runde dauert höchstens 20 Minuten.', a: 0 }, { t: 'Jeder ist oft am Zug.', a: 1 }],
          ok: 'Ein gutes Spiel muss funktionieren und Freude machen. Erst beides zusammen überzeugt.' })
      }
    ]
  }
);