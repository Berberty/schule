// Ablauf: Virus landet, Zelle baut neue Viren, passende Abwehrzelle suchen, sie vermehrt sich, Antikörper blockieren, Wettlauf ohne und mit Impfung. Danach frei: Tag der Impfung wählen. Nichts wird gespeichert.
import { wettlauf, KRANK, TAGE, KEINE } from './abwehr.js';
import { Szene, glatt, klemm } from './szene.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, floor, hypot, sin, PI, round, abs } = Math, NB = '\u00a0', C = document.body.classList;
const FOLGE = ['start', 'landet', 'viele', 'suche', 'klon', 'fest', 'ohne', 'impf', 'suche2', 'mit'];
const ton = new Ton(); let S, z = '', sperre = 0, tipp = '', offen = false, alt = 0, selbst = null, geraten = null, versuche = 0, kurven = [], zeigTag = null, tag = -14;

// ---------- Anzeige ----------
function satz(t) { if (t === tipp) return; const e = $('satz'), h = e.offsetHeight; tipp = t; e.innerHTML = `<p>${t}</p>`; if (e.offsetHeight !== h) platz(); }
function knopf(t, kommt) { C.toggle('m-los', !!t); if (t) $('los').textContent = t; platz(); if (t && kommt) auftritt($('los')); }
const WER = { klon: 'Auslese der passenden Zelle: Frank Macfarlane Burnet, 1957', fest: 'Antikörper entdeckt: Emil von Behring und Shibasaburo Kitasato, 1890', impf: 'Erste Impfung: Edward Jenner, 1796. Gegen Masern: John Enders u. a., 1963' };
function zustand(n) { z = n; C.toggle('idle', n === 'start'); C.toggle('frei', n === 'frei'); wer(WER[n] || ''); const i = FOLGE.indexOf(n); weit($('unten'), i < 0 ? null : i / FOLGE.length); $('kurve').hidden = !['ohne', 'mit', 'frei'].includes(n); $('regler').hidden = n !== 'frei'; platz(); }
function lauf(name, wert, k) { const an = name !== null; if ($('lauf').hidden === an) { $('lauf').hidden = !an; platz(); } if (an) { $('lname').textContent = name; $('lwert').textContent = wert; $('lbalken').style.width = k * 100 + '%'; } }
const sieh = t => $('gl').setAttribute('aria-label', t);
function halt() { selbst = null; S.leer(); S.w3.probe = null; zeigTag = null; }
function nah(o = {}, blick = 'virus', hart = true) { S.zeige('nah'); S.virDa = true; S.antiDa = 0; S.mehr = 0; S.n = { al: 0, hoch: 2.3, offen: 0, tief: 0, ...o }; S.schau(blick, hart); }
function knoten() { S.zeige('knoten'); S.w3 = { probe: null, aus: new Set(), treffer: -1, klon: 0, mg: new Set(), v: 0, a: 0, farbe: 0 }; S.schau('knoten', true); }

// ---------- Das Virus ----------
function start(fokus) { halt(); nah(); lauf(null); zustand('start'); sieh('Ein Masernvirus, rund und dicht mit Stacheln besetzt, schwebt über der Oberfläche einer Zelle'); satz('Ein Masernvirus, eingeatmet vor einer Sekunde. Darunter eine Zelle deines Körpers.'); knopf('Landen lassen'); if (fokus) $('los').focus({ preventScroll: true }); }
function landen() {
  zustand('landet'); knopf(''); satz('Die Stacheln tasten nach einem Halt auf der Zelle.'); S.schau('ein');
  S.dann(2.2, k => { S.n.hoch = 2.3 * (1 - glatt(k)); S.n.offen = k; }, () => { ton.plopp(true); satz('Aufgeschnitten: Innen steckt nur eine lange Schnur, der Bauplan für neue Viren.'); S.dann(3.2, () => { }, () => { knopf('Und dann?', true); }); });
}
function rein() {
  knopf(''); satz('Die Hülle des Virus verschmilzt mit der Haut der Zelle. Der Bauplan rutscht hinein.'); ton.wachsen();
  S.dann(5.5, k => { S.n.al = .35 * glatt(min(1, k * 4)) + 2.75 * glatt(klemm((k - .15) / .85, 0, 1)); S.n.tief = klemm((k - .35) / .6, 0, 1); }, () => { satz('Die Zelle liest ihn wie ihren eigenen und baut, was darin steht: Viren.'); knopf('Was baut sie?', true); });
}
function viele() {
  zustand('viele'); knopf(''); S.blende(() => { nah({ al: 3.1, offen: 1, tief: 1, hoch: 0 }, 'viele'); sieh('Aus der Oberfläche der Zelle schnüren sich viele neue Viren ab'); satz('Einen Tag später: Überall schnüren sich neue Viren ab, jedes mit einer Kopie des Bauplans.');
    S.dann(8, k => { S.mehr = k * 1.05; const u = glatt(klemm((k - .25) / .55, 0, 1)); S.n.al = 3.1 * (1 - u); S.n.tief = 1 - glatt(klemm((k - .2) / .4, 0, 1)); S.n.hoch = 2.4 * glatt(klemm((k - .8) / .2, 0, 1)); }, () => { satz('Jedes davon kann die nächste Zelle befallen. Jetzt muss die Abwehr ran.'); knopf('Zur Abwehr', true); }); });
}

