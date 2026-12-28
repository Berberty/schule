// Ablauf: zwei Runden mit fertigen Zetteln, Regel verstehen, Zettel ändern, 1000 Runden, Grenze, vermuten, Lichtteilchen einzeln, zehn Sekunden messen, vergleichen, Einwände. Nichts wird gespeichert.
import * as P from './physik.js';
import { Szene, ORTE } from './szene.js';
import { Ton } from './ton.js';
const $ = i => document.getElementById(i), { min, max, abs, round, exp } = Math, E_ = '\u00a0', JA = a => a ? 'Ja' : 'Nein';
const ton = new Ton(); let S, z = 'intro', art = 'zettel', stufe = 0, zettel = [[true, true], [false, false]], t = P.leer(), zustand = [null, null, null, null], runden = 0, paare = 0, probiert = new Set(), wahl = null, letzte = null, wach = 9, uhr = 0, frei = null, sperre = 0, rad = 0, merk = {};
// stufe: 0 Startbild, 1 zweite Runde, 2 Regel klar, 3 Zettel ändern, 4 Grenze erreicht, 5 Lichtteilchen einzeln, 6 messen möglich, 7 gemessen, 8 alles frei
const FAELLE = [[0, 0], [0, 1], [1, 0], [1, 1]], chip = f => `<i class="f f${f + 1}">${f + 1}</i>`, paar = (i, j) => `<span class="fest">${chip(i)}<span class="vh"> und </span>${chip(j)}</span>`, wuerfle = () => [+(Math.random() < .5), +(Math.random() < .5)];

