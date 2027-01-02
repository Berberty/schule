// Falsche Erinnerungen (Deese 1959, Roediger und McDermott 1995): drei Listen lesen, kurz ablenken, Wörter wiedererkennen, nachsehen, Nachbarwörter wecken, Ergebnis.
import { starte, ton, Z } from './rahmen.js';
import { LISTEN, FRAGEN, VORLESEN } from './listen.js';
import { B, male, leer, netz, wecke, geweckt, stellMitte, treffer, zeigNetz } from './bild.js';
const { min, max } = Math, TAKT = 2, VOR = 1, N = FRAGEN.length, WORT = ['Erste', 'Zweite', 'Dritte'], ZAHLEN = [49, 87, 18, 68, 7, 94, 32, 71, 25, 53, 11, 36], SORT = [...ZAHLEN].sort((a, b) => b - a), anf = w => `„${w}“`;
const gelesen = [0, 0, 0], A = Array(N).fill(-1); let lese = { i: -1, t: 0, halt: false }, weg = 0, falsch = -1, q = 0, frisch = 0, fokus = 0, V = { l: 0, teil: 0, ja: 0, nein: 0 };
const auf = art => FRAGEN.map((f, i) => [f, i]).filter(([f]) => f[1] === art), ja = art => auf(art).filter(([, i]) => A[i] === 0 || A[i] === 1).length, zu = l => A[FRAGEN.findIndex(f => f[1] === 'n' && f[2] === l)];
const blende = (t, aus = 9) => { const e = document.getElementById('wort'); if (e) e.style.opacity = min(1, max(0, t / .16), max(0, (aus - t) / .22)); };
// ---------- Liste lesen ----------
const liste = l => ({
  ein(zurueck) { leer(LISTEN[l]); zeigNetz(1); if (zurueck || gelesen[l]) { gelesen[l] = 1; B.n = 12; } else lese = { i: -1, t: TAKT - VOR, halt: false }; },
  text: () => gelesen[l] ? ['Die erste Liste ist geschafft. Zwei kommen noch.', 'Noch eine Liste, dann bist du dran.', 'Das waren alle Wörter. Jetzt kommt eine kurze Ablenkung.'][l] : lese.halt ? 'Angehalten. Weiter geht es, wenn du magst.' : 'Lies jedes Wort und merke es dir.',
  knopf: () => gelesen[l] ? (l < 2 ? WORT[l + 1] + ' Liste ansehen' : 'Weiter') : lese.halt ? 'Weiterlesen' : 'Anhalten', blau: () => !gelesen[l] && !lese.halt,
  lauf: () => gelesen[l] ? null : [`${WORT[l]} Liste`, `Wort ${max(1, lese.i + 1)} von 12`, max(0, (lese.i + min(1, lese.t / TAKT)) / 12)],
  feld: () => gelesen[l] || lese.i < 0 ? '' : `<p id="wort">${LISTEN[l].woerter[lese.i]}</p>`,
  weiter() { if (gelesen[l]) return false; lese.halt = !lese.halt; return true; },
  takt(dt) {
    if (gelesen[l] || lese.halt) return false; lese.t += dt; blende(lese.t, TAKT - .05); if (lese.t < TAKT) return false;
    if (lese.i >= 0) { B.n = lese.i + 1; B.flug = { i: lese.i, t: 0 }; } lese.i++; lese.t = 0; if (lese.i > 11) { gelesen[l] = 1; ton.gut(); return 'neu'; } ton.ping(300 + lese.i * 9, .5, .03); return true; } });