// ---------- Die passende Zelle ----------
function suche(zwei = false) {
  zustand(zwei ? 'suche2' : 'suche'); knopf(''); versuche = 0; S.blende(() => { knoten(); if (zwei) { [1, 3, 4, 6, 8, 11].forEach(i => S.w3.mg.add(i)); S.w3.farbe = 1; }
    sieh('Dicht gedrängte runde Abwehrzellen mit feinen Zotten in einem Lymphknoten'); satz(zwei ? 'Jahre später, das echte Virus ist da. Golden: Gedächtniszellen von der Impfung. Tipp eine an!' : 'Abwehrzellen im Lymphknoten. Jede erkennt nur eine einzige Form. Welche passt auf das Virus? Tipp!'); knopf(zwei ? 'Eine prüfen' : 'Für mich suchen'); });
}
function pruefe(i) {
  const W = S.w3; if (i < 0 || W.probe || W.aus.has(i) || W.treffer >= 0 || S.dunkel > .2) return; const passt = z === 'suche2' ? W.mg.has(i) : versuche >= 4, zi = S.platzZelle(i), von = zi.clone().set(zi.x * .3, S.quer ? 5 : 7, 5); knopf(''); ton.tupf();
  zi.z += 1.5; W.probe = von.clone(); S.dann(.7, k => { W.probe?.lerpVectors(von, zi, glatt(k)); }, () => {
    versuche++; if (passt) { W.treffer = i; ton.fertig(); satz(z === 'suche2' ? 'Passt sofort! Von dieser Sorte hast du jetzt viele.' : `Die ${['', '', '', '', '', 'fünfte', 'sechste'][versuche] || versuche + '.'} passt! In Wirklichkeit ist es nur eine unter sehr vielen Tausend. Das Suchen kostet Tage.`); S.dann(1.3, () => { }, () => { W.probe = null; knopf('Und jetzt?', true); }); return; }
    S.wackel[i] = 1; ton.nein(); satz(['Passt nicht. Die nächste!', 'Wieder nicht.', 'Auch nicht. Inzwischen vermehrt sich das Virus.', 'Nein. Weiter!'][min(3, versuche - 1)]); S.dann(.5, () => { }, () => { W.probe = null; W.aus.add(i); knopf(z === 'suche2' ? 'Eine prüfen' : 'Für mich suchen'); });
  });
}
function suchSelbst() { const W = S.w3, r = [...Array(S.NZ).keys()].filter(i => !W.aus.has(i) && (z !== 'suche2' || W.mg.has(i))); pruefe(r[floor(Math.random() * r.length)]); }
function klon() {
  const zwei = z === 'suche2'; if (!zwei) zustand('klon'); knopf(''); satz(zwei ? 'Sie teilen sich gleich. Diesmal geht es um Stunden, nicht um Tage.' : 'Sie teilt sich, wieder und wieder. Alle Nachkommen passen auf dieses Virus.'); ton.wachsen(); let n = 1;
  S.dann(zwei ? 4 : 7.5, k => { S.w3.klon = 1 + (S.NK - 1) * k ** 2.1; const m = floor(Math.log2(S.w3.klon)); if (m >= n) { n = m + 1; ton.plopp(false); } }, () => {
    if (zwei) { S.dann(1, k => { S.w3.a = k; }, () => mit()); return; }
    satz('Viele von ihnen werden zu Fabriken: Jede schüttet in der Sekunde Tausende Antikörper aus.'); S.dann(2.2, k => { S.w3.a = k; }, () => knopf('Einen Antikörper ansehen', true)); });
}
function fest() {
  zustand('fest'); knopf(''); S.blende(() => { nah({ hoch: 2.3 }, 'fest'); sieh('Kleine Y-förmige Antikörper setzen sich dicht an die Stacheln des Virus'); satz('Die goldenen Y sind Antikörper, im richtigen Maßstab. Ihre zwei Arme passen genau auf die Stacheln.');
    S.dann(6, k => { S.antiDa = k; }, () => { satz('Rundum besetzt. Findet das Virus jetzt noch Halt?'); let d = 0; S.dann(4.4, k => { S.n.hoch = k < .4 ? 2.3 - 1.62 * glatt(k / .4) : .68 + 2.2 * glatt((k - .4) / .6); if (!d && k > .4) { d = 1; ton.plopp(true); } }, () => { satz('Nein, es prallt ab. Fresszellen räumen es später weg. Aber kam die Abwehr rechtzeitig?'); knopf('Nachsehen', true); }); }); });
}

