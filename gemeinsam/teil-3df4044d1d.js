'use strict';/*teil*/

/* ================= Ethik 9 · Lernbereich 3: Friedensethik ================= */
function HERO3(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Eine weiße Taube mit Ölzweig fliegt über eine Wiese, auf der Menschen aus zwei Richtungen aufeinander zugehen');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 40, 10, 10, 580, 120, 57);
  s.append(sv('path', { d: 'M0 226Q300 200 600 228V300H0Z', fill: '#2f5a3a' }));
  [[96, 238, 0], [150, 232, 1], [196, 240, 0]].forEach(([x, y, a], i) => figurSeite(s, x, y, FARB[i], 1.2, a ? 'steht' : 'geht'));
  [[408, 236, 1], [452, 241, 0], [508, 233, 0]].forEach(([x, y, a], i) => figurSeite(s, x, y, FARB[i + 3], 1.2, a ? 'steht' : 'geht', { links: 1 }));
  const t = taube(s, 0, 0, 1.6);
  host.append(el('div', { class: 'sc-cap', text: 'Frieden ist mehr als kein Krieg. Er beginnt mit dem nächsten Wort.' }));
  const set = k => t.setAttribute('transform', `translate(${(80 + 440 * k).toFixed(1)} ${(80 + 20 * Math.sin(k * 6)).toFixed(1)}) scale(1.6)`); set(0.5);
  if (REDUCED) return; ctx.add({ t: 0, tick(dt) { this.t += dt; set((Math.sin(this.t * 0.25) + 1) / 2); } });
}