// ---------- Bedienfeld ----------
$('zettel').innerHTML = ['Alice', 'Bob'].map((n, s) => `<div class="blatt"><b>Zettel für ${n}</b>${[0, 1].map(f => `<button data-z="${s}${f}">${chip(f)}<span></span></button>`).join('')}</div>`).join('');
$('faelle').innerHTML = `<b class="k3">Es gewinnen: gleiche Antworten</b><b>verschiedene</b>` + FAELLE.map(([i, j]) => `<div class="fall" role="img">${chip(i)}${chip(j)}<span></span></div>`).join('');
function satz(x) { $('satz').hidden = !x; $('satz').firstElementChild.innerHTML = x; platz(); }
const laeuft = () => !!(S && (S.lauf || S.strom)), fester = () => P.fest(zettel[0], zettel[1]), klappt = () => FAELLE.map(([i, j]) => P.richtig(i, j, zettel[0][i], zettel[1][j])), schlecht = () => klappt().filter(Boolean).length < 3;
// je Stufe: Beschriftung von „einer“ und „viele“ (leer: fehlt) und welcher Knopf gelb ist (2: grün, 3: keiner, dann zeigt der gelbe Ring auf die Zettel)
const KNOPF = () => art === 'verraten' ? ['Zurück', '1000 Runden', t.alle && !laeuft() ? 0 : 1] : [['Zettel losschicken', '', 0], ['Nächste Runde', '', 0], ['Zettel ändern', '', 0], ['Eine Runde', '1000 Runden', schlecht() ? 3 : 1], ['Auflösung', '1000 Runden', 0], ['Paar losschicken', '', 0], ['Ein Paar', '10 Sekunden zählen', 1], ['Vergleichen', '', 2], art === 'zettel' ? ['Eine Runde', '1000 Runden', 1] : ['Ein Paar', '10 Sekunden zählen', 1]][stufe];
function zeige() {
  const zt = art === 'zettel', L = laeuft(), e = $('einer'), v = $('viele'), [a, b, g] = KNOPF(); $('art').hidden = stufe < 8; $('zettel').hidden = !zt || stufe < 3; $('faelle').hidden = stufe < 1;
  for (const b of $('art').querySelectorAll('[data-a]')) { b.setAttribute('aria-pressed', b.dataset.a === art); b.setAttribute('aria-disabled', L); } $('ein').setAttribute('aria-disabled', L);
  for (const b of $('zettel').querySelectorAll('[data-z]')) { const a = zettel[+b.dataset.z[0]][+b.dataset.z[1]]; b.lastElementChild.textContent = JA(a); b.classList.toggle('nein', !a); b.setAttribute('aria-label', `${b.dataset.z[0] === '0' ? 'Alice' : 'Bob'}, Frage ${+b.dataset.z[1] + 1}: ${JA(a)}`); b.setAttribute('aria-disabled', L); }
  $('zettel').classList.toggle('ruft', zt && stufe === 3 && !L && schlecht()); $('zur').hidden = stufe < 1 || art === 'verraten'; $('zur').setAttribute('aria-disabled', L); if ($('zur').hidden && document.activeElement === $('zur')) e.focus({ preventScroll: true }); faelleNeu(L); e.textContent = a; v.textContent = b; const fokus = !b && document.activeElement === v; v.hidden = !b; e.className = g === 0 ? 'gold' : g === 2 ? 'gruen' : ''; v.className = g === 1 ? 'gold' : ''; e.disabled = false; e.setAttribute('aria-disabled', L); v.setAttribute('aria-disabled', L); if (fokus) e.focus({ preventScroll: true }); platz();
}
function faelleNeu(L = true) {
  $('faelle').querySelectorAll('.fall').forEach((f, n) => { const x = zustand[n], eben = letzte && letzte.n === n && !L; f.className = 'fall' + (x === true ? ' gut' : x === false ? ' schlecht' : x === null ? '' : x > .755 ? ' gut' : x < .5 ? ' schlecht' : ' halb') + (eben ? ' eben' : '') + (eben && x === null ? letzte.g ? ' gut' : ' schlecht' : ''); f.lastElementChild.textContent = x === null ? eben ? letzte.g ? '✓' : '✗' : '·' : x === true ? '✓' : x === false ? '✗' : round(100 * x);
    f.setAttribute('aria-label', `Alice Frage ${FAELLE[n][0] + 1}, Bob Frage ${FAELLE[n][1] + 1}: ` + (x === null ? eben ? letzte.g ? 'gewonnen' : 'verloren' : 'noch offen' : x === true ? 'klappt' : x === false ? 'klappt nicht' : `${round(100 * x)} von 100 gewonnen`)); });
}
function quote(k, gezaehlt) { const war = $('quote').hidden; $('quote').hidden = k === null; if (k !== null) { $('qf').style.width = 100 * k + '%'; $('quote').classList.toggle('drueber', k > .765); const x = `${round(100 * k)} von 100`; if ($('qt').textContent !== x) $('qt').textContent = x; if (gezaehlt) $('viele').textContent = gezaehlt; } if (war !== $('quote').hidden) platz(); }
function platz() {                                                  // freie Fläche für das Gerät: über dem Bedienfeld, bei breiten Bildern links davon
  const w = innerWidth, h = innerHeight, k = $('karte').hidden ? $('unten') : $('karte'), r = k.getBoundingClientRect(), quer = w > h && h <= 520, breit = !quer && w >= 760;
  frei = quer ? { x: 58, y: 6, w: max(150, r.left - 62), h: h - 12 } : breit && h > w ? { x: 0, y: 58, w, h: max(200, r.top - 64) } : breit ? { x: 10, y: 58, w: max(200, r.left - 20), h: h - 76 } : (() => { const o = z === 'intro' ? $('titel').getBoundingClientRect().bottom + 2 : 28; return { x: 0, y: o, w, h: max(110, r.top - o - 6) }; })();
  if (S) S.groesse(w, h, S.w ? S.frei : { ...frei }); wach = 3;
}
addEventListener('resize', () => { platz(); if (S) S.frei = { ...frei }; });

// ---------- Fahrten: Werte der Szene weich verändern ----------
const fahrten = new Map(); const fahre = (n, nach, dauer = 1, warte = 0) => fahrten.set(n, { von: null, nach, dauer, t: -warte });
function fahrt(dt) { for (const [n, f] of fahrten) { f.t += dt; if (f.t < 0) continue; f.von ??= S[n]; const k = min(1, f.t / f.dauer); S[n] = f.von + (f.nach - f.von) * k * k * (3 - 2 * k); if (k >= 1) fahrten.delete(n); } }