// ---------- Wettlauf ----------
function zeigeTag(R, t) { const i = klemm(t * 10, 0, R.v.length - 1) | 0, W = S.w3; W.v = R.v[i] ** .45; const e = R.e[i]; W.klon = e > .002 ? klemm(1 + 43 * ((e - .002) ** .6), 0, 44) : 0; if (W.treffer < 0) W.treffer = 4; W.a = klemm(e * 1.6, 0, 1); }
function renne(R, dauer, beim, fertig) { let t = 0; zeigTag = 0; selbst = dt => { const n = beim(t); t += dt * TAGE / dauer * (n || 1); zeigTag = min(TAGE, t); zeigeTag(R, zeigTag); lauf('Nach der Ansteckung', 'Tag' + NB + floor(zeigTag), zeigTag / TAGE); if (t >= TAGE) { selbst = null; zeigTag = null; fertig(); } }; }
const OHNE = wettlauf(KEINE), IMPF = wettlauf(-60);
function ohne() {
  zustand('ohne'); knopf(''); lauf(null); S.blende(() => { knoten(); kurven = [[OHNE, 1]]; sieh('Rote Punkte sind Viren, goldene Zellen die passende Abwehr. Darunter eine Kurve über 24 Tage.'); satz('Von vorn, Tag für Tag: rot das Virus, gold die passende Abwehr.');
    renne(OHNE, 15, t => { if (t > OHNE.krank[0] && t < OHNE.krank[1]) satz('Jetzt bist du krank: Fieber, Husten, rote Flecken. Die Abwehr ist noch nicht so weit.'); else if (t > OHNE.krank[1]) satz('Geschafft. Die Abwehr hat gewonnen, aber spät.'); return 1; }, () => { satz('Der Vorsprung des Virus: gut eine Woche. In dieser Zeit wirst du krank, manche sogar schwer.'); knopf('Und mit Impfung?', true); }); });
}
function impf() {
  zustand('impf'); knopf(''); lauf(null); S.blende(() => { knoten(); S.w3.treffer = 4; sieh('Nach der Impfung vermehren sich passende Abwehrzellen, danach bleiben einige als Gedächtniszellen übrig'); satz('In der Impfung stecken lebende, aber stark abgeschwächte Masernviren. Sie vermehren sich kaum.');
    S.dann(3.4, k => { S.w3.v = .07 * sin(PI * min(1, k * 1.1)) + .01; }, () => { satz('Trotzdem läuft alles ab wie vorhin: suchen, teilen, Antikörper bauen. Nur ohne Masern.'); S.dann(4.5, k => { S.w3.klon = 1 + 30 * k * k; S.w3.a = k; S.w3.v = .03 * (1 - k); }, () => { satz('Danach sterben die meisten wieder. Einige bleiben jahrzehntelang: dein Gedächtnis.'); S.dann(3.4, k => { const W = S.w3; W.klon = 1 + 30 * (1 - glatt(k)) ** 2; W.a = (1 - k) * .9 + .1; if (k > .97) { W.klon = 0; } [1, 3, 4, 6, 8, 11].forEach(i => W.mg.add(i)); W.farbe = k; }, () => { S.w3.treffer = -1; S.w3.a = 0; knopf('Jahre später …', true); }); }); }); });
}
function raten() { karte('<h2>Jahre später atmest du echte Masernviren ein</h2><p>Was glaubst du?</p><div class="wahl"><button data-r="0">Sie kommen gar nicht erst in den Körper.</button><button data-r="1">Sie kommen hinein, werden aber gestoppt, bevor du etwas merkst.</button><button data-r="2">Du wirst genauso krank, nur kürzer.</button></div>'); }
function mit() {
  zustand('mit'); S.w3.mg.clear(); kurven = [[OHNE, .4], [IMPF, 1]]; satz('Derselbe Wettlauf, diesmal mit Gedächtnis.'); S.w3.farbe = 0;
  renne(IMPF, 9, t => { if (t > 4) satz('Das Virus war da. Aber es kam nie über die Linie, ab der du krank wirst.'); return 1; }, () => { satz(`${geraten === 1 ? 'Richtig vermutet! ' : ''}Die Impfung hält das Virus nicht draußen. Sie schenkt dir den Vorsprung.`); ton.fertig(); knopf('Zum Schluss', true); });
}