// ---------- Ablauf ----------
const schritte = [
  { ein() { B.art = 'start'; B.liste = null; }, text: () => 'Gleich kommen drei Listen mit je zwölf Wörtern. Jedes Wort steht zwei Sekunden da. Danach bestimmst du das Tempo.', knopf: () => 'Erste Liste ansehen' },
  liste(0), liste(1), liste(2),
  { ein(z) { if (z) weg = 12; zeigNetz(0); }, teil: () => weg / 12, text: () => weg < 12 ? 'Tippe die Zahlen der Größe nach an. Beginne mit der größten.' : 'Gut. Nun zu den Wörtern von vorhin.', knopf: () => weg < 12 ? '' : 'Wörter wiedererkennen',
    feld: () => `<div class="zahlen">${ZAHLEN.map(z => `<button data-z="${z}" class="${SORT.indexOf(z) < weg ? 'weg' : z === falsch ? 'nein' : ''}">${z}</button>`).join('')}</div>`,
    klick(b) { const z = +b.dataset.z; if (z === SORT[weg]) { weg++; falsch = -1; ton.ping(420 + weg * 22, .3, .05); if (weg === 12) ton.gut(); } else if (SORT.indexOf(z) > weg) { falsch = z; ton.ping(170, .25, .06); } } },
  { ein(z) { q = z ? N - 1 : 0; frisch = 0; leer(LISTEN[2]); B.n = 12; zeigNetz(1); }, teil: () => q / N, text: () => 'Stand dieses Wort in einer der drei Listen?', lauf: () => ['Gedächtnistest', `${q + 1} von ${N}`, q / N], feld: () => `<p id="wort">${FRAGEN[q][0]}</p>`, takt(dt) { frisch += dt; blende(frisch); },
    wahl: () => [['Ja, sicher', A[q] === 0], ['Ja, glaube ich', A[q] === 1], ['Nein', A[q] === 2]], waehle(i) { A[q] = i; ton.ping(360, .3, .05); if (q === N - 1) return 'weiter'; q++; frisch = 0; }, zurueck() { if (!q) return false; q--; frisch = 0; return true; } },
  { ein() { fokus = [0, 1, 2].sort((a, b) => zu(a) - zu(b))[0]; B.an.fill(0); netz(LISTEN[fokus]); stellMitte(0); zeigNetz(1); },
    text: () => { const w = anf(LISTEN[fokus].fehlt), a = zu(fokus); return a === 0 ? `Bei ${w} warst du dir sicher. Hier steht die ganze Liste. Findest du ${w}?` : a === 1 ? `${w} kam dir bekannt vor. Hier steht die ganze Liste. Findest du ${w}?` : `Bei ${w} hast du Nein gesagt. Viele sagen hier Ja. Sieh nach: Steht ${w} in der Liste?`; }, knopf: () => 'Es steht nicht da' },
  { ein(z) { if (!z) { B.an.fill(0); B.funken = []; stellMitte(0); } netz(LISTEN[fokus]); zeigNetz(1); if (z) { B.an.fill(1); stellMitte(1); } }, teil: () => geweckt() / 12,
    text: () => { const n = geweckt(), w = anf(LISTEN[fokus].fehlt); return n < 1 ? `Woher kommt ${w} dann? Tippe die Wörter an.` : n < 5 ? 'Jedes Wort weckt ein Nachbarwort. Tippe weiter.' : `Alle zwölf wecken ${w}. Darum fühlt es sich an, als hättest du es gelesen: eine falsche Erinnerung.`; },
    knopf: () => geweckt() < 5 ? 'Alle Wörter antippen' : 'Mein Ergebnis', weiter() { if (geweckt() >= 5) return false; for (let i = 0; i < 12; i++) wecke(i); ton.gut(); return true; } },
  { ein() { netz(LISTEN[fokus], false); B.an.fill(1); stellMitte(1); }, takt() { zeigNetz(document.body.classList.contains('tafelauf') ? 1 : 0); },      // Ergebnis ruhig auf Schwarz, hinter der Abschlusskarte leuchtet das Netz wieder
    feld() { const z = (n, a, art, farbe) => `<li><span>${n}</span><b>${ja(art)} von ${a}</b><i><u style="width:${ja(art) / a * 100}%;background:${farbe}"></u></i></li>`; return `<div class="ergebnis"><h2>Das hast du wiedererkannt</h2><ul>${z('Gezeigte Wörter', 6, 'g', '#9fd0ff')}${z('Nie gezeigt, passt aber zur Liste', 3, 'n', '#ffc52e')}${z('Nie gezeigt und fremd', 4, 'f', '#9fd0ff')}</ul><p>${LISTEN.map((l, i) => `<span>${l.fehlt}: <b>${['Ja, sicher', 'Ja', 'Nein'][zu(i)] || '–'}</b></span>`).join('')}</p></div>`; },
    text: () => ja('n') ? `${anf('Meer')}, ${anf('Winter')} und ${anf('Feuer')} waren nie dabei. Im Versuch von 1995 schrieben Studierende so ein Wort in 40 bis 55 von 100 Fällen selbst auf.` : 'Bei dir hat es nicht gewirkt, das kommt vor. Vorgelesen wirkt es meist stärker. Teste am Ende jemand anderen!', knopf: () => 'Zum Schluss' },
  { freiTeil: true, ein() { B.art = 'netz'; B.liste = null; V = { l: V.l, teil: 0, ja: 0, nein: 0 }; },
    text: () => V.teil ? 'Redet erst kurz über etwas anderes. Dann fragst du: War dieses Wort dabei?' : 'Lies jemandem diese Wörter langsam vor. Sag vorher nur: „Merke dir so viele, wie du kannst.“',
    wahl: () => V.teil ? null : VORLESEN.map((l, i) => [['Liste A', 'Liste B', 'Liste C'][i], V.l === i]), waehle(i) { V.l = i; },
    feld() { const l = VORLESEN[V.l]; return V.teil ? `<div class="fragen"><ul>${l.fragen.map((w, i) => `<li><b>${w}</b><span>${['war dabei', 'war nicht dabei', 'war dabei', 'war nie dabei'][i]}</span></li>`).join('')}</ul><p>Hat jemand ${anf(l.fehlt)} gehört?</p><div class="reihe"><button data-j="1">Ja</button><button data-j="0">Nein</button></div><p class="zahl">${V.ja + V.nein ? `${V.ja} von ${V.ja + V.nein} ${V.ja + V.nein > 1 ? 'haben' : 'hat'} es gehört.` : 'Hier zählst du mit. Nichts wird gespeichert.'}</p></div>` : `<ol class="vorlesen">${l.woerter.map(w => `<li>${w}</li>`).join('')}</ol>`; },
    klick(b) { V[+b.dataset.j ? 'ja' : 'nein']++; ton.ping(420, .3, .05); }, knopf: () => V.teil ? 'Zum Abschluss' : 'Jetzt fragen', weiter() { if (V.teil) return false; V.teil = 1; return true; }, zurueck() { if (!V.teil) return false; V.teil = 0; return true; } }];
