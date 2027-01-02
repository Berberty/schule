'use strict';/*teil*/

/* ================= Ethik 5 · Lernbereich 4: Feste ================= */
function HERO4(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Eine Lampionkette schaukelt im Abendwind, am Himmel blüht ein Feuerwerk');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 40, 10, 10, 580, 140, 31);
  s.append(sv('path', { d: 'M0 260Q300 236 600 260V300H0Z', fill: '#0f1d3a' }));
  const seil = sv('path', { fill: 'none', stroke: '#8f9cc0', 'stroke-width': 2 }); s.append(seil);
  const L = [0, 1, 2, 3, 4, 5, 6].map(i => { const g = sv('g', {}); g.append(sv('circle', { r: 26, fill: glowDef(s, FARB[i % 6], gid('l')) }), sv('ellipse', { rx: 15, ry: 18, fill: FARB[i % 6], opacity: 0.9 }), sv('path', { d: 'M-15 0h30M-12 -10h24M-12 10h24', stroke: '#0d1630', 'stroke-width': 1, opacity: 0.4 })); s.append(g); return g; });
  const FW = []; for (let i = 0; i < 16; i++) { const p = sv('circle', { r: 2.6, fill: '#ffc52e', opacity: 0 }); s.append(p); FW.push(p); }
  host.append(el('div', { class: 'sc-cap', text: 'Feste: Höhepunkte im Alltag.' }));
  const put = t => { const w = 6 * Math.sin(t * 1.2); seil.setAttribute('d', `M40 110Q300 ${(170 + w).toFixed(1)} 560 110`); L.forEach((g, i) => { const k = (i + 1) / 8, x = 40 + 520 * k, y = 110 + 2 * (60 + w) * k * (1 - k) * 2 + 20; g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(4 * Math.sin(t * 1.5 + i)).toFixed(1)})`); }); };
  put(0); if (REDUCED) return;
  ctx.add({ t: 0, tick(dt) { this.t += dt; put(this.t); const k = (this.t % 3) / 1.4; FW.forEach((p, i) => { const a = i * Math.PI / 8; p.setAttribute('cx', (430 + 60 * Math.min(k, 1) * Math.cos(a)).toFixed(1)); p.setAttribute('cy', (60 + 60 * Math.min(k, 1) * Math.sin(a) + 20 * k * k).toFixed(1)); p.setAttribute('opacity', k < 1.3 ? Math.max(0, 1 - k * 0.7).toFixed(2) : 0); p.setAttribute('fill', i % 2 ? '#ffc52e' : '#ff6f9f'); }); } });
}

ALLCOURSE.push(
  {
    block: 3, title: 'Warum wir feiern', sub: 'E5 4',
    steps: [
      { id: 'k4a1e', pts: 1, ein: 1,
        q: 'Jedes Fest hat einen Anlass. Was gehört zusammen?',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Vier Bilder: ein Kuchen mit Kerzen, ein Erntekorb, ein Riesenrad und zwei Ringe');
          const X = [55, 160, 265, 370]; X.forEach(x => s.append(sv('rect', { x: x - 46, y: 14, width: 92, height: 130, rx: 10, fill: '#0c0640', stroke: '#3f44a0' })));
          const kuchen = sv('g', {}); kuchen.append(sv('rect', { x: 25, y: 90, width: 60, height: 34, rx: 4, fill: '#c8955a' }), sv('path', { d: 'M25 98q7 6 15 0t15 0 15 0 15 0', fill: 'none', stroke: '#ff9fb8', 'stroke-width': 5 })); s.append(kuchen);
          const fl = [40, 55, 70].map(x => { s.append(sv('rect', { x: x - 2, y: 70, width: 4, height: 20, fill: '#a58bff' })); const f = sv('path', { d: `M${x} 58c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8Z`, fill: '#ffc52e' }); s.append(f); return f; });
          s.append(sv('path', { d: 'M130 96h60l-8 30h-44Z', fill: '#a8723c', stroke: '#6b4422', 'stroke-width': 2 }), sv('circle', { cx: 148, cy: 90, r: 10, fill: '#ff8a4c' }), sv('circle', { cx: 168, cy: 88, r: 8, fill: '#d94a4a' }));
          for (let i = 0; i < 5; i++) s.append(sv('path', { d: `M${140 + i * 8} 92l-4 -30`, stroke: '#e8c66a', 'stroke-width': 2 }));
          const rad = sv('g', { transform: 'translate(265 74)' }); rad.append(sv('circle', { r: 38, fill: 'none', stroke: '#8f9cc0', 'stroke-width': 2.5 })); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; rad.append(sv('path', { d: `M0 0L${(38 * Math.cos(a)).toFixed(1)} ${(38 * Math.sin(a)).toFixed(1)}`, stroke: '#8f9cc0', 'stroke-width': 1.5 }), sv('rect', { x: (38 * Math.cos(a) - 5).toFixed(1), y: (38 * Math.sin(a) - 4).toFixed(1), width: 10, height: 8, rx: 2, fill: FARB[i % 6] })); } s.append(sv('path', { d: 'M245 130L265 74L285 130', stroke: '#8f9cc0', 'stroke-width': 3, fill: 'none' }), rad);
          s.append(sv('circle', { cx: 358, cy: 82, r: 18, fill: 'none', stroke: '#ffc52e', 'stroke-width': 5 }), sv('circle', { cx: 382, cy: 82, r: 18, fill: 'none', stroke: '#e0c070', 'stroke-width': 5 }));
          let t = 0, dreh = 0, an = false; ctx.add({ tick(dt) { t += dt; dreh += dt * 0.6; rad.setAttribute('transform', `translate(265 74) rotate(${(REDUCED ? 0 : dreh * 30).toFixed(1)})`); fl.forEach((f, i) => f.setAttribute('opacity', an ? (0.7 + 0.3 * Math.sin(t * 12 + i)).toFixed(2) : 0)); } });
          const N = ['Kerzen auspusten und sich etwas wünschen.', 'Äpfel, Kürbis, Ähren: Die Ernte ist da.', 'Musik, Buden, Riesenrad: Die ganze Stadt feiert.', 'Zwei Ringe: ein Versprechen fürs Leben.'];
          X.forEach((x, i) => { const r = sv('rect', { x: x - 46, y: 14, width: 92, height: 130, rx: 10, fill: 'transparent' }); s.append(r); tap(r, () => { if (i === 0) an = true; ctx.cap(N[i]); }, 'Bild ' + (i + 1)); });
          return s;
        },
        ui: Task.match({
          pairs: [['Jemand wird ein Jahr älter.', 'Geburtstag'], ['Die Ernte ist eingebracht.', 'Erntedankfest'], ['Eine ganze Stadt feiert zusammen.', 'Stadtfest'], ['Zwei Menschen heiraten.', 'Hochzeit']],
          ok: 'Private Feste, Feste im Jahreslauf, Feste der Religionen: Anlässe gibt es viele.' })
      },
      { id: 'k4a1', pts: 2,
        q: 'Was macht ein Fest zum Fest?',
        how: 'Geh Tag für Tag durch den Monat.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Linie über dreißig Tage: lauter gleiche Alltage und ein Tag, der herausragt');
          s.append(sv('path', { d: 'M30 150H400', stroke: '#5058b0', 'stroke-width': 2 }));
          const H = i => i === 20 ? 110 : 20 + 6 * Math.sin(i * 1.7);
          for (let i = 0; i < 30; i++) s.append(sv('rect', { x: 34 + i * 12, y: 150 - H(i), width: 8, height: H(i), rx: 2, fill: i === 20 ? '#ffc52e' : '#5a6a9a' }));
          const marke = sv('path', { d: 'M0 0l-6 -10h12Z', fill: '#ff8a4c' }); s.append(marke);
          const FW = []; for (let i = 0; i < 12; i++) { const p = sv('circle', { r: 2.4, fill: FARB[i % 6], opacity: 0 }); s.append(p); FW.push(p); }
          const set = d => { marke.setAttribute('transform', `translate(${38 + d * 12} 162) rotate(180)`); if (d === 20) play(ctx, 1, k => FW.forEach((p, i) => { const a = i * Math.PI / 6; p.setAttribute('cx', (278 + 40 * k * Math.cos(a)).toFixed(1)); p.setAttribute('cy', (24 + 30 * k * Math.sin(a)).toFixed(1)); p.setAttribute('opacity', (1 - k).toFixed(2)); })); ctx.cap(d === 20 ? 'Heute ist Fest!' : 'Ein ganz normaler Tag.'); };
          slider(ctx, { label: 'Tag', min: 0, max: 29, step: 1, value: 0, fmt: d => (d + 1) + '. Tag', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Man feiert gemeinsam einen besonderen Anlass.', ok: 1 }, { t: 'Es muss viel Geld kosten.', fb: 'Viele schöne Feste kosten wenig. Darauf kommt es nicht an.' }, { t: 'Man hat frei, kann ausschlafen und muss nichts tun.', fb: 'Frei hat man auch am Wochenende. Ein Fest ist mehr.' }],
          ok: 'Ein Fest ist ein Höhepunkt: Man bereitet es vor, freut sich darauf und erinnert sich lange daran.' })
      },
      { id: 'k4a2', pts: 2,
        q: 'Wofür danken Menschen beim Erntedankfest?',
        how: 'Fülle den Korb.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein leerer Korb, in den nacheinander Äpfel, ein Kürbis, Brot und Trauben gelegt werden');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#2a2040' }), sv('rect', { x: 0, y: 160, width: 420, height: 30, fill: '#5a3a20' }));
          const korbHinten = sv('path', { d: 'M140 110h140', stroke: '#a8723c', 'stroke-width': 4 }); s.append(korbHinten);
          const inhalt = sv('g', {}); s.append(inhalt);
          s.append(sv('path', { d: 'M130 110h160l-20 56h-120Z', fill: '#a8723c', stroke: '#6b4422', 'stroke-width': 2.5 })); for (let i = 0; i < 4; i++) s.append(sv('path', { d: `M${136 + i * 4} ${122 + i * 12}h${148 - i * 8}`, stroke: '#6b4422', 'stroke-width': 1.5 }));
          s.append(sv('path', { d: 'M150 110C150 50 270 50 270 110', fill: 'none', stroke: '#a8723c', 'stroke-width': 6 }));
          const D = [
            g => { [[170, 100], [186, 104]].forEach(([x, y]) => g.append(sv('circle', { cx: x, cy: y, r: 11, fill: '#d94a4a' }))); },
            g => g.append(sv('ellipse', { cx: 218, cy: 98, rx: 22, ry: 16, fill: '#ff8a4c', stroke: '#a85a2c', 'stroke-width': 2 }), sv('path', { d: 'M218 82v-6', stroke: '#4fa45f', 'stroke-width': 3 })),
            g => g.append(sv('ellipse', { cx: 252, cy: 100, rx: 20, ry: 11, fill: '#c8955a', stroke: '#6b4422', 'stroke-width': 1.5 })),
            g => { [[150, 96], [158, 102], [150, 106], [158, 110], [154, 116]].forEach(([x, y]) => g.append(sv('circle', { cx: x, cy: y, r: 5, fill: '#a58bff' }))); }];
          const N = ['Äpfel vom Baum', 'ein Kürbis vom Feld', 'Brot aus dem Korn', 'Trauben vom Weinberg'];
          let n = 0; sbtn(ctx, 'Ernten', b => { if (n >= 4) return; const g = sv('g', {}); D[n](g); inhalt.append(g); play(ctx, 0.6, k => g.setAttribute('transform', `translate(0 ${(-60 * (1 - k) * (1 - k)).toFixed(1)})`)); ctx.cap(N[n] + (n === 3 ? '. Der Korb ist voll.' : '.')); n++; if (n === 4) b.disabled = true; });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Für das, was die Erde wachsen ließ.', ok: 1 }, { t: 'Für Geschenke und neue Spielsachen.', fb: 'Schau in den Korb. Es geht um das, wovon wir leben.' }, { t: 'Für das Ende der Schulzeit.', fb: 'Erntedank liegt im Herbst und hat mit der Natur zu tun.' }],
          ok: 'Erntedank feiern Christen Anfang Oktober. Ein Erntefest kennen viele Kulturen, auch das Judentum mit dem Laubhüttenfest.' })
      }
    ]
  },
  {
    block: 3, title: 'Feste der Religionen', sub: 'E5 4',
    steps: [
      { id: 'k4b1e', pts: 1, ein: 1,
        q: 'Welches Fest gehört zu welcher Religion?',
        how: 'Tippe auf die Zeichen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Drei Zeichen: ein siebenarmiger Leuchter, ein Kreuz und eine Mondsichel mit Stern');
          const X = [80, 210, 340]; X.forEach(x => s.append(sv('rect', { x: x - 56, y: 14, width: 112, height: 120, rx: 12, fill: '#0c0640', stroke: '#3f44a0' })));
          const G = [sv('g', {}), sv('g', {}), sv('g', {})];
          [-24, -16, -8, 0, 8, 16, 24].forEach(d => { G[0].append(sv('path', { d: `M${80 + d} 56V${76 + Math.abs(d) * 0.6}`, stroke: '#e0c070', 'stroke-width': 3 }), sv('path', { d: `M${80 + d} 50c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6Z`, fill: '#ffc52e' })); });
          G[0].append(sv('path', { d: 'M56 76Q80 100 104 76M80 76V108M68 112h24', stroke: '#e0c070', 'stroke-width': 3, fill: 'none' }));
          G[1].append(sv('path', { d: 'M210 40V114M190 62H230', stroke: '#e0c070', 'stroke-width': 8, 'stroke-linecap': 'round' }));
          G[2].append(sv('circle', { cx: 334, cy: 74, r: 28, fill: '#e0c070' }), sv('circle', { cx: 346, cy: 68, r: 24, fill: '#0c0640' }), sv('path', { d: starPath(364, 76, 9, 4, 5), fill: '#e0c070' }));
          G.forEach((g, i) => { g.prepend(sv('rect', { x: X[i] - 56, y: 14, width: 112, height: 120, fill: 'transparent' })); s.append(g); });
          const lab = X.map(x => tx(s, x, 156, '', 'y sm'));
          const N = ['Judentum', 'Christentum', 'Islam'];
          G.forEach((g, i) => tap(g, () => { lab[i].textContent = N[i]; ctx.cap(['Die Menora, ein alter Leuchter des Judentums.', 'Das Kreuz, Zeichen der Christen.', 'Mondsichel und Stern, ein verbreitetes Zeichen des Islam.'][i]); }, N[i]));
          return s;
        },
        ui: Task.classify({ cats: ['Judentum', 'Christentum', 'Islam'],
          items: [{ t: 'Laubhüttenfest', a: 0 }, { t: 'Pessach', a: 0 }, { t: 'Weihnachten', a: 1 }, { t: 'Ostern', a: 1 }, { t: 'Fest des Fastenbrechens', a: 2 }, { t: 'Opferfest', a: 2 }],
          ok: 'Drei Religionen, viele Feste. Manche erinnern an dieselben alten Geschichten.' })
      },
      { id: 'k4b1', pts: 2,
        q: 'Beim Laubhüttenfest wohnen jüdische Familien eine Woche lang in Hütten mit einem Dach aus Zweigen. Woran erinnert das?',
        how: 'Deck das Dach mit Zweigen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine Hütte unter dem Sternenhimmel; das Dach wird mit Zweigen gedeckt, durch die man noch die Sterne sieht');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: nightDef(s, gid('n')) })); sky(ctx, s, 40, 0, 0, 420, 90, 8);
          s.append(sv('rect', { x: 0, y: 180, width: 420, height: 20, fill: '#5a4a30' }));
          s.append(sv('path', { d: 'M120 180V80M300 180V80M120 80H300', stroke: '#8a5a2c', 'stroke-width': 6 }), sv('rect', { x: 124, y: 100, width: 172, height: 80, fill: '#c8a87a', opacity: 0.25 }));
          s.append(sv('rect', { x: 170, y: 140, width: 80, height: 10, fill: '#a8723c' }), sv('path', { d: 'M180 150v30M240 150v30', stroke: '#8a5a2c', 'stroke-width': 4 }));
          const fl = [190, 230].map(x => { s.append(sv('rect', { x: x - 3, y: 126, width: 6, height: 14, fill: '#eef2fb' })); const f = sv('path', { d: `M${x} 114c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8Z`, fill: '#ffc52e' }); s.append(f); return f; });
          s.append(sv('circle', { cx: 210, cy: 120, r: 50, fill: glowDef(s, '#ffcf6a', gid('g')), opacity: 0.6 }));
          [[150, 160, '#d94a4a'], [196, 136, '#ff8a4c'], [270, 158, '#5fd17a']].forEach(([x, y, c]) => s.append(sv('circle', { cx: x, cy: y - 22, r: 6, fill: c })));
          const dach = sv('g', {}); s.append(dach);
          let n = 0; sbtn(ctx, 'Zweige auflegen', b => { if (n >= 6) return; const x = 128 + n * 28; const z = sv('path', { d: `M${x} 80l14 -6 14 6M${x + 6} 78l-4 -8M${x + 14} 75v-9M${x + 22} 78l4 -8`, stroke: '#4fa45f', 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none' }); dach.append(z); n++; ctx.cap(n === 6 ? 'Das Dach ist fertig, und doch sieht man noch die Sterne.' : 'Noch mehr Zweige.'); if (n === 6) b.disabled = true; });
          let t = 0; ctx.add({ tick(dt) { t += dt; fl.forEach((f, i) => f.setAttribute('opacity', (0.8 + 0.2 * Math.sin(t * 11 + i)).toFixed(2))); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'An die Wanderung des Volkes Israel durch die Wüste.', ok: 1 }, { t: 'An einen Campingurlaub.', fb: 'Das Fest ist schon sehr alt und erinnert an ein großes Ereignis.' }, { t: 'An den Bau des großen Tempels in der Stadt Jerusalem.', fb: 'Die Hütten sind gerade kein festes Haus. Sie erinnern an eine Wanderung.' }],
          ok: 'Das Laubhüttenfest ist zugleich ein Erntefest. Durch das Zweigdach sieht man die Sterne: Man lebt unter Gottes Himmel.' })
      },
      { id: 'k4b2', pts: 2,
        q: 'Im Monat Ramadan essen und trinken Muslime tagsüber nichts. Was feiern sie beim Fest des Fastenbrechens?',
        how: 'Lass die Sonne untergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Die Sonne wandert über den Himmel; nach Sonnenuntergang erscheinen auf dem Tisch Datteln und Wasser');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#2a66c8' }); s.append(sk);
          const sonne = sv('circle', { r: 18, fill: '#ffd75e' }); s.append(sonne);
          const mond = sv('path', { d: 'M360 30A16 16 0 1 0 360 62A12 12 0 1 1 360 30Z', fill: '#fff4c8', opacity: 0 }); s.append(mond);
          s.append(sv('rect', { x: 0, y: 150, width: 420, height: 50, fill: '#5a4a30' }), sv('rect', { x: 120, y: 140, width: 180, height: 12, rx: 3, fill: '#a8723c' }));
          const essen = sv('g', { opacity: 0, style: 'transition:opacity .6s' }); essen.append(sv('ellipse', { cx: 170, cy: 136, rx: 26, ry: 6, fill: '#eef2fb' })); [[160, 132], [170, 130], [180, 132]].forEach(([x, y]) => essen.append(sv('ellipse', { cx: x, cy: y, rx: 6, ry: 3.4, fill: '#6b3a1c' }))); essen.append(sv('path', { d: 'M236 118h20l-3 22h-14Z', fill: '#cfe3ff', stroke: '#eef2fb', 'stroke-width': 1.5 }), sv('path', { d: 'M238 126h16l-2 12h-12Z', fill: '#5a9cff' })); s.append(essen);
          const uhr = tx(s, 210, 24, '', 'y');
          const set = v => { const a = v / 10 * Math.PI; sonne.setAttribute('transform', `translate(${(40 + 340 * v / 10).toFixed(1)} ${(150 - 88 * Math.sin(a)).toFixed(1)})`); sonne.setAttribute('opacity', v < 10 ? 1 : 0); sk.setAttribute('fill', v < 8 ? '#2a66c8' : v < 10 ? '#8a4a6a' : '#0c0640'); mond.setAttribute('opacity', v === 10 ? 1 : 0); essen.setAttribute('opacity', v === 10 ? 1 : 0); uhr.textContent = v === 0 ? 'Sonnenaufgang: Das Fasten läuft schon' : v === 10 ? 'Sonnenuntergang' : 'tagsüber: fasten'; ctx.cap(v === 10 ? 'Jetzt wird das Fasten gebrochen, oft zuerst mit einer Dattel und einem Schluck Wasser.' : ''); };
          slider(ctx, { label: 'Tag', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'Morgen' : v === 10 ? 'Abend' : '…', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Das Ende des Fastenmonats mit Gebet und Festessen.', ok: 1 }, { t: 'Den Beginn des Ramadan und den ersten Fastentag.', fb: 'Das Fest steht am Ende, nicht am Anfang.' }, { t: 'Den Geburtstag des Propheten Mohammed.', fb: 'Das ist ein anderes Fest. Hier geht es um das Fasten.' }],
          ok: 'Weil es dabei viele Süßigkeiten gibt, heißt es in Deutschland oft auch Zuckerfest.' })
      },
      { id: 'k4b3', pts: 2,
        q: 'Das Ei ist ein Zeichen für Ostern. Warum?',
        how: 'Tippe auf das Ei.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Ei in einem Nest; beim Antippen bekommt es Risse, und ein Küken schlüpft');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#1c3a5a' }), sv('path', { d: 'M0 160Q210 140 420 160V190H0Z', fill: '#4f8f3f' }));
          s.append(sv('path', { d: 'M150 150C150 180 270 180 270 150C250 162 170 162 150 150Z', fill: '#c8955a', stroke: '#8a5a2c', 'stroke-width': 2 })); for (let i = 0; i < 6; i++) s.append(sv('path', { d: `M${160 + i * 18} 156l14 4`, stroke: '#8a5a2c', 'stroke-width': 2 }));
          const ei = sv('g', {}); ei.append(sv('path', { d: 'M210 70C186 70 176 110 180 130C184 150 236 150 240 130C244 110 234 70 210 70Z', fill: '#eef2fb', stroke: '#c8b89a', 'stroke-width': 2 })); s.append(ei);
          const riss = sv('path', { d: 'M184 110l8 -6 6 8 8 -8 6 8 8 -8 6 8 8 -6', fill: 'none', stroke: '#8a7a6a', 'stroke-width': 2, opacity: 0 }); s.append(riss);
          const oben = sv('path', { d: 'M184 110l8 -6 6 8 8 -8 6 8 8 -8 6 8 8 -6C236 80 226 70 210 70S184 80 184 110Z', fill: '#eef2fb', stroke: '#c8b89a', 'stroke-width': 2, opacity: 0 }); s.append(oben);
          const kueken = sv('g', { opacity: 0 }); kueken.append(sv('circle', { cx: 210, cy: 96, r: 16, fill: '#ffd75e' }), sv('circle', { cx: 216, cy: 92, r: 2, fill: '#1a1f30' }), sv('path', { d: 'M224 96l8 2-8 3Z', fill: '#ff8a4c' })); s.insertBefore(kueken, riss);
          const glanz = sv('circle', { cx: 210, cy: 100, r: 0, fill: glowDef(s, '#fff4c8', gid('g')) }); s.insertBefore(glanz, ei);
          let n = 0; tap(ei, () => { n++; if (n === 1) { riss.setAttribute('opacity', 1); ctx.cap('Ein Riss! Etwas regt sich darin.'); } else if (n === 2) { ei.setAttribute('opacity', 0); riss.setAttribute('opacity', 0); oben.setAttribute('opacity', 1); kueken.setAttribute('opacity', 1); play(ctx, 0.8, k => { oben.setAttribute('transform', `translate(${(20 * k).toFixed(1)} ${(-30 * k).toFixed(1)}) rotate(${(30 * k).toFixed(0)} 210 90)`); glanz.setAttribute('r', (80 * k).toFixed(1)); }, () => ctx.cap('Neues Leben bricht aus der harten Schale.')); } }, 'Ei');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil neues Leben daraus kommt: ein Bild der Auferstehung.', ok: 1 }, { t: 'Weil Eier im Frühling besonders billig sind.', fb: 'Am Preis liegt es nicht. Das Ei ist ein Bild.' }, { t: 'Weil der Osterhase sie schon immer im Garten versteckt.', fb: 'Der Osterhase ist ein späterer Brauch. Das Ei als Zeichen ist viel älter.' }],
          ok: 'Ostern ist das höchste Fest der Christen. Die Osterkerze bringt das Licht in die dunkle Kirche.' })
      },
      { id: 'k4b4', pts: 2,
        q: 'Feste haben ihre Zeichen. Welches Zeichen gehört zu welchem Fest?',
        how: 'Tippe auf die Zeichen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Vier Zeichen: Stern über einer Krippe, eine Osterkerze, ein Zweigdach und eine Schale mit Süßigkeiten');
          const X = [55, 160, 265, 370]; X.forEach(x => s.append(sv('rect', { x: x - 46, y: 14, width: 92, height: 120, rx: 10, fill: '#0c0640', stroke: '#3f44a0' })));
          const G = [0, 1, 2, 3].map(() => sv('g', {}));
          G[0].append(sv('path', { d: starPath(55, 44, 12, 4, 5), fill: '#ffc52e' }), sv('path', { d: 'M30 110l10 -26h30l10 26Z', fill: '#a8723c' }), sv('path', { d: 'M40 84l-6 -6M70 84l6 -6', stroke: '#e8c66a', 'stroke-width': 2 }));
          G[1].append(sv('rect', { x: 150, y: 56, width: 20, height: 62, rx: 2, fill: '#eef2fb' }), sv('path', { d: 'M160 66v24M152 76h16', stroke: '#d94a4a', 'stroke-width': 3 }), sv('path', { d: 'M160 36c5 6 7 10 7 13a7 7 0 0 1-14 0c0-3 2-7 7-13Z', fill: '#ffc52e' }));
          G[2].append(sv('path', { d: 'M230 118V70M300 118V70M226 70h78', stroke: '#8a5a2c', 'stroke-width': 4 }), sv('path', { d: 'M232 68l10 -8 10 8 10 -8 10 8 10 -8 10 8', stroke: '#4fa45f', 'stroke-width': 4, fill: 'none' }));
          G[3].append(sv('path', { d: 'M336 90h68c0 20 -14 28 -34 28s-34 -8 -34 -28Z', fill: '#5aa2ff' }), sv('circle', { cx: 356, cy: 84, r: 7, fill: '#ff6f9f' }), sv('circle', { cx: 372, cy: 80, r: 7, fill: '#ffc52e' }), sv('circle', { cx: 386, cy: 86, r: 7, fill: '#5fd17a' }));
          G.forEach((g, i) => { g.prepend(sv('rect', { x: X[i] - 46, y: 14, width: 92, height: 120, fill: 'transparent' })); s.append(g); });
          const N = ['Ein Stern und eine Futterkrippe.', 'Eine Kerze mit Kreuz.', 'Ein Dach aus Zweigen.', 'Süßes zum Ende des Fastens.'];
          G.forEach((g, i) => tap(g, () => { ctx.cap(N[i]); g.style.transition = 'transform .2s'; g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center'; g.style.transform = 'scale(1.1)'; ctx.later(() => { g.style.transform = ''; }, 250); }, 'Zeichen ' + (i + 1)));
          return s;
        },
        ui: Task.match({
          pairs: [['Stern und Krippe', 'Weihnachten'], ['Osterkerze', 'Ostern'], ['Dach aus Zweigen', 'Laubhüttenfest'], ['Süßigkeiten nach dem Fastenmonat', 'Fest des Fastenbrechens']],
          ok: 'Zeichen erzählen, was gefeiert wird. Wer sie kennt, versteht das Fest der anderen besser.' })
      }
    ]
  },
  {
    block: 3, title: 'Wenn andere feiern', sub: 'E5 4',
    steps: [
      { id: 'k4c1e', pts: 1, ein: 1,
        q: 'Deine Mitschülerin fastet im Ramadan. In der Pause gibt es Kuchen für alle. Was ist rücksichtsvoll?',
        how: 'Heb ein Stück auf.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Kuchen in Stücken auf einem Tisch; ein Stück wandert in eine kleine Schachtel');
          s.append(sv('rect', { x: 40, y: 120, width: 340, height: 12, rx: 3, fill: '#a8723c' }));
          s.append(sv('path', { d: 'M160 84L191.1 115.1A44 44 0 1 1 204 84Z', fill: '#c8955a', stroke: '#8a5a2c', 'stroke-width': 2 }), sv('path', { d: 'M160 84L185.5 109.5A36 36 0 1 1 196 84Z', fill: '#f3ead6' }));
          for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s.append(sv('path', { d: `M160 84L${(160 + 44 * Math.cos(a)).toFixed(1)} ${(84 + 44 * Math.sin(a)).toFixed(1)}`, stroke: '#8a5a2c', 'stroke-width': 1.5 })); }
          const st = sv('path', { d: 'M0 0L44 0A44 44 0 0 1 31.1 31.1Z', fill: '#d9b48a', stroke: '#8a5a2c', 'stroke-width': 1.5 }); s.append(st); st.setAttribute('transform', 'translate(160 84)');
          s.append(sv('rect', { x: 290, y: 80, width: 60, height: 40, rx: 4, fill: '#eef2fb', stroke: '#8f9cc0', 'stroke-width': 2 })); tx(s, 320, 64, 'für später', 'dim sm');
          const deckel = sv('rect', { x: 286, y: 74, width: 68, height: 8, rx: 3, fill: '#ff6f9f', opacity: 0 }); s.append(deckel);
          sbtn(ctx, 'Ein Stück aufheben', b => { b.disabled = true; play(ctx, 1.2, k => st.setAttribute('transform', `translate(${lerp(160, 300, ease(k)).toFixed(1)} ${(lerp(84, 85, k) - 40 * Math.sin(Math.PI * k)).toFixed(1)})`), () => { deckel.setAttribute('opacity', 1); ctx.cap('Ein Stück für nach Sonnenuntergang.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ihr ein Stück für den Abend aufheben und sie nicht drängen.', ok: 1 }, { t: 'Ihr sagen, ein kleines Stück zählt doch nicht.', fb: 'Für sie zählt es. Rücksicht heißt, ihre Entscheidung zu achten.' }, { t: 'Vor ihr extra genüsslich essen.', fb: 'Das ist gemein. So zeigt man keinen Respekt.' }],
          ok: 'Respekt zeigt sich in kleinen Gesten.' })
      },
      { id: 'k4c1', pts: 2,
        q: 'Märchen nach Grimm: Der König lädt nur zwölf der dreizehn weisen Frauen zum Fest ein, weil er nur zwölf goldene Teller hat. Was lehrt das Märchen?',
        how: 'Probiere beide Wege aus.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine Festtafel mit zwölf goldenen Tellern; ein dreizehnter Platz bleibt leer');
          const sk = sv('rect', { x: 0, y: 0, width: 420, height: 200, fill: '#2a2550', style: 'transition:fill .8s' }); s.append(sk);
          s.append(sv('rect', { x: 40, y: 110, width: 300, height: 40, rx: 6, fill: '#8a3a4a', stroke: '#c05a6a', 'stroke-width': 2 }));
          for (let i = 0; i < 12; i++) s.append(sv('ellipse', { cx: 58 + (i % 6) * 52, cy: i < 6 ? 120 : 140, rx: 14, ry: 5, fill: '#ffc52e', stroke: '#8a6a1c' }));
          const leer = sv('ellipse', { cx: 380, cy: 130, rx: 14, ry: 5, fill: 'none', stroke: '#8f9cc0', 'stroke-width': 2, 'stroke-dasharray': '4 3' }); s.append(leer); tx(s, 380, 160, 'Platz 13', 'dim sm');
          const wolke = sv('g', { opacity: 0, style: 'transition:opacity .8s' }); [[300, 50, 26], [330, 40, 30], [360, 54, 24]].forEach(([x, y, r]) => wolke.append(sv('circle', { cx: x, cy: y, r, fill: '#3a3a4a' }))); wolke.append(sv('path', { d: 'M328 70l-8 20 8 -2 -6 18', stroke: '#ffc52e', 'stroke-width': 3, fill: 'none' })); s.append(wolke);
          const spindel = sv('g', { opacity: 0, style: 'transition:opacity .8s' }); spindel.append(sv('path', { d: 'M330 100l6 -30 6 30Z', fill: '#c8a060' }), sv('path', { d: 'M336 70v-10', stroke: '#c8a060', 'stroke-width': 2 })); s.append(spindel);
          const teller = sv('ellipse', { cx: 380, cy: 130, rx: 14, ry: 5, fill: '#5aa2ff', stroke: '#2a4a8a', opacity: 0, style: 'transition:opacity .6s' }); s.append(teller);
          const sterne = sv('g', { opacity: 0, style: 'transition:opacity .8s' }); for (let i = 0; i < 6; i++) sterne.append(sv('path', { d: starPath(60 + i * 60, 40 + (i % 2) * 20, 6, 2.4, 5), fill: '#ffc52e' })); s.append(sterne);
          sbtn(ctx, 'Ohne die Dreizehnte', () => { teller.setAttribute('opacity', 0); sterne.setAttribute('opacity', 0); wolke.setAttribute('opacity', 1); spindel.setAttribute('opacity', 1); sk.setAttribute('fill', '#1a1420'); ctx.cap('Gekränkt erscheint die dreizehnte Frau und spricht einen bösen Fluch: die Spindel.'); });
          sbtn(ctx, 'Einen Teller dazustellen', () => { wolke.setAttribute('opacity', 0); spindel.setAttribute('opacity', 0); teller.setAttribute('opacity', 1); sterne.setAttribute('opacity', 1); sk.setAttribute('fill', '#2a3a70'); ctx.cap('Ein einfacher Teller, und alle feiern mit.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ein Fest gelingt, wenn niemand ausgeschlossen wird.', ok: 1 }, { t: 'Für ein Fest braucht man genug goldene Teller.', fb: 'Ein einfacher Teller hätte genügt. Es geht um etwas anderes.' }, { t: 'Weise Frauen sollte man nie einladen.', fb: 'Die zwölf anderen bringen gute Wünsche. Das Problem ist der Ausschluss.' }],
          ok: 'Eine Einladung, die einen ausschließt, verletzt. Manchmal braucht es nur einen Platz mehr.' })
      },
      { id: 'k4c2', pts: 2,
        q: 'Respektvoll oder respektlos? Sortiere.',
        how: 'Tippe auf die Grüße.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Grußkarten zu verschiedenen Festen, jede mit einem eigenen Gruß');
          const K = [['Frohe|Weihnachten!', '#d94a4a'], ['Chag|Sameach!', '#5aa2ff'], ['Eid|Mubarak!', '#5fd17a'], ['Frohe|Ostern!', '#ffc52e']];
          K.forEach(([g, c], i) => { const x = 58 + i * 101, kart = sv('g', { transform: `translate(${x} 80) rotate(${(i - 1.5) * 6})`, style: 'transition:transform .3s' }); kart.append(sv('rect', { x: -42, y: -50, width: 84, height: 100, rx: 8, fill: '#eef2fb', stroke: c, 'stroke-width': 4 }), sv('path', { d: starPath(0, -18, 14, 6, 5), fill: c })); g.split('|').forEach((z, j) => tx(kart, 0, 18 + j * 16, z, 'ink sm')); s.append(kart); tap(kart, () => { kart.style.transform = `translate(${x}px,70px) rotate(0deg) scale(1.08)`; ctx.later(() => { kart.style.transform = ''; }, 500); ctx.cap(['Christlich: Frohe Weihnachten!', 'Jüdisch, auf Hebräisch: Frohes Fest!', 'Muslimisch, auf Arabisch: Gesegnetes Fest!', 'Christlich: Frohe Ostern!'][i]); }, g.replace('|', ' ')); });
          return s;
        },
        ui: Task.classify({ cats: ['respektvoll', 'respektlos'],
          items: [{ t: 'beim Fest der Nachbarn fragen, was die Bräuche bedeuten', a: 0 }, { t: 'sich über fremde Speisen lustig machen', a: 1 }, { t: 'zum Fest des Fastenbrechens gratulieren', a: 0 }, { t: 'lästern, weil jemand kein Schweinefleisch isst', a: 1 }, { t: 'einen Gruß in der Sprache der Gäste lernen', a: 0 }, { t: 'ein Kind nicht einladen, weil es kein teures Geschenk mitbringen kann', a: 1 }],
          ok: 'Man muss nicht alles mitfeiern. Aber man kann achten, was anderen wichtig ist.' })
      }
    ]
  },
  {
    block: 3, title: 'Ein Fest planen', sub: 'E5 4',
    steps: [
      { id: 'k4d1e', pts: 1, ein: 1,
        q: 'Zum Klassenfest kommen 24 Gäste. Becher gibt es in Packungen zu 8 Stück. Wie viele Packungen braucht ihr?',
        how: 'Öffne mit dem Regler Packung um Packung.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Packungen mit je acht Bechern; die Becher stellen sich in Reihen auf');
          fachMarke(s, 6, 6, 'Mathematik 5 · Teilen');
          const B = []; for (let i = 0; i < 32; i++) { const b = sv('path', { d: 'M-7 -10h14l-2 18h-10Z', fill: FARB[Math.floor(i / 8) % 6], stroke: '#0d1630', 'stroke-width': 1 }); s.append(b); b.setAttribute('transform', `translate(${40 + (i % 12) * 26} ${70 + Math.floor(i / 12) * 34})`); b.setAttribute('opacity', 0); B.push(b); }
          const g = tx(s, 210, 182, '', 'y sm');
          qbox(ctx, s, 300, 4, 110, 'Packungen', '?', '3 Packungen');
          const set = v => { B.forEach((b, i) => b.setAttribute('opacity', i < v * 8 ? 1 : 0)); g.textContent = `${v * 8} Becher für 24 Gäste`; ctx.cap(v * 8 === 24 ? 'Genau richtig.' : v * 8 > 24 ? 'Jetzt sind es mehr als genug.' : ''); };
          slider(ctx, { label: 'Packungen', min: 0, max: 4, step: 1, value: 0, fmt: v => v + (v === 1 ? ' Packung' : ' Packungen'), on: set }); set(0);
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Packungen', post: '', v: 3, tol: 0, nopm: true, diag: v => v === 192 ? 'Hier wurde malgenommen. Wie oft passt 8 in 24?' : v === 32 ? 'Hier wurde addiert. Wie oft passt 8 in 24?' : v === 16 ? 'Hier wurde abgezogen. Wie oft passt 8 in 24?' : null,
          ok: `${Z(F('24', '8') + ' = 3')}. Drei Packungen, und jeder hat einen Becher.` })
      },
      { id: 'k4d1', pts: 2,
        q: 'Ihr plant ein Klassenfest. In welcher Reihenfolge geht ihr vor?',
        how: 'Hänge die Girlande auf.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Wimpelkette wird Wimpel für Wimpel aufgehängt');
          s.append(sv('path', { d: 'M20 30Q210 90 400 30', fill: 'none', stroke: '#8f9cc0', 'stroke-width': 2 }));
          const W = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const k = (i + 0.5) / 8, x = 20 + 380 * k, y = 30 + 4 * 60 * k * (1 - k) * 0.5 + 6; const p = sv('path', { d: `M${(x - 14).toFixed(1)} ${y.toFixed(1)}l14 34 14 -34Z`, fill: FARB[i % 6], opacity: 0, style: 'transition:opacity .3s' }); s.append(p); return p; });
          let n = 0; sbtn(ctx, 'Wimpel aufhängen', b => { if (n >= 8) return; W[n++].setAttribute('opacity', 1); if (n === 8) { b.disabled = true; ctx.cap('Der Raum ist geschmückt. Jetzt kann gefeiert werden.'); } });
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]<br>5. [[4]]',
          chips: [C('a', 'Anlass und Termin festlegen'), C('v', 'Aufgaben verteilen'), C('e', 'einkaufen und schmücken'), C('f', 'feiern'), C('r', 'aufräumen und zurückblicken')], want: ['a', 'v', 'e', 'f', 'r'],
          ok: 'Und beim Zurückblicken merkt man sich, was nächstes Mal noch besser geht.' })
      },
      { id: 'k4d2', pts: 2,
        q: 'Was gehört zu einem Fest, bei dem sich alle wohlfühlen?',
        how: 'Tippe auf die Teller am Buffet.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Buffet mit Tellern; jeder trägt ein kleines Schild');
          s.append(sv('rect', { x: 30, y: 110, width: 360, height: 14, rx: 3, fill: '#a8723c' }));
          const T = [['Gemüsespieße', 'vegetarisch', '#5fd17a'], ['Hähnchen', 'ohne Schweinefleisch', '#ff8a4c'], ['Obstsalat', 'ohne Nüsse', '#ff6f9f'], ['Kuchen', 'selbst gebacken', '#c8955a']];
          T.forEach(([n, schild, c], i) => { const x = 75 + i * 90, g = sv('g', {}); g.append(sv('ellipse', { cx: x, cy: 106, rx: 34, ry: 8, fill: '#eef2fb', stroke: '#8f9cc0' })); for (let j = 0; j < 4; j++) g.append(sv('circle', { cx: x - 15 + j * 10, cy: 98 - (j % 2) * 4, r: 6, fill: c })); const sch = sv('g', { opacity: 0, style: 'transition:opacity .3s' }); sch.append(sv('rect', { x: x - 42, y: 130, width: 84, height: 22, rx: 4, fill: '#1b1070', stroke: c })); tx(sch, x, 145, schild, 'sm'); g.append(sch); tx(g, x, 74, n, 'dim sm'); s.append(g); tap(g, () => { sch.setAttribute('opacity', 1); ctx.cap(`${n}: ${schild}.`); }, n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Alle helfen mit, und auf jeden wird Rücksicht genommen.', ok: 1 }, { t: 'Die Beliebtesten bestimmen Musik, Essen und Spiele.', fb: 'Dann fühlen sich viele nicht gemeint.' }, { t: 'Je teurer Essen und Geschenke sind, desto besser.', fb: 'Teuer schließt aus, wer wenig Geld hat. Mitmachen zählt mehr.' }],
          ok: 'Ein gutes Fest hat Platz für alle. Das ist seine schönste Gabe.' })
      }
    ]
  }
);

/* Hinweise Ethik 5: helfen weiter, ohne die Lösung zu verraten (Grundsatz „Selbst erarbeiten“, 12.12.2026) */
const HINW = {
  /* Lernbereich 1: Wahrnehmung und Bedürfnisse */
  a1e: 'Frag dich bei jedem Ding: Sehe ich es, höre ich es, rieche ich es, schmecke ich es oder fühle ich es mit der Haut?',
  a1: 'Halte die Nase im Bild zu und vergleiche die beiden Kästen: Was meldet die Zunge noch, was meldet die Nase nicht mehr?',
  a2: 'Fass so oft hinein, bis alle vier Zettel zu sehen sind. Prüfe dann jede Antwort: Passt sie zu allen vier Eindrücken?',
  a3: 'Schieb den Regler ganz nach links und achte darauf, welche Geräusche neu auftauchen.',
  b1e: 'Schätzen genügt hier nicht. Dreh die Spitzen um: Wenn sich dein Eindruck dabei umkehrt, liegt es an den Spitzen und nicht an den Linien.',
  b1: 'Stell erst nach Gefühl ein und miss dann nach. Vergleiche: Wie groß sollte der Kreis sein, und wie groß ist er wirklich? Schau auch, was um die Kreise herum liegt.',
  b2: 'Wechsle mehrmals die Ansicht und achte darauf: Ändern sich die Linien, oder nur die Art, wie du sie siehst?',
  b3: 'Mach das Licht langsam an. Bleibt der Gegenstand am Haken derselbe? Was weißt du am Ende, das du am Anfang nicht wusstest?',
  b5: 'Schau hinter die Wand: Wohin führt das Horn? Vergleiche dann, was Thor über sich dachte, mit dem, was er wirklich geschafft hat.',
  b4: 'Stell dich nacheinander auf beide Seiten. Liest jeder von seinem Platz aus richtig, was vor ihm liegt?',
  c1e: 'Schüttle beide Schachteln. Verrät das Papier außen, was innen liegt?',
  c1: 'Frag bei jedem Satz: Stützt er sich auf etwas, das man an genau diesem Menschen oder Ding beobachtet hat? Oder wird eine ganze Gruppe über einen Kamm geschoren?',
  c2: 'Spule zurück und schau genau hin, was vor dem Umkippen geschah. Wusstest du das schon, als du Max zum ersten Mal gesehen hast?',
  c3: 'Überleg, warum jemand Neues wenig spricht. „Eingebildet“ ist nur eine von mehreren Erklärungen. Wie findet man heraus, welche stimmt?',
  d1e: 'Stell dir vor, wie du dich bei diesem Wetter fühlst: Strahlende Sonne, grauer Regen, krachender Donner, dichter Nebel, in dem man nichts sieht.',
  d2: 'Dreh die Jacke um. Wer kann den Zettel lesen, und wer nicht?',
  d2n: 'Lass die Zeit laufen und schau nicht nur auf Narziss: Was geschieht ringsum, und bemerkt er es?',
  d2k: 'Überleg, was die Leute fürchten, wenn sie zugeben, nichts zu sehen. Warum hat das Kind diese Angst nicht?',
  d3e: 'Eine Rückmeldung, die nicht verletzt, beschreibt, was geschehen ist, und sagt, wie es mir ging. Ein Satz mit „immer“ urteilt über den ganzen Menschen.',
  d3: 'Frag bei jedem Satz: Nennt er etwas Bestimmtes, das der Redner besser machen oder beibehalten kann? Oder urteilt er nur über ihn?',
  e1e: 'Starte die Sanduhren und schau, welche zuerst durchgelaufen ist. Wie lange kannst du die Luft anhalten?',
  e1: 'Materiell heißt: etwas, das man anfassen kann und zum Leben braucht. Sozial heißt: was man von anderen Menschen braucht. Ein Wunsch ist schön, aber man kommt auch ohne ihn aus.',
  e1m: 'Tippe auf das Brot und das Wasser. Was braucht Midas zum Leben, und was hilft ihm sein Gold dabei?',
  e2e: 'Ole legt jede Woche 5 € dazu. Zähl mit: 5, 10, 15 … Wann sind die 40 € erreicht? Oder rechne: Wie oft passt 5 in 40?',
  e2: 'Lass die acht Wochen vergehen und vergleiche beide Seiten am Ende. Was hat Ole auf der einen Seite, was auf der anderen?',
  e2f: 'Schieb den Regler Wunsch um Wunsch bis zum Ende. Ist die Frau nach einem Wunsch zufrieden? Und was hat sie ganz am Schluss?',
  e3: 'Probiere eine Regel aus. Wessen Wünsche zählen ohne Regel, wessen mit Regel?',
  f1e: 'Setze den Schnitt schief und lass den anderen wählen. Welches Stück nimmt er, und welches bleibt für den, der geschnitten hat?',
  f1: 'Tausch die Plätze. Die Goldene Regel fragt: Wie möchte ich selbst behandelt werden? Sie wartet nicht ab, was der andere tut.',
  f2: 'Fahre durch die Zeit und achte auf Ort und Jahr: Konnten Menschen so weit voneinander entfernt überhaupt voneinander wissen?',
  f4: 'Hilf dem Brot und dem Baum. Was tut Goldmarie, ohne an einen Lohn zu denken? Woran denkt Pechmarie?',
  f3: 'Frag bei jedem Satz: Wie fände ich das, wenn man es mit mir machte?',
  /* Lernbereich 2: Familie */
  k2a1e: 'Schau in jedes Haus und zähl, wer dort wohnt: Ein Elternteil oder zwei? Großeltern? Kinder aus zwei früheren Familien? Pflegeeltern sind nicht die leiblichen Eltern.',
  k2a1: 'Lass die Vogeleltern füttern. Was tun sie für ihre Jungen? Gilt das auch für Familien, in denen nicht alle gleich heißen?',
  k2a2: 'Lass die Jahre vergehen. Was gibt der Boden dem Baum? Und was lernt ein Kind zuerst zu Hause, noch vor der Schule?',
  k2b1e: 'Verteile die Aufgaben Runde um Runde, eine für jeden. Wie viele Runden braucht es für 12 Aufgaben? Oder rechne: Wie oft passt 4 in 12?',
  k2b1: 'Ein Recht ist etwas, das dir zusteht. Eine Pflicht ist etwas, das du für die anderen tust.',
  k2b2: 'Verteile die Arbeit im Bild gerecht und vergleiche mit dem Märchen. Wer trägt dort wie viel?',
  k2b3: 'Fahre von Sonntag zu Sonntag. Wessen Wunsch kommt dran, und kommt jeder einmal an die Reihe?',
  k2c1e: 'Spann die Schnur. Woran erkennst du, dass jemand ganz bei dir ist und nicht mit den Gedanken woanders?',
  k2c1: 'Frag bei jedem Verhalten: Merkt der andere daran, dass ich bei ihm bin?',
  k2c2: 'Lies die Du-Botschaft und such die Ich-Botschaft zum selben Ärger: Um welches Handy, welche Sachen, welche Verspätung geht es?',
  k2c3: 'Dreh die Wut auf und lass Dampf ab. Was passiert, wenn der Deckel fliegt? Was, wenn er nie aufgeht?',
  k2d1e: 'Tippe auf die Fenster und stell dir vor, du wärst an der Stelle des Menschen. Wie ginge es dir nach einem langen Arbeitstag, einem Albtraum, einer bestandenen Prüfung, beim Suchen?',
  k2d2: 'Lass die Jahre vergehen. Was lernt Rapunzel im Turm kennen, und was nicht?',
  k2d3: 'Flieg höher und tiefer. Wann ist der Flug sicher? Und wer kannte die Gefahr?',
  k2e1e: 'Die Hälfte von etwas bekommt man, wenn man es in zwei gleiche Teile teilt. Wie viel ist die Hälfte von 200 €?',
  k2e1: 'Frag bei jedem Verhalten: Macht es die Lage für die Familie leichter oder schwerer? Und kostet es Geld?',
  k2e2: 'Überleg, wer Kindern in Not helfen kann. Hilft es, mit niemandem zu reden?',
  k2e3: 'Fahre durch den Tag. Wann schläft Papa, wann ist er wach? Was können die anderen tun, damit das klappt?',
  /* Lernbereich 3: Spielen */
  k3a1e: 'Spiel erst ohne, dann mit Regeln. Weiß ohne Regeln noch jemand, was gilt?',
  k3a1: 'Frag bei jeder Regel: Gilt sie für alle Spieler gleich, und stand sie schon vor dem Spiel fest?',
  k3a2: 'Schau ins Regelheft. Wann darf eine Regel geändert werden, und wer muss dann zustimmen?',
  k3b1e: 'Pfeif ab. Stell dir vor, du hättest gewonnen: Wie soll sich die andere Mannschaft verhalten?',
  k3b1: 'Frag bei jedem Verhalten: Achtet es die anderen Spieler und das Spiel, oder lässt es den Ärger an ihnen aus?',
  k3b2: 'Starte das Rennen und zähl, wie oft der Igel läuft. Denk auch daran, wie es zum Wettrennen kam.',
  k3b3: 'Lass werfen und nimm dann die Tarnkappe ab. Bleibt ein Betrug für immer verborgen? Wie fühlt sich jemand, der ihn entdeckt?',
  k3c1e: 'Würfle. Überleg: Gilt eine Regel nur, wenn jemand zuschaut?',
  k3c1: 'Loki hat die Wette verloren. Hält er sich an das, was er versprochen hat?',
  k3c2: 'Frag bei jedem Verhalten: Dürften die anderen Spieler es ruhig sehen?',
  k3d1e: 'Baut den Turm gemeinsam. Spielt hier einer gegen den anderen, oder alle zusammen? Und entscheidet der Würfel?',
  k3d1: 'Tippe auf die Kacheln und lies die Beschreibungen genau: Wo sitzt man am Tisch, wo knobelt man, wo erfindet man etwas, wo spielt man eine Rolle?',
  k3d2: 'Legt das Bild zusammen. Gibt es am Ende einen Verlierer?',
  k3e1e: 'Tippe auf die Zeichen im Kreislauf. Was muss es geben, bevor man etwas ausprobieren kann? Und was kann man erst bewerten, wenn man es ausprobiert hat?',
  k3e1: 'Schieb den Regler von wenigen zu sehr vielen Regeln und achte darauf, was mit der Spielfreude geschieht.',
  k3e2: 'Durchführbarkeit fragt: Lässt sich das Spiel gut spielen, mit wenig Material und in vernünftiger Zeit? Spielfreude fragt: Macht es den Spielern Spaß?',
  /* Lernbereich 4: Feste */
  k4a1e: 'Tippe auf die Bilder und frag bei jedem Anlass: Wer feiert hier, und was ist geschehen?',
  k4a1: 'Geh durch den Monat. Was unterscheidet den Festtag von allen anderen Tagen?',
  k4a2: 'Füll den Korb und schau, was darin liegt. Woher kommt es, und was wäre ohne es?',
  k4b1e: 'Weihnachten und Ostern kennst du aus dem Kalender. Das Wort „Fasten“ gehört zum Monat Ramadan. Das Laubhüttenfest erinnert an eine Geschichte aus dem Alten Testament, das auch die Bibel der Juden ist.',
  k4b1: 'Deck das Dach. Ein Zweigdach ist kein festes Haus. Denk an eine Zeit, von der die Bibel erzählt: Das Volk Israel war lange unterwegs und hatte nirgends ein festes Zuhause.',
  k4b2: 'Lass die Sonne untergehen. Im Ramadan fasten Muslime einen ganzen Monat lang jeden Tag. Überleg, wann man das Fasten „bricht“.',
  k4b3: 'Tippe auf das Ei. Von außen wirkt es still wie ein Stein. Was kommt heraus? Und was feiern Christen an Ostern?',
  k4b4: 'Tippe auf die Zeichen und frag bei jedem: Woran erinnert es? An die Geburt Jesu, an seine Auferstehung, an die Wanderung durch die Wüste oder an das Ende des Fastens?',
  k4c1e: 'Heb ein Stück auf. Wann darf deine Mitschülerin wieder essen? Wie würdest du dich fühlen, wenn andere dich drängen, etwas zu tun, das du dir vorgenommen hast?',
  k4c1: 'Probiere beide Wege aus. Wie fühlt sich die dreizehnte Frau, als sie nicht eingeladen wird? Hätte es eine andere Lösung gegeben?',
  k4c2: 'Frag bei jedem Verhalten: Zeigt es Neugier und Achtung für das, was anderen wichtig ist, oder macht es sich darüber lustig und grenzt aus?',
  k4d1e: 'In jeder Packung stecken 8 Becher. Zähl mit: 8, 16 … Wann sind es 24? Oder rechne: Wie oft passt 8 in 24?',
  k4d1: 'Häng die Girlande auf. Was muss man wissen, bevor man Aufgaben verteilen kann? Was kann man erst tun, wenn das Fest vorbei ist?',
  k4d2: 'Tippe auf die Teller am Buffet und denk an alle Gäste: An wen denkt man leicht nicht?'
};