// ---------- Spiel ----------
const antworten = (i, j) => art === 'licht' ? P.licht(i, j) : art === 'verraten' ? P.verraten(i, j) : fester()(i, j);
function schreib(s, f) {                                            // ein Feld auf einem Zettel ändern
  if (laeuft() || art !== 'zettel' || stufe < 3) return; ton.start(); zettel[s][f] = !zettel[s][f]; S.zettel = zettel; S.dunkel(); S.zeichneZettel(); ton.ping(zettel[s][f] ? 620 : 470, .14, .09, 'triangle'); letzte = null; quote(null); probiert.add(zettel.flat().join()); zustand = klappt(); if (stufe === 4) stufe = 3;
  const n = zustand.filter(Boolean).length; satz(n === 1 ? 'Nur einer von vier Fällen klappt.' + (stufe < 8 ? ' Ändere weiter!' : '') : stufe === 8 ? 'Drei von vier Fällen klappen, mehr geht nicht.' : probiert.size > 4 ? 'Der Fehler wandert, aber er verschwindet nie.' : 'Drei von vier Fällen klappen. Geht auch der vierte?'); zeige();
}
function einer() {                                                  // der linke Knopf: eine Runde oder der nächste Schritt
  if (laeuft()) return; ton.start(); S.heim = true; if (z === 'intro') { z = 'bereit'; document.body.classList.remove('idle'); $('unten').focus({ preventScroll: true }); }
  if (art === 'verraten') { nimm('zettel'); return einwaende(); }
  if (art === 'zettel') { if (stufe === 2) { merke(2); if (merk[3]) { sperre = performance.now() + 500; return hole(3); } stufe = 3; sperre = performance.now() + 500; zustand = klappt(); letzte = null; S.dunkel(); S.zeichneZettel(); satz('Dein Ziel: alle vier Fälle grün. Tippe auf die Antworten!'); return zeige(); } if (stufe === 4) { merke(3); return grenze(); } } else if (stufe === 7) { merke(5); return ergebnis(); }
  let [i, j] = wuerfle(); if (stufe === 0 && i && j) j = 0; if (stufe === 1) i = j = 1;      // Die ersten zwei Runden zeigen die Regel: erst ein gewöhnlicher Fall, dann 2 und 2
  const [a, b] = antworten(i, j); letzte = null; quote(null); if (art === 'licht' || stufe < 3) zustand = [null, null, null, null]; ton.wurf();
  satz(stufe === 0 ? `Am Ziel wird für jedes eine Frage ausgelost: ${chip(0)} oder ${chip(1)}.` : stufe === 1 ? 'Kein Teilchen erfährt, was das andere gefragt wird.' : stufe === 5 && !paare ? `${chip(0)} und ${chip(1)} sind zwei Richtungen. Das Licht wird gefragt: Schwingst du so?` : `Welche Fragen kommen dran?`);
  S.einer([i, j], [a, b], art, was => { if (was === 'frage') { ton.ping(300 + 90 * i, .16, .12, 'square'); ton.ping(330 + 90 * j, .16, .10, 'square'); } else gewertet(i, j, a, b); }); zeige();
}
function gewertet(i, j, a, b) {
  const g = P.richtig(i, j, a, b), n = 2 * i + j; letzte = { n, g, a, b }; runden++; if (art === 'licht') paare++; sperre = performance.now() + 700; ton.ping(g ? 880 : 250, .5, .14, 'sine', g ? 1.5 : .8);
  if (stufe === 0) { stufe = 1; zustand[n] = g; satz(`Bei ${paar(i, j)} gewinnen gleiche Antworten. Diese sind ${a === b ? 'gleich: gewonnen' : 'verschieden: verloren'}.`); }
  else if (stufe === 1) { stufe = 2; zustand[n] = g; satz(`Nur bei ${paar(1, 1)} ist es umgekehrt: ${a === b ? 'Verschiedene hätten gewonnen.' : 'Verschiedene Antworten gewinnen.'}`); }
  else { let x = `${a === b ? 'Gleich' : 'Verschieden'} bei ${paar(i, j)}: ${g ? 'gewonnen' : 'verloren'}.`; if (stufe === 5 && paare >= 3) { stufe = 6; x += ' Zähl jetzt zehn Sekunden lang wie 1998!'; } satz(x); }
  if (stufe < 3) merke(stufe); zeige();
}
function viele() {
  if (laeuft() || stufe < 3) return; ton.start(); S.heim = true; letzte = null; t = P.leer(); const l = art === 'licht', N = l ? P.PAARE : 1000, d = l ? P.SEKUNDEN : 4; zustand = [null, null, null, null]; ton.rausch(d); quote(0, l ? '0 Paare' : '0 Runden'); satz(l ? 'So viele Paare zählte man 1998 in zehn Sekunden.' : art === 'verraten' ? '1000 Runden, und beide kennen beide Fragen.' : '1000 Runden, immer mit denselben Zetteln.');
  S.viel(art, d, k => { const bis = round(N * k); let r; while (t.alle < bis) { const [i, j] = wuerfle(), [a, b] = antworten(i, j); P.zaehle(t, i, j, a, b); r = [i, j, a, b]; } if (r) S.strom.letzte = r; const q = P.quote(t); if (q !== null) { zustand = FAELLE.map(([i, j]) => P.anteil(t, i, j)); quote(q, `${t.alle.toLocaleString('de-DE').replace('.', '\u202f')}${E_}${l ? 'Paare' : 'Runden'}`); faelleNeu(); } }, fertig); zeige();
}
function fertig() {
  const q = P.quote(t), n = round(100 * q); quote(q); sperre = performance.now() + 700; ton.ping(q > .5 ? 660 : 220, .7, .14, 'sine', q > .5 ? 1.5 : .8);
  if (art === 'licht') { if (stufe < 7) stufe = 7; satz(`${n} von 100! So viel schafft keine Absprache.`); }
  else if (art === 'verraten') satz('Mit verratenen Fragen immer gewonnen! Darum braucht es freie Messwahl.');
  else if (q < .5) satz(`Von je 100 Runden gewinnst du nur ${n}.` + (stufe < 8 ? ' Ändere die Zettel!' : ''));
  else { if (stufe < 4) stufe = 4; satz(stufe < 8 ? `${n} von 100. Ein Fall geht schief. Findest du bessere Zettel?` : `${n} von 100, mehr geht mit Zetteln nicht.`); }
  zeige();
}
function nimm(a) { S.halt(); art = a; S.art = a === 'licht' ? 'licht' : 'zettel'; letzte = null; quote(null); t = P.leer(); zustand = a === 'zettel' && stufe > 2 ? klappt() : [null, null, null, null]; fahre('licht', a === 'licht' ? 1 : 0, 1); fahre('zeigZettel', a === 'zettel' ? 1 : 0, .6, a === 'zettel' ? .3 : 0); satz(a === 'licht' ? 'Jetzt antworten wieder die Lichtteilchen.' : a === 'zettel' ? 'Deine Zettel gelten wieder. Ändere sie oder wähle unten Lichtteilchen.' : ''); zeige(); }

