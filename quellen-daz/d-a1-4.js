BLOCKS = ['Hallo! Wer bist du?', 'Meine Schule', 'Familie und Freunde', 'Essen und Einkaufen', 'Mein Tag', 'In der Stadt', 'Körper und Gesundheit'];
function HERO(host) { heroWoerter(host, [['brezel', 'die Brezel'], ['apfel', 'der Apfel'], ['milch', 'die Milch'], ['kaese', 'der Käse'], ['brot', 'das Brot']], 'Beim Bäcker, auf dem Markt, im Laden: Was möchtest du?', { szene: s => { haus(s, 140, 252, 1.3, { dach: '#7a4a2a' }); kirche(s, 470, 252, 0.9); } }); }
const ROAD_ALL = [];
/* Münze; wert z. B. '1 €' */
function muenze(s, x, y, r, wert, gold = true) { const g = sv('g', { transform: `translate(${x} ${y})` }); g.append(sv('circle', { r, fill: gold ? '#e8c060' : '#c8a070', stroke: '#8a6a2a', 'stroke-width': 1.5 }), sv('circle', { r: r * 0.78, fill: 'none', stroke: '#8a6a2a', 'stroke-width': 1 })); const t = tx(g, 0, r * 0.3, wert, 'ink'); t.setAttribute('style', `font:700 ${r * 0.62}px var(--f-display)`); s.append(g); return g; }
/* Ladentheke mit Glas */
function theke(s) { s.append(sv('rect', { x: 0, y: 0, width: 420, height: 170, fill: '#e8dcc4' }), sv('rect', { x: 0, y: 110, width: 420, height: 60, fill: '#8a5a2c' }), sv('rect', { x: 20, y: 52, width: 380, height: 58, fill: '#bcd8f0', opacity: 0.35, stroke: '#9aa7c7', 'stroke-width': 2 })); }

