'use strict';/*teil*/

/* ================= Ethik 8 · Lernbereich 3: Liebe, Freundschaft, Sexualität ================= */
function HERO3(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Zwei Bäume, eine Eiche und eine Linde, deren Kronen ineinanderwachsen; dazwischen ein Herz aus Licht');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: nightDef(s, gid('n')) })); sky(ctx, s, 60, 10, 10, 580, 140, 53);
  s.append(sv('rect', { x: 0, y: 250, width: 600, height: 50, fill: '#1f3a2a' }));
  s.append(sv('path', { d: 'M260 250C255 200 250 170 270 140M340 250C345 200 350 170 330 140', stroke: '#8a5a2c', 'stroke-width': 16, fill: 'none', 'stroke-linecap': 'round' }));
  [[250, 110, '#4f8f3f'], [350, 110, '#6fb05f'], [300, 90, '#5a9f4f']].forEach(([x, y, c]) => s.append(sv('circle', { cx: x, cy: y, r: 56, fill: c, opacity: 0.92 })));
  const h = sv('path', { d: herzPfad(300, 110, 0.9), fill: '#ff6f9f', opacity: 0.85 }); s.append(h);
  host.append(el('div', { class: 'sc-cap', text: 'Freundschaft und Liebe wachsen langsam und tragen weit.' }));
  if (REDUCED) return;
  ctx.add({ t: 0, tick(dt) { this.t += dt; const k = 1 + 0.06 * Math.max(0, Math.sin(this.t * 2.2)); h.setAttribute('transform', `translate(${300 * (1 - k)} ${110 * (1 - k)}) scale(${k.toFixed(3)})`); } });
}