// ---------- Kurve ----------
function malKurve() {
  const c = $('kurve').firstElementChild, W = c.clientWidth, H = c.clientHeight, p = min(2, devicePixelRatio); if (!W || $('kurve').hidden) return; if (c.width !== round(W * p)) { c.width = round(W * p); } if (c.height !== round(H * p)) c.height = round(H * p); const x = c.getContext('2d'); x.setTransform(p, 0, 0, p, 0, 0); x.clearRect(0, 0, W, H);
  const l = 12, r = W - 12, o = 10, u = H - 22, X = t => l + (r - l) * t / TAGE, Y = v => u - (u - o) * v ** .3, yk = Y(KRANK); x.font = '500 14px "Barlow",sans-serif'; x.fillStyle = 'rgba(255,125,100,.13)'; x.fillRect(l, o - 4, r - l, yk - o + 4); x.strokeStyle = '#ff8d7a'; x.setLineDash([5, 5]); x.lineWidth = 1.3; x.beginPath(); x.moveTo(l, yk); x.lineTo(r, yk); x.stroke(); x.setLineDash([]); x.fillStyle = '#ffb3a4'; x.textAlign = 'left'; x.fillText('krank', l + 5, yk - 6);
  x.strokeStyle = '#7f95cf'; x.beginPath(); x.moveTo(l, u); x.lineTo(r, u); x.stroke(); x.fillStyle = '#c9d5f7'; x.textAlign = 'center'; for (const t of [0, 7, 14, 21]) x.fillText(t ? 'Tag ' + t : 'Tag 0', max(l + 18, X(t)), H - 6);
  kurven.forEach(([R, al], i) => { const bis = i === kurven.length - 1 && zeigTag !== null ? zeigTag : TAGE; for (const [q, f] of [[R.e, '#ffd27a'], [R.v, '#ff6a4a']]) { x.globalAlpha = al; x.strokeStyle = f; x.lineWidth = al < 1 ? 2 : 3; x.setLineDash(al < 1 ? [3, 5] : []); x.beginPath(); for (let k = 0; k <= bis * 10 && k < q.length; k += 2) x.lineTo(X(k / 10), Y(q[k])); x.stroke(); } }); x.globalAlpha = 1; x.setLineDash([]);
  if (z === 'frei' && tag >= 0) { x.strokeStyle = '#7ff0a8'; x.lineWidth = 2; x.beginPath(); x.moveTo(X(tag), o); x.lineTo(X(tag), u); x.stroke(); }
}

