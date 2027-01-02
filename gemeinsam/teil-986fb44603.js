'use strict';/*teil*/

const LB4 = [
  {
    block: 3, title: 'Jeder ist einmalig', sub: 'R5 4',
    steps: [
      { id: 'ma1e', pts: 1, ein: 1,
        q: 'Unter rund 8 Milliarden Menschen haben keine zwei denselben Fingerabdruck. Was zeigt das?',
        how: 'Vergleiche die Abdrücke.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Drei Fingerabdrücke auf Karten, ein Lichtstrahl tastet sie ab und findet überall andere Muster');
          buehne(s, 420, 180, 1);
          /* drei Grundmuster: Wirbel, Schleife, Bogen */
          const fp = (x, seed, c, art) => { const r = RND(seed), id = gid('fp'), W = p => `<path d="${p}" stroke="${c}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`; let d = `<defs><clipPath id="${id}"><ellipse cx="${x}" cy="92" rx="36" ry="48"/></clipPath></defs><g clip-path="url(#${id})">`; const cy = 88 + r() * 10, cx = x + r() * 8 - 4;
            if (art === 'schleife') { d += `<g transform="rotate(38 ${x + 5} 80)">`; for (let i = 0; i < 16; i++) { const w = 1.6 + i * 4.3; d += W(`M${(x + 5 - w).toFixed(1)} 190V80A${w.toFixed(1)} ${(w * 1.15).toFixed(1)} 0 0 1 ${(x + 5 + w).toFixed(1)} 80V190`); } return d + '</g></g>'; }
            if (art === 'bogen') { for (let i = 0; i < 28; i++) { const y = 142 - i * 4.4, h = 3 + Math.min(i, 11) * 2.4; d += W(`M${x - 40} ${y.toFixed(1)}C${x - 16} ${y.toFixed(1)} ${x - 11} ${(y - h).toFixed(1)} ${x} ${(y - h).toFixed(1)}S${x + 16} ${y.toFixed(1)} ${x + 40} ${y.toFixed(1)}`); } return d + '</g>'; }
            for (let i = 0; i < 14; i++) { const rx = 3 + i * 3.4, ry = 4 + i * 4.2, g = 0.25 + r() * 0.5, a0 = Math.PI * (0.35 + r() * 0.2), a1 = a0 + Math.PI * 2 - g; const p0 = [cx + rx * Math.cos(a0), cy + ry * Math.sin(a0)], p1 = [cx + rx * Math.cos(a1), cy + ry * Math.sin(a1)];
              d += `<path d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}A${rx.toFixed(1)} ${ry.toFixed(1)} 0 1 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" stroke="${c}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`; }
            for (let i = 0; i < 5; i++) d += `<path d="M${x - 40} ${130 + i * 5}Q${x} ${118 + i * 5 + r() * 4} ${x + 40} ${130 + i * 5}" stroke="${c}" stroke-width="2.2" fill="none"/>`;
            return d + '</g>'; };
          [[90, 3, '#ff8a4c'], [210, 7, '#5aa2ff', 'schleife'], [330, 11, '#5fd17a', 'bogen']].forEach(([x, sd, c, art]) => put(s, `<rect x="${x - 54}" y="24" width="108" height="132" rx="8" fill="#f4f1ea"/>` + fp(x, sd, c, art)));
          const bar = put(s, `<rect x="0" y="20" width="6" height="140" fill="#9cf0ff" opacity=".8"/><rect x="-10" y="20" width="26" height="140" fill="#9cf0ff" opacity=".15"/>`, { opacity: 0 });
          sbtn(ctx, 'Abtasten', b => { b.disabled = true; bar.setAttribute('opacity', 1); play(ctx, 2.4, k => bar.setAttribute('transform', `translate(${(30 + 360 * k).toFixed(1)} 0)`), () => { bar.setAttribute('opacity', 0); ctx.cap('Kein Muster gleicht dem anderen.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Jeder Mensch ist einmalig.', ok: 1 }, { t: 'Fingerabdrücke sind unwichtig.', fb: 'Gerade weil sie einmalig sind, erkennt man daran jeden Menschen.' }, { t: 'Alle Menschen sind gleich gebaut.', fb: 'Wir sind uns ähnlich, aber jeder hat seine eigene Spur.' }],
          ok: 'Christen sagen: Gott kennt jeden beim Namen. Keiner ist eine Kopie.' })
      },
      { id: 'ma1', pts: 2,
        q: 'Jeder hat Stärken, Interessen und Grenzen. Ordne zu.',
        how: 'Tippe auf die Dinge im Rucksack.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein Schulrucksack, aus dem ein Fußball, eine Gitarre, ein Buch und ein Pinsel herausschauen');
          buehne(s, 420, 180, .9);
          put(s, `<ellipse cx="210" cy="164" rx="80" ry="8" fill="${U('shadow')}"/><path d="M150 160V80q0 -30 60 -30t60 30V160Z" fill="#2a5aa8"/><path d="M150 160V80q0 -30 60 -30t60 30V160Z" fill="${U('sheen')}" opacity=".35"/><rect x="164" y="110" width="92" height="40" rx="8" fill="#1e4a90"/><path d="M180 50q30 -22 60 0" stroke="#1e4a90" stroke-width="6" fill="none"/>`);
          const ball = put(s, `<circle cx="0" cy="0" r="20" fill="#f4f1ea"/><path d="M0 -8l7 5-3 8h-8l-3 -8Z" fill="#1a2240"/><path d="M0 -8V-20M7 -3l11 -4M4 5l7 10M-4 5l-7 10M-7 -3l-11 -4" stroke="#1a2240" stroke-width="1.5"/>`, { transform: 'translate(120 130)' });
          const git = put(s, `<path d="M250 70L316 20" stroke="${U('wood')}" stroke-width="7" stroke-linecap="round"/><ellipse cx="248" cy="88" rx="22" ry="18" fill="${U('woodl')}" transform="rotate(-35 248 88)"/><circle cx="248" cy="88" r="6" fill="#2a1608"/><path d="M314 16l10 -6" stroke="#2a1608" stroke-width="6"/>`);
          const buch = sv('g', {}); s.append(buch); bookC(buch, 300, 100, 22, 56, '#7a2030');
          const pin = put(s, `<path d="M140 64L176 22" stroke="${U('woodl')}" stroke-width="5" stroke-linecap="round"/><path d="M176 22l8 -10 2 2 -6 10Z" fill="#ff6f9f"/>`);
          let t = 0; const act = {}; ctx.add({ tick(dt) { t += dt; if (act.b && !REDUCED) ball.setAttribute('transform', `translate(120 ${(130 - Math.abs(Math.sin(t * 4)) * 30).toFixed(1)})`); } });
          tap(ball, () => { act.b = 1; ctx.cap('Fußball in der Pause'); }, 'Fußball'); tap(git, () => ctx.cap('Gitarre spielen'), 'Gitarre'); tap(buch, () => ctx.cap('Lesen'), 'Buch'); tap(pin, () => ctx.cap('Malen'), 'Pinsel');
          return s;
        },
        ui: Task.classify({ cats: ['Stärke', 'Interesse', 'Grenze'],
          items: [{ t: 'Ich bin hilfsbereit.', a: 0 }, { t: 'Ich kann gut zuhören.', a: 0 }, { t: 'Ich spiele gern Gitarre.', a: 1 }, { t: 'Ich lese gern Abenteuerbücher.', a: 1 }, { t: 'Vor der Klasse sprechen fällt mir noch schwer.', a: 2 }, { t: 'Ich werde schnell ungeduldig.', a: 2 }],
          ok: 'Stärken kann man einsetzen, Grenzen darf man haben. Beides gehört zu einem Menschen, und an beidem kann man wachsen.' })
      },
      { id: 'ma2', pts: 2,
        q: 'Christen sagen: Jeder Mensch ist ein Kind Gottes. Was folgt daraus?',
        how: 'Lass das Licht scheinen.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Sonne oben, darunter viele verschiedene Laternen, die alle von ihr Licht bekommen');
          s.append(sv('rect', { width: 420, height: 180, fill: U('night') })); put(s, `<path d="M0 150Q210 136 420 150V180H0Z" fill="${U('hilln')}"/>`);
          put(s, `<circle cx="210" cy="30" r="44" fill="${U('glow')}"/><circle cx="210" cy="30" r="16" fill="${U('sun')}"/>`);
          const C = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a', '#ffc52e', '#9cf0ff'], L = [], R = [];
          for (let i = 0; i < 7; i++) { const x = 40 + i * 57, y = 150 - (i % 2) * 6, k = .7 + (i % 3) * .15; const r = sv('path', { d: `M210 46L${x} ${y - 30 * k}`, stroke: '#ffe9a0', 'stroke-width': 1.4, opacity: 0 }); s.append(r); R.push(r); L.push(laterne(s, x, y, k, C[i], false)); }
          sbtn(ctx, 'Licht schenken', b => { b.disabled = true; L.forEach((l, i) => ctx.later(() => { R[i].setAttribute('opacity', .6); l.style.opacity = 1; }, REDUCED ? 0 : i * 200)); ctx.cap('Groß oder klein, jede Laterne bekommt dasselbe Licht.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Jeder Mensch hat eine unverlierbare Würde.', ok: 1 }, { t: 'Nur wer gute Noten hat, ist wertvoll.', fb: 'Die Würde hängt nicht an Leistungen. Gott schenkt sie jedem.' }, { t: 'Nur getaufte Menschen sind Kinder Gottes.', fb: 'Christen glauben: Gott hat jeden Menschen geschaffen und liebt ihn.' }],
          ok: 'Wenn alle Kinder desselben Gottes sind, dann sind alle Geschwister. Daraus folgt Achtung voreinander.' })
      }
    ]
  },
  {
    block: 3, title: 'Zusammen in der Klasse', sub: 'R5 4',
    steps: [
      { id: 'mb1e', pts: 1, ein: 1,
        q: 'Die Klasse 5b wählt. Alle 28 geben ihre Stimme ab: Anna bekommt 12, Ben 9. Wie viele Stimmen bekommt Can?',
        how: 'Zähle die Stimmen aus.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Eine Wahlurne, aus der Stimmzettel in drei Säulen eines Diagramms wandern');
          buehne(s, 420, 200, 1); fachMarke(s, 6, 6, 'Mathematik 5 · Diagramme');
          put(s, `<rect x="30" y="100" width="80" height="70" rx="4" fill="${U('woodv')}"/><rect x="50" y="96" width="40" height="6" rx="2" fill="#1a1208"/><text x="70" y="146" text-anchor="middle" style="font:700 12px var(--f-display);fill:#f4f1ea;letter-spacing:.1em">WAHL</text>`);
          put(s, `<path d="M160 176H400M160 176V40" stroke="#9aa7c7" stroke-width="1.6"/>` + [4, 8, 12].map(v => `<path d="M156 ${176 - v * 10}h244" stroke="#3a4670" stroke-dasharray="3 4"/><text x="152" y="${180 - v * 10}" text-anchor="end" style="font:600 10px var(--f-body);fill:#9aa7c7">${v}</text>`).join(''));
          const N = [['Anna', 12, '#ff8a4c'], ['Ben', 9, '#5aa2ff'], ['Can', 7, '#5fd17a']], B = N.map(([n, v, c], i) => { tx(s, 210 + i * 70, 192, n, 'sm'); return put(s, `<rect x="${186 + i * 70}" y="176" width="48" height="0" rx="3" fill="${c}"/>`).firstChild; });
          const lab = tx(s, 350, 56, '', 'y');
          qbox(ctx, s, 22, 30, 96, 'Can', '? Stimmen', '7 Stimmen');
          let fertig = 0;
          sbtn(ctx, 'Auszählen', b => { b.disabled = true; play(ctx, 2.4, k => { if (fertig) return; B.forEach((r, i) => { const v = i < 2 ? N[i][1] * clamp(k * 1.4, 0, 1) : 0; r.setAttribute('height', (v * 10).toFixed(1)); r.setAttribute('y', (176 - v * 10).toFixed(1)); }); lab.textContent = `${Math.round(21 * clamp(k * 1.4, 0, 1))} von 28 gezählt`; }, () => { ctx.cap('Die übrigen Zettel gehören Can.'); }); });
          const prev = ctx.reveal; ctx.reveal = () => { if (prev) prev(); fertig = 1; B.forEach((r, i) => { r.setAttribute('height', N[i][1] * 10); r.setAttribute('y', 176 - N[i][1] * 10); }); lab.textContent = '28 von 28 gezählt'; };
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Stimmen', v: 7, tol: 0, nopm: true, diag: v => v === 21 ? 'So viele haben Anna und Ben zusammen. Wie viele bleiben von 28 übrig?' : v === 49 ? 'Hier wurde addiert. Die Stimmen für Anna und Ben werden von 28 abgezogen.' : null,
          ok: `${Z('28 − 12 − 9 = 7')}. Anna ist Klassensprecherin. Eine faire Wahl: Jede Stimme zählt gleich.` })
      },
      { id: 'mb1', pts: 2,
        q: 'Fair oder unfair? Die Klasse trifft Entscheidungen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine goldene Waage, die sich langsam ins Gleichgewicht bringt');
          buehne(s, 420, 150, .9); put(s, `<path d="M206 40h8v86h-8Z" fill="${U('gold')}"/><path d="M184 132h52l-6 -8h-40Z" fill="${U('gold')}"/>`);
          const beam = put(s, `<rect x="120" y="36" width="180" height="6" rx="3" fill="${U('goldv')}"/>`);
          const pan = () => put(s, `<path d="M0 0L-22 36M0 0L22 36" stroke="${U('gold')}" stroke-width="1.2"/><path d="M-28 36h56a28 10 0 0 1-56 0Z" fill="${U('goldv')}"/>`); const L = pan(), R = pan();
          const set = a => { const r = a * Math.PI / 180; beam.setAttribute('transform', `rotate(${a} 210 39)`); L.setAttribute('transform', `translate(${210 - 90 * Math.cos(r)} ${39 - 90 * Math.sin(r)})`); R.setAttribute('transform', `translate(${210 + 90 * Math.cos(r)} ${39 + 90 * Math.sin(r)})`); };
          set(0); play(ctx, 3, k => set(10 * (1 - k) * Math.sin(k * 12)));
          return s;
        },
        ui: Task.classify({ cats: ['fair', 'unfair'],
          items: [{ t: 'Der Tafeldienst wechselt jede Woche.', a: 0 }, { t: 'Der Stärkste bestimmt, wer mitspielen darf.', a: 1 }, { t: 'Bei der Wahl hat jede Stimme gleich viel Gewicht.', a: 0 }, { t: 'Immer dieselben dürfen zuerst aussuchen.', a: 1 }],
          ok: 'Fair ist, was jedem gerecht wird. Weil alle Gottes Kinder sind, zählt jeder gleich viel.' })
      },
      { id: 'mb2', pts: 2,
        q: 'Gute Regeln für die Klasse beruhen auf Werten. Welcher Wert steckt hinter welcher Regel?',
        how: 'Tippe auf die Plätze am Tisch.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein runder Tisch mit sechs Stühlen; ein Stuhl ist noch frei und wird dazugestellt');
          buehne(s, 420, 180, .55);
          put(s, `<ellipse cx="210" cy="114" rx="120" ry="40" fill="#000" opacity=".3"/><ellipse cx="210" cy="104" rx="120" ry="40" fill="${U('woodl')}"/><ellipse cx="210" cy="100" rx="112" ry="34" fill="${U('wood')}" opacity=".4"/>`);
          const C = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a'], P = [];
          for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3, x = 210 + 150 * Math.cos(a), y = 104 + 56 * Math.sin(a); P.push(put(s, `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" rx="5" fill="${i < 5 ? C[i] : '#3a4670'}"/><rect x="${x - 14}" y="${y - 14}" width="28" height="8" rx="4" fill="#000" opacity=".2"/>`, { style: 'transition:transform .6s', opacity: i < 5 ? 1 : .4 })); }
          tap(P[5], () => { P[5].setAttribute('opacity', 1); P[5].firstChild.setAttribute('fill', '#ffc52e'); ctx.cap('Ein Platz mehr: Die Neue gehört dazu.'); }, 'freier Platz');
          P.slice(0, 5).forEach(p => tap(p, () => ctx.cap('Jeder hat seinen Platz.'), 'Platz'));
          return s;
        },
        ui: Task.match({
          pairs: [['Wir lassen einander ausreden.', 'Rücksicht'], ['Der Tafeldienst wechselt reihum.', 'Gerechtigkeit'], ['Wir holen Neue in die Gruppe.', 'Wertschätzung'], ['Beim Spiel wird nicht geschummelt.', 'Ehrlichkeit']],
          ok: 'Regeln sind nicht zum Ärgern da. Sie schützen, was allen wichtig ist.' })
      }
    ]
  },
  {
    block: 3, title: 'Jesus als Vorbild', sub: 'R5 4',
    steps: [
      { id: 'mc1e', pts: 1, ein: 1,
        q: 'Eltern bringen Kinder zu Jesus. Die Jünger wollen sie wegschicken (nach Mk 10,13–16). Was sagt Jesus?',
        how: 'Tippe auf das Tor.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Ein geschlossenes Holztor, davor Kinder; als es sich öffnet, laufen sie zu Jesus, der sie mit offenen Armen erwartet');
          s.append(sv('rect', { width: 420, height: 180, fill: U('dusk') })); put(s, `<path d="M0 140Q210 128 420 140V180H0Z" fill="${U('sand')}" opacity=".6"/>`);
          put(s, `<circle cx="330" cy="100" r="50" fill="${U('glow')}"/>`);
          { const g = put(s, ''), J = FIGUR(g, { kleid: '#efe6d2', umhang: '#9a3428', bart: '#5a3a22', bartS: 'voll', hairC: '#5a3a22', haarLang: 1, skin: '#d4a07a', nase: 1.1, psi: 55, borte: '#e0c890' });
            J.p({ wristF: [22, -64], wristB: [18, -62], sp: [6, 6, 6], head: 8 }).at(330, 150, .62, true); }
          const KF = ['#c85a3a', '#4a7aba', '#8a6ab8', '#c85a8a', '#5a9a5a', '#c8a03a', '#3a6a8a', '#a85a4a'], KH = ['#3a2616', '#1a1410', '#6a4a2a', '#c8a050', '#2a1a10', '#4a2e1c', '#8a5a2a', '#1a1410'], KS = ['#e0b088', '#b87a54', '#d4a07a', '#f0c8a0', '#8a5a3a', '#d8a880', '#c48a62', '#e0b088'];
          const kids = Array.from({ length: 8 }, (_, i) => { const g = put(s, ''); FIGUR(g, { kleid: KF[i], hairC: KH[i], skin: KS[i], haarLang: i % 3 === 1, ks: .95, psi: 20 + (i * 13) % 50 }).p({ wristF: [10 + i % 3 * 4, -50 - i % 2 * 12], wristB: [4, -48] }).at(0, 12, .3); return g; }), _k = Array.from({ length: 8 }, (_, i) => put(s, '', { transform: `translate(${40 + (i % 4) * 22} ${120 + Math.floor(i / 4) * 18})` }));
          kids.forEach((g, i) => g.setAttribute('transform', `translate(${40 + (i % 4) * 22} ${120 + Math.floor(i / 4) * 18})`));
          const gl = put(s, `<rect x="0" y="0" width="22" height="80" fill="${U('woodv')}"/><path d="M2 20h18M2 60h18" stroke="#2a1608" stroke-width="3"/>`, { transform: 'translate(160 70)', style: 'transform-origin:160px 110px;transition:transform 1s' }), gr = put(s, `<rect x="0" y="0" width="22" height="80" fill="${U('woodv')}"/><path d="M2 20h18M2 60h18" stroke="#2a1608" stroke-width="3"/>`, { transform: 'translate(182 70)', style: 'transform-origin:204px 110px;transition:transform 1s' });
          put(s, `<rect x="152" y="60" width="8" height="92" fill="${U('stone')}"/><rect x="204" y="60" width="8" height="92" fill="${U('stone')}"/>`);
          const open = () => { gl.style.transform = 'scaleX(.15)'; gr.style.transform = 'scaleX(.15)'; play(ctx, 2, k => kids.forEach((g, i) => { const x0 = 40 + (i % 4) * 22, y0 = 120 + Math.floor(i / 4) * 18, a = i / 8 * 6.283; g.setAttribute('transform', `translate(${lerp(x0, 330 + 34 * Math.cos(a), ease(k)).toFixed(1)} ${lerp(y0, 100 + 24 * Math.sin(a), ease(k)).toFixed(1)})`); }), () => ctx.cap('Alle sind willkommen.')); };
          [gl, gr].forEach(g => tap(g, open, 'Tor'));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Lasst die Kinder zu mir kommen und hindert sie nicht daran!', ok: 1 }, { t: 'Die Kinder sollen später wiederkommen, wenn sie groß sind.', fb: 'Jesus ärgert sich über die Jünger und holt die Kinder sofort zu sich.' }, { t: 'Nur die bravsten Kinder dürfen kommen.', fb: 'Jesus segnet alle Kinder, ohne Bedingung.' }],
          ok: 'Jesus nimmt die Kinder in die Arme und segnet sie.' })
      },
      { id: 'mc1', pts: 2,
        q: 'Was zeigt Jesus damit?',
        how: 'Schiebe den Regler.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Waage, auf der ein großes und ein kleines Licht gleich schwer wiegen');
          buehne(s, 420, 160, .9); put(s, `<path d="M206 40h8v94h-8Z" fill="${U('gold')}"/><path d="M184 140h52l-6 -8h-40Z" fill="${U('gold')}"/>`);
          const beam = put(s, `<rect x="110" y="36" width="200" height="6" rx="3" fill="${U('goldv')}"/>`);
          const L = put(s, `<path d="M0 0L-22 36M0 0L22 36" stroke="${U('gold')}" stroke-width="1.2"/><path d="M-28 36h56a28 10 0 0 1-56 0Z" fill="${U('goldv')}"/><circle cy="24" r="16" fill="${U('glow')}"/><circle cy="24" r="7" fill="#fff4c8"/>`), R = put(s, `<path d="M0 0L-22 36M0 0L22 36" stroke="${U('gold')}" stroke-width="1.2"/><path d="M-28 36h56a28 10 0 0 1-56 0Z" fill="${U('goldv')}"/><circle cy="28" r="10" fill="${U('glow')}"/><circle cy="28" r="3.5" fill="#fff4c8"/>`);
          tx(s, 110, 150, 'Erwachsener', 'sm'); tx(s, 310, 150, 'Kind', 'sm');
          const set = v => { const a = (1 - v / 10) * -14, r = a * Math.PI / 180; beam.setAttribute('transform', `rotate(${a} 210 39)`); L.setAttribute('transform', `translate(${210 - 100 * Math.cos(r)} ${39 - 100 * Math.sin(r)})`); R.setAttribute('transform', `translate(${210 + 100 * Math.cos(r)} ${39 + 100 * Math.sin(r)})`); ctx.cap(v === 10 ? 'Bei Jesus wiegen beide gleich viel.' : ''); };
          slider(ctx, { label: 'Mit den Augen Jesu', min: 0, max: 10, step: 1, value: 0, fmt: v => v * 10 + ' %', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Kinder sind für Jesus genauso wichtig wie Erwachsene. Das Reich Gottes gehört denen, die wie Kinder vertrauen.', ok: 1 }, { t: 'Kinder sind wichtiger als alle anderen.', fb: 'Jesus stellt die Kinder nicht über die anderen, sondern holt sie dazu.' }, { t: 'Kinder sollen leise sein, wenn Erwachsene reden.', fb: 'Das meinten die Jünger. Jesus sieht es anders.' }],
          ok: 'Wer bei Jesus zählt, entscheidet nicht Größe oder Alter. Daran können wir uns im Alltag halten.' })
      },
      { id: 'mc2e', pts: 1, ein: 1,
        q: 'Am Opferkasten im Tempel werfen Reiche viel Geld ein. Eine arme Witwe wirft zwei kleine Münzen ein, alles, was sie hat (nach Mk 12,41–44). Wer hat nach Jesus am meisten gegeben?',
        how: 'Lass beide ihr Geld einwerfen.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Ein trompetenförmiger Opferkasten aus Bronze; daneben zwei Balken, die zeigen, wie viel jeder danach noch hat');
          buehne(s, 420, 190, .9);
          put(s, `<ellipse cx="210" cy="172" rx="50" ry="6" fill="${U('shadow')}"/><path d="M180 170h60l-6 -60h-48Z" fill="${U('woodv')}"/><path d="M196 112C190 70 170 50 150 40L162 30C190 46 212 70 220 110Z" fill="#b8742a"/><path d="M196 112C190 70 170 50 150 40L162 30C190 46 212 70 220 110Z" fill="${U('sheen')}" opacity=".5"/><ellipse cx="156" cy="35" rx="12" ry="7" fill="#7a4a1a" transform="rotate(-30 156 35)"/>`);
          const bar = (x, label, c) => { put(s, `<rect x="${x}" y="40" width="40" height="120" rx="4" fill="#0f1838" stroke="#3f44a0"/>`); tx(s, x + 20, 178, label, 'sm'); return put(s, `<rect x="${x + 4}" y="44" width="32" height="112" rx="3" fill="${c}"/>`).firstChild; };
          const br = bar(40, 'Reicher', '#ffc52e'), bw = bar(340, 'Witwe', '#9cc0ff'); bw.setAttribute('y', 148); bw.setAttribute('height', 8);
          tx(s, 60, 30, 'übrig', 'dim sm'); tx(s, 360, 30, 'übrig', 'dim sm');
          const drop = (n, x0, sml, done) => { const C = Array.from({ length: n }, () => muenze(s, x0, 60, sml ? 4 : 6, !sml)); play(ctx, 1.2, k => C.forEach((c, i) => { const q = clamp(k * 1.4 - i * .05, 0, 1); c.setAttribute('transform', `translate(${lerp(0, 156 - x0, q).toFixed(1)} ${(lerp(0, -24, q) - 30 * Math.sin(Math.PI * q)).toFixed(1)})`); c.setAttribute('opacity', q >= 1 ? 0 : 1); }), done); };
          sbtn(ctx, 'Reicher wirft ein', b => { b.disabled = true; drop(10, 80, false, () => { br.setAttribute('y', 60); br.setAttribute('height', 96); ctx.cap('Viel Geld, und es bleibt noch viel übrig.'); }); });
          sbtn(ctx, 'Witwe wirft ein', b => { b.disabled = true; drop(2, 340, true, () => { bw.setAttribute('height', 0); ctx.cap('Zwei kleine Münzen: Jetzt hat sie nichts mehr.'); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'die arme Witwe', ok: 1 }, { t: 'die Reichen', fb: 'Sie gaben mehr Münzen. Jesus schaut aber, wie viel ihnen danach noch bleibt.' }, { t: 'alle gleich viel', fb: 'Schau auf die Balken: Was bleibt jedem übrig?' }],
          ok: 'Die Reichen gaben von ihrem Überfluss, die Witwe gab alles, was sie zum Leben hatte.' })
      },
      { id: 'mc2', pts: 2,
        q: 'Was lernen wir von der armen Witwe für unseren Alltag?',
        how: 'Tippe auf die Münzen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Zwei kleine Münzen glänzen im Licht');
          buehne(s, 420, 150, 1); put(s, `<circle cx="210" cy="76" r="70" fill="${U('glow')}" opacity=".6"/>`); const M = [muenze(s, 196, 80, 14, false), muenze(s, 226, 74, 14, false)];
          const gl = put(s, `<path d="${starPath(232, 66, 12, 1.8, 4)}" fill="#fff"/>`, { opacity: 0, style: 'transition:opacity .3s' });
          M.forEach(m => tap(m, () => { gl.setAttribute('opacity', 1); ctx.later(() => gl.setAttribute('opacity', 0), 500); ctx.cap('Klein, aber von Herzen gegeben.'); }, 'Münze'));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Es kommt darauf an, von Herzen zu geben.', ok: 1 }, { t: 'Wer arm ist, sollte nichts geben, sondern sparen.', fb: 'Jesus lobt gerade die Arme, die gibt.' }, { t: 'Nur Geld ist eine echte Gabe.', fb: 'Auch Zeit, Zuhören und Hilfe sind Gaben, die von Herzen kommen.' }],
          ok: 'Auch ein Fünftklässler ohne Geld kann viel geben: Zeit, ein offenes Ohr, Hilfe bei den Hausaufgaben.' })
      },
      { id: 'mc3', pts: 2,
        q: 'Im Märchen „Die Sterntaler“ (nach Grimm) verschenkt ein armes Mädchen alles, was es hat: Brot, Mütze, Leibchen, Röckchen und zuletzt das Hemd. Was verbindet es mit der armen Witwe, und was ist bei Jesus anders?',
        how: 'Lass alles verschenken.',
        scene: ctx => {
          const s = board(ctx, 420, 200, 'Ein Nachthimmel über einem Wald; ein Brot, eine Mütze, ein Leibchen, ein Röckchen und ein Hemd werden verschenkt, dann fallen Sterne als goldene Taler herab');
          nightLand(ctx, s, 420, 200, 160, 151); fachMarke(s, 6, 6, 'Märchen: Brüder Grimm');
          put(s, [40, 70, 360, 390].map(x => `<path d="M${x} 176L${x - 14} 176L${x} 130L${x + 14} 176Z" fill="#1a3a2a"/>`).join(''));
          const G = [`<ellipse cx="0" cy="0" rx="14" ry="8" fill="#d9a85a"/>`, `<path d="M-12 6a12 12 0 0 1 24 0Z" fill="#c43a4a"/><circle cy="-8" r="3" fill="#fff"/>`, `<path d="M-12 -14h5q7 11 14 0h5q-3 9 1 13v13h-26v-13q4 -4 1 -13Z" fill="#3a6ad0"/>`, `<path d="M-9 -10h18l8 22h-34Z" fill="#3a8a5a"/><path d="M-4 -6l-4 18M4 -6l4 18" stroke="#25603c" stroke-width="1.4"/><rect x="-10" y="-13" width="20" height="5" rx="1.5" fill="#25603c"/>`, `<path d="M-8 -14h4q4 4 8 0h4l11 9 -5 7 -5 -4v14h-18v-14l-5 4 -5 -7Z" fill="#eef2fb"/>`].map((m, i) => put(s, m, { transform: `translate(${130 + i * 40} 150)` }));
          const T = Array.from({ length: 18 }, () => muenze(s, 0, 0, 5)); T.forEach(t => t.setAttribute('opacity', 0));
          sbtn(ctx, 'Alles verschenken', b => { b.disabled = true; G.forEach((g, i) => ctx.later(() => play(ctx, .8, k => { g.setAttribute('transform', `translate(${130 + i * 40 + k * 40} ${150 - k * 60})`); g.setAttribute('opacity', 1 - k); }), REDUCED ? 0 : i * 500));
            ctx.later(() => { const r = RND(7); T.forEach(t => t.setAttribute('opacity', 1)); play(ctx, 2.4, k => T.forEach((t, i) => { const x = 180 + (i * 37) % 220, q = clamp(k * 1.5 - (i % 6) * .08, 0, 1); t.setAttribute('transform', `translate(${x} ${lerp(-10, 170, q).toFixed(1)})`); })); ctx.cap('Die Sterne fallen als blanke Taler.'); }, REDUCED ? 0 : 2700); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Beide geben alles, aber Jesus verspricht kein Gold.', ok: 1 }, { t: 'Jesus verspricht der Witwe auch einen Goldregen.', fb: 'Davon erzählt Markus nichts. Jesus lobt die Witwe für ihr Vertrauen.' }, { t: 'Man soll nur schenken, wenn man dafür belohnt wird.', fb: 'Weder das Mädchen noch die Witwe rechnen mit einem Lohn.' }],
          ok: 'Das Märchen malt den Lohn in Gold. Bei Jesus ist der Lohn größer und stiller: Gott sieht, was im Herzen ist.' })
      }
    ]
  },
  {
    block: 3, title: 'Beten', sub: 'R5 4',
    steps: [
      { id: 'md1e', pts: 1, ein: 1,
        q: 'Was ist Beten?',
        how: 'Zünde die Kerze an.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Kerze in einem stillen Raum, von ihr steigen kleine Lichter nach oben');
          buehne(s, 420, 180, .86); shadow(s, 210, 156, 30, 4);
          const f = candle(s, 210, 156, 60, null, 18); f.style.opacity = 0; flicker(ctx, [f]);
          const P = Array.from({ length: 8 }, () => put(s, `<circle r="3" fill="#ffe9a0"/>`, { opacity: 0 }));
          let on = false, t = 0; ctx.add({ tick(dt) { t += dt; if (!on || REDUCED) return; P.forEach((p, i) => { const q = (t * .35 + i / 8) % 1; p.setAttribute('transform', `translate(${(210 + 22 * Math.sin(t + i * 2)).toFixed(1)} ${(80 - q * 80).toFixed(1)})`); p.setAttribute('opacity', (1 - q).toFixed(2)); }); } });
          sbtn(ctx, 'Kerze anzünden', b => { b.disabled = true; f.style.opacity = 1; on = true; ctx.cap('Ganz still werden und mit Gott reden.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'mit Gott sprechen, wie mit einem guten Freund', ok: 1 }, { t: 'eine Pflichtübung, die man schnell erledigt', fb: 'Beten ist ein Gespräch, keine Pflichtaufgabe.' }, { t: 'etwas, das nur in der Kirche geht', fb: 'Man kann überall beten: zu Hause, unterwegs, in der Schule.' }],
          ok: 'Beim Beten darf man alles sagen: Bitten, Danken, Klagen, Loben. Und man darf auch still zuhören.' })
      },
      { id: 'md1', pts: 2,
        q: 'Es gibt verschiedene Arten zu beten. Welche passt zu welchem Gebet?',
        how: 'Tippe auf die Bilder.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Vier Bilder: ein Keimling im Regen, ein Geschenk, eine dunkle Wolke und ein Sonnenaufgang');
          s.append(sv('rect', { width: 420, height: 170, fill: U('wall') })); const K = kacheln(s, 4, 10, 128);
          put(s, `<rect x="${K[0].x + 1}" y="11" width="${K[0].w - 2}" height="126" rx="9" fill="#2a3a5a"/><path d="M${K[0].x + 10} 120Q${K[0].cx} 108 ${K[0].x + K[0].w - 10} 120V136H${K[0].x + 10}Z" fill="#5a4a2a"/><path d="M${K[0].cx} 118V90" stroke="#5fd17a" stroke-width="3"/><ellipse cx="${K[0].cx - 7}" cy="96" rx="7" ry="3.5" fill="#5fd17a" transform="rotate(-30 ${K[0].cx - 7} 96)"/><ellipse cx="${K[0].cx + 7}" cy="100" rx="7" ry="3.5" fill="#5fd17a" transform="rotate(30 ${K[0].cx + 7} 100)"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${K[0].x + 14 + i * 13} ${30 + (i % 2) * 10}l-2 10" stroke="#9cc0ff" stroke-width="1.6"/>`).join(''));
          put(s, `<rect x="${K[1].cx - 26}" y="64" width="52" height="44" rx="3" fill="${U('red')}"/><path d="M${K[1].cx} 64v44M${K[1].cx - 26} 84h52" stroke="${U('gold')}" stroke-width="5"/><path d="M${K[1].cx} 64c-12 -14 -26 -4 -12 0M${K[1].cx} 64c12 -14 26 -4 12 0" stroke="${U('gold')}" stroke-width="3" fill="none"/>`);
          put(s, `<rect x="${K[2].x + 1}" y="11" width="${K[2].w - 2}" height="126" rx="9" fill="#1a2030"/><ellipse cx="${K[2].cx}" cy="56" rx="34" ry="18" fill="#2a3040"/><ellipse cx="${K[2].cx - 16}" cy="64" rx="20" ry="12" fill="#323848"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${K[2].x + 18 + i * 10} 84l-3 12" stroke="#7a9ac0" stroke-width="1.6"/>`).join(''));
          put(s, `<rect x="${K[3].x + 1}" y="11" width="${K[3].w - 2}" height="126" rx="9" fill="${U('dusk')}"/><circle cx="${K[3].cx}" cy="110" r="40" fill="${U('glow')}"/><circle cx="${K[3].cx}" cy="110" r="16" fill="${U('sun')}"/><path d="M${K[3].x + 1} 112H${K[3].x + K[3].w - 1}V137H${K[3].x + 1}Z" fill="${U('hilln')}"/>`);
          const N = ['Bitte', 'Dank', 'Klage', 'Lob']; const lab = K.map(k => tx(s, k.cx, 156, '?', 'dim sm'));
          K.forEach((k, i) => { const h = sv('rect', { x: k.x, y: k.y, width: k.w, height: k.h, rx: 10, fill: 'transparent' }); s.append(h); tap(h, () => { markiere(K, i); lab[i].textContent = N[i]; }, N[i]); });
          return s;
        },
        ui: Task.match({
          pairs: [['„Gott, hilf meiner Oma, wieder gesund zu werden.“', 'Bitte'], ['„Danke für meine Freunde.“', 'Dank'], ['„Warum ist mein Hund gestorben? Ich verstehe das nicht.“', 'Klage'], ['„Gott, wie wunderbar ist deine Welt!“', 'Lob']],
          ok: 'Alle vier Arten findest du auch in den Psalmen. Selbst die Klage ist ein Gebet: Man bleibt mit Gott im Gespräch.' })
      },
      { id: 'md2e', pts: 1, ein: 1,
        q: 'Das Vaterunser hat nach der Anrede „Vater unser im Himmel“ mehrere Bitten. Wie viele sind es?',
        how: 'Zünde für jede Bitte ein Licht an.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Sieben Lampen in einer Reihe, die nacheinander aufleuchten');
          buehne(s, 420, 170, .86);
          const B = ['Dein Name werde geheiligt.', 'Dein Reich komme.', 'Dein Wille geschehe …', 'Unser tägliches Brot gib uns heute.', 'Vergib uns unsere Schuld …', 'Führe uns nicht in Versuchung …', '… erlöse uns von dem Bösen.'];
          const L = B.map((_, i) => laterne(s, 42 + i * 56, 140, .9, '#ffc52e', false)); let n = 0;
          qbox(ctx, s, 160, 6, 100, 'Bitten', '?', '7');
          sbtn(ctx, 'Nächste Bitte', b => { if (n < 7) { L[n].style.opacity = 1; ctx.cap(B[n]); n++; } if (n >= 7) b.disabled = true; });
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Bitten', v: 7, tol: 0, nopm: true, diag: v => v === 8 ? 'Die Anrede „Vater unser im Himmel“ ist keine Bitte.' : null,
          ok: 'Sieben Bitten. Jesus lehrt dieses Gebet in der Bergpredigt (nach Mt 6,9–13).' })
      },
      { id: 'md2', pts: 2,
        q: 'Die ersten Bitten richten sich auf Gott (Du-Bitten), die übrigen auf uns Menschen (Wir-Bitten). Ordne zu.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Sieben Lampen: drei oben im Himmelsblau, vier unten auf der Erde');
          s.append(sv('rect', { width: 420, height: 160, fill: U('night') })); put(s, `<path d="M0 100H420V160H0Z" fill="${U('hilln')}"/>`);
          [0, 1, 2].forEach(i => laterne(s, 150 + i * 60, 70, .8, '#9cc0ff')); [0, 1, 2, 3].forEach(i => laterne(s, 120 + i * 60, 148, .8, '#ffc52e'));
          tx(s, 40, 50, 'Gott', 'b sm'); tx(s, 40, 130, 'wir', 'y sm');
          return s;
        },
        ui: Task.classify({ cats: ['Du-Bitte', 'Wir-Bitte'],
          items: [{ t: 'Dein Name werde geheiligt.', a: 0 }, { t: 'Dein Reich komme.', a: 0 }, { t: 'Dein Wille geschehe.', a: 0 }, { t: 'Unser tägliches Brot gib uns heute.', a: 1 }, { t: 'Vergib uns unsere Schuld.', a: 1 }, { t: 'Erlöse uns von dem Bösen.', a: 1 }],
          ok: 'Zuerst geht der Blick zu Gott, dann zu dem, was wir zum Leben brauchen.' })
      },
      { id: 'md3', pts: 2,
        q: 'Jesus lehrt seine Jünger, Gott mit „Vater“ anzusprechen. Was zeigt diese Anrede?',
        how: 'Öffne das Fenster.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Fenster in der Nacht, hinter dem warmes Licht wartet');
          s.append(sv('rect', { width: 420, height: 170, fill: U('night') })); sky(ctx, s, 40, 0, 0, 420, 170, 111);
          haus(s, 150, 160, 120, 110, false);
          const win = put(s, `<rect x="180" y="80" width="40" height="34" fill="#ffcf6a"/><circle cx="200" cy="96" r="50" fill="${U('glow')}"/>`, { opacity: 0, style: 'transition:opacity .8s' });
          sbtn(ctx, 'Licht an', b => { b.disabled = true; win.setAttribute('opacity', 1); ctx.cap('Hier wartet jemand, der dich kennt und liebt.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wir dürfen Gott wie Kinder vertrauen.', ok: 1 }, { t: 'Gott sieht aus wie ein Mann mit Bart.', fb: '„Vater“ ist ein Bild für Nähe und Fürsorge, keine Beschreibung des Aussehens.' }, { t: 'Gott ist streng und fern.', fb: 'Gerade das Gegenteil: Die Anrede zeigt, wie nahe Gott ist.' }],
          ok: 'Jesus selbst sprach Gott mit dem vertrauten Wort „Abba“ an, mit dem man in der Familie den Vater ansprach (Mk 14,36).' })
      }
    ]
  },
  {
    block: 3, title: 'Eigene Gebete', sub: 'R5 4',
    steps: [
      { id: 'me1', pts: 2,
        q: 'Für das Gebetbuch der Klasse: Baue ein eigenes Gebet.',
        how: 'Blättere im Gebetbuch.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein aufgeschlagenes Gebetbuch, dessen Seiten umblättern');
          buehne(s, 420, 170, .9); bookO(s, 210, 40, 240, 100, 13);
          const pg = put(s, `<path d="M210 46C240 36 270 38 330 42V140C270 136 240 136 210 144Z" fill="${U('parch')}"/>`, { style: 'transform-origin:210px 90px' });
          put(s, `<path d="M206 44q-6 60 2 104" stroke="#8a1a24" stroke-width="3" fill="none"/>`);
          sbtn(ctx, 'Umblättern', () => play(ctx, .8, k => pg.setAttribute('transform', `translate(210 0) scale(${(1 - 2 * ease(k)).toFixed(3)} 1) translate(-210 0)`), () => pg.setAttribute('transform', '')));
          return s;
        },
        ui: SL({ sym: false,
          html: 'Anrede: [[0]]<br>Dank: [[1]]<br>Bitte: [[2]]<br>Schluss: [[3]]',
          chips: [C('a', 'Guter Gott,'), C('d', 'danke für unsere Klasse.'), C('b', 'Hilf uns, gut miteinander umzugehen.'), C('s', 'Amen.')], want: ['a', 'd', 'b', 's'],
          ok: 'So einfach kann ein Gebet sein. Ein eigenes Gebet darf persönlich und kurz sein.' })
      },
      { id: 'me2', pts: 2,
        q: 'Viele Gebete enden mit „Amen“. Was bedeutet dieses hebräische Wort?',
        how: 'Tippe auf das Wort.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Das Wort Amen in goldenen Buchstaben, darunter seine hebräische Schreibweise');
          buehne(s, 420, 150, 1); put(s, `<circle cx="210" cy="70" r="80" fill="${U('glow')}" opacity=".5"/>`);
          const w = tx(s, 210, 86, 'AMEN', ''); w.setAttribute('style', 'font:700 54px var(--f-display);fill:#ffd27a;letter-spacing:.1em');
          const h = tx(s, 210, 130, '', ''); h.setAttribute('style', 'font:700 26px serif;fill:#eef2fb'); h.setAttribute('direction', 'rtl');
          tap(w, () => { h.textContent = 'אָמֵן'; ctx.cap('Ein Wort aus dem Hebräischen, wie Halleluja.'); }, 'Amen');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ja, so sei es', ok: 1 }, { t: 'Ende, aus, vorbei', fb: 'Amen ist mehr als ein Schlusspunkt: Es ist ein Ja.' }, { t: 'Bitte, bitte', fb: 'Amen bekräftigt das Gebet, es bittet nicht noch einmal.' }],
          ok: 'Mit dem Amen macht man sich das Gebet zu eigen, auch wenn ein anderer es vorgesprochen hat.' })
      }
    ]
  }
];