ALLCOURSE.push(
  {
    block: 2, title: 'Freundschaft', sub: 'E8 3',
    steps: [
      { id: 'o3a1e', pts: 1, ein: 1,
        q: 'Bekanntschaft, Freundschaft, Verliebtheit, Liebe: Was kennzeichnet was?',
        how: 'Rück die beiden Figuren näher zusammen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Zwei Figuren, die sich schrittweise näherkommen; über ihnen wechselt ein Wort');
          const A = figurSeite(s, 0, 0, '#5aa2ff', 1.5, 'steht'), B = figurSeite(s, 0, 0, '#ff6f9f', 1.5, 'steht', { links: 1 }), w = tx(s, 210, 40, '', 'y');
          const N = ['Bekanntschaft', 'Freundschaft', 'Verliebtheit', 'Liebe'];
          const set = v => { A.setAttribute('transform', `translate(${104 + v * 29} 141) scale(1.5)`); B.setAttribute('transform', `translate(${316 - v * 29} 139) scale(1.5)`); w.textContent = N[v]; };
          slider(ctx, { label: 'Nähe', min: 0, max: 3, step: 1, value: 0, fmt: v => N[v], on: set }); set(0);
          return s;
        },
        ui: Task.match({
          pairs: [['Bekanntschaft', 'Man grüßt sich und weiß wenig voneinander.'], ['Freundschaft', 'Man vertraut sich und kann sich aufeinander verlassen.'], ['Verliebtheit', 'Starkes Kribbeln, oft schnell und stürmisch.'], ['Liebe', 'Tiefe Bindung, die auch Alltag und Krisen trägt.']],
          ok: 'Die Übergänge sind fließend. Wer weiß, wo eine Beziehung steht, vermeidet Missverständnisse und falsche Erwartungen.' })
      },
      { id: 'o3a1', pts: 2,
        q: 'Der Philosoph Aristoteles unterschied drei Arten von Freundschaft. Ordne zu.',
        how: 'Tippe auf die drei Bänder.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Drei Freundschaftsbänder: ein dünnes, ein buntes und ein fest geflochtenes');
          const B = [[80, '#8f9cc0', 3, 'Nutzen'], [210, '#ff8a4c', 5, 'Freude'], [340, '#e0b44a', 10, 'um des anderen willen']];
          const T = ['Ein dünnes Band: Man ist befreundet, weil einer dem anderen etwas nützt. Fällt der Nutzen weg, reißt es.', 'Ein buntes Band: Man ist befreundet, weil es Spaß macht. Hört der Spaß auf, löst es sich.', 'Ein fest geflochtenes Band: Man mag den anderen, wie er ist. Das hält am längsten.'], E = [];
          B.forEach(([x, c, w, n], i) => { const e = sv('ellipse', { cx: x, cy: 70, rx: 44, ry: 26, fill: 'transparent', stroke: c, 'stroke-width': w }); E.push(e); s.append(e); tx(s, x, 128, n, 'sm'); tap(e, () => { E.forEach(q => q.setAttribute('opacity', 0.4)); e.setAttribute('opacity', 1); ctx.cap(T[i]); }, n); });
          return s;
        },
        ui: Task.match({
          pairs: [['Nutzenfreundschaft', '„Er hilft mir immer in Mathe.“'], ['Lustfreundschaft', '„Mit ihr ist es immer lustig.“'], ['Tugendfreundschaft', '„Ich mag ihn, wie er ist, und will das Gute für ihn.“']],
          ok: 'Nach Aristoteles enden die ersten beiden, wenn Nutzen oder Spaß wegfallen. Die Freundschaft um des anderen willen ist selten, aber beständig.' })
      },
      { id: 'o3a2', pts: 2,
        q: 'Was darf man von Freunden erwarten, was nicht?',
        how: 'Tippe auf die beiden Figuren.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Zwei Figuren; über ihnen Sprechblasen mit Erwartungen. Antippen zeigt weitere Erwartungen');
          figurSeite(s, 126, 140, '#5aa2ff', 1.6, 'steht'); figurSeite(s, 294, 141, '#ff6f9f', 1.6, 'steht', { links: 1 });
          const B = [blase(s, 40, 40, 'Sei ehrlich zu mir.', '#2f6a3f'), blase(s, 380, 40, 'Antworte sofort!', '#6a2a3a', true)];
          const T = [['Sei ehrlich zu mir.', 'Hör mir zu.', 'Steh zu mir.'], ['Antworte sofort!', 'Sag nie Nein!', 'Sei immer da!']], K = [0, 0];
          const C = ['Grüne Blasen: Das darf man von Freunden erwarten.', 'Rote Blasen: Das überfordert jeden Freund.'];
          [[92, 64], [260, 64]].forEach(([x, y], i) => { const r = sv('rect', { x, y, width: 68, height: 80, fill: 'transparent' }); s.append(r); tap(r, () => { K[i] = (K[i] + 1) % 3; B[i].remove(); B[i] = i ? blase(s, 380, 40, T[1][K[1]], '#6a2a3a', true) : blase(s, 40, 40, T[0][K[0]], '#2f6a3f'); ctx.cap(C[i]); }, i ? 'rechte Figur' : 'linke Figur'); });
          return s;
        },
        ui: Task.classify({ cats: ['berechtigt', 'zu viel verlangt'],
          items: [{ t: 'Ehrlichkeit', a: 0 }, { t: 'Geheimnisse für sich behalten', a: 0 }, { t: 'in einer Notlage da sein', a: 0 }, { t: 'rund um die Uhr erreichbar sein', a: 1 }, { t: 'keine anderen Freunde haben', a: 1 }, { t: 'immer derselben Meinung sein', a: 1 }],
          ok: 'Enttäuschungen entstehen oft aus Erwartungen, die nie ausgesprochen wurden oder gar nicht erfüllbar sind. Darüber zu reden hilft.' })
      }
    ]
  },
  {
    block: 2, title: 'Liebe', sub: 'E8 3',
    steps: [
      { id: 'o3b1e', pts: 1, ein: 1,
        q: 'Sage nach Ovid: Das alte Ehepaar Philemon und Baucis nimmt zwei Wanderer auf, die anderswo abgewiesen wurden. Es sind Götter, und die beiden haben zwei Wünsche: den Tempel der Götter zu hüten und gemeinsam zu sterben. Sie werden zu Eiche und Linde, Seite an Seite. Was zeichnet ihre Liebe aus?',
        how: 'Lass die Jahre vergehen.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Zwei Figuren vor einer Hütte; mit der Zeit werden sie zu zwei Bäumen, deren Kronen sich berühren');
          s.append(sv('rect', { x: 0, y: 150, width: 420, height: 20, fill: '#2f5a3a' }), sv('rect', { x: 280, y: 100, width: 80, height: 50, fill: '#8a5a2c' }), sv('path', { d: 'M272 100L320 72L368 100Z', fill: '#6a3a1a' }));
          const P = [figur(s, 178, 150, '#9aa6c4', 1.3, { hairC: '#cfcfcf', antik: { rock: '#8a7a6a', lang: 1, bart: '#d8d8d8', hairC: '#cfcfcf', erw: 1 } }), figurSeite(s, 214, 151, '#c8b4ff', 1.3, 'steht', { links: 1, hairC: '#d8d8d8', hair: 'zopf', antik: { rock: '#7a6a8a', guertel: '#5a4a3a', borte: '#7a6a8a' } })];
          const T = sv('g', { opacity: 0 }); s.append(T); baum(T, 180, 150, 1.6, '#4f8f3f'); baum(T, 220, 150, 1.6, '#6fb05f');
          const set = v => { const k = v / 10; P.forEach(p => p.setAttribute('opacity', (1 - k).toFixed(2))); T.setAttribute('opacity', k.toFixed(2)); ctx.cap(v === 10 ? 'Auch als Bäume bleiben sie beieinander.' : v === 0 ? 'Arm, aber gastfreundlich und einander treu.' : ''); };
          slider(ctx, { label: 'Jahre', min: 0, max: 10, step: 1, value: 0, fmt: v => v ? v * 5 + ' Jahre später' : 'heute', on: set }); set(0);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Treue über ein langes Leben und Fürsorge füreinander.', ok: 1 }, { t: 'Die Aufregung und das Herzklopfen der ersten Verliebtheit.', fb: 'Die beiden sind alt. Ihre Liebe ist ruhig und beständig.' }, { t: 'Dass sie reich belohnt werden wollen.', fb: 'Reichtum wünschen sie sich nicht. Sie wollen den Göttern dienen und nie getrennt werden.' }],
          ok: 'Verliebtheit ist ein Anfang. Liebe zeigt sich darin, was über Jahre bleibt.' })
      },
      { id: 'o3b1', pts: 2,
        q: 'Der Psychologe Erich Fromm beschrieb Liebe nicht als Gefühl, das einen überfällt, sondern als Tätigkeit, die man lernen kann. Er nannte vier Bestandteile. Ordne Beispiele zu.',
        how: 'Setz die vier Steine zusammen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Vier Steine fügen sich zu einem Herzen zusammen');
          const C = ['#ff6f9f', '#ff8a4c', '#a58bff', '#5aa2ff'];
          const Q = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([dx, dy], i) => { const g = sv('g', {}); const clipId = gid('c'); const d = sv('defs', {}), cp = sv('clipPath', { id: clipId }); cp.append(sv('rect', { x: dx < 0 ? 150 : 210, y: dy < 0 ? 40 : 90, width: 60, height: 60 })); d.append(cp); s.append(d); g.append(sv('path', { d: herzPfad(210, 80, 1.5), fill: C[i], 'clip-path': `url(#${clipId})` })); s.append(g); return [g, dx, dy]; });
          const set = k => Q.forEach(([g, dx, dy]) => g.setAttribute('transform', `translate(${(dx * 60 * (1 - k)).toFixed(1)} ${(dy * 30 * (1 - k)).toFixed(1)})`)); set(0);
          sbtn(ctx, 'Zusammensetzen', b => { b.disabled = true; play(ctx, 1.2, set, () => ctx.cap('Erst zusammen ergeben sie ein Ganzes.')); });
          return s;
        },
        ui: Task.match({
          pairs: [['Fürsorge', 'sich darum kümmern, dass es dem anderen gut geht'], ['Verantwortung', 'da sein, wenn der andere einen braucht'], ['Achtung', 'den anderen sein lassen, wie er ist, ohne ihn zu formen'], ['Erkenntnis', 'den anderen wirklich kennenlernen wollen']],
          ok: 'Fromms Buch heißt „Die Kunst des Liebens“. Kunst, weil Liebe Übung braucht, wie ein Instrument.' })
      },
      { id: 'o3b2', pts: 2,
        q: 'Sage: Orpheus darf seine verstorbene Frau Eurydike aus der Unterwelt zurückholen, unter einer Bedingung: Er darf sich auf dem Weg nicht nach ihr umdrehen. Kurz vor dem Ausgang dreht er sich um, und sie ist für immer verloren. Was fehlte ihm?',
        how: 'Geh voran zum Licht.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein dunkler Gang; vorn geht eine Figur zum Licht, hinter ihr eine blasse Figur');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0a0f20' }), sv('rect', { x: 340, y: 0, width: 80, height: 160, fill: glowDef(s, '#ffe9a0', gid('l')) }));
          const O = figurSeite(s, 0, 0, '#ffc52e', 1.3, 'geht', { bau: 'mann', hairC: '#3a2414', antik: { rock: '#c8a060', umhang: '#3a5a8a', kranz: '#7aa84a' } }), E = figurSeite(s, 0, 0, '#c8d0e0', 1.3, 'geht', { hair: 'zopf', antik: { rock: '#e0e6f0' } }); E.style.opacity = 0.75;
          const set = k => { O.setAttribute('transform', `translate(${lerp(60, 310, k).toFixed(1)} 140) scale(1.3)`); E.setAttribute('transform', `translate(${lerp(20, 270, k).toFixed(1)} 140) scale(1.3)`); }; set(0);
          sbtn(ctx, 'Gehen', b => { b.disabled = true; play(ctx, 2, set, () => { O.setAttribute('transform', 'translate(310 140) scale(-1.3 1.3)'); play(ctx, 1, k => E.setAttribute('opacity', (1 - k).toFixed(2)), () => ctx.cap('Ein Blick zu früh.')); }); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Vertrauen, dass sie ihm wirklich folgt.', ok: 1 }, { t: 'Schnelligkeit, er war viel zu langsam.', fb: 'Er war fast am Ziel. Es ging nicht um Tempo.' }, { t: 'Liebe, denn er liebte sie nicht genug.', fb: 'Er stieg für sie in die Unterwelt hinab. An Liebe fehlte es nicht.' }],
          ok: 'Ständiges Kontrollieren kann zerstören, was man festhalten will. Auch heute: Wer dauernd das Handy des Partners prüft, zeigt Misstrauen.' })
      },
      { id: 'o3b3', pts: 2,
        q: 'Liebeskummer: Was hilft, was schadet?',
        how: 'Lass die Zeit laufen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein gebrochenes Herz, das mit der Zeit langsam wieder zusammenwächst');
          const L = sv('path', { d: `M210 110C170 80 184 50 210 70L200 90L215 100Z`, fill: '#ff6f9f' }), R = sv('path', { d: `M210 110C250 80 236 50 210 70L200 90L215 100Z`, fill: '#ff6f9f' }); s.append(L, R);
          const set = v => { const k = 1 - v / 10; L.setAttribute('transform', `translate(${(-20 * k).toFixed(1)} 0) rotate(${(-12 * k).toFixed(1)} 210 110)`); R.setAttribute('transform', `translate(${(20 * k).toFixed(1)} 0) rotate(${(12 * k).toFixed(1)} 210 110)`); ctx.cap(v === 10 ? 'Die Narbe bleibt, aber das Herz schlägt wieder.' : ''); };
          slider(ctx, { label: 'Zeit', min: 0, max: 10, step: 1, value: 0, fmt: v => v ? v + ' Wochen' : 'jetzt', on: set }); set(0);
          return s;
        },
        ui: Task.classify({ cats: ['hilft', 'schadet'],
          items: [{ t: 'mit Freunden darüber reden', a: 0 }, { t: 'Sport oder etwas, das Freude macht', a: 0 }, { t: 'sich Zeit lassen', a: 0 }, { t: 'den anderen im Netz bloßstellen', a: 1 }, { t: 'ständig sein Profil kontrollieren', a: 1 }, { t: 'sich rächen wollen', a: 1 }],
          ok: 'Enttäuschte Gefühle sind echt und tun weh. Verantwortlich mit ihnen umzugehen heißt: sie zulassen, ohne anderen zu schaden.' })
      },
      { id: 'o3b4', pts: 2,
        q: 'Wie leben Paare und Familien heute zusammen?',
        how: 'Tippe auf die Häuser.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Straße mit vier Häusern, in jedem ein anderes Paar');
          const W = [];
          for (let i = 0; i < 4; i++) { const x = 30 + i * 100, w = sv('rect', { x, y: 60, width: 80, height: 70, fill: '#2a2550', stroke: '#2a2550', 'stroke-width': 2 }); W.push(w); s.append(w, sv('path', { d: `M${x - 6} 60L${x + 40} 30L${x + 86} 60Z`, fill: '#5a3a5a' })); }
          [[48, 127, '#5aa2ff'], [84, 125, '#ff6f9f'], [146, 126, '#5aa2ff'], [186, 127, '#5aa2ff', 1], [247, 125, '#ff6f9f'], [281, 127, '#ff6f9f', 2], [352, 126, '#5fd17a'], [383, 125, '#ffc52e']].forEach(([x, y, c, a]) => a ? figurSeiteErw(s, x, y, c, 1.05, 'steht', a === 1 ? { links: true, bau: 'mann' } : { hair: 'zopf', hairC: '#8a5a2e' }) : figurErw(s, x, y, c, 1.05, x === 146 ? { hair: '', bottom: 'lang', bau: 'mann' } : {}));
          const N = [['Ehepaar', 'Ein Mann und eine Frau. Sie sind verheiratet.'], ['zwei Männer', 'Zwei Männer. Sie sind verheiratet.'], ['zwei Frauen', 'Zwei Frauen. Sie leben als Paar zusammen.'], ['ohne Trauschein', 'Ein Mann und eine Frau. Sie leben zusammen, ohne verheiratet zu sein.']];
          N.forEach(([n, t], i) => { const x = 30 + i * 100, l = tx(s, x + 40, 145, n, 'sm'); l.style.opacity = 0; const r = sv('rect', { x: x - 6, y: 28, width: 92, height: 104, fill: 'transparent' }); s.append(r); tap(r, () => { W.forEach(w => w.setAttribute('stroke', '#2a2550')); W[i].setAttribute('stroke', '#ffc52e'); l.style.opacity = 1; ctx.cap(t); }, n); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sehr verschieden, entscheidend sind Bindung und Verantwortung.', ok: 1 }, { t: 'Nur verheiratete Mann-und-Frau-Paare gelten als Familie.', fb: 'Das Recht kennt heute viele Formen. Seit 2017 dürfen auch zwei Männer oder zwei Frauen heiraten.' }, { t: 'Feste Beziehungen gibt es heute kaum noch.', fb: 'Die allermeisten Menschen wünschen sich eine verlässliche Partnerschaft.' }],
          ok: 'Seit Oktober 2017 gilt in Deutschland die „Ehe für alle“. Ob ein Paar heiratet oder nicht, entscheidet es selbst. Manche Religionsgemeinschaften verstehen die Ehe nur als Bund von Mann und Frau; das staatliche Recht unterscheidet hier nicht.' })
      }
    ]
  },
  {
    block: 2, title: 'Bilder und Netz', sub: 'E8 3',
    steps: [
      { id: 'o3c1e', pts: 1, ein: 1,
        q: 'Ein Foto in den sozialen Medien: makellose Haut, schmale Taille, perfektes Licht. Was steckt oft dahinter?',
        how: 'Zieh den Filter herunter.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Ein Handybildschirm mit dem Bild einer jungen Frau; ein Regler nimmt Filter und Bearbeitung zurück');
          bildschirm(s, 150, 10, 120, 150, '#2a2550');
          const k = brustbild(s, 210, 160, '#ff8a4c', 0.85, { hair: 'lang', hairC: '#7a3b1e' }, 'M150 10H270V160H150Z').w;
          const glanz = sv('rect', { x: 150, y: 10, width: 120, height: 150, fill: '#fff4c8', opacity: 0.3 }); s.append(glanz);
          const set = v => { const f = v / 10; k.setAttribute('transform', `translate(210 160) scale(${(0.85 * (1 - 0.16 * f)).toFixed(3)} 0.85)`); glanz.setAttribute('opacity', (0.3 * f).toFixed(2)); ctx.cap(v === 0 ? 'Ohne Filter: ein ganz normaler Mensch.' : v === 10 ? 'Mit Filter, Licht und Bearbeitung.' : ''); };
          slider(ctx, { label: 'Filter', min: 0, max: 10, step: 1, value: 10, fmt: v => v ? v + ' von 10' : 'aus', on: set }); set(10);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Filter, Bearbeitung und viele Versuche.', ok: 1 }, { t: 'So sehen erfolgreiche Menschen eben aus.', fb: 'Zieh den Filter herunter: Darunter steckt ein ganz normaler Mensch.' }, { t: 'Wer so nicht aussieht, sollte sich schämen.', fb: 'Das ist die gefährliche Botschaft solcher Bilder. Sie ist falsch.' }],
          ok: 'Wer sich ständig mit bearbeiteten Bildern vergleicht, wird unzufrieden. Echte Nähe entsteht nicht durch Perfektion.' })
      },
      { id: 'o3c1', pts: 2,
        q: '„Lena, 14“ schreibt dir seit Wochen nette Nachrichten und will sich jetzt allein mit dir treffen. Ein Foto schickt sie nie, Videoanrufe lehnt sie ab. Was ist klug?',
        how: 'Schau hinter das Profil.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Profil mit dem Bild eines Mädchens; dahinter wird ein erwachsener Mann sichtbar');
          bildschirm(s, 130, 20, 160, 120, '#1b1070');
          const vorn = sv('g', {}); vorn.append(sv('circle', { cx: 210, cy: 70, r: 22, fill: '#ff9fd0' })); s.append(vorn); brustbild(vorn, 210, 92, '#ff6f9f', 0.34, { hair: 'lang', hairC: '#b5762f' }, 'M188 70a22 22 0 1 0 44 0a22 22 0 1 0 -44 0Z'); tx(vorn, 210, 120, 'Lena, 14', 'sm');
          const hint = sv('g', { opacity: 0 }); s.append(hint); brustbild(hint, 210, 140, '#4a5468', 0.62, { hairC: '#5a5048' }, 'M130 20H290V140H130Z'); tx(hint, 210, 40, 'Wer ist es wirklich?', 'y sm');
          sbtn(ctx, 'Dahinter schauen', b => { b.disabled = true; vorn.setAttribute('opacity', 0.15); hint.setAttribute('opacity', 1); ctx.cap('Im Netz kann sich jeder als jemand anderes ausgeben.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Nicht allein treffen, den Eltern davon erzählen, Profil melden.', ok: 1 }, { t: 'Hingehen, sie war ja immer nett.', fb: 'Nettigkeit kann Teil eines Plans sein. Dass sie sich nie zeigt, ist ein Warnzeichen.' }, { t: 'Erst ein Foto von dir schicken, damit sie Vertrauen fasst.', fb: 'Schick Fremden keine Bilder von dir. Sie können missbraucht werden.' }],
          ok: 'Identitäten im Netz können erfunden sein. Ein erstes Treffen gehört an einen belebten Ort und mit Begleitung. Und Erwachsene sollen davon wissen.' })
      },
      { id: 'o3c2', pts: 2,
        q: 'Geschlechterrollen in Freundschaft und Partnerschaft: Klischee oder fair?',
        how: 'Tippe auf die Sprechblasen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Zwei Figuren mit Sprechblasen voller Klischees');
          figur(s, 110, 140, '#5aa2ff', 1.5); figur(s, 310, 140, '#ff6f9f', 1.5);
          const A = blase(s, 30, 40, 'Jungs weinen nicht.', '#6a2a3a'), B = blase(s, 390, 40, 'Das ist nichts für Mädchen.', '#6a2a3a', true);
          const T = ['„Jungs weinen nicht.“ Stimmt das? Oder ist das eine Erwartung von außen?', '„Das ist nichts für Mädchen.“ Wer legt das eigentlich fest?'];
          [[24, 18, 158, 38], [186, 18, 210, 38]].forEach(([x, y, w, h], i) => { const r = sv('rect', { x, y, width: w, height: h, fill: 'transparent' }); s.append(r); tap(r, () => ctx.cap(T[i]), i ? 'rechte Sprechblase' : 'linke Sprechblase'); });
          return s;
        },
        ui: Task.classify({ cats: ['Klischee', 'fair'],
          items: [{ t: '„Der Junge muss den ersten Schritt machen.“', a: 0 }, { t: '„Mädchen sind nicht gut in Technik.“', a: 0 }, { t: '„Ein echter Mann zeigt keine Gefühle.“', a: 0 }, { t: 'Aufgaben im Haushalt nach Absprache teilen', a: 1 }, { t: 'Gefühle zeigen dürfen, egal welches Geschlecht', a: 1 }, { t: 'beide entscheiden gemeinsam', a: 1 }],
          ok: 'Auch Filme und Serien prägen Rollenbilder. Wer sie erkennt, kann freier entscheiden, wie er selbst sein will.' })
      }
    ]
  },
  {
    block: 2, title: 'Sexualität und Respekt', sub: 'E8 3',
    steps: [
      { id: 'o3d1e', pts: 1, ein: 1,
        q: 'Jemand will dich zur Begrüßung umarmen. Du möchtest das gerade nicht. Was gilt?',
        how: 'Zeig die Hand.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine erhobene Hand als Zeichen für Halt; daneben der Satz: Mein Körper gehört mir');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#0c0640' }));
          const hd = sv('g', { opacity: 0.25, transform: 'translate(150 86)' });
          hd.append(sv('path', { d: 'M-26 50V-6C-26 -14 -16 -14 -16 -6V-40C-16 -48 -5 -48 -5 -40V-50C-5 -58 6 -58 6 -50V-42C6 -50 17 -50 17 -42V-30C17 -38 27 -38 27 -30V20C27 40 14 50 0 50Z', fill: '#f2c9a0', stroke: '#8a5a2c', 'stroke-width': 2 }));
          s.append(hd); const z = zettel(s, 222, 60, 186, 44, ['Nein heißt Nein.', 'Mein Körper gehört mir.'], { cls: 'b sm', stroke: '#5fd17a' }); z.setAttribute('opacity', 0);
          sbtn(ctx, 'Hand zeigen', () => { hd.setAttribute('opacity', 1); z.setAttribute('opacity', 1); ctx.cap('Ein freundliches, klares Nein.'); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich darf Nein sagen, und wer mich mag, respektiert das.', ok: 1 }, { t: 'Ich muss es zulassen, sonst ist der andere beleidigt.', fb: 'Über deinen Körper bestimmst du. Ein guter Freund versteht das.' }, { t: 'Nein sagen darf man nur bei Fremden.', fb: 'Ein Nein gilt bei allen, auch bei Freunden und Verwandten.' }],
          ok: 'Über den eigenen Körper bestimmt jeder selbst. Das gilt schon bei einer Umarmung, und erst recht, wenn es um Sexualität geht.' })
      },
      { id: 'o3d1', pts: 2,
        q: 'Sexualität gehört zum Menschsein. Welche Aussage passt?',
        how: 'Nimm den Druck heraus.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Eine Waage mit zwei Herzen; ein Pfeil drückt die eine Seite nach unten. Ohne Druck steht sie im Gleichgewicht');
          s.append(sv('path', { d: 'M210 40V140M170 140H250', stroke: '#c8a060', 'stroke-width': 4 }));
          const balken = sv('path', { d: 'M90 40H330', stroke: '#c8a060', 'stroke-width': 4 }); s.append(balken);
          const L = sv('g'), R = sv('g'), pf = sv('path', { d: 'M90 -6V12M82 4l8 9 8 -9', stroke: '#ff8a4c', 'stroke-width': 4, fill: 'none' });
          const kette = x => [sv('path', { d: `M${x} 40L${x - 24} 82M${x} 40L${x + 24} 82`, stroke: '#c8a060', 'stroke-width': 2, fill: 'none' }), sv('path', { d: `M${x - 28} 82h56`, stroke: '#c8a060', 'stroke-width': 4 })];
          L.append(...kette(90), sv('path', { d: herzPfad(90, 68, 0.6), fill: '#ff6f9f' }), pf); R.append(...kette(330), sv('path', { d: herzPfad(330, 68, 0.6), fill: '#a58bff' })); s.append(L, R);
          const z = tx(s, 210, 22, 'beide wollen es', 'y sm');
          const set = v => { const d = 2 * v; balken.setAttribute('transform', `rotate(${(-Math.atan2(d, 120) * 180 / Math.PI).toFixed(2)} 210 40)`); L.setAttribute('transform', `translate(0 ${d})`); R.setAttribute('transform', `translate(0 ${-d})`); pf.setAttribute('opacity', (v / 10).toFixed(2)); z.style.opacity = v === 0 ? 1 : 0; ctx.cap(v === 10 ? 'Einer drängt, der andere zögert: Die Waage kippt.' : v === 0 ? 'Kein Druck, beide sagen Ja: Dann ist es im Gleichgewicht.' : ''); };
          slider(ctx, { label: 'Druck', min: 0, max: 10, step: 1, value: 10, fmt: v => v ? v + ' von 10' : 'kein Druck', on: set }); set(10);
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Sie ist ein Grundbedürfnis und braucht das Einverständnis beider.', ok: 1 }, { t: 'Wer nicht mitmacht, ist langweilig und gehört nicht dazu.', fb: 'Druck hat in der Sexualität nichts verloren. Jeder bestimmt sein eigenes Tempo.' }, { t: 'Ein Nein muss man nicht ernst nehmen.', fb: 'Ein Nein gilt immer. In Deutschland ist das sogar ausdrücklich Gesetz (§ 177 StGB).' }],
          ok: 'Seit 2016 gilt im Strafrecht der Grundsatz „Nein heißt Nein“. Respekt vor dem Willen des anderen ist die Grundlage.' })
      },
      { id: 'o3d2', pts: 2,
        q: 'Menschen unterscheiden sich darin, zu wem sie sich hingezogen fühlen. Ordne die Begriffe zu.',
        how: 'Tippe auf den Regenbogen.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Ein Regenbogen über mehreren Figuren');
          ['#d94a4a', '#ff8a4c', '#ffc52e', '#5fd17a', '#5aa2ff', '#a58bff'].forEach((c, i) => s.append(sv('path', { d: `M${70 + i * 10} 140A${140 - i * 10} ${110 - i * 10} 0 0 1 ${350 - i * 10} 140`, stroke: c, 'stroke-width': 10, fill: 'none' })));
          figurSeiteErw(s, 126, 143, FARB[0], 1.35, 'steht'); figurSeiteErw(s, 176, 139, FARB[1], 1.3, 'steht', { links: 1 }); figurErw(s, 238, 144, FARB[2], 1.35); figurErw(s, 290, 138, FARB[3], 1.3);
          tap(s, () => ctx.cap('Jeder Mensch hat dieselbe Würde.'), 'Regenbogen');
          return s;
        },
        ui: Task.match({
          pairs: [['heterosexuell', 'fühlt sich zum anderen Geschlecht hingezogen'], ['homosexuell', 'fühlt sich zum gleichen Geschlecht hingezogen'], ['bisexuell', 'fühlt sich zu beiden Geschlechtern hingezogen'], ['asexuell', 'empfindet wenig oder kein sexuelles Verlangen']],
          ok: 'Die sexuelle Orientierung sucht man sich nicht aus. Niemand darf deswegen benachteiligt oder verspottet werden. Das Gleichbehandlungsgesetz schützt ausdrücklich die sexuelle Identität.' })
      },
      { id: 'o3d3', pts: 2,
        q: 'Werbung zeigt oft leicht bekleidete Körper, auch für Autos, Getränke oder Handys. Was ist daran problematisch?',
        how: 'Schau auf das Plakat.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Werbeplakat mit einer Figur in Pose; das beworbene Produkt ist klein in der Ecke');
          s.append(sv('rect', { x: 100, y: 20, width: 220, height: 130, rx: 6, fill: '#3a1a2a', stroke: '#ffc52e', 'stroke-width': 3 }));
          figurErw(s, 180, 130, '#ff6f9f', 2.2, { bau: 'frau' }); s.append(sv('rect', { x: 280, y: 120, width: 26, height: 16, rx: 3, fill: '#5aa2ff' })); tx(s, 293, 112, 'Produkt', 'sm');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Menschen werden dort auf ihren Körper reduziert.', ok: 1 }, { t: 'Nichts, Werbung ist ja nur Spaß.', fb: 'Werbung prägt, wie wir Menschen und Körper sehen, gerade wenn sie überall ist.' }, { t: 'Problematisch ist nur, dass das Produkt zu teuer ist.', fb: 'Es geht nicht um den Preis, sondern um das Bild vom Menschen.' }],
          ok: 'In einer stark sexualisierten Konsumwelt ist es eine Leistung, eigene Maßstäbe zu behalten: Was ist mir wichtig, was will ich wirklich?' })
      }
    ]
  }
);