// ---------- Frei ----------
function freiAn() { halt(); knoten(); lauf(null); zustand('frei'); knopf(''); stelle(); }
function stelle() { const R = wettlauf(tag), w = abs(tag); kurven = [[OHNE, .4], [R, 1]]; $('twert').textContent = tag ? `${w}${NB}Tag${w > 1 ? 'e' : ''} ${tag < 0 ? 'vorher' : 'danach'}` : 'am selben Tag'; const d = R.krank ? R.krank[1] - R.krank[0] : 0, g = OHNE.krank[1] - OHNE.krank[0]; zeigeTag(R, 9); satz(!R.krank ? (tag > -1 ? 'Gerade noch rechtzeitig. Darum wird bei einem Ausbruch in den ersten drei Tagen geimpft.' : 'Geschützt. Das Virus kommt nie über die Linie.') : d < g * .7 ? 'Spät, aber sie hilft noch: Du wirst krank, in dieser Rechnung aber kürzer.' : 'Zu spät. Die Impfung holt das Virus nicht mehr ein.'); malKurve(); }

// ---------- Tafeln ----------
function tafel() { offen = !$('karte').hidden; C.toggle('tafelauf', offen); sperre = performance.now() + (offen ? 600 : 300); }
function karte(h) { const K = $('karte'); K.classList.remove('ende'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<h2>', '<h2 id="karte-titel">'); K.hidden = false; K.scrollTop = 0; tafel(); K.focus({ preventScroll: true }); }
const SCHLUSS = { frage: 'Was ändert eine Impfung in deinem Körper?', antwort: 'Passende Abwehrzellen sind schon da, bevor das Virus kommt.', punkte: [['ziel', 'Nur wenige Abwehrzellen passen auf ein Virus. Sie zu finden kostet Tage.'], ['teilen', 'Nach der Impfung bleiben viele passende als Gedächtnis zurück.'], ['uhr', 'So verliert das Virus seinen Vorsprung, und du wirst meist gar nicht krank.']], mehr: [['frei', 'Impftag wählen'], ['alltag', 'Was heißt das für mich?'], ['echt', 'Was ist belegt?']] };
const zk = '<div class="reihe"><button class="gold" data-t="zurueck">Zurück</button></div>';
const ALLTAG = `<h2>Was heißt das für mich?</h2><ul><li><b>Masern sind keine harmlose Kinderkrankheit.</b> Etwa jede zehnte Erkrankung bringt Komplikationen wie Lungen- oder Mittelohrentzündung, selten eine Entzündung des Gehirns.</li><li><b>Zweimal impfen.</b> In Deutschland sind zwei Impfungen empfohlen, mit 11 und mit 15 Monaten. Die zweite erreicht die wenigen, bei denen die erste nicht gewirkt hat. Fehlt eine, kann man sie nachholen.</li><li><b>Wie gut schützt es?</b> Zwei Impfungen schützen rund 97 von 100 Menschen vor Masern.</li><li><b>Nebenwirkungen:</b> Häufig sind ein schmerzender Arm oder ein, zwei Tage Fieber. Schwere Folgen sind sehr selten und viel seltener als bei Masern.</li><li><b>Du schützt auch andere.</b> Babys und Menschen mit schwacher Abwehr können nicht geimpft werden. Sie sind darauf angewiesen, dass sich das Virus um sie herum nicht ausbreitet.</li><li><b>Nicht jede Impfung ist gleich.</b> Gegen Grippe muss man jedes Jahr neu impfen, weil sich das Virus ständig verändert. Der Schutz ist dort auch schwächer.</li></ul><p>Fragen dazu beantworten Ärztinnen und Ärzte.</p>${zk}`;
const BELEGT = `<h2>Was ist belegt?</h2>${namen([['1796', 'Edward Jenner', 'impft einen Jungen mit Kuhpocken und schützt ihn so vor den echten Pocken. Heute wäre so ein Versuch verboten.'], ['1846', 'Peter Ludwig Panum', 'untersucht Masern auf den Färöern. Wer sie 65 Jahre zuvor gehabt hatte, bekam sie nicht noch einmal.'], ['1890', 'Emil von Behring, Shibasaburo Kitasato', 'finden Stoffe im Blut, die Gifte von Bakterien unschädlich machen: Antikörper.'], ['1957', 'Frank Macfarlane Burnet', 'beschreibt, dass sich nur die passende Abwehrzelle vermehrt.'], ['1963', 'John Enders', 'und andere entwickeln die Masernimpfung.']])}<ul class="echt"><li><b>Zeiten:</b> Bis zum Ausschlag vergehen bei Masern meist 10 bis 14 Tage, ungefähr dann wird auch die Abwehr stark.</li><li><b>Gedächtnis:</b> Antikörper gegen Masern nehmen im Blut über Jahrzehnte kaum ab.</li><li><b>Nach der Ansteckung:</b> Empfohlen wird die Impfung für Ungeschützte noch in den ersten drei Tagen.</li><li><b>Nutzen:</b> Nach Schätzung der WHO hat die Masernimpfung von 2000 bis 2024 fast 59 Millionen Todesfälle verhindert. 2024 starben noch rund 95${NB}000 Menschen an Masern.</li><li><b>Gerechnet:</b> Die Kurven stammen aus einem einfachen Rechenmodell, das wir an diese Zeiten angepasst haben. Die Achse nach oben ist gestaucht, damit man auch kleine Mengen sieht.</li><li><b>Vereinfacht:</b> Masernviren befallen zuerst Zellen der Abwehr in der Lunge, von dort wandern sie weiter. Bei Masern räumen vor allem T-Zellen die befallenen Zellen ab, Antikörper schützen vor der nächsten Ansteckung. In der Kurve ist beides „Abwehr“. Farben sind erfunden, Virus, Antikörper und Ribosomen haben ungefähr den richtigen Maßstab, das Virus im Lymphknoten ist stark vergrößert.</li></ul><small>Quellen: Griffin, Übersichten zur Immunantwort bei Masern (2020, 2024). Amanna u. a., N. Engl. J. Med. 357 (2007) 1903. Panum, 1847. Robert Koch-Institut und STIKO, Masern. CDC, Measles Vaccine Recommendations. WHO, Faktenblatt Masern (2025).</small>${zk}`;
const ERKLAERUNG = `<h2>So liest du die Kurve</h2><ul><li><b>Rot</b> ist die Menge der Viren, <b>gold</b> die passende Abwehr. Gepunktet siehst du den Verlauf ohne Impfung.</li><li><b>Über der Linie</b> bist du krank.</li><li><b>Der Regler</b> verschiebt den Tag der Impfung, von 30 Tage vor bis 6 Tage nach der Ansteckung.</li><li>Ein Modell rechnet einen mittleren Verlauf. Bei echten Menschen schwankt er.</li></ul>${zk}`;
let amEnde = false;
function abschluss() { amEnde = true; const raus = f => { amEnde = false; $('karte').hidden = true; tafel(); f?.(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, frei: () => raus(freiAn), alltag: () => karte(ALLTAG), echt: () => karte(BELEGT) }); tafel(); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; tafel(); $('los').focus({ preventScroll: true }); }
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return zu(); const b = e.target.closest('[data-r],[data-t]'); if (!b || performance.now() < sperre) return; ton.tupf(); if (b.dataset.r) { geraten = +b.dataset.r; $('karte').hidden = true; tafel(); return suche(true); } zu(); });