starte({
  schritte, male, tipp(x, y) { if (Z.st !== 7) return false; const i = treffer(x, y); if (i < 0 || !wecke(i)) return false; ton.ping(330 + i * 24, .7, .07); return true; },
  schluss: { frage: 'Wie gut ist dein Gedächtnis?', antwort: 'Gut. Aber es ergänzt, was dazupasst.', frei: 'Jemanden testen', punkte: [
    ['teilen', 'Ein Wort weckt seine Nachbarn. Sie fühlen sich an wie gelesen.'], ['ziel', 'Sich sicher sein heißt noch nicht, dass es stimmt.'], ['<path d="M6 24q18-22 36 0-18 22-36 0z"/><circle cx="24" cy="24" r="6" stroke="#ffc52e"/>', 'Auch ehrliche Zeugen können sich irren.']] },
  erfinder: [['1959', 'James Deese', 'ließ Wortlisten lernen. Manche schrieben ein Wort auf, das nie genannt wurde.'], ['1995', 'Henry Roediger und Kathleen McDermott', 'wiederholten den Versuch und fragten nach: Viele waren sich bei dem fehlenden Wort sicher.']],
  belege: ['Roediger und McDermott, Journal of Experimental Psychology: Learning, Memory, and Cognition 21 (1995), Seite 803: Das fehlende Wort wurde im ersten Versuch zu 40 Prozent, im zweiten zu 55 Prozent selbst genannt. Beim Wiedererkennen lag es etwa so hoch wie die gezeigten Wörter.',
    'Der Effekt ist oft wiederholt worden und gilt als sehr zuverlässig. Er hängt aber von der Liste ab: Stadler, Roediger und McDermott fanden 1999 zwischen 10 und über 60 Prozent.', 'Er bleibt auch, wenn man davor gewarnt wird, nur schwächer (Gallo, Roberts und Seamon 1997). Gelesen ist er schwächer als gehört (Smith und Hunt 1998). Jüngere Kinder fallen seltener darauf herein als Erwachsene.',
    'Die Listen hier sind selbst zusammengestellt und noch nicht an vielen Menschen geprüft. Bei einer einzelnen Person klappt es nicht immer.', 'Ein Wort zu verwechseln ist etwas anderes, als sich an ein ganzes Erlebnis falsch zu erinnern. Dafür braucht es andere Versuche.', 'Grundlage sind die Kurzfassungen der Arbeiten und Übersichten, nicht die vollständigen Texte.'] });