// ---------- Zurück: ein Schritt nach dem anderen. Was schon gespielt oder gemessen ist, steht wieder da, auch auf dem Weg nach vorn ----------
const PFEIL = $('zur').innerHTML;
// Schritte: 1 erste Runde, 2 zweite Runde, 3 Zettel (samt Grenze), 5 Lichtteilchen (samt Messung)
function merke(n) { merk[n] = { stufe, art, paare, t, zettel: zettel.map(a => [...a]), zustand: [...zustand], letzte, q: $('quote').hidden ? null : P.quote(t), satz: $('satz').firstElementChild.innerHTML }; }
function hole(n) {
  const m = merk[n], licht = m.art === 'licht'; ({ stufe, art, paare, t, letzte } = m); zettel = m.zettel.map(a => [...a]); zustand = [...m.zustand]; runden++; S.halt(); S.art = art; S.zettel = zettel; const f = letzte && FAELLE[letzte.n]; S.zeichneZettel(!licht && f ? f : undefined); if (f) S.plaetze.forEach((p, i) => S.setze(p, f[i], i ? letzte.b : letzte.a));
  fahre('licht', licht ? 1 : 0, .8); fahre('zeigZettel', licht ? 0 : 1, .6); quote(m.q); satz(m.satz); zeige();
}
function zurueck() {
  if (laeuft() || stufe < 1 || art === 'verraten') return; ton.start(); ton.ping(360, .12, .08, 'triangle'); S.heim = true; sperre = performance.now() + 400;
  if (stufe === 1) return anfang(); if (stufe === 2) return hole(1); if (stufe < 5) { merke(3); return hole(2); } if (stufe < 8) { merke(5); return hole(3); } if (merk[5]) hole(5);
}
/** Zurück-Knopf in einer Tafel, links in der Knopfzeile. */
function heim(k, wohin) { const b = document.createElement('button'); b.className = 'zur'; b.setAttribute('aria-label', 'Zurück'); b.innerHTML = PFEIL; b.onclick = wohin; k.querySelector('.reihe').prepend(b); platz(); }

