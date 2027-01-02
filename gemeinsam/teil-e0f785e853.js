'use strict';/*teil*/

const LB2 = [
  {
    block: 1, title: 'Das Land Jesu', sub: 'R5 2',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Josef und Maria ziehen von Nazaret nach Betlehem, rund 150 km. Zu Fuß schafft man etwa 25 km am Tag. Wie viele Tage sind sie unterwegs?',
        how: 'Schiebe den Regler: So weit kommen sie Tag für Tag.',
        scene: ctx => {
          const m = landMap(ctx, { orte: ['Nazaret', 'Jericho', 'Jerusalem', 'Betlehem'] }), s = m.s;
          const road = sv('path', { d: 'M196 70C214 82 236 96 246 116C252 132 252 150 252 160C244 166 232 166 224 170C220 176 218 182 218 190', fill: 'none', stroke: '#fff4c8', 'stroke-width': 2, 'stroke-dasharray': '4 5', opacity: 0.8 }); s.insertBefore(road, m.P.Nazaret.g);
          const walked = sv('path', { d: road.getAttribute('d'), fill: 'none', stroke: '#ffc52e', 'stroke-width': 4, 'stroke-linecap': 'round' }); s.insertBefore(walked, m.P.Nazaret.g);
          const lamp = put(s, `<circle r="13" fill="${U('glow')}"/><circle r="4" fill="#fff4c8"/>`);
          const L = road.getTotalLength(); walked.setAttribute('stroke-dasharray', `0 ${L + 1}`);
          put(s, `<rect x="306" y="78" width="110" height="44" rx="8" fill="#0c0640" opacity=".6"/>`);
          const rd = tx(s, 361, 96, '', 'y sm'), km = tx(s, 361, 114, '', 'sm'); km.setAttribute('style', 'fill:#eef2fb');
          fachMarke(s, 7, 3, 'Mathematik 5 · Größen');
          qbox(ctx, s, 306, 130, 110, 'unterwegs', '? Tage', '6 Tage');
          const set = d => { const k = Math.min(1, d * 25 / 150), p = road.getPointAtLength(L * k); lamp.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`); walked.setAttribute('stroke-dasharray', `${(L * k).toFixed(1)} ${L + 1}`); rd.textContent = d ? `Abend von Tag ${d}` : 'Aufbruch'; km.textContent = `${Math.min(150, d * 25)} km von 150 km`; };
          slider(ctx, { label: 'Tage', min: 0, max: 7, step: 1, value: 0, fmt: v => v + (v === 1 ? ' Tag' : ' Tage'), on: set }); set(0);
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Dauer', post: 'Tage', v: 6, tol: 0, nopm: true, diag: v => v === 175 ? 'Hier wurde addiert. Wie oft passen 25 km in 150 km?' : v === 3750 ? 'Hier wurde malgenommen. Wie oft passen 25 km in 150 km?' : v === 5 ? 'Nach 5 Tagen sind es erst 125 km.' : null,
          ok: `${Z(F('150 km', '25 km') + ' = 6')}. Etwa sechs Tage zu Fuß, durch das Jordantal und hinauf ins Bergland von Judäa.` })
      },
      { id: 'a1', pts: 2,
        q: 'Wo geschah was? Ordne die Orte zu.',
        how: 'Tippe auf die Orte der Karte.',
        scene: ctx => {
          const m = landMap(ctx, { orte: ['Nazaret', 'Kafarnaum', 'Jerusalem', 'Betlehem'] });
          const INFO = { Nazaret: 'Nazaret: ein kleines Dorf in Galiläa', Kafarnaum: 'Kafarnaum: ein Fischerort am See', Jerusalem: 'Jerusalem: die Hauptstadt auf dem Berg Zion', Betlehem: 'Betlehem: ein Ort südlich von Jerusalem' };
          const ring = sv('circle', { r: 11, fill: 'none', stroke: '#ffc52e', 'stroke-width': 2.4, opacity: 0 }); m.s.append(ring);
          let t = 0; if (!REDUCED) ctx.add({ tick(dt) { t += dt; ring.setAttribute('r', (9 + 4 * Math.sin(t * 4)).toFixed(1)); } });
          Object.entries(m.P).forEach(([n, p]) => tap(p.g, () => { ring.setAttribute('cx', ORTE[n][0]); ring.setAttribute('cy', ORTE[n][1]); ring.setAttribute('opacity', 1); ctx.cap(INFO[n]); }, n));
          return m.s;
        },
        ui: Task.match({
          pairs: [['Nazaret', 'Hier wuchs Jesus auf.'], ['Betlehem', 'Die Stadt Davids, nach Lukas und Matthäus der Geburtsort'], ['Jerusalem', 'Die Stadt mit dem Tempel'], ['See Gennesaret', 'Fischer am Ufer: Hier wirkte Jesus oft.'], ['Jordan', 'Hier ließ sich Jesus taufen.']],
          ok: 'Das ganze Land ist kleiner als Bayern. Von Nazaret bis Jerusalem sind es nur rund 100 km Luftlinie.' })
      },
      { id: 'a2', pts: 2,
        q: 'Die meisten Menschen lebten einfach. Wer arbeitete womit?',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein Fischerboot auf dem See, eine Schafherde, ein Ölbaum mit Weizen und eine Werkbank mit Werkzeug');
          s.append(sv('rect', { width: 420, height: 210, fill: U('dusk') }));
          const K = kacheln(s, 4, 10, 160); K.forEach(k => k.r.setAttribute('fill', 'rgba(10,17,38,.55)'));
          wellen(ctx, s, K[0].x + 1, 118, K[0].w - 2, 50);
          const b = sv('g', {}); s.append(b); boot(b, K[0].cx, 120, .85); b.style.transformOrigin = `${K[0].cx}px 126px`;
          const net = put(s, `<path d="M${K[0].x + 14} 124q-4 22 6 38M${K[0].x + 24} 124q0 22 8 38M${K[0].x + 12} 140h22M${K[0].x + 16} 154h18" fill="none" stroke="#e8e0c8" stroke-width="1" opacity="0"/>`);
          put(s, `<path d="M${K[1].x + 2} 150Q${K[1].cx} 136 ${K[1].x + K[1].w - 2} 150V168H${K[1].x + 2}Z" fill="${U('hill')}"/>`);
          const sh = [sheep(s, K[1].cx - 18, 118, .62), sheep(s, K[1].cx + 16, 140, .62, true), sheep(s, K[1].cx - 12, 158, .55)];
          put(s, `<path d="M${K[1].x + K[1].w - 12} 64V158M${K[1].x + K[1].w - 12} 64q-12 -5 -14 8" fill="none" stroke="${U('woodl')}" stroke-width="3" stroke-linecap="round"/>`);
          put(s, `<rect x="${K[2].x + 2}" y="146" width="${K[2].w - 4}" height="22" fill="#5a4a2a"/>`); olive(s, K[2].cx + 8, 146, .9);
          const ears = []; for (let i = 0; i < 6; i++) ears.push(put(s, `<path d="M${K[2].x + 10 + i * 6} 168v-30" stroke="#d9b456" stroke-width="1.6"/><ellipse cx="${K[2].x + 10 + i * 6}" cy="134" rx="2.4" ry="6" fill="#f0d27a"/>`, { style: 'transform-box:fill-box;transform-origin:center bottom' }));
          const kx = K[3].x; tisch(s, kx + 6, 116, K[3].w - 12, 46); put(s, `<rect x="${kx + 14}" y="104" width="38" height="12" rx="2" fill="${U('woodl')}"/><path d="M${kx + 14} 108h38" stroke="#8a5a2c" stroke-width=".8"/><path d="M${kx + 58} 116l10 -14h10l-4 14Z" fill="${U('silver')}"/><path d="M${kx + 66} 102h14" stroke="${U('wood')}" stroke-width="4" stroke-linecap="round"/>`);
          const ham = put(s, `<path d="M${kx + 70} 82L${kx + 40} 64" stroke="${U('wood')}" stroke-width="4" stroke-linecap="round"/><rect x="${kx + 30}" y="56" width="15" height="18" rx="2" fill="${U('silver')}" transform="rotate(-30 ${kx + 37} 65)"/>`, { style: `transform-origin:${kx + 70}px 82px;transition:transform .15s` });
          K.forEach((k, i) => tx(s, k.cx, 190, ['Fischerboot', 'Herde', 'Feld', 'Werkbank'][i], 'sm'));
          let t = 0; const acts = {};
          ctx.add({ tick(dt) { t += dt; if (REDUCED) return; b.style.transform = `rotate(${(3 * Math.sin(t * 1.6)).toFixed(2)}deg)`; ears.forEach((e, i) => { e.style.transform = `rotate(${(4 * Math.sin(t * 1.3 + i * 0.6)).toFixed(2)}deg)`; }); if (acts.h) { const q = (t * 3) % 1; ham.style.transform = `rotate(${q < 0.5 ? -q * 50 : (q - 1) * 50}deg)`; } } });
          const CAP = ['Ein Boot auf dem See Gennesaret: Hier wird das Netz ausgeworfen.', 'Schafe und Ziegen brauchen Weide und Wasser, Tag und Nacht.', 'Ölbäume, Weizen und Wein: Davon lebten die meisten Familien.', 'Ein Bauhandwerker arbeitet mit Holz und Stein.'];
          K.forEach((k, i) => { const h = sv('rect', { x: k.x, y: k.y, width: k.w, height: k.h, rx: 10, fill: 'transparent' }); s.append(h); tap(h, () => { markiere(K, i); ctx.cap(CAP[i]); if (i === 0) net.firstChild.setAttribute('opacity', 1); if (i === 1 && !acts.s) acts.s = wob(ctx, sh, 2, 2) || 1; if (i === 3) acts.h = 1; }, CAP[i].split(':')[0]); });
          return s;
        },
        ui: Task.match({
          pairs: [['Fischer', 'werfen Netze auf dem See aus.'], ['Hirten', 'hüten Schafe und Ziegen.'], ['Bauern', 'bauen Weizen, Oliven und Wein an.'], ['Bauhandwerker wie Josef', 'bauen mit Holz und Stein.']],
          ok: 'Jesus wuchs als Sohn eines Bauhandwerkers in einem Dorf auf. Seine ersten Jünger waren Fischer.' })
      }
    ]
  },
  {
    block: 1, title: 'Unter Roms Herrschaft', sub: 'R5 2',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Rom verlangt von einem Händler 10 Münzen Zoll. Der Zöllner fordert 13. Wie viele Münzen behält der Zöllner für sich?',
        how: 'Lass den Händler an der Zollstelle zahlen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Zollstelle am Stadttor: Ein Zöllner sitzt hinter seinem Tisch, ein alter Händler mit einem Warensack zahlt. Die Münzen wandern in die Kiste für Rom und in den Beutel des Zöllners');
          /* enger Ausschnitt: die Hauptpersonen nah */
          const zg = sv('g', { transform: 'translate(-128 -76) scale(1.36)' }); s.append(zg); const Z0 = ZOLLSTELLE(ctx, zg, 420, 210);
          tx(s, 348.0, 203, 'für Rom', 'sm'); tx(s, 255.5, 203, 'Beutel', 'sm');
          const C = []; for (let i = 0; i < 13; i++) { const c = muenze(zg, 0, 0, 4.2); c.setAttribute('transform', `translate(${200 + (i % 7) * 8} ${128 - Math.floor(i / 7) * 6})`); c.setAttribute('opacity', 0); C.push(c); }
          const rd = tx(s, 193.0, 73.6, '', 'y');
          qbox(ctx, s, 104, 158, 120, 'für den Zöllner', '? Münzen', '3 Münzen');
          sbtn(ctx, 'Händler zahlt', b => { b.disabled = true; C.forEach(c => c.setAttribute('opacity', 1)); rd.textContent = '13 Münzen'; ctx.later(() => {
            play(ctx, 2.2, k => C.forEach((c, i) => { const rome = i < 10, x0 = 200 + (i % 7) * 8, y0 = 128 - Math.floor(i / 7) * 6, x1 = rome ? 330 + (i % 5) * 8 : 278 + (i - 10) * 4, y1 = rome ? 142 - Math.floor(i / 5) * 3 : 120 - (i - 10) * 2, q = clamp(k * 1.6 - i * 0.04, 0, 1); c.setAttribute('transform', `translate(${lerp(x0, x1, ease(q)).toFixed(1)} ${(lerp(y0, y1, ease(q)) - 30 * Math.sin(Math.PI * q)).toFixed(1)})`); }), () => ctx.cap('Ein Teil geht nach Rom, der Rest in den Beutel.'));
          }, 500); });
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Münzen', v: 3, tol: 0, nopm: true, diag: v => v === 23 ? 'Hier wurde addiert. Was bleibt übrig, wenn Rom seine 10 bekommt?' : v === 10 ? 'Die 10 Münzen gehen nach Rom.' : null,
          ok: `${Z('13 − 10 = 3')}. Viele Zöllner wurden so reich.` })
      },
      { id: 'b1', pts: 2,
        q: 'Warum mieden viele Juden die Zöllner?',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Links ein Dorf, rechts ein römisches Feldzeichen, dazwischen der Beutel des Zöllners');
          s.append(sv('rect', { width: 420, height: 190, fill: U('dusk') })); put(s, `<rect y="150" width="420" height="40" fill="${U('sand')}" opacity=".5"/>`);
          [[14, 150, 40, 38], [50, 150, 34, 50], [86, 150, 40, 32]].forEach(([x, y, w, h]) => haus(s, x, y, w, h, true)); palme(s, 120, 152, .7); tx(s, 70, 178, 'eigenes Volk', 'sm');
          put(s, `<path d="M350 152V28" stroke="${U('woodl')}" stroke-width="4"/><rect x="324" y="52" width="52" height="44" fill="${U('red')}"/><path d="M324 96l8 10 8 -10 8 10 8 -10 8 10 8 -10 4 10" fill="${U('red')}"/><text x="350" y="80" text-anchor="middle" style="font:700 13px var(--f-display);fill:#ffe9a0;letter-spacing:.06em">SPQR</text><path d="M336 30c4 -8 10 -12 14 -12s10 4 14 12l-8 -2 -6 6 -6 -6Z" fill="${U('gold')}"/>`); tx(s, 350, 178, 'Rom', 'sm');
          { const z = SEITENFIG({ kleid: '#4a5a7a', rock: '#4a5a7a', umhang: '#7a2a3a', bart: '#2e1e12', bartS: 'kurz', hairC: '#2e1e12', skin: '#d4a07a', nase: 1.15, borte: '#c8a048', guertel: '#c8a048' });
            z.pose({ sp: [-2, -2, 0], head: -4, wristF: [16, -48], wristB: [4, -50], ankleF: 3, ankleB: -3 }); const w = sv('g', { transform: 'translate(206 152) scale(.82)' }); w.append(z); s.append(w); }
          beutel(s, 222, 146, 1.1); tx(s, 212, 178, 'Zöllner', 'sm');
          const fl = []; const go = () => play(ctx, 2.6, k => { fl.forEach(f => f.remove()); fl.length = 0; for (let i = 0; i < 6; i++) { const q = clamp(k * 1.8 - i * 0.12, 0, 1); if (q > 0 && q < 1) fl.push(muenze(s, lerp(90, 210, q), 110 - 30 * Math.sin(Math.PI * q), 5.5)); const q2 = clamp(k * 1.8 - i * 0.12 - 0.35, 0, 1); if (i < 4 && q2 > 0 && q2 < 1) fl.push(muenze(s, lerp(214, 340, q2), 110 - 30 * Math.sin(Math.PI * q2), 5.5)); } }, () => ctx.cap('Das Geld des eigenen Volkes fließt nach Rom, und ein Teil bleibt beim Zöllner.'));
          sbtn(ctx, 'Zoll eintreiben', () => go());
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie nahmen für Rom Geld ein, oft zu viel.', ok: 1 }, { t: 'Sie waren alle Römer.', fb: 'Zöllner waren Juden aus dem eigenen Volk. Gerade das machte es so bitter.' }, { t: 'Sie verkündeten eine fremde Religion.', fb: 'Es ging um Geld und Macht, nicht um eine Lehre.' }],
          ok: 'Zöllner galten als Betrüger und Verräter. Umso auffälliger ist: Jesus kehrt bei ihnen ein und isst mit ihnen.' })
      },
      { id: 'b2', pts: 2,
        q: 'Auf Münzen ließ sich Kaiser Augustus als „Sohn eines Gottes“ und Bringer des Friedens feiern. Lukas erzählt die Geburt Jesu genau in seiner Zeit. Was will er damit zeigen?',
        how: 'Tippe auf die Münze, um sie umzudrehen.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine römische Münze mit der Aufschrift Augustus, auf der Rückseite das Wort Friede; daneben eine Krippe im Licht eines Stalls');
          s.append(sv('rect', { width: 420, height: 200, fill: U('wall') }));
          put(s, `<rect x="20" y="20" width="200" height="160" rx="10" fill="#2a1f3a" opacity=".6"/>` + [40, 80, 160, 200].map(x => `<rect x="${x - 6}" y="24" width="12" height="152" fill="${U('marble')}" opacity=".25"/>`).join(''));
          const cg = sv('g', { style: 'transform-box:fill-box;transform-origin:center;transition:transform .35s' }), front = sv('g', {}), back = sv('g', { opacity: 0 });
          cg.innerHTML = `<circle cx="120" cy="104" r="70" fill="#000" opacity=".4"/><circle cx="120" cy="100" r="70" fill="${U('gold')}" stroke="#6a4a10" stroke-width="2"/><circle cx="120" cy="100" r="60" fill="${U('goldv')}" opacity=".6"/><circle cx="120" cy="100" r="62" fill="none" stroke="#8a6414" stroke-width="1.5" stroke-dasharray="2 3"/>`;
          for (let i = 0; i < 18; i++) { const side = i < 9 ? -1 : 1, kk = i % 9, an = Math.PI / 2 + side * (0.35 + kk * 0.27), x = 120 + 48 * Math.cos(an), y = 100 + 48 * Math.sin(an); front.append(sv('ellipse', { cx: x.toFixed(1), cy: y.toFixed(1), rx: 3, ry: 7, fill: '#6a5a14', transform: `rotate(${(an * 180 / Math.PI + 90 + side * 25).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})` })); }
          tx(front, 120, 98, 'AUGUSTUS', 'ink').setAttribute('style', 'font:700 22px var(--f-display);letter-spacing:.06em;fill:#4a3008');
          [['SOHN EINES', 118], ['GOTTES', 131]].forEach(([w, y]) => tx(front, 120, y, w, 'ink sm').setAttribute('style', 'font:700 11px var(--f-display);letter-spacing:.1em;fill:#4a3008'));
          tx(back, 120, 108, 'FRIEDE', 'ink big').setAttribute('style', 'font:700 26px var(--f-display);fill:#4a3008;letter-spacing:.08em'); back.append(sv('path', { d: 'M86 126q34 14 68 0', fill: 'none', stroke: '#5a4a10', 'stroke-width': 2.5 })); for (let i = 0; i < 6; i++) back.append(sv('ellipse', { cx: 92 + i * 11, cy: 131, rx: 2.6, ry: 6, fill: '#6a5a14', transform: `rotate(${i % 2 ? 40 : -40} ${92 + i * 11} 131)` }));
          const shine = sv('path', { d: 'M70 60L90 40L170 140L150 160Z', fill: '#fff', opacity: 0.12 }); cg.append(front, back, shine); s.append(cg);
          let side = 0; tap(cg, () => { cg.style.transform = 'scaleX(0)'; ctx.later(() => { side = 1 - side; front.setAttribute('opacity', 1 - side); back.setAttribute('opacity', side); cg.style.transform = 'scaleX(1)'; ctx.cap(side ? 'Rückseite: Der Kaiser verspricht Frieden.' : 'Vorderseite: Der Kaiser lässt sich wie ein Gott feiern.'); }, REDUCED ? 0 : 360); }, 'Münze umdrehen');
          if (!REDUCED) { let t = 0; ctx.add({ tick(dt) { t += dt; const q = (t * 0.25) % 1; shine.setAttribute('transform', `translate(${(q * 140 - 70).toFixed(1)} 0)`); shine.setAttribute('opacity', (0.15 * Math.sin(Math.PI * q)).toFixed(2)); } }); }
          put(s, `<circle cx="320" cy="130" r="80" fill="${U('glow')}" opacity=".7"/><path d="M250 186V118L320 82L390 118V186" fill="none" stroke="${U('wood')}" stroke-width="6" stroke-linejoin="round"/>`); HEILIGE_FAMILIE(s, 318, 182, .6, { glanz: 70 }); tx(s, 320, 196, 'in einer Krippe', 'sm');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nicht der Kaiser, sondern das Kind ist der Retter.', ok: 1 }, { t: 'Jesus war ein Sohn des Kaisers.', fb: 'Jesus kam aus einer einfachen Familie in Nazaret.' }, { t: 'Der Kaiser besuchte sogar die Krippe in Betlehem.', fb: 'Davon erzählt Lukas nichts. Der Kaiser kommt nur mit seinem Befehl vor.' }],
          ok: 'Lukas stellt beide nebeneinander: den Kaiser im Palast und das Kind in der Krippe. Den Titel „Retter“ gibt er dem Kind.' })
      },
      { id: 'b3', pts: 2,
        q: 'Im Land gab es verschiedene Gruppen. Wer wollte was?',
        how: 'Tippe auf die Zeichen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Vier Zeichen: eine Schriftrolle, der Tempel, ein Schwert und ein Berg');
          s.append(sv('rect', { width: 420, height: 180, fill: U('wall') }));
          const K = kacheln(s, 4, 10, 124);
          scrollR(s, K[0].cx - 24, 40, 48, 64); for (let i = 0; i < 6; i++) put(s, `<path d="M${K[0].cx - 18} ${50 + i * 8}h36" stroke="#6b5434" stroke-width="1.4" opacity=".7"/>`);
          const tx0 = K[1].cx; put(s, `<path d="M${tx0 - 40} 118h80v-6h-80Z" fill="${U('marble')}"/><path d="M${tx0 - 36} 112V68h72v44" fill="${U('marble')}" opacity=".35"/>` + [-30, -18, -6, 6, 18, 30].map(a => `<rect x="${tx0 + a - 3}" y="68" width="6" height="44" fill="${U('marble')}"/>`).join('') + `<path d="M${tx0 - 42} 68h84l-42 -26Z" fill="${U('goldv')}"/><path d="M${tx0 - 42} 68h84" stroke="#7a5414" stroke-width="2"/>`);
          const sw = put(s, `<path d="M${K[2].cx - 3} 30h6l1 70h-8Z" fill="${U('silver')}"/><path d="M${K[2].cx} 30v70" stroke="#fff" stroke-opacity=".5"/><rect x="${K[2].cx - 16}" y="98" width="32" height="6" rx="3" fill="${U('gold')}"/><rect x="${K[2].cx - 3}" y="104" width="6" height="16" fill="${U('leather')}"/><circle cx="${K[2].cx}" cy="122" r="4" fill="${U('gold')}"/>`, { style: 'transform-box:fill-box;transform-origin:center' });
          put(s, `<path d="M${K[3].x + 6} 122L${K[3].cx - 8} 54L${K[3].cx + 6} 76L${K[3].cx + 14} 64L${K[3].x + K[3].w - 6} 122Z" fill="${U('hill')}"/><path d="M${K[3].cx - 8} 54l-6 12 6 -2 4 6 4 -8Z" fill="#e8eef8" opacity=".7"/><rect x="${K[3].cx - 16}" y="44" width="14" height="10" fill="${U('stonev')}"/>`);
          const N = ['die Tora, die Weisung Gottes', 'der Tempel in Jerusalem', 'Kampf gegen die Besatzer', 'der Berg Garizim in Samarien'];
          const lab = K.map(k => tx(s, k.cx, 156, '?', 'dim sm'));
          K.forEach((k, i) => { const h = sv('rect', { x: k.x, y: k.y, width: k.w, height: k.h, rx: 10, fill: 'transparent' }); s.append(h); tap(h, () => { markiere(K, i); lab[i].textContent = N[i].split(' ').slice(0, 2).join(' '); ctx.cap('Das Zeichen steht für ' + N[i] + '.'); if (i === 2 && !REDUCED) { sw.style.transition = 'transform .25s'; sw.style.transform = 'rotate(-14deg)'; ctx.later(() => { sw.style.transform = ''; }, 260); } }, 'Zeichen ' + (i + 1)); });
          return s;
        },
        ui: Task.match({
          pairs: [['Pharisäer', 'wollen die Tora im ganzen Alltag genau einhalten.'], ['Sadduzäer', 'Priester-Oberschicht am Tempel, kommen mit Rom aus.'], ['Zeloten', 'wollen die Römer mit Gewalt vertreiben.'], ['Samariter', 'beten auf einem eigenen Berg und werden von vielen Juden gemieden.']],
          ok: 'Jesus hatte mit allen Gruppen zu tun. Ausgerechnet einen Samariter macht er in einem Gleichnis zum Vorbild.' })
      },
      { id: 'b4', pts: 2,
        q: 'Viele hofften auf den Messias. Was bedeutet dieses Wort?',
        how: 'Gieße das Öl aus dem Horn.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Horn mit Öl, ein Tropfen fällt auf eine goldene Krone');
          s.append(sv('rect', { width: 420, height: 200, fill: U('wall') }));
          const horn = put(s, `<path d="M76 70C88 44 120 24 166 18L172 44C132 44 104 54 82 74Z" fill="#e8dcc0"/><path d="M76 70C88 44 120 24 166 18L172 44C132 44 104 54 82 74Z" fill="${U('sheen')}" opacity=".6"/><path d="M104 44l6 16M126 32l5 17M148 24l3 19" stroke="#b8a070" stroke-width="2"/><ellipse cx="169" cy="31" rx="4.5" ry="13" fill="${U('gold')}" stroke="#6a4a10"/><path d="M78 68l-6 6" stroke="#b8a070" stroke-width="5" stroke-linecap="round"/><path d="M126 36L104 -260" stroke="#e0b890" stroke-width="12" stroke-linecap="round"/><circle cx="126" cy="40" r="9" fill="#e0b890"/>`, { style: 'transform-origin:169px 31px;transition:transform .8s' });
          const drop = put(s, `<path d="M0 -9c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11Z" fill="#e8c66a"/><circle cx="-2" cy="1" r="1.6" fill="#fff" opacity=".7"/>`, { opacity: 0 });
          const shine = put(s, `<circle cx="188" cy="138" r="70" fill="${U('glow')}"/>`, { opacity: 0 });
          shadow(s, 188, 180, 50, 6);
          put(s, `<path d="M150 166l-8 -44 24 20 22 -36 22 36 24 -20 -8 44Z" fill="${U('gold')}" stroke="#6a4a10" stroke-width="1.5" stroke-linejoin="round"/><rect x="148" y="160" width="80" height="16" rx="3" fill="${U('goldv')}" stroke="#6a4a10"/><circle cx="188" cy="168" r="5" fill="${U('redglass')}"/><circle cx="166" cy="168" r="3.5" fill="#3a7ad8"/><circle cx="210" cy="168" r="3.5" fill="#3a9a5a"/>` + [[142, 122], [188, 86], [234, 122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${U('gold')}"/>`).join(''));
          [['Messias', 70, 'hebräisch'], ['Christus', 128, 'griechisch']].forEach(([w, y, sp]) => { tx(s, 334, y, w, 'y big'); tx(s, 334, y + 20, sp, 'dim sm'); }); tx(s, 334, 172, '= der Gesalbte', 'sm');
          sbtn(ctx, 'Öl ausgießen', b => { b.disabled = true; horn.style.transform = 'rotate(32deg)'; ctx.later(() => { drop.setAttribute('opacity', 1); play(ctx, 0.9, k => drop.setAttribute('transform', `translate(188 ${lerp(54, 126, k * k).toFixed(1)})`), () => { drop.setAttribute('opacity', 0); shine.setAttribute('opacity', 1); ctx.cap('Könige wurden mit Öl gesalbt.'); }); }, REDUCED ? 0 : 800); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'der Gesalbte, ein König aus Davids Familie', ok: 1 }, { t: 'ein römischer Beamter', fb: 'Vom Messias erhoffte man das Gegenteil: Freiheit von fremder Herrschaft.' }, { t: 'ein Priester, der den Tempel verwaltet', fb: 'Das waren die Hohepriester. Der Messias war als König erwartet.' }],
          ok: 'Christus ist dasselbe Wort auf Griechisch. „Jesus Christus“ ist also ein Bekenntnis: Jesus ist der Messias.' })
      }
    ]
  },
  {
    block: 1, title: 'Die Geburt nach Lukas', sub: 'R5 2',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Lukas beginnt seine Erzählung mit einem Befehl des Kaisers Augustus. Was ordnete der Kaiser an?',
        how: 'Rolle den Befehl auf.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Schriftrolle mit kaiserlichem Siegel, darauf füllt sich eine lange Liste mit Namen');
          s.append(sv('rect', { width: 420, height: 190, fill: U('wall') })); tisch(s, 30, 172, 360, 18);
          const clipId = gid('cl'); put(s, `<defs><clipPath id="${clipId}"><rect class="cr" x="60" y="10" width="0" height="170"/></clipPath></defs>`); const cr = s.querySelector(`#${clipId} rect`);
          const body = put(s, `<rect x="60" y="22" width="300" height="146" fill="${U('parch')}"/><path d="M60 28H360M60 162H360" stroke="#c4a96c"/>`, { 'clip-path': `url(#${clipId})` });
          const lines = []; for (let i = 0; i < 9; i++) { const r = RND(i + 3), w = 70 + r() * 90; const l = sv('path', { d: `M84 ${44 + i * 13}h${w.toFixed(0)}M280 ${44 + i * 13}h${(30 + r() * 20).toFixed(0)}`, stroke: '#5a4430', 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: 0 }); body.append(l); lines.push(l); }
          body.append(sv('circle', { cx: 330, cy: 148, r: 13, fill: U('redglass') })); put(body, `<path d="M330 140l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1Z" fill="#7a0a14"/>`);
          const rollL = put(s, `<rect x="50" y="14" width="14" height="162" rx="7" fill="${U('parchh')}" stroke="#b89a5a"/><rect x="55" y="6" width="4" height="178" rx="2" fill="${U('wood')}"/>`), rollR = put(s, `<rect x="0" y="14" width="14" height="162" rx="7" fill="${U('parchh')}" stroke="#b89a5a"/><rect x="5" y="6" width="4" height="178" rx="2" fill="${U('wood')}"/>`, { transform: 'translate(58 0)' });
          sbtn(ctx, 'Aufrollen', b => { b.disabled = true; play(ctx, 1.4, k => { cr.setAttribute('width', (300 * k).toFixed(1)); rollR.setAttribute('transform', `translate(${(58 + 300 * k).toFixed(1)} 0)`); }, () => { lines.forEach((l, i) => ctx.later(() => l.setAttribute('opacity', 1), REDUCED ? 0 : i * 120)); ctx.cap('Name für Name wird in die Listen eingetragen.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Alle sollten sich in Listen eintragen.', ok: 1 }, { t: 'Alle sollten nach Rom ziehen.', fb: 'Jeder ging in seine eigene Heimatstadt.' }, { t: 'Alle sollten ein großes Fest feiern.', fb: 'Schau auf die Liste: Es geht ums Zählen und Eintragen.' }],
          ok: 'Eine Volkszählung, damit Rom Steuern eintreiben konnte. Deshalb macht sich Josef auf den Weg nach Betlehem.' })
      },
      { id: 'c1', pts: 2,
        q: 'Bringe die Weihnachtserzählung nach Lukas in die richtige Reihenfolge (nach Lk 2,1–20).',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Fünf Bildkarten der Weihnachtserzählung: Schriftrolle, Weg, Krippe, Licht über dem Feld, Schafe an der Krippe'), K = [];
          s.append(sv('rect', { width: 420, height: 140, fill: U('wall') }));
          const draw = [
            g => { scrollR(g, 20, 40, 36, 44); put(g, `<circle cx="48" cy="78" r="7" fill="${U('redglass')}"/>`); },
            g => { put(g, `<rect x="2" y="22" width="72" height="82" rx="7" fill="${U('dusk')}"/><path d="M2 84Q30 70 74 76V104H2Z" fill="${U('sand')}"/><path d="M10 104C30 86 46 74 70 56" stroke="#e8d0a0" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`); palme(g, 58, 78, .4); put(g, `<circle cx="22" cy="40" r="7" fill="${U('moon')}"/>`); },
            g => { put(g, `<circle cx="38" cy="66" r="36" fill="${U('glow')}"/>`); crib(g, 38, 96, 0.62); },
            g => { put(g, `<rect x="2" y="22" width="72" height="82" rx="7" fill="${U('night')}"/><path d="M2 92Q38 80 74 92V104H2Z" fill="${U('hilln')}"/>`); brightStar(g, 38, 46, .9); sheep(g, 30, 94, .4); },
            g => { put(g, `<circle cx="46" cy="76" r="30" fill="${U('glow')}"/>`); crib(g, 46, 98, .45); sheep(g, 16, 96, .38); put(g, `<path d="M68 100V58q-6 -4 -8 4" fill="none" stroke="${U('woodl')}" stroke-width="2.5" stroke-linecap="round"/>`); }];
          [3, 0, 4, 1, 2].forEach((di, i) => { const x = 8 + i * 82, g = sv('g', { transform: `translate(${x} 0)`, style: 'transition:transform .5s' }); g.innerHTML = `<rect x="0" y="20" width="76" height="86" rx="8" fill="#0f1838" stroke="${U('gold')}" stroke-width="1.5"/>`; draw[di](g); s.append(g); K.push([g, x, di]); });
          const NAME = ['Der Befehl des Kaisers', 'Der Weg nach Betlehem', 'Geburt im Stall', 'Licht über dem Feld', 'Besuch an der Krippe'];
          K.forEach(([g, x, di]) => tap(g, () => { ctx.cap(NAME[di]); if (!REDUCED) { g.style.transform = `translate(${x}px,-6px)`; ctx.later(() => { g.style.transform = `translate(${x}px,0px)`; }, 300); } }, NAME[di]));
          tx(s, 210, 128, 'Die Bilder sind gemischt.', 'dim sm');
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]<br>5. [[4]]',
          chips: [C('v', 'Volkszählung'), C('w', 'Weg nach Betlehem'), C('g', 'Geburt, Krippe'), C('e', 'Engel bei den Hirten'), C('h', 'Hirten an der Krippe')], want: ['v', 'w', 'g', 'e', 'h'],
          ok: 'Die Hirten erzählen weiter, was sie gehört haben, und kehren voller Freude zurück.' })
      },
      { id: 'c2', pts: 2,
        q: 'Die frohe Botschaft geht zuerst an Hirten auf dem Feld. Hirten waren arm und wenig angesehen. Was will Lukas damit sagen?',
        how: 'Tippe auf „Es wird hell“.',
        scene: ctx => {
          return SZ.hirten(ctx, {});
        },
        ui: Task.mc({ opts: [{ t: 'Gott wendet sich gerade den Kleinen und Armen zu.', ok: 1 }, { t: 'Hirten waren die wichtigsten Leute im Land.', fb: 'Hirten lebten draußen bei den Tieren und galten wenig.' }, { t: 'Die Engel fanden in der Stadt niemanden.', fb: 'Lukas wählt die Hirten mit Absicht.' }],
          ok: 'Nicht zuerst Könige und Priester erfahren die Botschaft, sondern Menschen am Rand.' })
      },
      { id: 'c3e', pts: 1, ein: 1,
        q: 'Viele Engel loben Gott. Was wünschen sie den Menschen auf der Erde?',
        how: 'Tippe in den Himmel.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Nachthimmel über Betlehem, in dem immer mehr Lichter aufleuchten');
          nightLand(ctx, s, 420, 180, 140, 5); [[150, 172, 30, 26], [184, 172, 26, 34], [214, 172, 32, 24]].forEach(([x, y, w, h]) => haus(s, x, y, w, h, true));
          const hit = sv('rect', { width: 420, height: 130, fill: 'transparent' }); s.append(hit);
          const G = sv('g', {}); s.append(G); let n = 0; put(s, `<rect x="100" y="150" width="220" height="26" rx="6" fill="#0c0640" opacity=".7"/>`); const word = tx(s, 210, 168, 'Tippe in den Himmel', 'y');
          const add = (x, y) => { const g = brightStar(G, x, y, .55); g.style.transition = 'opacity .6s'; g.style.opacity = 0; requestAnimationFrame(() => { g.style.opacity = 1; }); n++; if (n >= 7) { ctx.cap('„Ehre sei Gott in der Höhe …“'); word.textContent = '… und auf der Erde ?'; } };
          tap(hit, () => { const r = RND(n + 11); add(30 + r() * 360, 20 + r() * 90); }, 'Himmel');
          ctx.reveal = () => { word.textContent = '… und auf der Erde Friede'; };
          return s;
        },
        done: REV,
        ui: Task.mc({ opts: [{ t: 'Frieden', ok: 1 }, { t: 'Reichtum', fb: 'Der Gesang der Engel handelt von etwas anderem.' }, { t: 'Macht über ihre Feinde', fb: 'Das hätten sich die Zeloten gewünscht. Die Engel singen von etwas anderem.' }],
          ok: 'Lob für Gott und Frieden für die Menschen: Diesen Gesang greift die Messe an Sonntagen und Festen im „Gloria“ auf. An den Sonntagen im Advent und in der Fastenzeit schweigt er, damit er an Weihnachten und Ostern umso festlicher erklingt.' })
      },
      { id: 'c3', pts: 2,
        q: 'Der Retter liegt nicht in einem Palast, sondern in einer Futterkrippe für Tiere. Was zeigt das über Gott?',
        how: 'Tippe auf den Palast und auf den Stall.',
        scene: ctx => SZ.stall(ctx, { cap: 'Nicht in einem Palast, sondern in einem Stall: Maria legte ihn in eine Futterkrippe (nach Lk 2,7).' }),
        ui: Task.mc({ opts: [{ t: 'Gott kommt klein und arm und ist allen Menschen nah.', ok: 1 }, { t: 'Josef hatte die Reise schlecht geplant.', fb: 'Lukas geht es nicht um die Reiseplanung, sondern um eine Botschaft über Gott.' }, { t: 'Gott wollte unerkannt bleiben, damit ihn niemand findet.', fb: 'Im Gegenteil: Den Hirten wird gesagt, wo sie ihn finden.' }],
          ok: 'Der ferne, große Gott wird ein Kind, das man auf den Arm nehmen kann. Er tut das, weil er die Menschen liebt.' })
      }
    ]
  },
  {
    block: 1, title: 'Die Geburt nach Matthäus', sub: 'R5 2',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'Matthäus erzählt von einem Stern. Wer folgt ihm bis nach Betlehem?',
        how: 'Schiebe den Regler: Der Stern zieht weiter.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Nachthimmel: ein Stern zieht von Osten über Jerusalem nach Betlehem, drei Sterndeuter in kostbaren Gewändern folgen ihm zu Fuß: ein alter Mann mit weißem Bart und Laterne, ein dunkelhäutiger Mann mit einem goldenen Kästchen und ein junger Mann mit einem Salbgefäß');
          nightLand(ctx, s, 420, 190, 150, 2);
          [[38, 160, 22, 18], [60, 160, 18, 24], [80, 160, 22, 16]].forEach(([x, y, w, h]) => haus(s, x, y, w, h, true));
          put(s, `<rect x="150" y="128" width="70" height="32" fill="${U('stonev')}"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${150 + i * 12}" y="122" width="8" height="8" fill="${U('stonev')}"/>`).join('') + `<rect x="196" y="104" width="22" height="24" fill="${U('marble')}"/><path d="M194 104h26l-13 -9Z" fill="${U('gold')}"/>`);
          tx(s, 60, 182, 'Betlehem', 'sm'); tx(s, 186, 182, 'Jerusalem', 'sm'); tx(s, 404, 182, 'Osten', 'dim sm', 'end');
          const star = brightStar(s, 0, 0, 1);
          /* drei Sterndeuter wandern unter dem Stern nach Westen */
          const SD = STERNDEUTER(s), L = SD.map(f => { const w = sv('g', {}); w.append(f); s.append(w); return w; });
          const set = v => { const k = v / 10, x = lerp(380, 60, k), y = 40 + 20 * Math.sin(Math.PI * k); star.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
            L.forEach((c, i) => { SD[i].geh(v * 1.7 + i * 2.1); c.setAttribute('transform', `translate(${Math.min(362 + i * 20, x + 48 + i * 20).toFixed(1)} ${160 + (i % 2) * 3}) scale(${(-.5 + i * .012).toFixed(3)} ${(.5 - i * .012).toFixed(3)})`); }); ctx.cap(v === 10 ? 'Der Stern bleibt über dem Haus in Betlehem stehen.' : v >= 5 && v <= 6 ? 'Zuerst kommen sie nach Jerusalem, zu König Herodes.' : ''); };
          slider(ctx, { label: 'Weg', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'Osten' : v === 10 ? 'Betlehem' : '…', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sterndeuter aus dem Osten', ok: 1 }, { t: 'die Hirten vom Feld', fb: 'Die Hirten gehören zur Erzählung des Lukas.' }, { t: 'Soldaten des Königs Herodes', fb: 'Herodes schickt die Sterndeuter los, kommt aber selbst nicht mit.' }],
          ok: 'Später nannte man sie die „Heiligen Drei Könige“. Bei Matthäus sind es Sterndeuter, ihre Zahl nennt er nicht.' })
      },
      { id: 'd1', pts: 2,
        q: 'Lukas und Matthäus erzählen verschieden. Wer erzählt was?',
        how: 'Schau mit den Augen des Lukas und des Matthäus auf Betlehem.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Betlehem bei Nacht, einmal mit dem Blick des Lukas, einmal mit dem Blick des Matthäus');
          nightLand(ctx, s, 420, 190, 142, 12);
          [[168, 160, 22, 22], [190, 160, 24, 34], [214, 160, 22, 20], [236, 160, 20, 26]].forEach(([x, y, w, h]) => haus(s, x, y, w, h, true)); tx(s, 210, 182, 'Betlehem', 'sm');
          const lk = put(s, `<circle cx="80" cy="60" r="60" fill="${U('glowb')}"/>`, { opacity: 0, style: 'transition:opacity .6s' }); sheep(lk, 60, 168, 0.7); sheep(lk, 104, 176, 0.6, true);
          const mt = sv('g', { opacity: 0, style: 'transition:opacity .6s' }); s.append(mt); brightStar(mt, 330, 46, 1); put(mt, `<path d="M330 60L232 128" stroke="#fff8dc" stroke-width="1.2" stroke-dasharray="3 5" opacity=".7"/>`);
          s.append(lk);
          sbtn(ctx, 'mit Lukas', () => { lk.setAttribute('opacity', 1); mt.setAttribute('opacity', 0); ctx.cap('Lukas: Licht über dem Feld der Hirten.'); });
          sbtn(ctx, 'mit Matthäus', () => { mt.setAttribute('opacity', 1); lk.setAttribute('opacity', 0); ctx.cap('Matthäus: ein Stern über dem Haus.'); });
          return s;
        },
        ui: Task.classify({ cats: ['Lukas', 'Matthäus', 'beide'],
          items: [{ t: 'Hirten auf dem Feld', a: 0 }, { t: 'Futterkrippe', a: 0 }, { t: 'Sterndeuter', a: 1 }, { t: 'König Herodes', a: 1 }, { t: 'Geburt in Betlehem', a: 2 }, { t: 'Maria ist die Mutter', a: 2 }],
          ok: 'Beide erzählen keine Reportage, sondern bekennen: Dieses Kind ist der Retter. Jeder setzt dabei eigene Akzente.' })
      },
      { id: 'd2', pts: 2,
        q: 'Die Sterndeuter bringen drei Gaben. Wofür stehen sie?',
        how: 'Tippe auf die Gaben.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Drei Gaben auf rotem Samt: ein Kästchen mit Gold, ein schwingendes Weihrauchfass und ein Gefäß mit Myrrhe');
          buehne(s, 420, 190, .72); put(s, `<path d="M10 150h400l-20 22H30Z" fill="${U('red')}"/><path d="M10 150h400" stroke="${U('gold')}" stroke-width="2"/>`);
          const gold = put(s, `<rect x="40" y="112" width="64" height="38" rx="3" fill="${U('wood')}"/><path d="M40 112l6 -18h52l6 18Z" fill="${U('woodl')}"/><path d="M40 112h64" stroke="${U('gold')}" stroke-width="3"/>` + [[52, 108], [62, 104], [74, 106], [86, 103], [94, 108], [68, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${U('gold')}" stroke="#6a4a10" stroke-width=".8"/>`).join(''));
          const glint = put(s, `<path d="${starPath(84, 98, 10, 1.6, 4)}" fill="#fff"/>`, { opacity: 0, style: 'transition:opacity .3s' });
          const fass = put(s, `<path d="M0 -70V-30M-8 -70l8 40 8 -40" stroke="${U('silver')}" stroke-width="1.2" fill="none"/><path d="M-14 -30h28l-4 14h-20Z" fill="${U('silver')}"/><path d="M-12 -16a12 10 0 0 0 24 0Z" fill="${U('silver')}"/><path d="M-10 -24h20" stroke="#2a3040" stroke-width="2" stroke-dasharray="2 2"/>`, { transform: 'translate(210 136)', style: 'transition:transform .3s' });
          const smoke = [0, 1, 2].map(() => { const p = sv('path', { d: 'M0 0c-8 -8 8 -14 0 -22c-8 -8 8 -14 0 -22', fill: 'none', stroke: '#e0e6f2', 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: 0 }); s.append(p); return p; });
          const myr = put(s, `<path d="M330 150c-20 0 -24 -20 -18 -38l6 -14h24l6 14c6 18 2 38 -18 38Z" fill="#e8dcc8"/><path d="M330 150c-20 0 -24 -20 -18 -38l6 -14h24l6 14c6 18 2 38 -18 38Z" fill="${U('sheen')}" opacity=".6"/><rect x="318" y="88" width="24" height="12" rx="2" fill="${U('gold')}"/><path d="M314 120h32" stroke="${U('gold')}" stroke-width="2"/>`);
          const drop = put(s, `<path d="M0 -7c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9Z" fill="#b8742a"/>`, { opacity: 0 });
          tx(s, 72, 184, 'Gold', 'y sm'); tx(s, 210, 184, 'Weihrauch', 'sm'); tx(s, 330, 184, 'Myrrhe', 'sm');
          let on = false, t = 0; ctx.add({ tick(dt) { t += dt; if (on && !REDUCED) fass.setAttribute('transform', `translate(210 136) rotate(${(10 * Math.sin(t * 2)).toFixed(2)} 0 -70)`); smoke.forEach((p, i) => { if (!on) return; const k = REDUCED ? 0.4 : (t * 0.35 + i / 3) % 1; p.setAttribute('transform', `translate(${210 + (i - 1) * 8 + (REDUCED ? 0 : 10 * Math.sin(t * 2))} ${116 - k * 80})`); p.setAttribute('opacity', (0.8 * (1 - k)).toFixed(2)); }); } });
          tap(gold, () => { glint.setAttribute('opacity', 1); ctx.later(() => glint.setAttribute('opacity', 0), 600); ctx.cap('Gold: das Edelste, was es gibt.'); }, 'Gold');
          tap(fass, () => { on = true; ctx.cap('Weihrauch: Sein Duft steigt nach oben wie ein Gebet.'); }, 'Weihrauch');
          tap(myr, () => { drop.setAttribute('opacity', 1); play(ctx, 0.9, k => drop.setAttribute('transform', `translate(352 ${lerp(104, 150, k * k).toFixed(1)})`), () => drop.setAttribute('opacity', 0)); ctx.cap('Myrrhe: ein duftendes Harz, auch für die Salbung von Verstorbenen.'); }, 'Myrrhe');
          return s;
        },
        ui: Task.match({
          pairs: [['Gold', 'Jesus ist König.'], ['Weihrauch', 'Jesus ist Gott.'], ['Myrrhe', 'Jesus ist Mensch, der leiden und sterben wird.']],
          ok: 'Matthäus selbst deutet die Gaben nicht. Kirchenväter wie Irenäus lasen sie schon vor über 1800 Jahren so: König, Gott und Mensch in einem.' })
      },
      { id: 'd3', pts: 2,
        q: 'Die Sterndeuter kommen von weit her, aus fremden Völkern. Was will Matthäus damit zeigen?',
        how: 'Zeige die Wege.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine Weltkugel: von allen Seiten führen Wege zu einem Licht in der Mitte');
          s.append(sv('rect', { width: 420, height: 200, fill: U('night') })); sky(ctx, s, 40, 0, 0, 420, 200, 31);
          put(s, `<circle cx="210" cy="100" r="92" fill="${U('water')}"/><path d="M150 40c20 -6 40 0 44 14s-14 26 -30 24 -30 -8 -34 -20 6 -14 20 -18ZM230 60c30 -10 60 6 62 30s-24 30 -40 22 -32 -40 -22 -52ZM140 120c20 -4 40 6 40 22s-20 22 -36 14 -18 -32 -4 -36ZM236 136c18 -6 34 4 34 16s-16 18 -30 12 -14 -24 -4 -28Z" fill="#4f7a52" opacity=".85"/><circle cx="210" cy="100" r="92" fill="none" stroke="#cfe3ff" stroke-opacity=".5" stroke-width="2"/><circle cx="180" cy="66" r="70" fill="#fff" opacity=".06"/>`);
          put(s, `<circle cx="210" cy="100" r="34" fill="${U('glow')}"/>`); brightStar(s, 210, 100, .7);
          const COL = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a'], P = [];
          for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + 0.2, x0 = 210 + 90 * Math.cos(a), y0 = 100 + 90 * Math.sin(a), p = sv('path', { d: `M${x0.toFixed(1)} ${y0.toFixed(1)}Q${(210 + 50 * Math.cos(a + 0.5)).toFixed(1)} ${(100 + 50 * Math.sin(a + 0.5)).toFixed(1)} 210 100`, fill: 'none', stroke: COL[i % 5], 'stroke-width': 2.6, 'stroke-linecap': 'round' }); s.append(p); const L = p.getTotalLength(); p.setAttribute('stroke-dasharray', `0 ${L}`); P.push([p, L]); put(s, `<circle cx="${x0}" cy="${y0}" r="8" fill="${U('glow')}"/><circle cx="${x0}" cy="${y0}" r="4" fill="${COL[i % 5]}"/>`); }
          sbtn(ctx, 'Wege zeigen', b => { b.disabled = true; play(ctx, 2, k => P.forEach(([p, L], i) => p.setAttribute('stroke-dasharray', `${(L * clamp(k * 1.5 - i * 0.05, 0, 1)).toFixed(1)} ${L}`)), () => ctx.cap('Aus allen Richtungen finden Menschen den Weg zum Kind.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Jesus ist für alle Völker gekommen.', ok: 1 }, { t: 'Nur Gelehrte können Jesus finden.', fb: 'Bei Lukas finden ihn einfache Hirten.' }, { t: 'Sterne sagen die Zukunft voraus.', fb: 'Matthäus geht es nicht um Sterndeutung: Der Stern führt zu Jesus und bleibt dann stehen.' }],
          ok: 'Am 6. Januar feiert die Kirche dieses Fest: die Erscheinung des Herrn vor allen Völkern.' })
      }
    ]
  },
  {
    block: 1, title: 'Hoffnung für alle', sub: 'R5 2',
    steps: [
      { id: 'e1', pts: 2,
        q: 'Maria singt ein Loblied auf Gott (nach Lk 1,46–55). Was tut Gott nach ihrem Lied?',
        how: 'Lass Gott handeln: Beobachte die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine goldene Waage: auf der einen Seite eine Krone, auf der anderen eine leere Schale; die Waage kippt um');
          buehne(s, 420, 200, .86);
          put(s, `<path d="M206 62h8v118h-8Z" fill="${U('gold')}"/><path d="M180 186h60l-8 -10h-44Z" fill="${U('gold')}"/><ellipse cx="210" cy="188" rx="40" ry="4" fill="${U('shadow')}"/>`);
          const beam = put(s, `<rect x="88" y="57" width="244" height="7" rx="3.5" fill="${U('goldv')}"/><circle cx="210" cy="60" r="7" fill="${U('gold')}"/><path d="M210 52l-5 -8h10Z" fill="${U('gold')}"/>`);
          const pan = () => put(s, `<path d="M0 0L-30 50M0 0L30 50" stroke="${U('gold')}" stroke-width="1.4"/><path d="M-38 50h76a38 13 0 0 1-76 0Z" fill="${U('goldv')}" stroke="#6a4a10"/>`);
          const L = pan(), R = pan();
          put(L, `<path d="M-18 48l-4 -18 10 8 12 -14 12 14 10 -8 -4 18Z" fill="${U('gold')}" stroke="#6a4a10"/><circle cx="0" cy="40" r="3" fill="${U('redglass')}"/>`);
          put(R, `<path d="M-14 46a14 8 0 0 0 28 0Z" fill="${U('wood')}"/>`); const bread = put(R, `<ellipse cx="0" cy="40" rx="12" ry="6" fill="#d9a85a"/><path d="M-6 38l4 -2M0 38l4 -2" stroke="#8a5a2c"/>`, { opacity: 0 });
          tx(s, 90, 194, 'die Mächtigen', 'sm'); tx(s, 330, 194, 'die Kleinen', 'sm');
          const set = a => { const r = a * Math.PI / 180, dx = 120 * Math.cos(r), dy = 120 * Math.sin(r); beam.setAttribute('transform', `rotate(${a} 210 60)`); L.setAttribute('transform', `translate(${(210 - dx).toFixed(1)} ${(60 - dy).toFixed(1)})`); R.setAttribute('transform', `translate(${(210 + dx).toFixed(1)} ${(60 + dy).toFixed(1)})`); };
          set(16);
          sbtn(ctx, 'Gott handelt', b => { b.disabled = true; play(ctx, 1.6, k => set(lerp(16, -16, ease(k))), () => { bread.setAttribute('opacity', 1); ctx.cap('Die Waage ist umgekippt.'); }); });
          return s;
        },
        ui: Task.match({
          pairs: [['Die Mächtigen', 'stürzt er vom Thron.'], ['Die Kleinen', 'richtet er auf.'], ['Die Hungernden', 'beschenkt er reich.'], ['Die Reichen', 'gehen leer aus.']],
          ok: 'Marias Lied heißt nach seinem ersten lateinischen Wort „Magnificat“. Es besingt einen Gott, der die Verhältnisse umkehrt.' })
      },
      { id: 'e1b', pts: 2,
        q: 'Im Märchen Aschenputtel (nach Grimm) wird die Verachtete, die in der Asche schlafen muss, am Ende die Braut des Königssohns. Was haben Märchen und Marias Lied gemeinsam, und was ist anders?',
        how: 'Schüttle den Haselbaum.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Herd mit Asche und Linsen; daneben ein Haselbaum, aus dem ein goldenes Kleid und goldene Schuhe fallen');
          buehne(s, 420, 200, .8); fachMarke(s, 6, 6, 'Märchen: Brüder Grimm');
          put(s, `<rect x="30" y="80" width="150" height="80" fill="${U('stonev')}"/><path d="M50 160v-50a40 30 0 0 1 110 0v50Z" fill="#1a1208"/><ellipse cx="105" cy="156" rx="46" ry="6" fill="#5a5a5a"/>` + Array.from({ length: 18 }, (_, i) => `<circle cx="${70 + (i * 13) % 70}" cy="${152 + (i % 3) * 2}" r="1.6" fill="#c8a060"/>`).join('') + `<circle cx="105" cy="140" r="20" fill="${U('glow')}" opacity=".35"/>`);
          const tree = put(s, `<path d="M300 160V100" stroke="${U('wood')}" stroke-width="8"/><path d="M300 120l-22 -22M300 112l20 -20" stroke="${U('wood')}" stroke-width="4"/>` + [[276, 86, 22], [304, 74, 26], [326, 92, 20], [292, 100, 18]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f7a52"/>`).join(''), { style: 'transform-origin:300px 160px;transition:transform .15s' });
          const gift = put(s, `<circle cx="300" cy="130" r="40" fill="${U('glow')}"/><path d="M286 116h28l10 40h-48Z" fill="${U('gold')}"/><path d="M290 160h12l2 -6h-12ZM306 160h12l2 -6h-12Z" fill="${U('goldv')}"/>`, { opacity: 0, style: 'transition:opacity .8s' });
          sbtn(ctx, 'Bäumchen, rüttel dich', b => { b.disabled = true; play(ctx, .8, k => tree.setAttribute('transform', `rotate(${(6 * Math.sin(k * 30) * (1 - k)).toFixed(1)} 300 160)`), () => { gift.setAttribute('opacity', 1); ctx.cap('Aus der Asche zum Fest: Die Kleine wird groß.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'In beiden werden die Kleinen erhöht, bei Maria durch Gott.', ok: 1 }, { t: 'Beide erzählen genau dieselbe Geschichte, nur die Namen sind anders.', fb: 'Im Märchen hilft ein Zauberbaum. Maria preist Gott selbst.' }, { t: 'Sie haben nichts gemeinsam.', fb: 'Doch: In beiden wird, wer unten ist, nach oben geholt.' }],
          ok: 'Viele Märchen sehnen sich nach Gerechtigkeit für die Kleinen. Maria singt: Bei Gott ist das keine Zauberei, sondern seine Art.' })
      },
      { id: 'e2e', pts: 1, ein: 1,
        q: 'Simeon hat sein Leben lang auf den Messias gewartet. Im Tempel nimmt er das Kind Jesus in den Arm. Wie geht es ihm?',
        how: 'Lass die Zeit laufen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Sanduhr läuft ab, dann leuchtet eine Kerze auf');
          buehne(s, 420, 180, .84); shadow(s, 180, 166, 40, 5);
          put(s, `<rect x="140" y="12" width="80" height="10" rx="3" fill="${U('wood')}"/><rect x="140" y="152" width="80" height="10" rx="3" fill="${U('wood')}"/><rect x="144" y="22" width="5" height="130" fill="${U('woodl')}"/><rect x="211" y="22" width="5" height="130" fill="${U('woodl')}"/>`);
          const top = sv('path', { fill: U('sand') }), bot = sv('path', { fill: U('sand') }), str = sv('path', { d: 'M180 88V150', stroke: '#e8c88a', 'stroke-width': 1.6 }); s.append(top, bot, str);
          put(s, `<path d="M156 22c0 50 46 48 46 66s-46 16 -46 64M204 22c0 50 -46 48 -46 66s46 16 46 64" fill="${U('glass')}" stroke="#d6e6ff" stroke-opacity=".7" stroke-width="1.6"/><path d="M162 30c2 20 10 30 14 36" stroke="#fff" stroke-opacity=".4" stroke-width="2" fill="none"/>`);
          const fl = candle(s, 300, 164, 50, null, 16); fl.style.opacity = 0; flicker(ctx, [fl]); shadow(s, 300, 166, 20, 4);
          const set = k => { const h = 50 * (1 - k); top.setAttribute('d', `M${180 - h * 0.45} ${86 - h}h${h * 0.9}L180 86Z`); const b = 50 * k; bot.setAttribute('d', `M158 152h44L${180 + b * 0.25} ${152 - b * 0.8}h${-b * 0.5}Z`); str.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); };
          set(0);
          sbtn(ctx, 'Warten', b => { b.disabled = true; play(ctx, 3, set, () => { fl.style.opacity = 1; ctx.cap('Jetzt ist der Augenblick da.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Er ist froh und kann nun in Frieden gehen.', ok: 1 }, { t: 'Er ist enttäuscht, weil es nur ein Kind ist.', fb: 'Simeon lobt Gott, als er das Kind sieht.' }, { t: 'Er hat Angst vor dem Kind.', fb: 'Simeon lobt Gott, als er das Kind sieht.' }],
          ok: 'Das lange Warten hat sich gelohnt. Was er über das Kind sagt, siehst du gleich.' })
      },
      { id: 'e2', pts: 2,
        q: 'Simeon sagt über das Kind: Es ist ein Licht. Für wen leuchtet dieses Licht (nach Lk 2,29–32)?',
        how: 'Schiebe den Regler: Das Licht breitet sich aus.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine dunkle Landschaft mit vielen Dörfern; ein Licht in der Mitte breitet sich aus und lässt ein Dorf nach dem anderen aufleuchten');
          s.append(sv('rect', { width: 420, height: 200, fill: '#050a1c' })); sky(ctx, s, 30, 0, 0, 420, 70, 44);
          put(s, `<path d="M0 70Q210 50 420 70V200H0Z" fill="#0c1430"/>`);
          const core = put(s, `<circle cx="210" cy="120" r="10" fill="${U('glow')}"/>`).firstChild;
          const r = RND(21), D = [];
          for (let i = 0; i < 34; i++) { const a = r() * 6.283, d = 26 + r() * 170, x = 210 + d * Math.cos(a), y = 120 + d * 0.4 * Math.sin(a); if (x < 12 || x > 408 || y < 78 || y > 192) continue; const g = sv('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(0.6 + (y - 70) / 200).toFixed(2)})` }); g.innerHTML = `<rect x="-6" y="-8" width="12" height="8" fill="#1a2240"/><path d="M-7 -8l7 -5 7 5Z" fill="#141a34"/>`; const w = sv('rect', { x: -2, y: -6, width: 4, height: 3, fill: '#3f44a0' }); g.append(w); s.append(g); D.push([w, Math.hypot(x - 210, (y - 120) / 0.4)]); }
          const fl = candle(s, 210, 128, 18, null, 7); flicker(ctx, [fl]);
          const set = v => { const R = v * 19; core.setAttribute('r', (10 + v * 24).toFixed(1)); D.forEach(([w, d]) => w.setAttribute('fill', d <= R ? '#ffcf6a' : '#3f44a0')); ctx.cap(v === 10 ? 'Bis an die Enden der Erde.' : ''); };
          slider(ctx, { label: 'Licht', min: 0, max: 10, step: 1, value: 0, fmt: v => v * 10 + ' %', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'für alle Völker, Israel und die Fremden', ok: 1 }, { t: 'nur für die Priester im Tempel', fb: 'Simeon denkt viel weiter als bis zur Tempelmauer.' }, { t: 'nur für Simeon selbst', fb: 'Simeon spricht von allen Völkern.' }],
          ok: 'Am 2. Februar feiert die Kirche diese Begegnung im Tempel. Weil vom Licht die Rede ist, werden an diesem Tag Kerzen gesegnet: Mariä Lichtmess.' })
      }
    ]
  },
  {
    block: 1, title: 'Advent und Weihnachten feiern', sub: 'R5 2',
    steps: [
      { id: 'f1e', pts: 1, ein: 1,
        q: 'Am 1. Advent brennt eine Kerze, am 2. Advent zwei, am 3. drei und am 4. vier. Wie oft wird an den vier Sonntagen zusammen eine Kerze angezündet?',
        how: 'Schiebe den Regler von Sonntag zu Sonntag.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Adventskranz aus Tannenzweigen mit drei violetten und einer rosa Kerze');
          buehne(s, 420, 200, .62); shadow(s, 170, 168, 150, 14);
          const r = RND(5); let br = '';
          for (let i = 0; i < 140; i++) { const a = r() * 6.283, rr = 0.82 + r() * 0.36, x = 170 + 128 * rr * Math.cos(a), y = 148 + 34 * rr * Math.sin(a), ang = a * 57 + 90 + (r() * 60 - 30); br += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(9 * Math.cos(ang / 57)).toFixed(1)} ${(4 * Math.sin(ang / 57)).toFixed(1)}" stroke="${r() < .5 ? '#2f6a3f' : '#4a8a54'}" stroke-width="3" stroke-linecap="round"/>`; }
          put(s, `<ellipse cx="170" cy="148" rx="128" ry="34" fill="none" stroke="#1e4a2c" stroke-width="26"/>` + br);
          const F = [[60, 146, '#8a5cd6'], [130, 124, '#8a5cd6'], [210, 124, '#e8a0c8'], [280, 146, '#8a5cd6']].map(([x, y, c]) => candle(s, x, y, 50, c, 15));
          put(s, [[95, 178], [170, 184], [245, 178], [40, 158], [300, 158]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${U('redglass')}"/><circle cx="${x - 2}" cy="${y - 2}" r="1.6" fill="#fff" opacity=".7"/>`).join(''));
          flicker(ctx, F); const cnt = tx(s, 364, 56, '', 'y');
          qbox(ctx, s, 318, 90, 92, 'alle Sonntage', '? Mal', '10 Mal');
          const set = v => { F.forEach((f, i) => { f.style.opacity = i < v ? 1 : 0; }); cnt.textContent = v ? `${v}. Advent` : 'vor dem Advent'; };
          slider(ctx, { label: 'Sonntag', min: 0, max: 4, step: 1, value: 0, fmt: v => v ? v + '. Advent' : '–', on: set }); set(0);
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Anzahl', post: 'Mal', v: 10, tol: 0, nopm: true, diag: v => v === 4 ? 'So viele brennen am 4. Advent. Zähle alle Sonntage zusammen.' : v === 16 ? 'Am 1. Advent brennt nur eine Kerze, nicht vier.' : null,
          ok: `${Z('1 + 2 + 3 + 4 = 10')}. Woche für Woche wird es heller, bis Weihnachten. Die rosa Kerze gehört zum 3. Advent, dem Sonntag der Vorfreude.` })
      },
      { id: 'f1', pts: 2,
        q: 'Advent heißt „Ankunft“. Worauf bereiten sich Christen in dieser Zeit vor?',
        how: 'Öffne Tür für Tür.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein Adventskalender in Form eines Hauses mit 24 Türen, hinter der letzten leuchtet ein Stern');
          buehne(s, 420, 190, .9);
          put(s, `<path d="M20 180V40L210 6L400 40V180Z" fill="${U('red')}"/><path d="M20 40L210 6L400 40" stroke="${U('gold')}" stroke-width="4" fill="none"/><rect x="20" y="40" width="380" height="140" fill="#000" opacity=".15"/>`);
          const D = []; for (let i = 0; i < 24; i++) { const c = i % 8, row = Math.floor(i / 8), x = 34 + c * 46, y = 48 + row * 44; const inner = i === 23 ? `<circle cx="${x + 19}" cy="${y + 18}" r="20" fill="${U('glowb')}"/><path d="${starPath(x + 19, y + 18, 9, 2.4, 4)}" fill="#fff8dc"/>` : `<rect x="${x}" y="${y}" width="38" height="36" rx="4" fill="#0c0640"/><circle cx="${x + 19}" cy="${y + 18}" r="10" fill="${U('glow')}" opacity=".5"/><path d="${starPath(x + 19, y + 18, 5, 1.6, 4)}" fill="#ffd27a"/>`; put(s, `<rect x="${x}" y="${y}" width="38" height="36" rx="4" fill="#0c0640"/>` + inner);
            const d = put(s, `<rect x="${x}" y="${y}" width="38" height="36" rx="4" fill="${U('goldv')}" stroke="#6a4a10"/><text x="${x + 19}" y="${y + 24}" text-anchor="middle" style="font:700 15px var(--f-display);fill:#5a1a14">${i + 1}</text>`, { style: 'transform-box:fill-box;transform-origin:left center;transition:transform .4s' }); D.push(d); }
          const set = v => { D.forEach((d, i) => { d.style.transform = i < v ? 'scaleX(-0.15)' : ''; }); ctx.cap(v === 24 ? 'Heiligabend: Das Warten hat ein Ende.' : ''); };
          slider(ctx, { label: 'Dezember', min: 0, max: 24, step: 1, value: 0, fmt: v => v ? v + '. Dezember' : '–', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'auf die Geburt und die Wiederkunft Christi', ok: 1 }, { t: 'auf den Jahreswechsel und das neue Jahr', fb: 'Das Kirchenjahr beginnt sogar schon mit dem 1. Advent, Silvester spielt hier keine Rolle.' }, { t: 'auf den Winteranfang und die Kälte', fb: 'Advent ist eine Zeit des Glaubens, keine Jahreszeit.' }],
          ok: 'Advent ist eine Zeit des Wartens und der Vorbereitung. Seine Farbe im Gottesdienst ist Violett.' })
      },
      { id: 'f2', pts: 2,
        q: 'Der Weihnachtsfestkreis: Welches Fest wird wann gefeiert?',
        how: 'Fahre mit dem Regler durch die Zeit und achte auf die Farbe.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zeitstrahl von Anfang Dezember bis Mitte Januar; ein Messgewand wechselt die Farbe von Violett zu Weiß');
          buehne(s, 420, 160, 1);
          const X = d => 20 + d * 380 / 43;
          put(s, `<rect x="${X(0)}" y="104" width="${X(24) - X(0)}" height="12" rx="4" fill="#7a4cc6"/><rect x="${X(24)}" y="104" width="${X(43) - X(24)}" height="12" rx="4" fill="#f4f1ea"/><rect x="${X(0)}" y="104" width="${X(43) - X(0)}" height="12" rx="4" fill="${U('sheen')}" opacity=".4"/>`);
          [[0, '1. Dez.'], [24, '24./25. Dez.'], [31, '1. Jan.'], [36, '6. Jan.']].forEach(([d, n]) => { put(s, `<path d="M${X(d)} 100v20" stroke="#ffc52e" stroke-width="2"/>`); tx(s, X(d), 134, n, 'sm', d === 0 ? 'start' : 'middle'); });
          const gew = put(s, `<path d="M-34 -36Q0 -48 34 -36L44 30Q0 40 -44 30Z" fill="#7a4cc6"/><path d="M-6 -44h12V34h-12Z" fill="${U('gold')}" opacity=".85"/><path d="M-22 -10h44" stroke="${U('gold')}" stroke-width="5"/><path d="M-10 -44a10 6 0 0 0 20 0" fill="#0c0640"/>`, { transform: 'translate(210 52)' });
          const robe = gew.firstChild;
          const m = put(s, `<path d="${starPath(0, 0, 8, 3, 4)}" fill="#ffc52e"/>`);
          const lab = tx(s, 210, 154, '', 'y');
          const set = v => { m.setAttribute('transform', `translate(${X(v).toFixed(1)} 110)`); const w = v >= 24; robe.setAttribute('fill', w ? '#f4f1ea' : '#7a4cc6'); lab.textContent = v > 36 ? 'Weiß bis zum Sonntag nach dem 6. Januar' : w ? 'Zeit der Freude · Weiß' : 'Zeit des Wartens · Violett'; };
          slider(ctx, { label: 'Tag', min: 0, max: 43, step: 1, value: 0, fmt: v => v < 31 ? (v + 1) + '. Dezember' : (v - 30) + '. Januar', on: set }); set(0);
          return s;
        },
        ui: SL({ sym: false,
          html: 'Ende Nov. oder Anfang Dez.: [[0]]<br>24./25. Dezember: [[1]]<br>1. Januar: [[2]]<br>6. Januar: [[3]]<br>Sonntag nach dem 6. Januar: [[4]]',
          chips: [C('a', '1. Advent'), C('w', 'Weihnachten'), C('m', 'Hochfest der Gottesmutter Maria'), C('e', 'Erscheinung des Herrn'), C('t', 'Taufe des Herrn')], want: ['a', 'w', 'm', 'e', 't'],
          ok: 'Mit der Taufe Jesu im Jordan endet die Weihnachtszeit. Am 6. Januar ziehen die Sternsinger von Haus zu Haus.' })
      },
      { id: 'f3', pts: 2,
        q: 'Die Bibel nennt keinen Geburtstag Jesu. Warum feiern Christen am 25. Dezember?',
        how: 'Fahre mit dem Regler durch das Jahr und beobachte die Sonne.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Landschaft mit Mittagshöhe der Sonne im Lauf des Jahres; um den 21. Dezember steht die Sonne am tiefsten');
          const sk = sv('rect', { width: 420, height: 200, fill: U('day') }); s.append(sk);
          const ground = put(s, `<path d="M0 158Q110 140 220 152T420 148V200H0Z" fill="${U('hill')}"/>`).firstChild;
          const snow = put(s, `<path d="M0 158Q110 140 220 152T420 148V200H0Z" fill="#eef2fb"/>`, { opacity: 0, style: 'transition:opacity .6s' });
          const arc = sv('path', { fill: 'none', stroke: '#fff4c8', 'stroke-width': 1.5, 'stroke-dasharray': '4 5', opacity: 0.8 }); s.append(arc);
          const sun = put(s, `<circle r="36" fill="${U('glow')}"/><circle r="14" fill="${U('sun')}"/>`);
          put(s, `<rect x="8" y="166" width="404" height="26" rx="6" fill="#0c0640" opacity=".45"/>`); const day = tx(s, 404, 184, '', 'y', 'end'), mo = tx(s, 16, 184, '', '', 'start');
          const M = ['Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember', 'Januar'];
          const set = v => { const c = Math.cos(v / 6 * Math.PI), h = 8 + (c + 1) * 4, alt = 70 + 50 * (c + 1) / 2, wspan = 110 + 80 * (c + 1) / 2;
            arc.setAttribute('d', `M${210 - wspan} 152Q210 ${(152 - 2 * alt).toFixed(1)} ${210 + wspan} 152`); sun.setAttribute('transform', `translate(210 ${(152 - alt).toFixed(1)})`);
            sk.setAttribute('fill', c < -0.5 ? U('dusk') : U('day')); snow.setAttribute('opacity', v >= 6 ? 0.9 : 0); day.textContent = `Tag: rund ${Math.round(h)} Stunden`; mo.textContent = M[Math.round(v)] || '';
            ctx.cap(Math.round(v) === 6 ? 'Am 21. Dezember ist der kürzeste Tag. Danach werden die Tage wieder länger.' : ''); };
          slider(ctx, { label: 'Monat', min: 0, max: 7, step: 1, value: 0, fmt: v => M[v], on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wenn die Tage länger werden, feiern sie Christus als Licht.', ok: 1 }, { t: 'Das genaue Datum der Geburt steht im Lukasevangelium.', fb: 'Weder Lukas noch Matthäus nennen einen Tag.' }, { t: 'Weil an diesem Tag Schulferien sind.', fb: 'Die Ferien richten sich nach Weihnachten, nicht umgekehrt.' }],
          ok: 'Seit dem 4. Jahrhundert feiert die Kirche in Rom am 25. Dezember die Geburt Christi. Eine zweite alte Erklärung rechnet: Empfängnis am 25. März, neun Monate später der 25. Dezember.' })
      },
      { id: 'f4', pts: 2,
        q: 'Weihnachtszeichen erzählen vom Glauben. Was bedeutet welches?',
        how: 'Tippe auf die Dinge im Zimmer.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Zimmer mit Christbaum, Kerze, Krippe, Stern im Fenster und einer Haustür mit Kreidezeichen');
          buehne(s, 420, 200, .85);
          const win = put(s, `<rect x="24" y="24" width="84" height="74" fill="${U('night')}"/><circle cx="66" cy="48" r="22" fill="${U('glowb')}"/><path d="${starPath(66, 48, 11, 3, 5)}" fill="#fff8dc"/><path d="M66 24v74M24 61h84" stroke="${U('woodl')}" stroke-width="4"/><rect x="24" y="24" width="84" height="74" fill="none" stroke="${U('wood')}" stroke-width="6"/><rect x="18" y="98" width="96" height="6" fill="${U('woodl')}"/>`);
          const tree = put(s, `<ellipse cx="172" cy="172" rx="50" ry="6" fill="${U('shadow')}"/><rect x="164" y="150" width="16" height="22" fill="${U('wood')}"/><path d="M172 20L204 66H188L218 110H198L230 154H114L146 110H126L156 66H140Z" fill="#245a36"/><path d="M172 20L204 66H188L218 110H198L230 154H172Z" fill="#000" opacity=".15"/><path d="${starPath(172, 18, 10, 4, 5)}" fill="${U('gold')}"/>`);
          const bulbs = [[156, 62], [184, 74], [142, 104], [174, 98], [200, 118], [132, 140], [166, 134], [210, 144]].map(([x, y], i) => put(s, `<circle cx="${x}" cy="${y}" r="7" fill="${U('glow')}" opacity=".6"/><circle cx="${x}" cy="${y}" r="3.4" fill="${['#ffd27a', '#ff8a80', '#ffd27a', '#9cc0ff'][i % 4]}"/>`));
          const cdl = sv('g', {}); s.append(cdl); shadow(cdl, 262, 172, 16, 3); const fl = candle(cdl, 262, 172, 44, null, 14); flicker(ctx, [fl]);
          const cr = sv('g', {}); s.append(cr); put(cr, `<circle cx="318" cy="150" r="34" fill="${U('glow')}" opacity=".7"/>`); crib(cr, 318, 172, 0.55);
          const door = put(s, `<rect x="354" y="38" width="58" height="134" fill="${U('woodv')}"/><rect x="360" y="46" width="46" height="50" fill="#000" opacity=".15"/><rect x="360" y="104" width="46" height="60" fill="#000" opacity=".15"/><circle cx="400" cy="112" r="3.2" fill="${U('gold')}"/><text x="383" y="68" text-anchor="middle" style="font:700 9px var(--f-body);fill:#f4f1ea">20*C+M+B+27</text>`);
          let t = 0; ctx.add({ tick(dt) { t += dt; if (!REDUCED) bulbs.forEach((b, i) => b.setAttribute('opacity', (0.55 + 0.45 * Math.sin(t * 3 + i * 1.3)).toFixed(2))); } });
          [[win, 'Stern'], [tree, 'immergrüner Baum'], [cdl, 'Kerze'], [cr, 'Krippe'], [door, 'Kreidezeichen der Sternsinger']].forEach(([g, n]) => tap(g, () => { ctx.cap(n); g.style.transition = 'opacity .2s'; g.style.opacity = 0.5; ctx.later(() => { g.style.opacity = 1; }, 200); }, n));
          return s;
        },
        ui: Task.match({
          pairs: [['Krippe', 'Gott kommt arm und klein zu uns.'], ['Stern', 'Christus zeigt den Weg.'], ['Kerze', 'Christus ist das Licht der Welt.'], ['immergrüner Baum', 'Leben, das nicht vergeht'], ['C+M+B an der Tür', '„Christus segne dieses Haus.“']],
          ok: 'C+M+B steht für die lateinischen Worte „Christus mansionem benedicat“. Die Sternsinger sammeln dabei für Kinder in Not.' })
      },
      { id: 'f5', pts: 2,
        q: 'Was feiern Christen an Weihnachten im Kern?',
        how: 'Lass das Licht seinen Weg gehen.',
        scene: ctx => {
          const s = board(ctx, 420, 210, 'Ein Licht kommt von ganz oben durch den Sternenhimmel herab zur Krippe');
          nightLand(ctx, s, 420, 210, 176, 17);
          const beam = sv('path', { d: 'M210 0L210 0', stroke: '#fff8dc', 'stroke-width': 3, opacity: 0.6, 'stroke-linecap': 'round' }); s.append(beam);
          const ball = put(s, `<circle r="34" fill="${U('glowb')}"/><circle r="6" fill="#fff"/>`);
          const warm = put(s, `<circle cx="210" cy="180" r="0" fill="${U('glow')}"/>`).firstChild; HEILIGE_FAMILIE(s, 210, 204, .92, { glanz: 0.01 });
          const set = v => { const y = lerp(8, 160, v / 10); ball.setAttribute('transform', `translate(210 ${y.toFixed(1)})`); beam.setAttribute('d', `M210 0L210 ${y.toFixed(1)}`); warm.setAttribute('r', v === 10 ? 100 : 0); ctx.cap(v === 10 ? 'Der Himmel kommt auf die Erde.' : ''); };
          slider(ctx, { label: 'Weg des Lichts', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'Himmel' : v === 10 ? 'Erde' : '…', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'dass Gott selbst in Jesus Mensch wird', ok: 1 }, { t: 'den Geburtstag eines berühmten Lehrers', fb: 'Jesus hat gelehrt. Christen glauben aber mehr: In ihm kommt Gott selbst.' }, { t: 'den Beginn des Winters', fb: 'Der Winter beginnt am 21. Dezember. Weihnachten feiert etwas anderes.' }],
          ok: 'Johannes sagt es so: Das Wort Gottes wurde ein Mensch und wohnte mitten unter uns (nach Joh 1,14). Das nennt man Menschwerdung Gottes.' })
      }
    ]
  }
];