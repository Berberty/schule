'use strict';/*teil*/

ALLCOURSE.push(
  {
    block: 0, title: 'Was gibt Sinn?', sub: 'E8 1',
    steps: [
      { id: 'o1a1e', pts: 1, ein: 1,
        q: 'Odysseus’ Gefährten essen auf einer Insel von der süßen Lotosfrucht. Danach wollen sie nie mehr nach Hause und vergessen alles. Odysseus muss sie mit Gewalt zum Schiff bringen. Was haben sie verloren?',
        how: 'Gib ihnen von der Frucht.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Eine Insel mit Lotospflanzen; ein Schiff wartet; Figuren sitzen träge am Strand');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#2f66c4' }), sv('path', { d: 'M0 120Q120 90 240 110V180H0Z', fill: '#d8c08a' }));
          s.append(sv('path', { d: 'M300 130H400L390 145H310Z', fill: '#8a5a2c' }), sv('path', { d: 'M350 130V80', stroke: '#6b4422', 'stroke-width': 3 }), sv('path', { d: 'M352 82L380 118H352Z', fill: '#eef2fb' }));
          [60, 120, 180].forEach(x => { s.append(sv('circle', { cx: x, cy: 96, r: 8, fill: '#ff9fd0' })); });
          const F2 = [[42, 160, {}], [120, 152, { links: 1, pose: { sp: [-24, -18, -8], neck: 14, wristF: [-15, -4], wristB: [-13, -4], ankleF: 33, ankleB: 28 } }], [196, 146, { pose: { sp: [-4, -2, 6], ankleF: 20, ankleB: 25 } }]].map(([x, y, o], i) => figurSeite(s, x, y, FARB[i], 1.3, 'sitzt', Object.assign({ bau: 'mann', antik: { rock: ['#c8803a', '#5a7ab8', '#a8323a'][i], bart: i === 1 ? 0 : '#3a2414' } }, o))), L2 = [[78, 163, {}], [86, 156, { kopfRechts: 1 }], [234, 149, {}]].map(([x, y, o], i) => figurSeite(s, x, y, FARB[i], 1.3, 'liegt', Object.assign({ bau: 'mann', antik: { rock: ['#c8803a', '#5a7ab8', '#a8323a'][i], bart: i === 1 ? 0 : '#3a2414' } }, o))); L2.forEach(f => f.style.display = 'none');
          const z = tx(s, 120, 40, '', 'y sm');
          sbtn(ctx, 'Frucht essen', b => { b.disabled = true; F2.forEach(f => f.style.display = 'none'); L2.forEach(f => f.style.display = ''); z.textContent = '„Heimkehr? Wozu?“'; ctx.cap('Angenehm, aber ohne Ziel und ohne die Menschen daheim.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ihr Ziel und die Bindung an die Menschen, die auf sie warten.', ok: 1 }, { t: 'Nichts, sie sind ja glücklich und haben keine Sorgen mehr.', fb: 'Sie fühlen sich gut, aber sie vergessen alles, was ihnen wichtig war.' }, { t: 'Nur ihr Schiff, mit dem sie heimfahren wollten.', fb: 'Das Schiff wartet. Sie wollen nur nicht mehr.' }],
          ok: 'Nach Homers Odyssee. Die Lotosesser sind ein altes Bild dafür, wie Rausch und Bequemlichkeit das Wichtige vergessen lassen.' })
      },
      { id: 'o1a1', pts: 2,
        q: 'Viele Menschen erleben ihr Leben als sinnvoll, wenn sie über sich hinausgehen. Ordne die Beispiele zu.',
        how: 'Lass die Lichter angehen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Sechs Laternen, die nacheinander aufleuchten');
          const L = [0, 1, 2, 3, 4, 5].map(i => lampe(s, 45 + i * 66, 80, 1));
          sbtn(ctx, 'Anzünden', b => { b.disabled = true; L.forEach((l, i) => ctx.later(() => l.glow.setAttribute('opacity', 1), REDUCED ? 0 : i * 250)); ctx.cap('Sechs Quellen, aus denen Menschen Sinn schöpfen.'); });
          return s;
        },
        ui: Task.match({
          pairs: [['Liebe', 'für einen Menschen da sein'], ['Dienst an anderen', 'die Fußball-Kleinen trainieren'], ['Kreativität', 'ein eigenes Lied schreiben'], ['Schönes betrachten', 'stumm vor dem Sternenhimmel stehen'], ['Natur erleben', 'eine Bergtour bis zum Gipfel'], ['religiöse Erfahrung', 'im Gebet Ruhe finden']],
          ok: 'Der Arzt Viktor Frankl nannte das Selbsttranszendenz: Sinn findet, wer sich einer Sache oder einem Menschen zuwendet.' })
      },
      { id: 'o1a2', pts: 2,
        q: 'Ein Gedankenexperiment von Robert Nozick: Eine Maschine könnte dir ein Leben lang die schönsten Erlebnisse vorspielen, und du würdest nicht merken, dass sie nicht echt sind. Warum lehnen viele das ab?',
        how: 'Schließ die Maschine an.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Liege mit einem Helm, verbunden mit einem Schrank voller Lichter; auf einem Bildschirm laufen schöne Bilder');
          s.append(sv('rect', { x: 60, y: 110, width: 160, height: 20, rx: 6, fill: '#5b6788' }), sv('path', { d: 'M80 130v30M200 130v30', stroke: '#5b6788', 'stroke-width': 5 }));
          figurSeiteErw(s, 90, 110, '#9aa6c4', 1, 'liegt', { kopfRechts: 1 });
          s.append(sv('rect', { x: 280, y: 30, width: 90, height: 120, rx: 6, fill: '#1b2440', stroke: '#8f9cc0', 'stroke-width': 2 }), sv('path', { d: 'M280 90C240 90 190 70 141 99', stroke: '#8f9cc0', 'stroke-width': 3, fill: 'none' }));
          const L = []; for (let i = 0; i < 12; i++) { const c = sv('circle', { cx: 296 + (i % 4) * 20, cy: 50 + Math.floor(i / 4) * 30, r: 5, fill: FARB[i % 6], opacity: 0.2 }); s.append(c); L.push(c); }
          let an = false, t = 0; ctx.add({ tick(dt) { t += dt; if (an) L.forEach((c, i) => c.setAttribute('opacity', (0.5 + 0.5 * Math.sin(t * 3 + i)).toFixed(2))); } });
          sbtn(ctx, 'Anschließen', b => { b.disabled = true; an = true; ctx.cap('Alles fühlt sich echt an. Aber nichts davon geschieht wirklich.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil sie etwas wirklich tun wollen, nicht nur erleben.', ok: 1 }, { t: 'Weil die Erlebnisse in der Maschine langweilig wären.', fb: 'Im Gedankenexperiment sind sie die schönsten, die man sich denken kann.' }, { t: 'Weil Maschinen gefährlich sind.', fb: 'Angenommen, sie ist ganz sicher. Was fehlt dann noch?' }],
          ok: 'Nozick folgerte daraus: Uns geht es nicht nur um angenehme Gefühle. Auch Handys und Spiele können ein kleines Stück Erlebnismaschine sein.' })
      },
      { id: 'o1a3', pts: 2,
        q: 'Nicht alles, was sich gut anfühlt, ist auch gut. Wo liegt der Maßstab? Ordne zu.',
        how: 'Tippe auf die beiden Schalen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Waage mit zwei Schalen: „schadet es mir?“ und „schadet es anderen?“');
          s.append(sv('path', { d: 'M210 30V140M170 140H250M90 40H330', stroke: '#c8a060', 'stroke-width': 4 }));
          const N = [[90, 'schadet es mir?', 'Schadet es mir? Denk an Gesundheit, Zukunft und Selbstachtung.'], [330, 'schadet es anderen?', 'Schadet es anderen? Denk an ihre Gefühle, ihre Sicherheit und ihre Würde.']];
          const S = N.map(([x, n]) => { const p = sv('path', { d: `M${x} 40l-30 40h60Z`, fill: 'none', stroke: '#c8a060', 'stroke-width': 2 }); s.append(p); tx(s, x, 100, n, 'sm'); return p; });
          N.forEach(([x, n, t], i) => { const r = sv('rect', { x: x - 64, y: 34, width: 128, height: 76, fill: 'transparent' }); s.append(r); tap(r, () => { S.forEach(p => { p.setAttribute('fill', 'none'); p.setAttribute('stroke-width', 2); }); S[i].setAttribute('fill', 'rgba(255,197,46,.25)'); S[i].setAttribute('stroke-width', 3); ctx.cap(t); }, n); });
          return s;
        },
        ui: Task.classify({ cats: ['gibt Sinn, ohne zu schaden', 'schadet mir oder anderen'],
          items: [{ t: 'im Verein jüngere Kinder trainieren', a: 0 }, { t: 'mit Freunden Musik machen', a: 0 }, { t: 'für einen Lauf trainieren', a: 0 }, { t: 'eine gefährliche Mutprobe filmen', a: 1 }, { t: 'sich am Wochenende regelmäßig betrinken', a: 1 }, { t: 'jemanden zum Spaß fertigmachen', a: 1 }],
          ok: 'Eine gute Frage für jede Sinnquelle: Kann ich das auch noch in zehn Jahren gut finden?' })
      }
    ]
  },
  {
    block: 0, title: 'Spaß, Gruppe, Halt', sub: 'E8 1',
    steps: [
      { id: 'o1b1e', pts: 1, ein: 1,
        q: 'Ein Feuerwerk und ein Lagerfeuer: Was sagen die beiden Bilder über Spaß und Freude?',
        how: 'Zünde beides an.',
        scene: ctx => {
          const s = board(ctx, 420, 180, 'Links ein Feuerwerk, das schnell verglüht; rechts ein Lagerfeuer mit Figuren drumherum, das lange brennt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 180, fill: '#0c0640' }), sv('rect', { x: 0, y: 160, width: 420, height: 20, fill: '#2a2a20' }));
          const funken = []; for (let i = 0; i < 16; i++) { const c = sv('circle', { cx: 100, cy: 60, r: 3, fill: FARB[i % 6], opacity: 0 }); s.append(c); funken.push([c, i / 16 * 2 * Math.PI]); }
          s.append(sv('path', { d: 'M286 164L334 154M288 154L332 164', stroke: '#5a3a1e', 'stroke-width': 6, 'stroke-linecap': 'round' }));
          const feuer = sv('g', { opacity: 0 }); feuer.append(sv('path', { d: 'M310 160c-20 -10 -14 -40 0 -54c4 18 18 14 14 32c8 -6 10 -14 8 -22c14 16 10 40 -22 44Z', fill: '#ff8a4c' }), sv('path', { d: 'M312 158c-10 -6 -6 -20 0 -28c3 10 10 10 8 18c4 -2 5 -6 4 -10c6 8 4 18 -12 20Z', fill: '#ffd75e' })); s.append(feuer);
          figurSeite(s, 254, 162, FARB[2], 1.35, 'sitzt'); figurSeite(s, 370, 158, FARB[3], 1.35, 'sitzt', { links: 1, pose: { sp: [-4, -2, 4], ankleF: 21, ankleB: 26 } });
          let t = 0, l = 0; ctx.add({ tick(dt) { t += dt; const k = Math.min(1, t / 1.5); funken.forEach(([c, a]) => { c.setAttribute('cx', (100 + 60 * k * Math.cos(a)).toFixed(1)); c.setAttribute('cy', (60 + 60 * k * Math.sin(a) + 20 * k * k).toFixed(1)); c.setAttribute('opacity', l ? Math.max(0, 1 - t / 2).toFixed(2) : 0); }); if (l) feuer.setAttribute('transform', `translate(310 160) scale(1 ${(1 + 0.08 * Math.sin(t * 9)).toFixed(3)}) translate(-310 -160)`); } });
          sbtn(ctx, 'Anzünden', b => { b.disabled = true; l = 1; t = 0; feuer.setAttribute('opacity', 1); ctx.cap('Das Feuerwerk ist schnell vorbei. Das Lagerfeuer wärmt den ganzen Abend.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Spaß ist kurz, Freude mit anderen trägt länger.', ok: 1 }, { t: 'Spaß ist schlecht, man sollte nur ernst sein.', fb: 'Spaß und Freude gehören zu einem guten Leben dazu.' }, { t: 'Je mehr Feuerwerk, desto glücklicher.', fb: 'Auch viele Feuerwerke verglühen schnell.' }],
          ok: 'Beides darf sein. Wer aber nur von Kick zu Kick lebt, fühlt sich dazwischen oft leer.' })
      },
      { id: 'o1b2', pts: 2,
        q: 'Manche versuchen, innere Leere mit Rausch, Dauerzocken oder Kaufen zu füllen. Was schützt eher, was macht anfällig?',
        how: 'Bau das Netz.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Netz unter einem Seil, gespannt zwischen zwei Masten; mit jedem Knoten wird es dichter');
          s.append(sv('path', { d: 'M40 160V62M380 160V62M40 70H380', stroke: '#8a5a2c', 'stroke-width': 5 }));
          figurSeiteErw(s, 205, 70, '#ffc52e', 1.3, 'geht');
          const netz = sv('g', {}); s.append(netz);
          let n = 0; const T = ['Freunde', 'Familie', 'Hobby', 'Ziele', 'Reden'];
          sbtn(ctx, 'Knoten knüpfen', () => { if (n >= 5) return; const y = 120 + (n % 2) * 18; netz.append(sv('path', { d: `M60 ${y}Q210 ${y + 20} 360 ${y}`, stroke: '#5fd17a', 'stroke-width': 2, fill: 'none' })); tx(netz, 80 + n * 64, 160, T[n], 'sm'); n++; if (n === 5) ctx.cap('Ein Netz aus Menschen und Aufgaben fängt auf.'); });
          return s;
        },
        ui: Task.classify({ cats: ['schützt eher', 'macht anfällig'],
          items: [{ t: 'gute Freunde, mit denen man reden kann', a: 0 }, { t: 'ein Hobby, das einen begeistert', a: 0 }, { t: 'eigene Ziele', a: 0 }, { t: 'Langeweile, die man nur betäubt', a: 1 }, { t: 'Probleme immer verschweigen', a: 1 }, { t: 'Rausch als einziger Spaß', a: 1 }],
          ok: 'Sucht beginnt oft dort, wo etwas fehlt. Wer Sinn und Halt im Leben hat, ist besser geschützt.' })
      },
      { id: 'o1b3', pts: 2,
        q: 'Dein Freund zieht sich seit Wochen zurück und sagt: „Es hat doch alles keinen Sinn mehr.“ Was ist richtig?',
        how: 'Bleib bei ihm.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Figur sitzt allein im Regen; eine zweite kommt mit einem Schirm und hält ihn über beide');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#2a3550' }), sv('rect', { x: 0, y: 140, width: 420, height: 20, fill: '#3a3a4a' }));
          const r = RND(5); for (let i = 0; i < 30; i++) { const x = r() * 420, y = r() * 130; s.append(sv('path', { d: `M${x.toFixed(0)} ${y.toFixed(0)}l-3 9`, stroke: '#9fc4ff', 'stroke-width': 1.5 })); }
          figurSeite(s, 190, 140, '#9aa6c4', 1.5, 'sitzt', { pose: { sp: [-2, 2, 14], neck: 14, head: 10 } });
          const ich = figurSeite(s, 0, 0, '#ffc52e', 1.5, 'geht', { links: 1 });
          gegen(ich, sv('path', { d: 'M-13.5 -28V-66', stroke: '#3a2a20', 'stroke-width': 1.6, 'stroke-linecap': 'round' }), sv('path', { d: 'M-46 -50Q-14 -84 18 -50Z', fill: '#d94a4a' })); greif(ich, [-13.5, -35]);
          const set = k => ich.setAttribute('transform', `translate(${lerp(384, 232, k).toFixed(1)} 140) scale(1.5)`); set(0);
          sbtn(ctx, 'Hingehen', b => { b.disabled = true; play(ctx, 1.6, set, () => ctx.cap('Du musst das Problem nicht lösen. Da sein und Hilfe holen zählt.')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ihn ernst nehmen, nachfragen, bei ihm bleiben und Erwachsene einbeziehen.', ok: 1 }, { t: 'Das sagt man halt so, das geht vorbei.', fb: 'Solche Sätze können ein Hilferuf sein. Lieber einmal zu oft nachfragen.' }, { t: 'Versprechen, niemandem etwas zu sagen, damit er mir weiter vertraut.', fb: 'Hier ist Hilfe wichtiger als ein Geheimnis. Du darfst und sollst Erwachsene einbeziehen.' }],
          ok: 'Hilfe rund um die Uhr: TelefonSeelsorge 0800 111 0 111. Nummer gegen Kummer: 116 111, montags bis samstags von 14 bis 20 Uhr. In akuter Gefahr: Notruf 112. Das gilt auch, wenn du selbst so fühlst.' })
      }
    ]
  },
  {
    block: 0, title: 'Grenzsituationen', sub: 'E8 1',
    steps: [
      { id: 'o1c1e', pts: 1, ein: 1,
        q: 'Im ältesten bekannten Epos sucht König Gilgamesch nach dem Tod seines Freundes Enkidu das ewige Leben. Er findet ein Kraut dagegen, doch eine Schlange frisst es. Zurück in seiner Stadt Uruk zeigt er auf ihre Mauern. Was hat er gelernt?',
        how: 'Begleite ihn zurück.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Figur wandert durch Wüste zurück zu einer Stadt mit hohen Mauern');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#d8b07a' }), sv('rect', { x: 260, y: 60, width: 150, height: 90, fill: '#a8723c' }));
          for (let i = 0; i < 8; i++) s.append(sv('rect', { x: 262 + i * 19, y: 50, width: 12, height: 12, fill: '#a8723c' }));
          const f = figurSeite(s, 0, 0, '#ffc52e', 1.3, 'geht', { hairC: '#1a1410', antik: { rock: '#c8a060', umhang: '#5a2a6a', krone: '#e0b44a', bart: '#1a1410' } }); const set = k => f.setAttribute('transform', `translate(${lerp(30, 230, k).toFixed(1)} 150) scale(1.3)`); set(0);
          sbtn(ctx, 'Heimkehren', b => { b.disabled = true; play(ctx, 1.6, set, () => ctx.cap('„Sieh die Mauern, die wir gebaut haben.“')); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sinn liegt in dem, was man mit anderen schafft und teilt.', ok: 1 }, { t: 'Man muss das Kraut nur besser verstecken.', fb: 'Es geht nicht um das Kraut. Er kehrt zurück und schaut auf seine Stadt.' }, { t: 'Alles ist sinnlos, weil man am Ende doch sterben muss.', fb: 'Gerade weil das Leben endet, bekommt das Tun Gewicht.' }],
          ok: 'Das Gilgamesch-Epos ist über 3000 Jahre alt. Schon damals fragten Menschen: Was bleibt?' })
      },
      { id: 'o1c1', pts: 2,
        q: 'In Japan repariert man zerbrochene Schalen manchmal mit Gold (Kintsugi). Die Bruchstellen werden nicht versteckt, sondern betont. Was kann das Bild für ein Scheitern bedeuten?',
        how: 'Fülle die Risse mit Gold.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Schale mit Rissen; die Risse füllen sich mit goldenen Linien');
          s.append(sv('path', { d: 'M120 60H300Q300 140 210 140T120 60Z', fill: '#3a5a8a', stroke: '#1b2a52', 'stroke-width': 2 }));
          const R = sv('path', { d: 'M160 62L180 90L170 120M240 62L230 95L260 118M200 100L230 95', stroke: '#0c0640', 'stroke-width': 3, fill: 'none' }); s.append(R);
          sbtn(ctx, 'Mit Gold füllen', b => { b.disabled = true; R.setAttribute('stroke', '#e0b44a'); R.setAttribute('stroke-width', 4); ctx.cap('Die Schale ist wieder ganz, und schöner als zuvor.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Wer aus dem Scheitern lernt, wird reicher an Erfahrung.', ok: 1 }, { t: 'Man sollte Fehler immer verstecken, damit keiner sie sieht.', fb: 'Kintsugi zeigt gerade das Gegenteil.' }, { t: 'Was einmal zerbrochen ist, ist wertlos.', fb: 'Die reparierte Schale ist oft wertvoller als vorher.' }],
          ok: 'Eine verpatzte Prüfung, ein verlorenes Spiel, eine zerbrochene Freundschaft: Grenzsituationen tun weh, und zugleich lassen sie uns wachsen.' })
      },
      { id: 'o1c2', pts: 2,
        q: 'Die Großmutter deiner Freundin ist gestorben. Was hilft ihr eher, was nicht?',
        how: 'Zünde eine Kerze an.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine einzelne Kerze in der Dunkelheit');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#0c0640' }), sv('rect', { x: 200, y: 70, width: 20, height: 60, fill: '#eef2fb' }));
          const fl = sv('path', { d: 'M210 52c6 8 8 12 8 16a8 8 0 0 1-16 0c0-4 2-8 8-16Z', fill: '#ffc52e', opacity: 0 }), gl = sv('circle', { cx: 210, cy: 66, r: 60, fill: glowDef(s, '#ffe9a0', gid('k')), opacity: 0 }); s.append(gl, fl);
          sbtn(ctx, 'Anzünden', b => { b.disabled = true; fl.setAttribute('opacity', 1); gl.setAttribute('opacity', 1); ctx.cap('Ein kleines Licht ändert nichts am Verlust, aber es ist ein Zeichen: Du bist nicht allein.'); });
          return s;
        },
        ui: Task.classify({ cats: ['hilft eher', 'hilft eher nicht'],
          items: [{ t: 'einfach da sein und zuhören', a: 0 }, { t: 'fragen: „Magst du von ihr erzählen?“', a: 0 }, { t: 'auch Wochen später noch nachfragen', a: 0 }, { t: '„Kopf hoch, das wird schon!“', a: 1 }, { t: 'ihr aus dem Weg gehen', a: 1 }, { t: 'schnell das Thema wechseln', a: 1 }],
          ok: 'Trauer braucht Zeit. Es gibt kein „richtig“ trauern. Wichtig ist, dass niemand damit allein bleibt.' })
      }
    ]
  },
  {
    block: 0, title: 'Sekten und Psychogruppen', sub: 'E8 1',
    steps: [
      { id: 'o1d1e', pts: 1, ein: 1,
        q: 'Vor dem Bahnhof sprechen dich freundliche junge Leute an: „Du wirkst nachdenklich. Wir bieten dir einen kostenlosen Persönlichkeitstest und ein Wochenende mit Menschen, die dich verstehen.“ Was ist klug?',
        how: 'Schau hinter das Angebot.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein bunter Stand mit Herzen; dahinter ein Vorhang, der sich langsam öffnet');
          s.append(sv('rect', { x: 120, y: 40, width: 180, height: 100, rx: 6, fill: '#ff6f9f' })); tx(s, 210, 80, 'Gratis-Test!', 'big fs-d'); tx(s, 210, 108, 'Wir verstehen dich', 'sm fs-d');
          const v = sv('rect', { x: 120, y: 40, width: 180, height: 100, fill: '#2a2550', opacity: 0 }); s.append(v); const vt = tx(s, 210, 96, '', 'y sm');
          sbtn(ctx, 'Dahinter schauen', b => { b.disabled = true; v.setAttribute('opacity', 0.95); vt.textContent = 'Wer steckt dahinter? Was kostet es?'; ctx.cap('Kostenlos ist oft nur der Einstieg.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Freundlich ablehnen und erst prüfen, wer dahintersteckt.', ok: 1 }, { t: 'Sofort mitgehen, sie sind ja nett.', fb: 'Gerade große Freundlichkeit am Anfang gehört oft zur Anwerbung.' }, { t: 'Den Test machen, denn er kostet nichts und macht Spaß.', fb: 'Solche Tests sollen oft Schwächen finden, an denen man ansetzen kann.' }],
          ok: 'Sekten und Psychogruppen sprechen gezielt Menschen an, die gerade nach Sinn oder Halt suchen.' })
      },
      { id: 'o1d1', pts: 2,
        q: 'Woran erkennt man eine gefährliche Gruppe? Ordne zu.',
        how: 'Tippe auf die beiden Türen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Türen: eine geht nur nach innen auf, die andere in beide Richtungen');
          [[100, false, 'Diese Tür lässt dich hinein. Hinaus kommt man nur schwer.'], [300, true, 'Diese Tür geht in beide Richtungen. Man kann kommen und gehen.']].forEach(([x, beide, t]) => {
            s.append(sv('rect', { x: x - 40, y: 30, width: 80, height: 110, fill: '#0b1030' }));
            const tuer = sv('rect', { x: x - 40, y: 30, width: 80, height: 110, fill: '#8a5a2c', style: 'transform-box:fill-box;transform-origin:left;transition:transform .5s' }); s.append(tuer);
            tx(s, x, 156, beide ? 'rein und raus' : 'nur rein', 'sm'); s.append(sv('path', { d: beide ? `M${x - 20} 85h40M${x - 14} 79l-6 6 6 6M${x + 14} 79l6 6 -6 6` : `M${x - 20} 85h40M${x + 14} 79l6 6 -6 6`, stroke: '#ffc52e', 'stroke-width': 3, fill: 'none' }));
            const x2 = sv('g', { opacity: 0 }); x2.append(sv('path', { d: `M${x + 20} 112h-40M${x - 14} 106l-6 6 6 6`, stroke: '#ff5a5a', 'stroke-width': 3, fill: 'none' }), sv('path', { d: `M${x - 7} 105l14 14m0 -14l-14 14`, stroke: '#ff5a5a', 'stroke-width': 3 })); s.append(x2);
            const r = sv('rect', { x: x - 44, y: 26, width: 88, height: 118, fill: 'transparent' }); s.append(r);
            tap(r, () => { tuer.style.transform = 'scaleX(.25)'; if (!beide) x2.setAttribute('opacity', 1); ctx.cap(t); }, beide ? 'Tür rein und raus' : 'Tür nur rein'); });
          return s;
        },
        ui: Task.classify({ cats: ['Warnzeichen', 'eher unbedenklich'],
          items: [{ t: '„Nur wir kennen die Wahrheit.“', a: 0 }, { t: 'Der Kontakt zu Familie und alten Freunden soll abbrechen.', a: 0 }, { t: 'Kritik und Zweifel sind verboten.', a: 0 }, { t: 'Man darf jederzeit gehen.', a: 1 }, { t: 'Fragen sind ausdrücklich erwünscht.', a: 1 }, { t: 'Die Gruppe legt offen, wofür sie Geld ausgibt.', a: 1 }],
          ok: 'Eine einfache Probe: Kann man die Gruppe so leicht verlassen, wie man hineingekommen ist?' })
      },
      { id: 'o1d2', pts: 2,
        q: 'Aussteiger berichten oft von denselben Stufen der Vereinnahmung. In welcher Reihenfolge?',
        how: 'Zieh den Kreis enger.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Figur in der Mitte; ein Kreis aus Figuren zieht sich enger um sie; draußen verblassen Familie und Freunde');
          const mitte = figurErw(s, 210, 100, '#ffc52e', 1.2);
          const W = [0.15, 0.95, 2.05, 3.1, 3.85, 5.0].map(w => w / 6 * 2 * Math.PI), RR = [1, 0.86, 0.97, 0.93, 1.0, 0.9]; const K = W.map((a, i) => figurSeiteErw(s, 0, 0, '#a58bff', 1, 'steht', { links: Math.cos(a) > 0 }));
          const A = [[34, 158], [62, 163], [101, 156]].map(([x, y]) => figurErw(s, x, y, '#5fd17a', 1));
          const set = k => { K.forEach((f, i) => { const a = W[i], r = lerp(150, 50, k) * RR[i]; f.setAttribute('transform', `translate(${(210 + r * Math.cos(a)).toFixed(1)} ${(108 + 0.36 * r * Math.sin(a)).toFixed(1)})`); }); A.forEach(f => f.setAttribute('opacity', (1 - 0.85 * k).toFixed(2))); };
          set(0);
          sbtn(ctx, 'Enger ziehen', b => { b.disabled = true; play(ctx, 2, set, () => ctx.cap('Am Ende gibt es nur noch die Gruppe.')); });
          return s;
        },
        ui: SL({ sym: false,
          html: '1. [[0]]<br>2. [[1]]<br>3. [[2]]<br>4. [[3]]',
          chips: [C('l', 'viel Lob und Zuwendung'), C('z', 'immer mehr Zeit in der Gruppe'), C('i', 'Abstand zu Familie und Freunden'), C('a', 'völlige Abhängigkeit')], want: ['l', 'z', 'i', 'a'],
          ok: 'Am Anfang steht oft eine Flut von Zuneigung. Erst später wird die Gruppe zur einzigen Welt, und die eigene Meinung zählt nicht mehr.' })
      },
      { id: 'o1d3', pts: 2,
        q: 'Beim „Gläserrücken“ legen mehrere Personen einen Finger auf ein Glas, das scheinbar von selbst über Buchstaben wandert und „Botschaften aus dem Jenseits“ buchstabiert. Wie erklärt sich das?',
        how: 'Vergrößere die Bewegung.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Glas auf einem Kreis von Buchstaben; daneben eine Lupe, die eine Fingerkuppe auf dem Glas stark vergrößert');
          s.append(sv('circle', { cx: 160, cy: 90, r: 70, fill: '#3a2a20' }));
          'ABCDEFGHIJKL'.split('').forEach((c, i) => { const a = i / 12 * 2 * Math.PI; tx(s, 160 + 56 * Math.cos(a), 94 + 56 * Math.sin(a), c, 'sm'); });
          const glas = sv('circle', { cx: 160, cy: 90, r: 14, fill: '#cfe3ff', opacity: 0.7 }); s.append(glas);
          s.append(sv('circle', { cx: 330, cy: 90, r: 50, fill: 'none', stroke: '#ffc52e', 'stroke-width': 3 }));
          const pf = sv('g'); pf.append(sv('path', { d: 'M318 42V96a12 12 0 0 0 24 0V42', fill: '#e8b994', stroke: '#b98a62', 'stroke-width': 1.5 }), sv('path', { d: 'M323 92a7 7 0 0 0 14 0V84h-14Z', fill: '#f6d8c4' })); s.append(pf); tx(s, 330, 160, 'winzige Bewegungen', 'sm');
          let t = 0, z = 1; ctx.add({ tick(dt) { t += REDUCED ? 0 : dt; glas.setAttribute('cx', (160 + 30 * Math.sin(t * 0.7)).toFixed(1)); glas.setAttribute('cy', (90 + 20 * Math.sin(t * 0.5)).toFixed(1)); pf.setAttribute('transform', `rotate(${(1.5 * z * (REDUCED ? 1 : Math.sin(t * 7))).toFixed(1)} 330 44)`); } });
          slider(ctx, { label: 'Lupe', min: 1, max: 10, step: 1, value: 1, fmt: v => v + '-fach', on: v => { z = v; ctx.cap(v === 10 ? 'Stark vergrößert: Hier ist ständig Bewegung. Woher kommt sie?' : ''); } });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Unbewusste Muskelbewegungen verschieben das Glas (Carpenter-Effekt).', ok: 1 }, { t: 'Geister bewegen das Glas und wollen den Menschen etwas mitteilen.', fb: 'In Versuchen mit verbundenen Augen buchstabiert das Glas nur noch Unsinn.' }, { t: 'Das Glas ist magnetisch und wird vom Tisch angezogen.', fb: 'Auch mit einem gewöhnlichen Glas klappt es. Die Ursache liegt bei den Menschen.' }],
          ok: 'Okkulte Spiele wirken spannend. Doch manche bekommen dabei große Angst oder richten ihr Leben nach „Botschaften“ aus. Das ist das eigentliche Risiko.' })
      },
      { id: 'o1d4', pts: 2,
        q: 'Warum ist der Ausstieg aus einer Sekte oft so schwer?',
        how: 'Öffne die Tür nach draußen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Figur vor einer Tür; draußen ist es hell, aber die Tür ist schwer');
          s.append(sv('rect', { x: 0, y: 0, width: 260, height: 160, fill: '#2a2550' }), sv('rect', { x: 260, y: 0, width: 160, height: 160, fill: '#9fc4ff' }));
          const tuer = sv('rect', { x: 240, y: 30, width: 30, height: 110, fill: '#5a3a1a' }); s.append(tuer); figurSeiteErw(s, 196, 140, '#ffc52e', 1.3, 'steht');
          const T = ['Alle Freunde sind dort.', 'Angst vor der Strafe.', 'Scham über die verlorene Zeit.'];
          let n = 0; sbtn(ctx, 'Gründe zeigen', () => { if (n < 3) blase(s, 10, 30 + n * 34, T[n++], '#5a3a5a'); if (n === 3) ctx.cap('Hilfe gibt es bei Beratungsstellen für Sekten- und Weltanschauungsfragen.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Weil oft alle Freunde in der Gruppe sind und Angst dazukommt.', ok: 1 }, { t: 'Weil Austreten gesetzlich verboten ist und bestraft wird.', fb: 'In Deutschland darf jeder jede Gruppe verlassen. Die Hürden sind seelischer Art.' }, { t: 'Es ist gar nicht schwer, man geht einfach nicht mehr hin.', fb: 'Aussteiger berichten fast alle vom Gegenteil.' }],
          ok: 'Aussteiger brauchen vor allem Menschen, die sie ohne Vorwürfe wieder aufnehmen. Wer jemanden kennt, der betroffen ist: in Kontakt bleiben.' })
      }
    ]
  }
);