// ---------- Bedienung ----------
const druck = (id, f) => { $(id).onclick = () => { if (performance.now() < sperre || offen) return; sperre = performance.now() + 350; ton.start(); f(); }; };
druck('los', () => { if (z === 'start') landen(); else if (z === 'landet') S.n.tief ? viele() : rein(); else if (z === 'viele') suche(); else if (z === 'suche' || z === 'suche2') S.w3.treffer >= 0 ? klon() : suchSelbst(); else if (z === 'klon') fest(); else if (z === 'fest') ohne(); else if (z === 'ohne') impf(); else if (z === 'impf') raten(); else if (z === 'mit') abschluss(); });
druck('zurueck', () => { const v = z; halt(); lauf(null); ({ landet: () => start(true), viele: () => { nah({ hoch: 0, offen: 1 }, 'ein'); zustand('landet'); satz('Aufgeschnitten: Innen steckt nur eine lange Schnur, der Bauplan für neue Viren.'); knopf('Und dann?'); }, suche: viele, klon: () => suche(), fest: () => suche(), ohne: fest, impf: ohne, suche2: impf, mit: () => suche(true) })[v]?.(); });
druck('ende', abschluss); druck('warum', () => karte(ERKLAERUNG)); druck('neu', () => { amEnde = false; geraten = null; start(true); });
$('tag').oninput = e => { tag = +e.target.value; ton.start(); ton.tick(); stelle(); };
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); });
let zeiger = null; const g = $('gl');
g.addEventListener('pointerdown', e => { if (offen || zeiger) return; ton.start(); zeiger = { id: e.pointerId, x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b, weg: 0 }; try { g.setPointerCapture(e.pointerId); } catch { } });
g.addEventListener('pointermove', e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; q.weg = max(q.weg, hypot(e.clientX - q.x, e.clientY - q.y)); if (q.weg > 8) { S.dreh.a = q.a - (e.clientX - q.x) * .006; S.dreh.b = max(-.9, min(.9, q.b + (e.clientY - q.y) * .005)); } });
for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; zeiger = null; if (n !== 'pointerup' || q.weg > 8 || performance.now() < sperre) return; if (z === 'start') { sperre = performance.now() + 350; landen(); } else if (z === 'suche' || z === 'suche2') pruefe(S.treffer(e.clientX, e.clientY)); });