ALLCOURSE.push(
  {
    block: 2, title: 'Krieg in Bildern', sub: 'E9 3',
    steps: [
      { id: 'p3a1e', pts: 1, ein: 1,
        q: 'In der Ilias wählt Achilles ein kurzes Leben voller Ruhm statt eines langen ohne. In der Odyssee trifft Odysseus ihn in der Unterwelt. Achilles sagt: Lieber wäre er Knecht bei einem armen Bauern, als König über alle Toten. Was sagt das über Heldenruhm?',
        how: 'Wieg Ruhm gegen Leben.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Waage: auf der einen Seite ein goldener Lorbeerkranz, auf der anderen ein schlichtes Haus mit Feld');
          s.append(sv('path', { d: 'M210 40V150M170 150H250', stroke: '#8f9cc0', 'stroke-width': 5 }));
          const b = sv('g', {}); b.append(sv('path', { d: 'M90 0H330', stroke: '#c8a060', 'stroke-width': 5 })); s.append(b);
          const schale = (x, inhalt, wort, kl) => { const g = sv('g', {}); g.append(sv('path', { d: `M${x} 0L${x - 26} 30M${x} 0L${x + 26} 30`, stroke: '#c8a060', 'stroke-width': 2, fill: 'none' }), sv('path', { d: `M${x - 30} 30h60`, stroke: '#c8a060', 'stroke-width': 4 }), ...inhalt); tx(g, x, 52, wort, kl); s.append(g); return g; };
          const li = schale(90, [sv('path', { d: 'M74 22a16 10 0 0 1 32 0', stroke: '#e0b44a', 'stroke-width': 5, fill: 'none' })], 'Ruhm', 'y sm'), re = schale(330, [sv('rect', { x: 312, y: 6, width: 36, height: 22, fill: '#8a5a2c' }), sv('path', { d: 'M308 6L330 -8L352 6Z', fill: '#6a3a1a' })], 'Leben', 'b sm');
          const set = v => { const w = v ? 8 : -8, r = w * Math.PI / 180, dx = 120 * (1 - Math.cos(r)), dy = 120 * Math.sin(r); b.setAttribute('transform', `translate(0 50) rotate(${w} 210 0)`); li.setAttribute('transform', `translate(${dx.toFixed(1)} ${(50 - dy).toFixed(1)})`); re.setAttribute('transform', `translate(${(-dx).toFixed(1)} ${(50 + dy).toFixed(1)})`); ctx.cap(v ? 'In der Unterwelt: Lieber leben als berühmt sein.' : 'In der Ilias: Ruhm wiegt schwerer.'); };
          slider(ctx, { label: 'Sicht', min: 0, max: 1, step: 1, value: 0, fmt: v => v ? 'Odyssee' : 'Ilias', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ruhm hilft den Toten nicht mehr.', ok: 1 }, { t: 'Achilles war ein Feigling.', fb: 'Er war der größte Kämpfer der Griechen. Gerade deshalb wiegt sein Satz so schwer.' }, { t: 'Ruhm ist das Wichtigste im Leben.', fb: 'Achilles selbst widerspricht dem nach seinem Tod.' }],
          ok: 'Nach Homer. Viele Filme und Spiele erzählen bis heute vom Ruhm des Helden. Den zweiten Teil der Geschichte lassen sie oft weg.' })
      },
      { id: 'p3a1', pts: 2,
        q: 'Filme und Computerspiele zeigen Krieg oft anders, als er ist. Was ist typisch für Spiel und Film, was für echten Krieg?',
        how: 'Drück auf Neustart.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Links ein Bildschirm mit der Schrift Neustart, rechts eine zerstörte Straße ohne Knopf');
          bildschirm(s, 30, 30, 160, 100, '#1a1a3a'); const t = tx(s, 110, 86, 'GAME OVER', 'r'); s.append(sv('rect', { x: 230, y: 30, width: 170, height: 100, fill: '#4a4a52' })); [[244, 70, 30, 60], [290, 50, 40, 80], [344, 80, 44, 50]].forEach(([x, y, w, h]) => s.append(sv('path', { d: `M${x} ${y + h}V${y + 8}l8 -8 6 6 8 -10V${y + h}Z`, fill: '#2a2a32' }))); tx(s, 315, 150, 'kein Neustart', 'dim sm');
          sbtn(ctx, 'Neustart', b => { t.textContent = 'NEUSTART ✓'; ctx.cap('Im Spiel geht es weiter. Im Krieg nicht.'); });
          return s;
        },
        ui: Task.classify({ cats: ['typisch für Spiel und Film', 'typisch für echten Krieg'],
          items: [{ t: 'Wer stirbt, beginnt einfach von vorn.', a: 0 }, { t: 'Spannende Musik und Zeitlupe', a: 0 }, { t: 'Der Held bleibt fast unverletzt.', a: 0 }, { t: 'Verletzungen und Albträume bleiben oft ein Leben lang.', a: 1 }, { t: 'Familien fliehen und verlieren alles.', a: 1 }, { t: 'Lange Tage mit Hunger, Kälte und Angst', a: 1 }],
          ok: 'Spiele dürfen unterhalten. Wer aber nur sie kennt, unterschätzt, was Krieg Menschen antut.' })
      },
      { id: 'p3a2', pts: 2,
        q: 'Warum sind Berichte von Menschen, die einen Krieg erlebt haben, so wichtig?',
        how: 'Öffne den Brief.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein alter Brief; daneben sitzt eine ältere Person, die erzählt, und eine junge, die zuhört');
          const brief = sv('g', {}); brief.append(sv('rect', { x: 170, y: 50, width: 80, height: 60, fill: '#efe2c0', stroke: '#b89a5a' }), sv('path', { d: 'M170 50L210 84L250 50', stroke: '#b89a5a', fill: 'none' })); s.append(brief);
          s.append(sv('path', { d: 'M68 136.5H112M72 136.5V150M108 136.5V150', stroke: '#6b4422', 'stroke-width': 3 })); figurSeite(s, 90, 150, '#9aa6c4', 1.45, 'bank', { hairC: '#d0d0d0', pose: { head: 4 } });
          figurSeite(s, 330, 151, '#5aa2ff', 1.45, 'sitzt', { links: 1, kind: 1 });
          sbtn(ctx, 'Öffnen', b => { b.disabled = true; brief.setAttribute('opacity', 0.3); ctx.cap('„Wir hatten nur noch, was wir tragen konnten.“'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie zeigen das Leid, das Heldengeschichten auslassen.', ok: 1 }, { t: 'Sie sind spannender als Filme.', fb: 'Darum geht es nicht. Was zeigen sie, was Filme weglassen?' }, { t: 'Sie beweisen, wer den Krieg am Ende gewonnen hat.', fb: 'Betroffene erzählen meist nicht von Sieg, sondern von Verlust.' }],
          ok: 'Fragt Großeltern oder Menschen, die geflohen sind, ob sie erzählen möchten. Zuhören ist auch Friedensarbeit.' })
      }
    ]
  },
  {
    block: 2, title: 'Frieden mit Worten', sub: 'E9 3',
    steps: [
      { id: 'p3b1e', pts: 1, ein: 1,
        q: 'Der Psychologe Marshall B. Rosenberg unterschied zwei Arten zu sprechen: die Wolfssprache, die verurteilt und angreift, und die Giraffensprache. Die Giraffe hat ein sehr großes Herz und einen weiten Blick. Was zeichnet die Giraffensprache aus?',
        how: 'Hör beiden zu.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Links eine Sprechblase mit Zacken, rechts eine runde Sprechblase mit einem Herz');
          const w = blase(s, 20, 50, 'Du bist immer so egoistisch!', '#6a2a3a'), g = blase(s, 400, 110, 'Ich bin traurig, weil ich Hilfe brauche.', '#2f6a3f', true);
          w.setAttribute('opacity', 0.3); g.setAttribute('opacity', 0.3);
          let n = 0; sbtn(ctx, 'Zuhören', () => { (n++ % 2 ? g : w).setAttribute('opacity', 1); ctx.cap(n % 2 ? 'Wolf: Vorwurf und Urteil.' : 'Giraffe: Gefühl und Bedürfnis.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie spricht von eigenen Gefühlen statt von Vorwürfen.', ok: 1 }, { t: 'Sie ist besonders laut.', fb: 'Lautstärke hilft selten. Worüber spricht die Giraffe?' }, { t: 'Sie sagt aus Höflichkeit nie, was sie eigentlich stört.', fb: 'Doch, aber ohne den anderen anzugreifen.' }],
          ok: 'Rosenberg nannte das Gewaltfreie Kommunikation. Er nutzte sie in Schulen, Familien und sogar zwischen verfeindeten Gruppen.' })
      },
      { id: 'p3b1', pts: 2,
        q: 'Die Gewaltfreie Kommunikation hat vier Schritte. Bau den Satz zusammen.',
        how: 'Geh die vier Schritte.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Vier Stufen: beobachten, fühlen, brauchen, bitten');
          const N = ['Beobachtung', 'Gefühl', 'Bedürfnis', 'Bitte'];
          const K = N.map((n, i) => { const g = sv('g', { opacity: 0.3 }); g.append(sv('rect', { x: 20 + i * 98, y: 100 - i * 20, width: 90, height: 30 + i * 20, rx: 4, fill: FARB[i] })); tx(g, 65 + i * 98, 120 - i * 20, n, 'ink sm'); s.append(g); return g; });
          let n = 0; sbtn(ctx, 'Nächste Stufe', b => { K[n++].setAttribute('opacity', 1); if (n === 4) { b.disabled = true; ctx.cap('Beobachten ohne zu bewerten ist der schwerste Schritt.'); } });
          return s;
        },
        ui: SL({ sym: false,
          html: '[[0]] [[1]] [[2]] [[3]]',
          chips: [C('b', 'Du hast meine Jacke ohne zu fragen genommen.'), C('g', 'Ich bin verärgert,'), C('n', 'weil mir wichtig ist, gefragt zu werden.'), C('t', 'Fragst du mich nächstes Mal vorher?'), C('v', 'Du bist so rücksichtslos!')], want: ['b', 'g', 'n', 't'],
          ok: 'Beobachtung statt Urteil, Gefühl statt Vorwurf, Bedürfnis statt Schuld, Bitte statt Forderung. „Du bist rücksichtslos“ ist ein Urteil, keine Beobachtung.' })
      },
      { id: 'p3b2', pts: 2,
        q: 'Nach Rosenberg steckt hinter Wut ein Bedürfnis, das nicht erfüllt ist. Welches Bedürfnis passt?',
        how: 'Schau unter die Wut.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Vulkan; darunter liegen verborgene Steine mit Bedürfnissen');
          s.append(sv('path', { d: 'M110 110L190 40H230L310 110Z', fill: '#6a3a2a' }), sv('rect', { x: 0, y: 110, width: 420, height: 50, fill: '#3a2a20' }));
          const lava = sv('path', { d: 'M196 40C200 20 220 20 224 40Z', fill: '#ff6a3a' }); s.append(lava);
          const B = sv('g', { opacity: 0 }); ['Respekt', 'Ruhe', 'Gerechtigkeit', 'Zugehörigkeit'].forEach((n, i) => { B.append(sv('ellipse', { cx: 70 + i * 94, cy: 136, rx: 42, ry: 14, fill: '#5a7ab8' })); tx(B, 70 + i * 94, 140, n, 'sm'); }); s.append(B);
          sbtn(ctx, 'Darunter schauen', b => { b.disabled = true; B.setAttribute('opacity', 1); ctx.cap('Wer sein Bedürfnis kennt, muss nicht explodieren.'); });
          return s;
        },
        ui: Task.match({ pairs: [['„Ständig unterbricht er mich!“', 'Respekt, gehört werden'], ['„Immer bekommt sie die Ausnahme!“', 'Gerechtigkeit'], ['„Keiner hat mich gefragt, ob ich mitkomme.“', 'Zugehörigkeit'], ['„Hier ist es nie leise!“', 'Ruhe']],
          ok: 'Die Wut gehört zu mir. Der andere löst sie aus, aber die Ursache liegt im eigenen Bedürfnis. Das gibt mir die Möglichkeit, anders zu reagieren.' })
      },
      { id: 'p3b3', pts: 2,
        q: 'Der Kommunikationsforscher Friedemann Schulz von Thun sagt: Jede Nachricht hat vier Seiten, und der Empfänger hört mit vier Ohren. Ein Beifahrer sagt: „Die Ampel ist grün.“ Was hört welches Ohr?',
        how: 'Schalt die Ampel.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Auto an einer Ampel; zwei Personen darin; ein Satz und vier mögliche Bedeutungen');
          s.append(sv('rect', { x: 0, y: 140, width: 420, height: 30, fill: '#3a3a4a' }), sv('rect', { x: 330, y: 30, width: 24, height: 64, rx: 6, fill: '#1a1f30' }), sv('path', { d: 'M342 94V140', stroke: '#5b6788', 'stroke-width': 4 }));
          const rot = sv('circle', { cx: 342, cy: 46, r: 8, fill: '#d94a4a' }), gr = sv('circle', { cx: 342, cy: 78, r: 8, fill: '#2a4a2a' }); s.append(rot, gr);
          s.append(sv('path', { d: 'M90 134V108Q96 92 120 90H200Q226 92 238 108L250 112V134Z', fill: '#5aa2ff' }), sv('circle', { cx: 120, cy: 136, r: 10, fill: '#1a1f30' }), sv('circle', { cx: 222, cy: 136, r: 10, fill: '#1a1f30' }), sv('path', { d: 'M124 94H196L208 108H120Z', fill: '#9fc4ff' }));
          brustbild(s, 150, 108, '#ff8a4c', 0.12, { hairC: '#5a3a22' }); brustbild(s, 184, 108, '#a58bff', 0.12, { hair: 'lang', hairC: '#2b1d14' });
          const b = blase(s, 130, 30, 'Die Ampel ist grün.', '#2a4a8a'); b.setAttribute('opacity', 0);
          sbtn(ctx, 'Umschalten', bt => { bt.disabled = true; rot.setAttribute('fill', '#3a1a1a'); gr.setAttribute('fill', '#5fd17a'); b.setAttribute('opacity', 1); ctx.cap('Ein Satz, vier Botschaften. Welche kommt an?'); });
          return s;
        },
        ui: Task.match({ pairs: [['Sachohr', 'Das Licht ist grün.'], ['Selbstoffenbarungsohr', 'Ich habe es eilig.'], ['Beziehungsohr', 'Du brauchst meine Hilfe beim Fahren.'], ['Appellohr', 'Fahr endlich los!']],
          ok: 'Wer verärgert reagiert, hat oft nur mit einem Ohr gehört. Ich bin mitverantwortlich dafür, wie ich eine Nachricht höre. Nachfragen hilft.' })
      },
      { id: 'p3b4', pts: 2,
        q: 'Im Streit kann ein Satz Öl ins Feuer gießen oder es löschen. Was deeskaliert, was eskaliert?',
        how: 'Kühl die Lage ab.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Personen stehen sich gegenüber; ein Thermometer zwischen ihnen zeigt die Hitze des Streits');
          figurSeite(s, 110, 150, '#ff8a4c', 1.4, 'steht', { pose: { sp: [4, 6, 10] } }); figurSeite(s, 310, 151, '#5aa2ff', 1.4, 'steht', { links: 1 });
          s.append(sv('rect', { x: 202, y: 30, width: 16, height: 100, rx: 8, fill: '#1a1f30', stroke: '#8f9cc0' }));
          const q = sv('rect', { x: 205, width: 10, rx: 5, fill: '#d94a4a' }); s.append(q);
          const set = v => { const h = 94 - v * 8; q.setAttribute('y', 127 - h); q.setAttribute('height', h); q.setAttribute('fill', v > 7 ? '#5aa2ff' : v > 3 ? '#ffc52e' : '#d94a4a'); ctx.cap(v > 7 ? 'Ruhiger Ton, Ich-Botschaft, Pause: die Lage entspannt sich.' : ''); };
          slider(ctx, { label: 'Abkühlen', min: 0, max: 10, step: 1, value: 0, fmt: v => v + ' von 10', on: set }); set(0);
          return s;
        },
        ui: Task.classify({ cats: ['deeskaliert', 'eskaliert'],
          items: [{ t: '„Lass uns kurz Pause machen und dann weiterreden.“', a: 0 }, { t: '„Ich merke, wir reden aneinander vorbei. Wie hast du es gemeint?“', a: 0 }, { t: '„Ich verstehe, dass dich das ärgert.“', a: 0 }, { t: '„Du übertreibst wie immer!“', a: 1 }, { t: '„Na und? Selber schuld.“', a: 1 }, { t: 'lauter werden und näher herangehen', a: 1 }],
          ok: 'Wer über das Gespräch selbst spricht („Wir reden aneinander vorbei“), betreibt Metakommunikation. Sie hilft, aus einem verfahrenen Streit herauszukommen.' })
      }
    ]
  },
  {
    block: 2, title: 'Gerechter Krieg oder Pazifismus?', sub: 'E9 3',
    steps: [
      { id: 'p3c1e', pts: 1, ein: 1,
        q: 'Auf dem Pausenhof schubst ein großer Schüler einen kleinen herum. Darfst du eingreifen, notfalls auch mit Kraft?',
        how: 'Leg mehr Kraft auf die Waage.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Waage: links der nötige Schutz, rechts die eingesetzte Kraft; ohne Kraft kippt sie nach links, bei zu viel Kraft nach rechts');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          s.append(sv('path', { d: 'M210 140V60M180 140H240', stroke: '#9aa6c4', 'stroke-width': 5 }));
          const bal = sv('g', {}); bal.append(sv('path', { d: 'M110 60H310', stroke: '#e0b44a', 'stroke-width': 5 })); s.append(bal);
          const schild = (f, w, b = 30) => { const g = sv('g', {}); g.append(sv('path', { d: 'M0 0V16', stroke: '#e0b44a', 'stroke-width': 2 }), sv('rect', { x: -b, y: 16, width: 2 * b, height: 26, rx: 4, fill: f })); const t = tx(g, 0, 34, w, 'sm'); s.append(g); return [g, t]; }, [SL] = schild('#5fd17a', 'nötiger Schutz', 48), [SR, kt] = schild('#ff8a4c', 'Kraft');
          const haenge = a => { const r = a * Math.PI / 180, ex = 100 * Math.cos(r), ey = 100 * Math.sin(r); SL.setAttribute('transform', `translate(${(210 - ex).toFixed(1)} ${(60 - ey).toFixed(1)})`); SR.setAttribute('transform', `translate(${(210 + ex).toFixed(1)} ${(60 + ey).toFixed(1)})`); bal.setAttribute('transform', `rotate(${a} 210 60)`); }; haenge(-14);
          slider(ctx, { label: 'Kraft', min: 0, max: 4, step: 1, value: 0, fmt: v => ['keine', 'Ruf', 'Dazwischenstellen', 'Festhalten', 'Prügeln'][v], on: v => { haenge(v === 0 ? -14 : v <= 3 ? 0 : 14); ctx.cap(v === 0 ? 'Nichts tun: Der Kleine bleibt allein.' : v <= 3 ? 'So viel wie nötig, um zu schützen.' : 'Zu viel: Aus Schutz wird Rache.'); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ja, aber erst Hilfe holen und nur so viel Kraft wie nötig.', ok: 1 }, { t: 'Nein, man darf nie eingreifen.', fb: 'Dann bleibt der Kleine allein. Schau, was die Waage bei „keine“ sagt.' }, { t: 'Ja, man darf den Großen dann auch ordentlich verprügeln.', fb: 'Schieb die Kraft ganz nach rechts: Dann wiegt sie zu schwer.' }],
          ok: 'Genau diese Fragen stellt man auch bei Kriegen: Wann darf man Gewalt anwenden, wer darf es, und wie viel?' })
      },
      { id: 'p3c1', pts: 2,
        q: 'Seit Augustinus und Thomas von Aquin fragt die Lehre vom gerechten Krieg (bellum iustum): Wann darf man überhaupt Gewalt anwenden? Ordne die Bedingungen zu.',
        how: 'Prüf die Bedingungen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Liste mit Kästchen zum Abhaken; nur wenn alle erfüllt sind, leuchtet sie');
          const N = ['rechtmäßige Autorität', 'gerechter Grund', 'letztes Mittel', 'Verhältnismäßigkeit', 'Schutz der Unbeteiligten'];
          const H = N.map((n, i) => { const y = 24 + i * 26; s.append(sv('rect', { x: 110, y, width: 16, height: 16, rx: 3, fill: 'none', stroke: '#8f9cc0', 'stroke-width': 2 })); tx(s, 136, y + 13, n, 'sm', 'start'); const h = sv('path', { d: `M113 ${y + 8}l4 5 7 -10`, stroke: '#5fd17a', 'stroke-width': 3, fill: 'none', opacity: 0 }); s.append(h); return h; });
          let n = 0; sbtn(ctx, 'Abhaken', b => { H[n++].setAttribute('opacity', 1); if (n === 5) { b.disabled = true; ctx.cap('Die Hürden sind hoch. Die Lehre sollte Kriege begrenzen, nicht rechtfertigen.'); } });
          return s;
        },
        ui: Task.match({ pairs: [['rechtmäßige Autorität', 'Nur ein Staat oder die UNO darf entscheiden, nicht ein Einzelner.'], ['gerechter Grund', 'etwa die Abwehr eines Angriffs'], ['letztes Mittel', 'Alle friedlichen Wege sind ausgeschöpft.'], ['Verhältnismäßigkeit', 'Der Schaden darf nicht größer sein als das, was man verhindert.'], ['Schutz der Unbeteiligten', 'Zivilisten dürfen nicht angegriffen werden.']],
          ok: 'Heute verbietet die Charta der Vereinten Nationen Angriffskriege. Erlaubt ist nur die Selbstverteidigung (Art. 51) oder ein Einsatz, den der Sicherheitsrat beschließt. Auch das Grundgesetz verbietet einen Angriffskrieg (Art. 26).' })
      },
      { id: 'p3c2', pts: 2,
        q: 'Am Abend des 31. August 1939 überfielen SS-Männer, verkleidet als polnische Aufständische, den deutschen Sender Gleiwitz. Am nächsten Tag begann Deutschland den Krieg gegen Polen und sprach von „Zurückschießen“. Was zeigt das?',
        how: 'Nimm die Verkleidung ab.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Funkturm in der Nacht; verkleidete Männer; dahinter wird sichtbar, wer sie wirklich sind');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }), sv('path', { d: 'M300 140L320 20L340 140M306 100H334M312 60H328', stroke: '#8f9cc0', 'stroke-width': 3, fill: 'none' }), sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#2a2a3a' }));
          const G = [[110, 141], [150, 137], [188, 142]].map(([x, y]) => figurSeite(s, x, y, '#6a7a4a', 1.2, 'geht', { bau: 'mann', farben: ['#2a2a2a'], pants: '#3a3a3a', hairC: '#2a2a2a' }));
          const tafel = tx(s, 150, 40, 'polnische Aufständische?', 'sm');
          sbtn(ctx, 'Verkleidung abnehmen', b => { b.disabled = true; G.forEach(g => g.farbe(1)); tafel.textContent = 'in Wahrheit: SS'; ctx.cap('Ein inszenierter Anlass, um einen geplanten Angriff als Verteidigung auszugeben.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ein Angreifer kann seinen Krieg als Verteidigung ausgeben.', ok: 1 }, { t: 'Polen hatte Deutschland an der Grenze zuerst angegriffen.', fb: 'Genau das sollte die Welt glauben. Der Überfall war inszeniert.' }, { t: 'Sender sind im Krieg nicht wichtig.', fb: 'Es geht nicht um den Sender, sondern um die Lüge, die einen Krieg rechtfertigen sollte.' }],
          ok: 'Der Zweite Weltkrieg kostete über 60 Millionen Menschen das Leben. Wer einen Kriegsgrund hört, sollte prüfen: Wer sagt das, und was spricht dagegen?' })
      },
      { id: 'p3c3', pts: 2,
        q: 'Mahatma Gandhi kämpfte gewaltfrei gegen die britische Kolonialherrschaft in Indien. 1930 ging er mit Anhängern rund 390 km zum Meer, um verbotenerweise selbst Salz zu gewinnen. Der Marsch dauerte 24 Tage. Wie viele Kilometer waren das ungefähr pro Tag?',
        how: 'Geh mit zum Meer.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine lange Straße zum Meer; eine wachsende Menschengruppe geht sie entlang');
          fachMarke(s, 6, 6, 'Mathematik 5 · Teilen');
          s.append(sv('rect', { x: 0, y: 120, width: 420, height: 40, fill: '#c8a87a' }), sv('rect', { x: 360, y: 90, width: 60, height: 70, fill: '#2f66c4' }));
          const G = sv('g', {}); s.append(G); const Z6 = [[0, 0], [-30, -5], [-54, 3], [-80, -6], [-106, 2], [-130, -4]].map(([x, y], i) => { const f = figurSeite(G, x, 140 + y, i ? FARB[i % 6] : '#eef2fb', 1.3, 'geht', i ? {} : { hair: '', hairC: '#9a9a9a', skin: '#8d5a3b', antik: { rock: '#eef2fb', umhang: '#e8e2d4', guertel: '#eef2fb', borte: '#eef2fb', skin: '#8d5a3b', erw: 1 } }); if (i > 1) f.setAttribute('opacity', 0); return f; });
          const set = k => { G.setAttribute('transform', `translate(${lerp(140, 330, k).toFixed(1)} 0)`); Z6.forEach((f, i) => { if (i > 1) f.setAttribute('opacity', k > i * 0.15 ? 1 : 0); }); };
          set(0); sbtn(ctx, 'Losgehen', b => { b.disabled = true; play(ctx, 2.4, set, () => ctx.cap('Am Ende waren es Tausende. Die Welt schaute hin.')); });
          return s;
        },
        ui: Task.num({ sym: 'pro Tag', post: 'km', v: 16, tol: 1, nopm: true, diag: v => v === 414 ? 'Hier wurde addiert. Teile die Strecke auf die Tage auf.' : v > 100 ? 'Hier wurde malgenommen. Teile 390 durch 24.' : null,
          ok: `${Z(F('390 km', '24') + ' ≈ 16 km')} pro Tag. Gandhis Grundsatz hieß Satyagraha, „Festhalten an der Wahrheit“: Unrecht nicht hinnehmen, aber auch keine Gewalt anwenden. 1947 wurde Indien unabhängig.` })
      },
      { id: 'p3c4', pts: 2,
        q: '1955 wurde Rosa Parks in Montgomery (USA) verhaftet, weil sie ihren Sitzplatz im Bus nicht für einen Weißen räumte. Martin Luther King führte den Busboykott an. Über ein Jahr lang gingen Schwarze zu Fuß. Was ist die Grundidee?',
        how: 'Lass den Bus fahren.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein leerer Bus fährt vorbei; auf dem Gehweg gehen viele Menschen zu Fuß');
          s.append(sv('rect', { x: 0, y: 112, width: 420, height: 18, fill: '#3a3a4a' }), sv('rect', { x: 0, y: 130, width: 420, height: 30, fill: '#6a6a7a' }));
          const bus = sv('g', {}); bus.append(sv('rect', { x: 0, y: 60, width: 150, height: 50, rx: 8, fill: '#e0b44a' }), sv('circle', { cx: 30, cy: 112, r: 9, fill: '#1a1f30' }), sv('circle', { cx: 120, cy: 112, r: 9, fill: '#1a1f30' })); [0, 1, 2, 3].forEach(i => bus.append(sv('rect', { x: 12 + i * 34, y: 68, width: 26, height: 18, rx: 3, fill: '#9fc4ff' }))); s.append(bus);
          [[52, 152, 0], [88, 147, 0], [150, 153, 1], [204, 149, 0], [246, 152, 1], [302, 147, 0], [358, 151, 1]].forEach(([x, y, l], i) => figurSeite(s, x, y + 4, FARB[i % 6], 1.2, 'geht', { links: l, skin: ['#6a4028', '#8d5a3b', '#5a3a22'][i % 3], hairC: '#1a1410' }));
          const set = k => bus.setAttribute('transform', `translate(${lerp(-160, 420, k).toFixed(1)} 0)`); set(0);
          sbtn(ctx, 'Bus fahren lassen', b => { b.disabled = true; play(ctx, 2.4, set, () => ctx.cap('381 Tage. Dann wurde das Urteil des Obersten Gerichts wirksam: Rassentrennung in Bussen ist verfassungswidrig.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Gewaltfreier Widerstand, der das Gewissen der anderen weckt.', ok: 1 }, { t: 'Die Busfirma sollte möglichst viel Geld verlieren, sonst nichts.', fb: 'Der Boykott traf die Firma, aber das Ziel war größer: gleiche Rechte.' }, { t: 'Gewalt mit Gewalt beantworten.', fb: 'King lehnte Gewalt ausdrücklich ab, wie Gandhi.' }],
          ok: 'Die Bewegung hatte Erfolg: 1964 verbot ein Gesetz die Rassentrennung in öffentlichen Einrichtungen. Im selben Jahr bekam King den Friedensnobelpreis. 1968 wurde er ermordet.' })
      },
      { id: 'p3c5', pts: 2,
        q: 'Radikale Pazifisten lehnen jede Gewalt ab, auch zur Verteidigung. Andere sagen: Wer angegriffen wird, darf sich wehren. Welches Argument stützt welche Seite?',
        how: 'Tippe auf die Taube und auf den Schild.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Taube und ein Schild stehen sich auf einer Waage gegenüber');
          s.append(sv('path', { d: 'M210 40V140M170 140H250', stroke: '#8f9cc0', 'stroke-width': 5 }));
          const b = sv('g', { transform: 'translate(0 40)' }); b.append(sv('path', { d: 'M90 0H330', stroke: '#c8a060', 'stroke-width': 5 })); s.append(b);
          taube(b, 80, -14, 0.9); b.append(sv('path', { d: 'M312 -36H348V-14Q348 2 330 8Q312 2 312 -14Z', fill: '#5a7ab8', stroke: '#9fc4ff', 'stroke-width': 2 }));
          const rt = sv('rect', { x: 50, y: 0, width: 80, height: 70, fill: 'transparent' }), rs = sv('rect', { x: 296, y: 0, width: 70, height: 70, fill: 'transparent' }); s.append(rt, rs);
          tap(rt, () => ctx.cap('Die Taube steht für radikalen Pazifismus: niemals Gewalt, auch nicht zur Verteidigung. Beide Seiten wollen Frieden.'), 'Taube');
          tap(rs, () => ctx.cap('Der Schild steht für das Recht auf Verteidigung: Gewalt nur, um sich und andere zu schützen. Beide Seiten wollen Frieden.'), 'Schild');
          return s;
        },
        ui: Task.classify({ cats: ['für radikalen Pazifismus', 'für das Recht auf Verteidigung'],
          items: [{ t: 'Gewalt erzeugt neue Gewalt und neuen Hass.', a: 0 }, { t: 'Jedes Menschenleben ist unantastbar, auch das des Gegners.', a: 0 }, { t: 'Gewaltfreier Widerstand hat schon Diktaturen gestürzt.', a: 0 }, { t: 'Wer sich nicht wehrt, überlässt Unschuldige dem Angreifer.', a: 1 }, { t: 'Die UN-Charta erlaubt Selbstverteidigung ausdrücklich.', a: 1 }, { t: 'Ohne Schutz kann der Stärkere tun, was er will.', a: 1 }],
          ok: 'Selbst Gandhi meinte: Wer nur zwischen Feigheit und Gewalt wählen kann, solle nicht feige sein. Ein Mittelweg ist der Gedanke der Verantwortung: Gewalt nur als letztes Mittel zum Schutz anderer.' })
      }
    ]
  },
  {
    block: 2, title: 'Frieden schaffen', sub: 'E9 3',
    steps: [
      { id: 'p3d1e', pts: 1, ein: 1,
        q: 'Eine Ärztin kann Krankheiten verhindern, behandeln und nachsorgen. Wofür steht die Impfung?',
        how: 'Tippe auf die drei Dinge.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Drei Gegenstände: Spritze, Pflaster, Krücke');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          const D = [[80, 'Spritze', 'M-30 6H20V-6H-30ZM20 0H36M-30 0H-42M-6 -6V-14', '#9fc4ff', 'vor der Krankheit'], [210, 'Pflaster', 'M-34 -10H34V10H-34Z', '#f2c9a0', 'während sie behandelt wird'], [340, 'Krücke', 'M-4 -40V40M-14 -40H6M-4 4H8', '#c8955a', 'nach der Behandlung, beim Gesundwerden']];
          D.forEach(([x, n, d, c, w]) => { const g = sv('g', { transform: `translate(${x} 70)` }); g.append(sv('circle', { cx: 0, cy: 0, r: 52, fill: '#1c2c5a' }), sv('path', { d, fill: n === 'Pflaster' ? c : 'none', stroke: c, 'stroke-width': 5, 'stroke-linecap': 'round' })); s.append(g); tx(s, x, 146, n, 'b sm'); tap(g, () => ctx.cap(n + ': ' + w), n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'für das Verhindern', ok: 1 }, { t: 'für das Behandeln', fb: 'Geimpft wird, bevor man krank ist.' }, { t: 'für die Nachsorge', fb: 'Nachsorge kommt nach einer Krankheit. Wann impft man?' }],
          ok: 'Auch beim Frieden gibt es diese drei Phasen: Streit vorbeugen (Prävention), schlichten, wenn er da ist, und nachsorgen, wenn er vorbei ist.' })
      },
      { id: 'p3d1', pts: 2,
        q: 'Konflikte lassen sich verhindern, schlichten und nachsorgen. Was gehört in welche Phase?',
        how: 'Schalt durch die Phasen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Zeitleiste mit drei Feldern: vorher, während, danach');
          const N = [['vorher', 'Prävention'], ['während', 'Schlichtung'], ['danach', 'Nachsorge']];
          const K = N.map(([a, b], i) => { const g = sv('g', { opacity: 0.3 }); g.append(sv('rect', { x: 20 + i * 132, y: 40, width: 118, height: 70, rx: 10, fill: '#1b1070', stroke: FARB[i + 1], 'stroke-width': 3 })); tx(g, 79 + i * 132, 68, a, 'dim sm'); tx(g, 79 + i * 132, 92, b, 'y sm'); s.append(g); return g; });
          let n = 0; sbtn(ctx, 'Weiter', () => { K.forEach((k, i) => k.setAttribute('opacity', i === n ? 1 : 0.3)); n = (n + 1) % 3; });
          return s;
        },
        ui: Task.classify({ cats: ['Prävention', 'Schlichtung', 'Nachsorge'],
          items: [{ t: 'Schüleraustausch zwischen zwei Ländern', a: 0 }, { t: 'Verträge über Handel und Abrüstung', a: 0 }, { t: 'Vermittler bringen beide Seiten an einen Tisch.', a: 1 }, { t: 'Waffenstillstand mit Beobachtern', a: 1 }, { t: 'Minen räumen und Häuser wieder aufbauen', a: 2 }, { t: 'Opfer und Täter erzählen öffentlich, was geschah.', a: 2 }],
          ok: 'Nach dem Zweiten Weltkrieg wurden Deutsche und Franzosen durch Austausch, Städtepartnerschaften und gemeinsame Verträge Freunde. Das gelang, weil man an allen drei Stellen arbeitete.' })
      },
      { id: 'p3d2', pts: 2,
        q: 'Seit Februar 2022 führt Russland einen Angriffskrieg gegen die Ukraine. Was sagt das Völkerrecht dazu?',
        how: 'Schlag die Charta auf.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein aufgeschlagenes Buch, die Charta der Vereinten Nationen, darauf ein Absatz, der aufleuchtet');
          s.append(sv('path', { d: 'M210 30C170 22 120 22 80 30V140C120 132 170 132 210 140Z', fill: '#eef2fb', stroke: '#8f9cc0', 'stroke-width': 1.6 }), sv('path', { d: 'M210 30C250 22 300 22 340 30V140C300 132 250 132 210 140Z', fill: '#e4e9f5', stroke: '#8f9cc0', 'stroke-width': 1.6 }));
          [['Charta der', 60], ['Vereinten', 82], ['Nationen', 104]].forEach(([z, y]) => { const e = tx(s, 145, y, z, ''); e.setAttribute('style', 'fill:#1a2448'); });
          const m = sv('rect', { x: 222, y: 52, width: 108, height: 54, rx: 4, fill: '#ffc52e', opacity: 0 }); s.append(m);
          [['Art. 2 Nr. 4', 66], ['Gewaltverbot', 86]].forEach(([z, y]) => { const e = tx(s, 276, y, z, 'sm'); e.setAttribute('style', 'fill:#1a2448'); });
          sbtn(ctx, 'Aufschlagen', b => { b.disabled = true; m.setAttribute('opacity', 0.45); ctx.cap('Kein Staat darf einen anderen angreifen oder ihm Land wegnehmen.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Angriffe sind verboten, die Ukraine darf sich verteidigen.', ok: 1 }, { t: 'Das Völkerrecht erlaubt einem großen Staat, Nachbarn zu besetzen.', fb: 'Das Gegenteil ist der Fall: Grenzen dürfen nicht mit Gewalt verschoben werden.' }, { t: 'Das Völkerrecht sagt zu Kriegen nichts.', fb: 'Es regelt genau das: das Gewaltverbot und das Recht auf Selbstverteidigung.' }],
          ok: 'Im März 2022 verurteilte die UN-Generalversammlung mit 141 Stimmen den russischen Angriff. Über einen Waffenstillstand wird immer wieder verhandelt; viele Menschen in der Ukraine leben weiter mit Luftalarm, Stromausfällen und Angst.' })
      },
      { id: 'p3d3', pts: 2,
        q: 'Was bedeutet der Krieg für die Menschen in der Ukraine, und wie hat sich die Kriegsführung verändert? Ordne zu.',
        how: 'Tippe auf die Familie, das Haus und den Himmel.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Wohnhaus bei Nacht mit dunklen Fenstern; darüber eine kleine Drohne; im Vordergrund eine Familie mit Koffern in der Hand');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }), sv('rect', { x: 230, y: 40, width: 120, height: 100, fill: '#3a3a4a' }), sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#2a2a3a' }));
          for (let i = 0; i < 9; i++) s.append(sv('rect', { x: 244 + (i % 3) * 36, y: 54 + Math.floor(i / 3) * 28, width: 22, height: 16, fill: i === 4 ? '#ffd98a' : '#1a1f30' }));
          const d = sv('g', { transform: 'translate(160 34)' }); d.append(sv('rect', { x: -8, y: -3, width: 16, height: 6, rx: 2, fill: '#8f9cc0' }), sv('path', { d: 'M-14 -5h8M6 -5h8', stroke: '#8f9cc0', 'stroke-width': 2 })); s.append(d);
          [figurSeite(s, 66, 141, '#5aa2ff', 1.4, 'geht', { links: 1 }), figurSeite(s, 108, 140, '#ff6f9f', 1.1, 'geht', { links: 1, kind: 1, hair: 'zopf' })].forEach(f => { gegen(f, sv('path', { d: 'M-10.5 -19V-22.5H-5.5V-19', stroke: '#a8723c', 'stroke-width': 1.4, fill: 'none' }), sv('rect', { x: -15, y: -19, width: 14, height: 11, rx: 1.6, fill: '#a8723c' })); greif(f, [-8, -22.5]); });
          tapZone(s, 36, 72, 92, 72, () => ctx.cap('Eine Familie mit Koffern verlässt ihre Stadt. Millionen sind geflohen, viele auch nach Deutschland.'), 'Familie');
          tapZone(s, 226, 36, 128, 106, () => ctx.cap('Fast alle Fenster sind dunkel. Was fehlt, wenn ein Kraftwerk getroffen wird?'), 'Haus');
          tapZone(s, 130, 8, 74, 56, () => ctx.cap('Über der Stadt fliegt etwas Kleines. Was ist das?'), 'Himmel');
          return s;
        },
        ui: Task.match({ pairs: [['Flucht', 'Millionen Menschen haben ihre Heimat verlassen.'], ['Angriffe auf Kraftwerke', 'Im Winter fallen Strom und Heizung aus.'], ['Drohnen', 'Kleine, billige Flugkörper prägen die Kämpfe.'], ['Luftalarm', 'Kinder lernen in Kellern und Schutzräumen.']],
          ok: 'Wer verstehen will, hört auf die Betroffenen: Ukrainerinnen und Ukrainer in deiner Schule oder Stadt erzählen vielleicht, wenn sie möchten. Lösungen brauchen Sicherheit für das angegriffene Land und Verhandlungen, die halten.' })
      },
      { id: 'p3d4', pts: 2,
        q: 'Karikaturen sagen viel mit wenig Strichen. Was bedeuten die Zeichen in dieser Karikatur?',
        how: 'Schau genau hin.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Karikatur: Ein riesiges Kanonenrohr; vorn auf der Mündung sitzt eine kleine Friedenstaube mit Ölzweig');
          s.append(sv('rect', { x: 20, y: 10, width: 380, height: 150, fill: '#eef2fb', stroke: '#1a2448', 'stroke-width': 2 }));
          s.append(sv('path', { d: 'M40 130L120 110H330V86H120L40 70Z', fill: '#6a7a5a', stroke: '#1a2448', 'stroke-width': 2 }), sv('rect', { x: 330, y: 80, width: 20, height: 36, fill: '#5a6a4a', stroke: '#1a2448', 'stroke-width': 2 }));
          taube(s, 330, 68, 0.9);
          const t = tx(s, 210, 150, '', 'sm'); t.setAttribute('style', 'fill:#1a2448');
          sbtn(ctx, 'Hinschauen', b => { b.disabled = true; t.textContent = '„Friedensverhandlungen“'; ctx.cap('Übertreibung und Kontrast: riesige Waffe, winzige Taube.'); });
          return s;
        },
        ui: Task.match({ pairs: [['Taube mit Ölzweig', 'Wunsch nach Frieden'], ['riesiges Kanonenrohr', 'die Macht der Waffen'], ['Größenunterschied', 'Übertreibung: Der Frieden ist schwach und bedroht.'], ['Beschriftung', 'lenkt, wie man das Bild verstehen soll']],
          ok: 'Karikaturen übertreiben bewusst. Prüfe deshalb: Wer hat sie gezeichnet, und wird eine Seite unfair dargestellt? Dann arbeitet sie mit Manipulation statt mit Kritik.' })
      }
    ]
  }
);