const ALLCOURSE = [
  {
    block: 3, title: 'Lebensmittel', sub: 'A1 4',
    steps: [
      { id: 'a1e', pts: 1, ein: 1,
        q: 'Hör zu: Was kauft Sami?',
        how: 'Tippe auf „Hör zu“. Die Bilder sprechen auch.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Sechs Bildkarten: Brot, Brezel, Apfel, Milch, Käse, Ei');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          bildKarten(ctx, s, [['brot', 'Brot', 'das Brot'], ['brezel', 'Brezel', 'die Brezel'], ['apfel', 'Apfel', 'der Apfel'], ['milch', 'Milch', 'die Milch'], ['kaese', 'Käse', 'der Käse'], ['ei', 'Ei', 'das Ei']], { y: 70, b: 62 });
          hoer(ctx, 'Hör zu', 'Ich kaufe Milch.'); mitlesen(ctx, '„Ich kaufe Milch.“');
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Milch', ok: 1 }, { t: 'Käse', fb: 'Hör noch einmal.' }, { t: 'Brot', fb: 'Hör noch einmal.' }],
          ok: '„Ich kaufe Milch.“ Milch zählt man nicht: Man sagt Milch, eine Flasche Milch oder einen Liter Milch.' })
      },
      { id: 'a1', pts: 2,
        q: 'der, die oder das?',
        how: 'Tippe noch einmal auf die Karten.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Die sechs Bildkarten; beim Antippen hört man das Wort mit Artikel');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#121a36' }));
          bildKarten(ctx, s, [['brot', 'Brot', 'das Brot'], ['brezel', 'Brezel', 'die Brezel'], ['apfel', 'Apfel', 'der Apfel'], ['milch', 'Milch', 'die Milch'], ['kaese', 'Käse', 'der Käse'], ['ei', 'Ei', 'das Ei']], { y: 70, b: 62 });
          return s;
        },
        ui: Task.classify({ cats: ['<b style="color:#5aa2ff">der</b>', '<b style="color:#ff6f9f">die</b>', '<b style="color:#5fd17a">das</b>'],
          items: [{ t: 'Apfel', a: 0 }, { t: 'Käse', a: 0 }, { t: 'Milch', a: 1 }, { t: 'Brezel', a: 1 }, { t: 'Brot', a: 2 }, { t: 'Ei', a: 2 }],
          ok: 'der Apfel, der Käse · die Milch, die Brezel · das Brot, das Ei.' })
      }
    ]
  },
  {
    block: 3, title: 'Beim Bäcker', sub: 'A1 4',
    steps: [
      { id: 'b1e', pts: 1, ein: 1,
        q: 'Du bist beim Bäcker. Was sagst du?',
        how: 'Tippe auf die Brezeln in der Theke.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Eine Bäckertheke mit Brezeln, Brot und Semmeln hinter Glas');
          theke(s); const B = [0, 1, 2].map(i => ding(s, 'brezel', 70 + i * 56, 84, 0.7)); ding(s, 'brot', 260, 86, 0.8); [0, 1].forEach(i => s.append(sv('ellipse', { cx: 330 + i * 34, cy: 92, rx: 15, ry: 11, fill: '#d89a50', stroke: '#8a5a22' })));
          const dampf = [0, 1, 2].map(i => { const p = sv('path', { d: 'M0 0c-4-6 4-10 0-16', stroke: '#eef2fb', 'stroke-width': 2, fill: 'none', opacity: 0 }); s.append(p); return p; });
          loop(ctx, t => dampf.forEach((p, i) => { const q = (t * 0.5 + i / 3) % 1; p.setAttribute('transform', `translate(${70 + i * 56} ${70 - q * 20})`); p.setAttribute('opacity', (0.6 * (1 - q)).toFixed(2)); }));
          B.forEach(b => tap(b, () => { sag('Ich möchte eine Brezel, bitte.'); ctx.cap('Ich möchte eine Brezel, bitte.'); }, 'Brezel'));
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich möchte eine Brezel, bitte.', ok: 1 }, { t: 'Gib mir Brezel!', fb: 'Das klingt unhöflich. Mit „Ich möchte … bitte“ ist es freundlich.' }, { t: 'Ich bin eine Brezel.', fb: 'Das wäre lustig, aber du bist keine Brezel.' }],
          ok: '„Ich möchte …, bitte.“ So bestellt man höflich.' })
      },
      { id: 'b1', pts: 2,
        q: 'Ergänze das Gespräch beim Bäcker.',
        how: 'Hör dir das Gespräch an.',
        scene: ctx => {
          const s = board(ctx, 420, 170, 'Die Bäckertheke; zwei Brezeln wandern in eine Papiertüte, auf der Kasse erscheint 2,00 €');
          theke(s); const B = [0, 1].map(i => ding(s, 'brezel', 90 + i * 60, 84, 0.7));
          const tuete = sv('path', { d: 'M300 110L306 60H354L360 110Z', fill: '#d8c8a8', stroke: '#9a8a6a' }); s.append(tuete);
          const kasse = sv('g', {}); kasse.append(sv('rect', { x: 370, y: 20, width: 46, height: 28, rx: 3, fill: '#0a0a14' })); const kt = tx(kasse, 393, 39, '', ''); kt.setAttribute('style', 'font:700 12px var(--f-display);fill:#5fd17a'); s.append(kasse);
          const b = hoer(ctx, 'Gespräch anhören', ['Guten Morgen! Was möchtest du?', 'Ich möchte zwei Brezeln, bitte.', 'Das macht zwei Euro.'], 0.85);
          b.addEventListener('click', () => { B.forEach((g, i) => ctx.later(() => play(ctx, 0.8, k => g.setAttribute('transform', `translate(${lerp(90 + i * 60, 330, k).toFixed(1)} ${(84 - 40 * Math.sin(Math.PI * k)).toFixed(1)}) scale(${lerp(0.7, 0.3, k).toFixed(2)})`)), 2200 + i * 500)); ctx.later(() => { kt.textContent = '2,00 €'; }, 4200); });
          mitlesen(ctx, '– Guten Morgen! Was möchtest du?<br>– Ich möchte zwei Brezeln, bitte.<br>– Das macht zwei Euro.');
          return s;
        },
        ui: SL({ sym: false,
          html: '– Guten Morgen! Was [[0]] du?<br>– Ich [[1]] zwei Brezeln, [[2]].<br>– Das [[3]] zwei Euro.',
          chips: [C('a', 'möchtest'), C('b', 'möchte'), C('c', 'bitte'), C('d', 'macht'), C('e', 'möchten'), C('f', 'danke')], want: ['a', 'b', 'c', 'd'],
          ok: 'ich möchte, du möchtest. „Das macht zwei Euro“ heißt: Das kostet zusammen zwei Euro.' })
      },
      { id: 'b2', pts: 2,
        q: 'In Bayern hört man oft andere Wörter. Was bedeuten sie?',
        how: 'Tippe auf die Schilder.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Vier Holzschilder an einem bayerischen Haus mit Berg im Hintergrund');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: linDef(s, gid('b'), '#4a86c8', '#bcd8f0') })); const bg = sv('g', { transform: 'translate(0 20) scale(1 0.8)' }); s.append(bg); berge(bg, 140, '#5a6a98');
          s.append(sv('rect', { x: 0, y: 120, width: 420, height: 40, fill: '#5f8a50' }));
          [['Grüß Gott!', 'Grüß Gott!'], ['Servus!', 'Servus!'], ['Semmel', 'eine Semmel'], ['Breze', 'eine Breze']].forEach(([w, z], i) => { const x = 58 + i * 102, g = sv('g', { style: 'transition:transform .3s' }); g.append(sv('path', { d: `M${x} 140V96`, stroke: '#6b4422', 'stroke-width': 4 }), sv('rect', { x: x - 46, y: 66, width: 92, height: 32, rx: 4, fill: '#a8783c', stroke: '#6b4422', 'stroke-width': 2 })); const t = tx(g, x, 87, w, ''); t.setAttribute('style', 'font:italic 700 15px var(--f-body);fill:#fff8e0'); s.append(g); tap(g, () => { sag(z); g.style.transform = 'rotate(-3deg)'; ctx.later(() => { g.style.transform = ''; }, 300); }, w); });
          return s;
        },
        ui: Task.match({
          pairs: [['Grüß Gott!', 'Guten Tag!'], ['Servus!', 'Hallo! oder Tschüs!'], ['die Semmel', 'das Brötchen'], ['die Breze', 'die Brezel']],
          ok: 'Im Chiemgau hörst du oft „Grüß Gott!“ und „Servus!“. Beim Bäcker sagt man Semmel und Breze.' })
      }
    ]
  },
  {
    block: 3, title: 'Euro und Cent', sub: 'A1 4',
    steps: [
      { id: 'c1e', pts: 1, ein: 1,
        q: 'Hör zu: Wie viel kostet die Milch?',
        how: 'Tippe auf „Hör zu“. Leg die Münzen auf den Tisch.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Milchtüte mit verdecktem Preis; daneben Münzen zu 1 Euro und 50 Cent, die man auf den Tisch legen kann');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#8a6a48' }));
          ding(s, 'milch', 70, 76, 1.5); const sch = tx(s, 70, 146, '? €', 'y'); sch.setAttribute('style', 'font:700 18px var(--f-display)');
          ctx.reveal = () => { sch.textContent = '1,50 €'; };
          const sum = tx(s, 330, 140, '0,00 €', ''); sum.setAttribute('style', 'font:700 18px var(--f-display);fill:#fff8e0'); let c = 0, n = 0;
          [['1 €', 100], ['50 ct', 50]].forEach(([w, v], i) => { const m = muenze(s, 190 + i * 70, 40, i ? 18 : 22, w, !i); tap(m, () => { c += v; n++; const k = muenze(s, 280 + (n % 4) * 22, 96 - Math.floor(n / 4) * 8, i ? 14 : 17, '', !i); sum.textContent = `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')} €`; }, w); });
          sbtn(ctx, 'Neu', () => { c = 0; n = 0; sum.textContent = '0,00 €'; });
          hoer(ctx, 'Hör zu', 'Die Milch kostet einen Euro fünfzig.'); mitlesen(ctx, '„Die Milch kostet einen Euro fünfzig.“');
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'Preis', post: '€', v: 1.5, tol: 0.001, nopm: true, ph: 'z. B. 2,30', diag: v => Math.abs(v - 15) < 0.01 || Math.abs(v - 150) < 0.01 ? 'Schreib Euro mit Komma: 1,50.' : null,
          ok: '„einen Euro fünfzig“ = 1,50 €. Man sagt zuerst die Euro, dann die Cent.' })
      },
      { id: 'c1', pts: 2,
        q: 'Wie spricht man die Preise?',
        how: 'Tippe auf die Preisschilder.',
        scene: ctx => {
          const s = board(ctx, 420, 150, 'Fünf Preisschilder an einem Marktstand; beim Antippen hört man den Preis');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 150, fill: '#2a3a2a' }), sv('path', { d: 'M0 0H420V26L400 40L380 26L360 40L340 26L320 40L300 26L280 40L260 26L240 40L220 26L200 40L180 26L160 40L140 26L120 40L100 26L80 40L60 26L40 40L20 26L0 40Z', fill: '#c0304a' }));
          [['1,20 €', 'ein Euro zwanzig', 'apfel'], ['0,80 €', 'achtzig Cent', 'banane'], ['3,50 €', 'drei Euro fünfzig', 'kaese'], ['10,00 €', 'zehn Euro', 'koffer'], ['2,05 €', 'zwei Euro fünf', 'brot']].forEach(([p, z, a], i) => { const x = 44 + i * 83, g = sv('g', {}); ding(g, a, x, 76, 0.65); g.append(sv('path', { d: `M${x - 30} 112h52l8 10-8 10h-52Z`, fill: '#efe6cf' })); const t = tx(g, x - 2, 127, p, 'ink'); t.setAttribute('style', 'font:700 14px var(--f-display)'); s.append(g); tap(g, () => { sag(z, 0.85); }, p); });
          return s;
        },
        ui: Task.match({
          pairs: [['1,20 €', 'ein Euro zwanzig'], ['0,80 €', 'achtzig Cent'], ['3,50 €', 'drei Euro fünfzig'], ['10,00 €', 'zehn Euro'], ['2,05 €', 'zwei Euro fünf']],
          ok: 'Das Wort „Cent“ lässt man nach den Euro meist weg: drei Euro fünfzig.' })
      },
      { id: 'c2', pts: 2,
        q: 'Eine Brezel kostet 1 €, die Milch 1,50 €. Du zahlst mit einem 5-Euro-Schein. Wie viel Geld bekommst du zurück?',
        how: 'Lass die Kasse rechnen.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Eine Kasse; nacheinander werden Brezel und Milch eingetippt, dann ein 5-Euro-Schein hingelegt');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#121a36' }));
          fachMarke(s, 6, 6, 'Mathematik 5 · Geld');
          s.append(sv('rect', { x: 240, y: 40, width: 160, height: 100, rx: 8, fill: '#3a3a44' }), sv('rect', { x: 252, y: 50, width: 136, height: 34, rx: 3, fill: '#0a0a14' }));
          const anz = tx(s, 320, 74, '0,00 €', ''); anz.setAttribute('style', 'font:700 20px var(--f-display);fill:#5fd17a');
          const br = ding(s, 'brezel', 60, 70, 0.7), mi = ding(s, 'milch', 130, 70, 0.8);
          const schein = sv('g', { opacity: 0 }); schein.append(sv('rect', { x: 40, y: 110, width: 100, height: 40, rx: 3, fill: '#a8b8c8', stroke: '#6a7a8a' })); const st = tx(schein, 90, 136, '5 €', 'ink'); st.setAttribute('style', 'font:700 18px var(--f-display)'); s.append(schein);
          const back = qbox(ctx, s, 252, 92, 136, 'zurück', '?', '2,50 €');
          sbtn(ctx, 'Kassieren', b => { b.disabled = true; ctx.later(() => { br.setAttribute('opacity', 0.3); anz.textContent = '1,00 €'; sag('Eine Brezel, ein Euro.'); }, 300); ctx.later(() => { mi.setAttribute('opacity', 0.3); anz.textContent = '2,50 €'; sag('Und die Milch: zusammen zwei Euro fünfzig.'); }, 2000); ctx.later(() => { schein.setAttribute('opacity', 1); ctx.cap('Du zahlst mit 5 €.'); }, 5200); });
          return s;
        },
        done: REV,
        ui: Task.num({ sym: 'zurück', post: '€', v: 2.5, tol: 0.001, nopm: true, ph: 'z. B. 1,20', diag: v => Math.abs(v - 3.5) < 0.01 ? 'Zuerst alles zusammenrechnen: 1 € + 1,50 €.' : Math.abs(v - 4) < 0.01 ? 'Die Milch fehlt noch.' : null,
          ok: '1 € + 1,50 € = 2,50 €. Und 5 € − 2,50 € = 2,50 € zurück.' })
      }
    ]
  },
  {
    block: 3, title: 'einen, eine, ein, kein', sub: 'A1 4',
    steps: [
      { id: 'd1e', pts: 1, ein: 1,
        q: 'der Apfel → Ich kaufe einen Apfel. Und der Käse?',
        how: 'Leg die Sachen in den Einkaufskorb.',
        scene: ctx => {
          const s = board(ctx, 420, 160, 'Ein Einkaufskorb; Apfel, Banane und Ei springen beim Antippen hinein');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 160, fill: '#121a36' }));
          const korb = sv('g', {}); korb.append(sv('path', { d: 'M260 80H400L388 150H272Z', fill: '#a8783c', stroke: '#6b4422', 'stroke-width': 2 }), sv('path', { d: 'M280 80C280 30 380 30 380 80', stroke: '#6b4422', 'stroke-width': 5, fill: 'none' })); for (let i = 0; i < 6; i++) korb.append(sv('path', { d: `M${276 + i * 22} 82l-2 66`, stroke: '#6b4422', 'stroke-width': 1.2 })); s.append(korb);
          [['apfel', 'Ich kaufe einen Apfel.', 60], ['banane', 'Ich kaufe eine Banane.', 130], ['ei', 'Ich kaufe ein Ei.', 200]].forEach(([a, z, x], i) => { const g = ding(s, a, x, 90, 0.8); tap(g, () => { sag(z); ctx.cap(z); play(ctx, 0.8, k => g.setAttribute('transform', `translate(${lerp(x, 300 + i * 30, k).toFixed(1)} ${(lerp(90, 100, k) - 50 * Math.sin(Math.PI * k)).toFixed(1)}) scale(${lerp(0.8, 0.5, k).toFixed(2)})`)); }, a); });
          return s;
        },
        ui: Task.mc({ opts: [{ t: 'Ich kaufe einen Käse.', ok: 1 }, { t: 'Ich kaufe ein Käse.', fb: 'Käse ist maskulin (der). Nach „kaufen“ wird ein zu einen.' }, { t: 'Ich kaufe eine Käse.', fb: 'eine passt zu die.' }],
          ok: 'Nach „Ich kaufe …“ (Akkusativ) wird nur der maskuline Artikel anders: ein → einen.' })
      },
      { id: 'd1', pts: 2,
        q: 'Ergänze die Einkaufsliste.',
        how: 'Hör zu.',
        scene: ctx => {
          const s = board(ctx, 420, 140, 'Ein Einkaufszettel am Kühlschrank mit kleinen Bildern: Apfel, Banane, Ei, Brot');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 140, fill: '#dfe6f0' }), sv('rect', { x: 140, y: 10, width: 140, height: 124, fill: '#ffe88a', transform: 'rotate(-2 210 70)' }));
          ['apfel', 'banane', 'ei', 'brot'].forEach((a, i) => { ding(s, a, 170, 30 + i * 28, 0.32); s.append(sv('path', { d: `M190 ${32 + i * 28}h70`, stroke: '#9a8a6a', 'stroke-width': 2 })); });
          s.append(sv('circle', { cx: 210, cy: 12, r: 6, fill: '#c0304a' }));
          hoer(ctx, 'Hör zu', 'Ich kaufe einen Apfel, eine Banane, ein Ei und ein Brot.', 0.85);
          return s;
        },
        ui: SL({ sym: false, reuse: true,
          html: 'Ich kaufe [[0]] Apfel, [[1]] Banane, [[2]] Ei und [[3]] Brot.',
          chips: [C('a', 'einen'), C('b', 'eine'), C('c', 'ein'), C('d', 'einer')], want: ['a', 'b', 'c', 'c'],
          ok: 'der Apfel → einen Apfel · die Banane → eine Banane · das Ei → ein Ei · das Brot → ein Brot.' })
      },
      { id: 'd2', pts: 2,
        q: 'Ein Märchen der Brüder Grimm: Ein armes Mädchen und seine Mutter haben nichts mehr zu essen. Ergänze mit kein, keine, keinen.',
        how: 'Sag dem Töpfchen „Koche!“ und „Steh!“.',
        scene: ctx => {
          const s = board(ctx, 420, 190, 'Eine Küche mit einem kleinen Topf auf dem Herd; auf „Koche!“ quillt süßer Brei heraus und fließt über den Boden, auf „Steh!“ hört er auf');
          s.append(sv('rect', { x: 0, y: 0, width: 420, height: 190, fill: '#5a4a3a' }), sv('rect', { x: 0, y: 160, width: 420, height: 30, fill: '#3a2a1a' }));
          s.append(sv('rect', { x: 150, y: 110, width: 120, height: 50, fill: '#2a2a32' }), sv('ellipse', { cx: 210, cy: 110, rx: 30, ry: 6, fill: '#ff6a2a', opacity: 0.5 }));
          const brei = sv('path', { fill: '#f4e0a8', stroke: '#c8a860', 'stroke-width': 1.5 }); s.append(brei);
          const topf = sv('g', {}); topf.append(sv('path', { d: 'M180 76H240L236 108H184Z', fill: '#9a5a3a', stroke: '#5a3418', 'stroke-width': 1.5 }), sv('path', { d: 'M176 76h68M180 84h-8M240 84h8', stroke: '#5a3418', 'stroke-width': 3 })); s.append(topf);
          let menge = 0, an = false; const draw = () => { const h = Math.min(1, menge), b = Math.max(0, menge - 1); brei.setAttribute('d', menge <= 0 ? '' : `M184 78C186 ${76 - 20 * h} 234 ${76 - 20 * h} 236 78${b > 0 ? `C${248 + b * 40} 90 ${260 + b * 60} 150 ${Math.min(420, 260 + b * 160)} 162H${Math.max(0, 160 - b * 160)}C${160 - b * 60} 150 ${172 - b * 40} 90 184 78Z` : 'Z'}`); };
          ctx.add({ tick(dt) { if (an) { menge = Math.min(2, menge + dt * 0.35); draw(); } } });
          sbtn(ctx, 'Töpfchen, koche!', () => { an = true; sag('Töpfchen, koche!'); ctx.cap('Das Töpfchen kocht süßen Hirsebrei.'); });
          sbtn(ctx, 'Töpfchen, steh!', () => { an = false; sag('Töpfchen, steh!'); ctx.cap(menge > 1 ? 'Gerade noch! Im Märchen vergisst die Mutter das Wort, und der Brei fließt durch die ganze Stadt.' : 'Das Töpfchen hört auf.'); });
          return s;
        },
        ui: SL({ sym: false,
          html: 'Wir haben [[0]] Brot und [[1]] Milch.<br>Mit dem Töpfchen haben wir [[2]] Hunger mehr.',
          chips: [C('a', 'kein'), C('b', 'keine'), C('c', 'keinen'), C('d', 'nicht')], want: ['a', 'b', 'c'],
          ok: 'das Brot → kein Brot · die Milch → keine Milch · der Hunger → keinen Hunger. Im Märchen „Der süße Brei“ bekommt das Mädchen ein Töpfchen, das auf ein Wort hin Brei kocht.' })
      }
    ]
  }
];
const COURSE = LB ? ALLCOURSE.filter(c => c.block === LB - 1) : ALLCOURSE;
const ROAD = LB ? [] : ROAD_ALL;