// ---------- Tafeln ----------
let tippOrt = [0, 0];                                               // Ein Tipp gilt nicht dem, was an derselben Stelle gerade erst erschienen ist
addEventListener('click', e => { const j = performance.now(), zuFrueh = e.detail && j < sperre && Math.hypot(e.clientX - tippOrt[0], e.clientY - tippOrt[1]) < 30; tippOrt = [e.clientX, e.clientY]; if (zuFrueh) { sperre = max(sperre, j + 300); e.stopPropagation(); e.preventDefault(); } }, true);      // Wer schnell weitertippt, löst erst nach einer kurzen Pause wieder etwas aus
addEventListener('keydown', e => { if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault(); }, true);
const dahinterRuht = an => { for (const e of document.querySelectorAll('.npm-zeile,#ton,#unten')) e.inert = an; };
function tafel(html, beimZu) { const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>` + html; k.className = 'tafel'; k.hidden = false; k.setAttribute('aria-label', k.querySelector('h2,p').textContent); k.focus({ preventScroll: true }); k.scrollTop = 0; sperre = performance.now() + 300; dahinterRuht(true); document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = () => { zu(); beimZu?.(); }; platz(); return k; }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); dahinterRuht(false); sperre = performance.now() + 300; $('unten').focus({ preventScroll: true }); zeige(); }
const ANFANG = 'Angenommen, jedes hat einen Zettel mit Antworten. Schick die zwei los!', FREI = 'Jetzt ist alles frei. Wähle unten Zettel oder Lichtteilchen!';
const balken = (k, gr = true) => `<span class="mini"><i style="width:${k}%"></i>${gr ? '<u></u>' : ''}</span>`;
function grenze() {
  const k = tafel(`<h2>75 von 100 ist die Grenze</h2><p>Damit die ersten drei Fälle klappen, müssen alle vier Antworten gleich sein. Bei ${paar(1, 1)} ist genau das aber falsch.</p><p>Mehr als drei von vier Fällen schafft keine Absprache. Neue Zettel in jeder Runde helfen nicht, Würfeln auch nicht. Dass es so eine Grenze gibt, bewies John Bell 1964.</p><div class="reihe"><button class="gold">Und die Lichtteilchen?</button></div>`);
  $('qg').hidden = false; k.querySelector('.gold').onclick = () => merk[5] ? (zu(), hole(5)) : vermuten(); heim(k, zu);
}
const NAMEN = { rat: '50 von 100', gr: '75 von 100', mehr: 'mehr als 75' };
function vermuten() {
  fahre('licht', 1, 1); fahre('zeigZettel', 0, .6);
  const k = tafel(`<h2>Was glaubst du?</h2><p>Jetzt fliegen zwei Lichtteilchen aus einem Kristall. Ihre Antworten schreibst du nicht vor. Wie oft gewinnen sie?</p><div class="bilder">${[['rat', 50, 'Sie raten bloß.'], ['gr', 75, 'Genau bis zur Grenze.'], ['mehr', 88, 'Über die Grenze.']].map(([w, n, x]) => `<button data-w="${w}">${balken(n)}<b>${NAMEN[w]}</b><span>${x}</span></button>`).join('')}</div><div class="reihe"><button class="ohne">Ohne Vermutung weiter</button></div>`, () => los(null)); heim(k, () => { fahre('licht', 0, 1); fahre('zeigZettel', 1, .6); grenze(); }); k.querySelector('.ohne').onclick = () => { zu(); los(null); };
  for (const x of k.querySelectorAll('[data-w]')) x.onclick = () => { zu(); los(x.dataset.w); };
}
function los(w) { if (stufe >= 5) return; wahl = w; stufe = 5; nimm('licht'); satz('Haben sie auch Zettel dabei? Schick ein Paar los.'); }
function ergebnis() {
  const v = wahl ? wahl === 'mehr' ? 'Du hast richtig vermutet. ' : `Deine Vermutung war: ${NAMEN[wahl]}. ` : '';
  const k = tafel(`<h2>Besser als jede Absprache</h2><div class="zwei"><div><span>beste Absprache</span><b>75</b>${balken(75)}</div><div><span>gemessen 1998</span><b>84</b>${balken(84)}</div></div><p>${v}Haben sich die Lichtteilchen abgesprochen? Damit wären höchstens 75 möglich. Haben sie sich die Fragen zugefunkt? Auch nicht: Selbst mit Lichtgeschwindigkeit käme der Funkspruch zu spät. Solche Paare nennt man verschränkt.</p><div class="reihe"><button class="gold">Was folgt daraus?</button></div>`, () => { stufe = 8; satz(FREI); zeige(); }); heim(k, () => { zu(); hole(5); });
  k.querySelector('.gold').onclick = () => { stufe = 8; dahinter(); };
}
function dahinter() {
  const k = tafel(`<h2>Was folgt daraus?</h2><p>Zwei Dinge klingen selbstverständlich:</p><ul><li>Jedes Teilchen bringt fertige Antworten mit, wie auf deinen Zetteln. Das heißt <b>realistisch</b>.</li><li>Keine Seite beeinflusst die andere schneller als das Licht. Das heißt <b>lokal</b>.</li></ul><p>Werden die Fragen frei ausgelost, ergibt beides zusammen höchstens 75. Gemessen wurden 84, und auch strengere Versuche von 2015 lagen über der Grenze. Also ist mindestens eines falsch. Welches, darüber streiten Physiker bis heute.</p><p>In der Fachsprache: <b>Bell-Tests schließen lokal-realistische Theorien aus</b>. Das gilt unter der Annahme freier Messwahl: Das Los hängt nicht mit den Teilchen zusammen.</p><div class="reihe"><button class="gold">Oder ist es ein Trick?</button><button class="b">Was ist belegt?</button></div>`, () => satz(FREI)); k.classList.add('klein'); heim(k, ergebnis); platz();
  k.querySelector('.gold').onclick = einwaende; k.querySelector('.b').onclick = belegt;
}
const EIN = [['„Sie funken sich die Fragen zu.“', `Dafür bleibt keine Zeit. Vom Auslosen bis zur Antwort vergehen höchstens 0,1${E_}Millionstelsekunden. Licht braucht für die 400${E_}m etwa 1,3.`],
  ['„Sie kennen die Fragen schon vorher.“', `Dann könnten sie immer gewinnen. Darum lost auf jeder Seite ein eigenes Gerät die Frage aus, während das Licht schon fliegt. Dass das Los ganz unabhängig ist, bleibt aber eine Annahme. <button class="probe">Ausprobieren</button>`],
  ['„Man zählte nur passende Paare.“', 'Das war 1998 noch offen, denn nur rund 5 von 100 Lichtteilchen wurden erfasst. Erst 2015 gelang beides zugleich, in Delft, Wien und Boulder: genug Abstand und ein genügend großer Anteil erfasst.'],
  ['„So funkt man schneller als Licht.“', 'Nein. Jede Seite für sich sieht nur Zufall, Ja und Nein gleich oft. Erst wenn man beide Listen vergleicht, zeigt sich der Zusammenhang.']];
function einwaende() {
  const k = tafel(`<h2>Ist es ein Trick?</h2><p>Tippe auf einen Verdacht.</p><div class="ein">${EIN.map(([f, a], n) => `<div><button aria-expanded="false" data-e="${n}">${f}</button><p hidden>${a}</p></div>`).join('')}</div><div class="reihe"><button class="frei gold">Weiterprobieren</button><button class="vorn">Von vorn</button></div>`, () => satz(FREI)); k.querySelector('.vorn').onclick = vorn; heim(k, dahinter);
  for (const b of k.querySelectorAll('[data-e]')) b.onclick = () => { const auf = b.getAttribute('aria-expanded') === 'true'; for (const c of k.querySelectorAll('[data-e]')) { const an = c === b && !auf; c.setAttribute('aria-expanded', an); c.nextElementSibling.hidden = !an; } platz(); };
  k.querySelector('.probe').onclick = () => { stufe = 8; zu(); nimm('verraten'); satz('Beide erfahren jetzt beide Fragen, bevor sie losfliegen. Schick 1000 Runden los.'); }; k.querySelector('.frei').onclick = () => { stufe = 8; zu(); satz(FREI); };
}
function vorn() { merk = {}; wahl = null; anfang(); }
function anfang() { stufe = runden = paare = 0; probiert.clear(); zettel = [[true, true], [false, false]]; S.zettel = zettel; $('qg').hidden = true; S.heim = true; z = 'intro'; document.body.classList.add('idle'); zu(); nimm('zettel'); satz(ANFANG); }
function belegt() {
  const k = tafel(`<h2>Was ist belegt?</h2><ul><li>Weihs, Jennewein, Simon, Weinfurter und Zeilinger, Physical Review Letters${E_}81 (1998): rund 400${E_}m Abstand, 14${'\u202f'}700 Paare in 10${E_}Sekunden, Kennzahl S${E_}=${E_}2,73. Absprachen schaffen höchstens 2. Auf dieses Spiel umgerechnet: 84 von 100 Runden.</li><li>Hier würfelt der Computer nach diesem Messwert. Das Labor ist ein heutiges, nicht das von 1998. Aufbau und Flug sind vereinfacht.</li><li>Eine „Frage“ ist die Richtung, in der man die Schwingung des Lichts prüft: bei Alice 45° und 0°, bei Bob 22,5° und 67,5°. Bobs Ja und Nein sind vertauscht, damit die Regel einfach bleibt.</li><li>Die Rechnung mit zwei Fragen je Seite stammt von 1969 (Clauser, Horne, Shimony, Holt). Seit 2015 schließen Versuche heimliches Funken und eine einseitige Auswahl der Paare zugleich aus.</li></ul><div class="reihe"></div>`, dahinter); heim(k, dahinter); k.classList.add('klein'); platz();
}

// ---------- Schilder ----------
const sch = {}; for (const [n, x, c] of [['alice', 'Alice', ''], ['bob', 'Bob', ''], ['abstand', `400${E_}m`, 'weit'], ['kristall', 'Kristall', ''], ['zettel', 'Zettel', ''], ['frage', 'Frage', ''], ['mitte', '', 'urteil']]) { const d = document.createElement('div'); d.className = 'sch ' + c; d.textContent = x; d.hidden = true; $('schilder').append(d); sch[n] = d; }
function beschrifte() {
  const an = $('karte').hidden, start = z === 'intro', f = S.frei, setz = (n, da) => { const d = sch[n], p = S.punkt(ORTE[n]); da &&= p.da; if (d.hidden === da) d.hidden = !da; if (!da) return; const b = d.offsetWidth / 2 + 5, h = d.offsetHeight / 2; d.style.transform = `translate(${max(f.x + b, min(f.x + f.w - b, p.x)).toFixed(1)}px,${max(f.y + h, min(f.y + f.h - h, p.y)).toFixed(1)}px) translate(-50%,-50%)`; };
  setz('alice', an); setz('bob', an); for (const n of ['zettel', 'frage']) setz(n, an && start); setz('abstand', an && !start && !letzte && f.h > 170); setz('kristall', an && art === 'licht' && f.h > 170); const u = sch.mitte; if (letzte && u.dataset.n !== String(runden)) { u.dataset.n = runden; u.innerHTML = `${letzte.a === letzte.b ? 'gleich' : 'verschieden'} <b>${letzte.g ? '✓' : '✗'}</b>`; u.className = 'sch urteil ' + (letzte.g ? 'gut' : 'schlecht'); } setz('mitte', an && !!letzte && !laeuft());
}

// ---------- Takt ----------
let alt = 0;
function frame(jetzt) { requestAnimationFrame(frame); const dt = min(.05, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (fahrten.size || S?.rege || S?.heim) wach = max(wach, .5); wach -= dt; if (wach < 0 || !S) return; bewege(dt); S.male(); beschrifte(); }
function bewege(dt) {
  uhr += dt; fahrt(dt); if (S.heim) { const k = exp(-dt * 5), d = S.dreh; d.a *= k; d.b *= k; d.z = 1 + (d.z - 1) * k; if (abs(d.a) + abs(d.b) + abs(d.z - 1) < .01) S.heim = false; }
  const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) S.frei[i] += (frei[i] - S.frei[i]) * k; S.schritt(dt); S.kamera();
}

// ---------- Umschauen mit Fingern oder Maus ----------
const ptr = new Map(); let pz = 0; const cv = $('gl');
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pz = 0; });
cv.addEventListener('pointermove', e => {
  const p = ptr.get(e.pointerId); if (!p || !S) return; const n = [e.clientX, e.clientY]; ptr.set(e.pointerId, n); wach = 3;
  if (ptr.size === 1) { S.dreh.a = max(-70, min(70, S.dreh.a - (n[0] - p[0]) * .25)); S.dreh.b = max(-9, min(60, S.dreh.b + (n[1] - p[1]) * .25)); S.heim = false; }
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pz) { S.dreh.z = max(.7, min(3.5, S.dreh.z * d / pz)); S.heim = false; } pz = d; }
});
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { ptr.delete(e.pointerId); pz = 0; if (!ptr.size && S) { S.heim = true; wach = 3; } });
cv.addEventListener('wheel', e => { e.preventDefault(); if (!S) return; S.dreh.z = max(.7, min(3.5, S.dreh.z * exp(-e.deltaY * .0012))); S.heim = false; wach = 3; clearTimeout(rad); rad = setTimeout(() => { S.heim = true; wach = 3; }, 1200); }, { passive: false });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });

// ---------- Knöpfe ----------
for (const b of $('zettel').querySelectorAll('[data-z]')) b.onclick = () => schreib(+b.dataset.z[0], +b.dataset.z[1]);
$('einer').onclick = einer; $('zur').onclick = zurueck; $('viele').onclick = viele; $('ein').onclick = () => { if (!laeuft()) dahinter(); }; for (const b of $('art').querySelectorAll('[data-a]')) b.onclick = () => { if (!laeuft() && b.dataset.a !== art) nimm(b.dataset.a); };
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) $('karte').querySelector('.zu').click(); });

// ---------- Start ----------
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '400 17px Barlow', '500 18px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
S = new Szene($('gl')); S.zettel = zettel; S.zeichneZettel(); satz(ANFANG); zeige(); S.frei = { ...frei }; requestAnimationFrame(frame);
$('gl').addEventListener('webglcontextlost', e => e.preventDefault()); $('gl').addEventListener('webglcontextrestored', () => { wach = 9; });