// ---------- Bild ----------
function platz() { const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > W * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 58 : t.bottom + 2; S?.groesse(W, H, quer ? { x: 0, y: 44, w: u.left, h: H - 54 } : { x: 0, y: a, w: W, h: max(150, u.top - a - 6) }); }
function bewege(dt) { selbst?.(dt); S?.schritt(dt); }
function schilder() {
  const o = {}, V = (x, y, z) => S.nun.m.clone().set(x, y, z); if (S.dunkel > .3) return o; const n = S.n;
  if (z === 'start') { o['Masernvirus'] = S.aufs(V(0, 5.1 + n.hoch - 2.3, 0)); o['deine Zelle'] = S.aufs(V(1.9, -.9, 0)); }
  if (z === 'landet' && n.offen > .9) { if (n.al < .2) { o['Stachel'] = S.aufs(V(-2.3, 3.3, 0)); } if (n.tief < .02) o['Bauplan'] = S.aufs(V(0, 2, 0)); if (n.tief > .9) o['Bauplan'] = S.aufs(V(0, -3, 0)); o['Zelle, innen'] = S.aufs(V(2.4, -3.9, 0)); }
  if (z === 'viele' && S.mehr > .9) o['neue Viren'] = S.aufs(V(0, 7.4, 0));
  if (z === 'fest' && S.antiDa > .5) o['Antikörper'] = S.aufs(V(2.6, n.hoch + 4.2, 0));
  if (z === 'suche' || z === 'suche2') { if (S.w3.probe) { const p = S.aufs(S.w3.probe); o['Virus, vergrößert'] = { x: p.x, y: p.y - 40 }; } }
  return o;
}
function zeichne() { S?.male(); malKurve(); if (!S || offen) return; const u = $('unten').getBoundingClientRect(), quer = u.left > 20, o = schilder(); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); beschrifte($('schilder'), o, { l: 6, r: quer ? u.left - 6 : innerWidth - 4, o: quer ? 70 : 62, u: (quer ? innerHeight : u.top) - 4 }); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); }
let zaeh = 0;
function rahmen(t) { requestAnimationFrame(rahmen); const dt = min(.1, max(.001, (t - alt) / 1000)); alt = t; if (!S.spar && !document.hidden) { zaeh = dt > .045 ? zaeh + dt : max(0, zaeh - dt); if (zaeh > 2.5) S.spar = true; } bewege(dt); zeichne(); }      // langsames Gerät: weniger Bildpunkte
addEventListener('resize', platz);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
try { S = new Szene($('gl')); } catch (e) { console.error(e); $('ohne3d').hidden = false; }
if (S) { start(); platz(); S.schau('virus', true); document.fonts?.ready.then(platz); requestAnimationFrame(rahmen); $('los').disabled = false; }