/* ================= Ethik 9 · Lernbereich 4: Arbeitsethik ================= */
function HERO4(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Eine Werkstatt, ein Labor und ein Krankenhausflur nebeneinander; Menschen bei der Arbeit, die Sonne geht auf');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) }));
  const sonne = sv('circle', { cx: 300, cy: 330, r: 60, fill: glowDef(s, '#ffd98a', gid('s')) }); s.append(sonne);
  s.append(sv('rect', { x: 0, y: 236, width: 600, height: 64, fill: '#2a2a3a' }));
  [[40, '#8a5a2c'], [220, '#3a5a8a'], [400, '#5a7a6a']].forEach(([x, c]) => s.append(sv('rect', { x, y: 120, width: 160, height: 116, rx: 6, fill: c, opacity: 0.7 })));
  s.append(sv('rect', { x: 70, y: 196, width: 100, height: 8, fill: '#6b4422' }), sv('rect', { x: 250, y: 190, width: 90, height: 8, fill: '#9aa6c4' }), sv('rect', { x: 430, y: 200, width: 100, height: 10, rx: 3, fill: '#eef2fb' }));
  figurSeite(s, 120, 238, '#ff8a4c', 1.3, 'steht', { pose: { sp: [4, 8, 14], head: 10 } });
  figur(s, 300, 238, '#eef2fb', 1.3, { hair: 'bob', hairC: '#2b1d14' });
  figurSeite(s, 470, 240, '#5fd17a', 1.3, 'geht', { links: 1 });
  host.append(el('div', { class: 'sc-cap', text: 'Arbeit bringt Geld, aber auch Sinn, Stolz und Gemeinschaft.' }));
  if (REDUCED) { sonne.setAttribute('cy', 120); return; } ctx.add({ t: 0, tick(dt) { this.t = Math.min(6, this.t + dt); sonne.setAttribute('cy', (330 - 200 * ease(this.t / 6)).toFixed(1)); } });
}