/* ================= Ethik 8 · Lernbereich 4: Umwelt- und Tierethik ================= */
function HERO4(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Eine Landschaft mit Wald, Wiese und Bach; ein Reh trinkt am Wasser, Vögel ziehen vorbei');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: '#2a5a9a' }), sv('circle', { cx: 500, cy: 60, r: 30, fill: '#ffd75e' }));
  s.append(sv('path', { d: 'M0 190Q150 150 300 180T600 170V300H0Z', fill: '#4f8f3f' }), sv('path', { d: 'M0 250Q200 230 300 250T600 240V300H0Z', fill: '#2f66c4' }));
  [60, 110, 160, 420, 470, 530].forEach((x, i) => baum(s, x, 190 - (i % 2) * 6, 1.4, i % 2 ? '#3f7f3f' : '#4f9f4f'));
  const reh = sv('g', {}); reh.append(sv('ellipse', { cx: 0, cy: 0, rx: 24, ry: 12, fill: '#a8723c' }), sv('path', { d: 'M-16 8v20M16 8v20M-8 8v20M10 8v20', stroke: '#a8723c', 'stroke-width': 4 }), sv('path', { d: 'M20 -4L34 18', stroke: '#a8723c', 'stroke-width': 8 }), sv('circle', { cx: 36, cy: 22, r: 6, fill: '#a8723c' })); reh.setAttribute('transform', 'translate(300 218)'); s.append(reh);
  const V = [0, 1, 2].map(i => { const p = sv('path', { d: 'M0 0q6 -6 12 0q6 -6 12 0', stroke: '#0d1630', 'stroke-width': 2, fill: 'none' }); s.append(p); return p; });
  host.append(el('div', { class: 'sc-cap', text: 'Natur und Tiere brauchen uns nicht. Wir brauchen sie, und wir tragen Verantwortung für sie.' }));
  const set = t => V.forEach((v, i) => v.setAttribute('transform', `translate(${((t * 40 + i * 40) % 680 - 40).toFixed(1)} ${(60 + i * 14 + 6 * Math.sin(t + i)).toFixed(1)})`));
  set(0); if (REDUCED) return;
  ctx.add({ t: 0, tick(dt) { this.t += dt; set(this.t); } });
}