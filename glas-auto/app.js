// Ablauf: Auto von außen, gläsern machen, Teile antippen oder der Reihe nach ansehen, Benzin gegen Elektro tauschen, fahren und bremsen.
// Zerlegen wie bei der Saturn V, Ebene für Ebene: Auto › Motor › Kolben. Jedes Teil gibt es „In Aktion“ an seinem Platz und einzeln mit Datenblatt. Fünfzehn Baugruppen liegen noch feiner auf der Werkbank. Nichts wird gespeichert.
import { Szene, NUR } from './szene.js';
import { finger, leiste, schalter } from './glas.js';
import { wer, namen } from './buehne.js';
import { GAENGE } from './vorgang.js';
import { GRUPPE } from './gruppen.js';
import { zweck, kurz } from './wozu.js';
import { daten, gewicht, masse } from './daten.js';
import { Werkbank } from './werkbank.js';
import { bau as bremse } from './w-bremse.js';
import { bau as motor } from './w-motor.js';
import { bau as federbein } from './w-federbein.js';
import { bau as rad } from './w-rad.js';
import { bau as getriebe } from './w-getriebe.js';
import { bau as welle } from './w-welle.js';
import { bau as lenkung } from './w-lenkung.js';
import { bau as licht } from './w-licht.js';
import { bau as gurt } from './w-gurt.js';
import { bau as kuehler } from './w-kuehler.js';
import { bau as batterie } from './w-batterie.js';
import { bau as kat } from './w-kat.js';
import { bau as emotor } from './w-emotor.js';
import { bau as tank } from './w-tank.js';
import { bau as tuer } from './w-tuer.js';
const $ = i => document.getElementById(i), { min, max, exp, sin, PI } = Math, klemm = (x, a = 0, b = 1) => max(a, min(b, x));
let unter = null, allein = false, stufe = 0, werk = null, bank, bd = { a: 0, b: 0, z: 1, x: 0, y: 0 };      // unter: diese Baugruppe allein, allein: nur das gewählte Teil, stufe: Laie oder Experte, werk: Baugruppe auf der Werkbank
let S, art = 'benzin', glas = false, zerlegt = false, aktion = false, teil = null, ebene = 0, wahl = null, idle = true, fahrt = 'steht', seit = 0, markiere, stelleGlas, stelleZer, stelleArt;
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;

// Kennung: [Name in der Leiste, Name groß, Satz für Benzin, Satz für Elektro (fehlt: gleich), Blick von der Seite und von oben in Grad, Wer hatte die Idee?]
const TEIL = {
  tank: ['Tank', 'Tank', 'Hier schwappt das Benzin. Eine Pumpe schickt es durch die dünne Leitung nach vorn zum Motor.', , -30, 24],
  motor: ['Motor', 'Motor', 'In vier Zylindern verbrennt Benzin. Das heiße Gas stößt die Kolben hinunter, und die Kurbelwelle macht daraus eine Drehung. <a href="verbrennungsmotor.html">Mehr zum Motor</a>', , 62, 12],
  getriebe: ['Handschaltung', 'Kupplung und Handschaltung', '', , 58, 24],
  wellenvorn: ['Antriebswellen', 'Antriebswellen', 'Sie bringen die Drehung zu den Vorderrädern. Gelenke lassen die Räder dabei federn und lenken.', , 25, 22],
  kat: ['Katalysator', 'Katalysator', 'An seinen Wänden werden giftige Abgase zu Stickstoff, Wasser und CO₂. Das CO₂ bleibt also übrig.', , 55, 26, 'Katalysator fürs Auto: Eugene Houdry, 1950er-Jahre'],
  auspuff: ['Auspuff', 'Auspuff', 'Er leitet das Abgas nach hinten. Die dicken Töpfe schlucken den Knall der Zündungen.', , -30, 20],
  laden: ['Ladeanschluss', 'Ladeanschluss und Ladegerät', , 'Aus der Steckdose kommt Wechselstrom. Das Ladegerät macht daraus Gleichstrom für den Akku.', -28, 24],
  akku: ['Akku', 'Akku', , 'Er liegt flach im Boden und speichert die Energie. Das schwerste Teil sitzt ganz unten, das hält das Auto stabil. <a href="akku.html">Mehr zum Akku</a>', 25, 30],
  elektronik: ['Leistungselektronik', 'Leistungselektronik', , 'Sie macht aus dem Gleichstrom des Akkus Wechselstrom und regelt so, wie schnell der Motor dreht.', -35, 34],
  emotor: ['Elektromotor', 'Elektromotor', , 'Magnetfelder laufen im Kreis und ziehen den Läufer mit. Er zieht aus dem Stand kräftig an, darum fallen Kupplung und Schalthebel weg.', 14, 12, 'Vierrädriges Elektroauto: Andreas Flocken, 1888'],
  wellenhinten: ['Antriebswellen', 'Antriebswellen', , 'Sie bringen die Drehung zu den Hinterrädern. Gelenke lassen die Räder dabei federn.', -25, 22],
  kuehler: ['Kühler', 'Kühler', 'Wasser holt die Wärme aus dem Motor. Hier gibt es sie an den Fahrtwind ab: rot heiß, blau abgekühlt.', 'Auch Akku und Elektromotor werden warm. Der Kühler gibt die Wärme an den Fahrtwind ab.', 55, 14],
  bremsen: ['Bremsen', 'Bremsen', 'Beläge klemmen die Scheibe ein. Aus Bewegung wird Wärme, sie ist verloren.', 'Meist bremst schon der Elektromotor und lädt dabei den Akku. Bei starkem Bremsen helfen die Scheiben.', 30, 12],
  lenkung: ['Lenkung', 'Lenkung', 'Das Lenkrad dreht ein kleines Zahnrad. Das schiebt eine Zahnstange, und die schwenkt die Räder.', , 40, 30],
  federung: ['Federung', 'Federung', 'Der Balken hebt das Rad, die Feder wird kürzer, und das Auto bleibt ruhig. Der Dämpfer in der Feder verhindert, dass es nachwippt.', , 32, 14],
  raeder: ['Räder', 'Räder', 'Nur vier Flächen, jede etwa so groß wie eine Postkarte, halten das ganze Auto auf der Straße.', , 28, 14],
  bordnetz: ['12-Volt-Batterie', '12-Volt-Batterie', 'Sie startet den Motor und versorgt die Scheinwerfer, Computer und Türschlösser.', 'Auch ein Elektroauto hat sie. Sie weckt die Computer und versorgt Scheinwerfer und Türschlösser.', 50, 20],
  knautsch: ['Knautschzone', 'Knautschzone', 'Diese Träger falten sich beim Aufprall zusammen. So bremst das Auto die Menschen weniger hart ab.', , 35, 20, 'Knautschzone: Béla Barényi, Patent von 1951'],
  zelle: ['Sicherheitszelle', 'Sicherheitszelle', 'Dieser Käfig soll sich nicht verformen. Er hält den Raum für die Menschen frei.', , 32, 16, 'Feste Zelle, weiche Enden: Béla Barényi, 1951'],
  gurte: ['Sitze und Gurte', 'Sitze und Gurte', 'Der Gurt hält dich am Sitz fest, damit du mit der Knautschzone gebremst wirst und nicht erst am Lenkrad.', , 48, 24, 'Dreipunktgurt: Nils Bohlin, 1958'],
  tueren: ['Türen', 'Türen', 'Sie lassen dich einsteigen. Innen steckt ein Rohr, das dich bei einem Stoß von der Seite schützt.', , 34, 18],
  haube: ['Motorhaube', 'Motorhaube', 'Sie deckt den Motor ab und lässt sich öffnen, wenn man an ihn heranmuss.', , 48, 20],
  klappe: ['Kofferraum', 'Kofferraumklappe', 'Sie schützt das Gepäck vor Regen und Dieben.', , -48, 20],
  licht: ['Licht', 'Scheinwerfer und Rücklichter', 'Vorn siehst du damit, hinten wirst du gesehen. Beim Bremsen leuchtet das rote Licht heller.', , 40, 14],
  blinken: ['Blinker', 'Blinker', 'Sie zeigen den anderen, wohin du abbiegst.', , 40, 12],
  wischer: ['Scheibenwischer', 'Scheibenwischer', 'Sie schieben den Regen von der Scheibe, damit du etwas siehst.', , 78, 26],
  spiegel: ['Spiegel', 'Außenspiegel', 'Er wirft das Licht von hinten in dein Auge. So siehst du, wer hinter dir fährt.', , -152, 22],
  stoss: ['Stoßstange', 'Stoßstange', 'Sie fängt einen leichten Rempler ab, bevor das Blech verbeult.', , 24, 12],
  spritz: ['Kotflügel', 'Kotflügel und Radhaus', 'Sie fangen Wasser und Steine ab, die das Rad hochschleudert.', , 16, 6],
  wind: ['Karosserie', 'Karosserie', 'Sie lenkt den Fahrtwind glatt um das Auto. So braucht es weniger Energie.', , 22, 12],
  zier: ['Zierrat', 'Zierrat', 'Chromleisten und Abzeichen schmücken das Auto nur. Es fährt auch ohne sie.', , 38, 12],
  cockpit: ['Anzeigen', 'Armaturenbrett', 'Die Zeiger melden, wie schnell du fährst, wie schnell der Motor dreht und wie voll der Tank ist.', , -72, 26],
  handbremse: ['Handbremse', 'Handbremse', 'Sie hält das Auto fest, wenn es am Berg parkt.', , -62, 30],
  seite: ['Stoß von der Seite', 'Stoß von der Seite', '', , 62, 16],
  last: ['Last auf dem Dach', 'Last auf dem Dach', '', , 32, 12],
  heck: ['Stoß von hinten', 'Stoß von hinten', '', , -42, 16],
  airbags: ['Airbags', 'Airbags', 'Beim Aufprall füllt Gas die Kissen, schneller als du blinzeln kannst. Danach sinken sie zusammen.', , 48, 26, 'Aufblasbares Kissen: Walter Linderer, Patent von 1951'],
};
// Beim Aufprall in Zeitlupe
const PRALL = {
  knautsch: 'Mit 50 km/h gegen die Wand, 40‑mal verlangsamt. Der Bug wird einen halben Meter kürzer. So lang ist dein Bremsweg.',
  zelle: 'Mit 50 km/h gegen die Wand, 40‑mal verlangsamt. Vorn faltet sich alles, der Käfig dahinter behält seine Form.',
  gurte: 'Mit 50 km/h gegen die Wand, 40‑mal verlangsamt. Der Gurt hält den Oberkörper fest, so bremst er mit dem Auto.',
  airbags: 'Mit 50 km/h gegen die Wand, 40‑mal verlangsamt. Das Kissen ist in etwa 30 Tausendstelsekunden prall und fängt den Kopf auf.',
};
// Vorgänge an der Außenhaut: Das Auto bleibt dabei aus Blech. teile: was hervorgehoben wird, platz: wie viel Umgebung zu sehen ist (Meter), tempo: fährt dabei
const AUSSEN = { tueren: { teile: q => q.tuer.flatMap(t => t.nr), ganz: true }, haube: { teile: q => q.haube.nr, ganz: true }, klappe: { teile: q => q.klappe.nr, ganz: true }, licht: { ganz: true }, blinken: { ganz: true }, wischer: { teile: q => q.wischer.flatMap(t => t.nr), platz: .62 }, spiegel: { ganz: true, mensch: true, fluss: 'blick' }, stoss: { ganz: true }, spritz: { ganz: true, tempo: 1.5, fluss: 'spritz' }, wind: { ganz: true, tempo: 1.9, fluss: 'wind' }, zier: { ganz: true, platz: .7 } }, INNEN = { cockpit: 'innen', handbremse: 'innen', seite: 'zelle', last: 'zelle', heck: 'knautsch' };      // INNEN: Vorgang → Baugruppe, die dabei fest bleibt
const GEMEINSAM = ['kuehler', 'bordnetz', 'bremsen', 'lenkung', 'federung', 'raeder', 'knautsch', 'zelle', 'gurte', 'airbags', 'tueren', 'haube', 'klappe', 'wind', 'spritz', 'stoss', 'licht', 'blinken', 'wischer', 'spiegel', 'cockpit', 'handbremse'], liste = () => [...NUR[art], ...GEMEINSAM], PUNKT = { benzin: '#ffa24a', elektro: '#5fd0ff' };
// Wechselt man den Antrieb, bleibt man beim passenden Gegenstück
const GEGEN = { tank: 'akku', motor: 'emotor', getriebe: 'elektronik', wellenvorn: 'wellenhinten', kat: 'elektronik', auspuff: 'laden', akku: 'tank', emotor: 'motor', elektronik: 'getriebe', wellenhinten: 'wellenvorn', laden: 'tank' };

// Diese Baugruppen gibt es noch feiner, bis zur Schraube
const BANK = { bremse, motor, federbein, rad, getriebe, welle, lenkung, licht, gurt, kuehler, batterie, kat, emotor, tank, tuer }, BANK_G = { motor: 'motor', getriebe: 'getriebe', bremsen: 'bremse', federung: 'federbein', raeder: 'rad', wellenvorn: 'welle', lenkung: 'lenkung', kuehler: 'kuehler', bordnetz: 'batterie', kat: 'kat', emotor: 'emotor', tank: 'tank' };
const bankZu = t => /^Tür (links|rechts)/.test(t.name) ? 'tuer' : t.teile ? BANK_G[t.g] : /^(Gurtroller|Gurtschloss|Schultergurt|Beckengurt)/.test(t.name) ? 'gurt' : /^(Scheinwerferglas|Lampentopf (links|rechts)|Lampentopf$|Lampenring|Nabe der Lampe)/.test(t.name) ? 'licht' : null;
let phase = -1, satzJetzt = ''; const satz = t => { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<div>${t}</div>`; };
const einmalig = () => wahl === 'getriebe' || !!PRALL[wahl], dt1 = () => ebene ? S.TEILE[teil] : S.GRUPPEN[teil], sagWozu = () => { const t = dt1(); return ebene || !t.g ? zweck(t)?.[0] || '' : GRUPPE[t.g][1]; };
// ---------- Datenblatt ----------
const da = l => l.map(i => S.TEILE[i]).filter(q => S.da(q)), glieder = t => t.teile ? da(t.teile) : [t], oft = t => t.teile ? S.GRUPPEN.filter(g => kurz(g.name) === kurz(t.name) && g.teile.some(i => S.art === 'benzin' ? !S.TEILE[i].elektro : !S.TEILE[i].benziner)).length : S.TEILE.filter(q => q.kasten[0][0] < 9 && !(art === 'benzin' ? q.elektro : q.benziner) && kurz(q.name) === kurz(t.name)).length;
const wiegt = t => { let m = 0; for (const q of glieder(t)) { const d = daten(q.name); if (!d) return 0; m += d.kg; } return m; }, kasten = l => [[0, 1, 2].map(i => min(...l.map(q => q.kasten[0][i]))), [0, 1, 2].map(i => max(...l.map(q => q.kasten[1][i])))], DL = z => `<dl id="blatt">${z.filter(q => q[1]).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`, mal = n => n > 1 ? `${n}-mal im Auto` : 'einmal im Auto';
function werte(t) { const g = glieder(t), m = wiegt(t), n = oft(t), l = [masse(kasten(g))]; if (m) l.push('etwa ' + gewicht(m)); if (n > 1) l.push(n + ' Stück'); return `<div class="werte">${l.map(q => `<span>${q}</span>`).join('')}</div>`; }
function blatt(t) { const g = glieder(t), d = g.length === 1 && daten(g[0].name), m = wiegt(t); return DL([['Anzahl', mal(oft(t))], ['Besteht aus', g.length > 1 && g.length + ' Teilen'], ['Maße', masse(kasten(g))], ['Gewicht', m && `<i>geschätzt:</i> ${gewicht(m)}`], ['Werkstoff', d && d.stoff], ['Genauer', d && d.genau]]); }
// Auf der Werkbank gilt die Auswahl dort. Maße in Millimetern
const TITEL = { batterie: 'Batterie', tank: 'Tank', rad: 'Rad', gurt: 'Gurt', licht: 'Scheinwerfer' }, bankTeile = () => bank.B.teile.filter(p => bank.eS || !p.an), bankText = p => { const q = bank.B.text[p.name]; return bank.allein || !bank.eS ? q[0] || q[1] : q[1] || q[0]; };
function bankBlatt(p) { const q = bank.B.text[p.name], n = bank.B.stueck?.[p.name] || bank.B.teile.filter(o => o.name === p.name).length, k = p.kasten; return DL([['Anzahl', n > 1 ? `${n} Stück` : 'einmal'], ['Maße', masse([k.min.toArray().map(v => v / 1000), k.max.toArray().map(v => v / 1000)])], ['Genauer', q[0] && q[1]]]); }

function pfad() {      // Auto › Motor › Kolben
  const l = [['Auto', () => { werkZu(); oben(); }]], t = teil !== null && !werk ? dt1() : null, g = unter !== null ? S.GRUPPEN[unter] : allein && ebene && S.GRUPPEN[t.gruppe].teile.length > 1 && S.GRUPPEN[t.gruppe].name ? S.GRUPPEN[t.gruppe] : null; if (g) l.push([g.name, () => { werkZu(); if (unter === null) hinein(g.nr); else { allein = false; fasse(null); } }]); if (werk && !(g && bankZu(g) === werk)) l.push([TITEL[werk] || bank.B.titel, () => {}]); if (werk && bank.allein) { const q = l.at(-1); q[1] = () => { bank.allein = false; bank.waehle(null); zeige(); }; l.push([bank.wahl.name]); } else if (allein && t && !(g && g.name === t.name)) l.push([t.name]);
  const weg = zerlegt && !aktion && !(werk && bank.gS) && l.length > 1; $('pfad').hidden = !weg; if (weg) { $('pfad').replaceChildren(...l.flatMap(([n, f], i) => { const e = i === l.length - 1 ? Object.assign(document.createElement('b'), { textContent: n }) : Object.assign(document.createElement('button'), { textContent: n, onclick: f }); return i ? [Object.assign(document.createElement('i'), { textContent: '›' }), e] : [e]; })); $('pfad').scrollLeft = 1e4; }
}
function zeige() {                                                              // stellt die ganze Bedienung nach dem Zustand
  const offen = zerlegt && !aktion, gr = teil !== null ? dt1() : null, c = document.body.classList, p = werk && bank.wahl, lauf = werk && bank.gS > 0, kann = offen && (werk || !!gr), t = TEIL[wahl]; c.toggle('idle', idle); c.toggle('offen', zerlegt); c.toggle('kann', !!kann); c.toggle('gewaehlt', offen && !!(p || gr)); $('zurueck').textContent = idle ? 'Zerlegen' : 'Zurück'; $('leiste').hidden = idle || zerlegt; $('rz').hidden = !offen || (werk ? !!p || lauf : !!gr); $('ebene').hidden = idle || !offen || (werk ? bank.allein || lauf : unter !== null || allein);
  for (const e of $('ebene').children) e.setAttribute('aria-pressed', +e.dataset.e === stufe); $('zeile2').hidden = idle || zerlegt; $('zeile1').hidden = idle || zerlegt && (aktion || !!werk || unter !== null || teil !== null); $('fahren').hidden = zerlegt; if (werk) { if (!bank.fahrt) $('zr').value = bank.soll * 100; } else if (!S.fahrt) $('zr').value = (unter !== null ? (S.soll - .68) / .32 : S.soll) * 100; pfad();
  if (werk) { const B = bank.B; satz(p ? (bank.allein ? '' : `<b class="teil">${p.name}</b>`) + bankText(p) + (bank.allein ? bankBlatt(p) : '') : lauf ? `<b class="teil">${B.titel}</b>${B.sagt?.(bank.stand) || ''}` : `${B.frage} ${bank.eS ? bank.anzahl : bank.haupt} Teile liegen hier.`); }
  else satz(idle ? 'Außen glänzt Chrom auf schwarzem Lack. Doch was steckt unter dem Blech?' : gr ? (allein && !aktion ? '' : `<b class="teil">${gr.name}</b>`) + (aktion || allein ? '' : werte(gr)) + sagWozu() + (allein && !aktion ? blatt(gr) : '') : offen ? text() : t ? `<b class="teil">${t[1]}</b>${S.crash != null ? PRALL[wahl] : wahl === 'getriebe' ? gangText() : art === 'elektro' && t[3] || t[2]}` : text());
  if (!zerlegt && t?.[6]) wer(t[6]); else wer(); const A = $('aktion'); A.hidden = !kann; A.classList.toggle('laeuft', !!lauf); A.textContent = lauf ? bank.B.knopf[bank.stand] : 'In Aktion'; $('naechst').hidden = !kann || (werk ? !p || bank.allein || lauf : allein); $('eins').hidden = !!lauf;
  $('eins').textContent = idle ? 'Gläsern machen' : aktion ? (einmalig() ? 'Noch einmal' : 'Nächstes Teil') : werk ? !p ? 'Teil für Teil' : bank.allein ? 'Nächstes Teil' : 'Genau untersuchen' : offen ? gr ? allein ? 'Nächstes Teil' : weiterGeht(gr) ? 'Weiter zerlegen' : 'Genau untersuchen' : S.soll > .7 ? 'Teil für Teil' : 'Zerlegen' : wahl === 'airbags' ? 'Vergleichen' : wahl ? 'Nächstes Teil' : 'Teile ansehen'; $('fahren').textContent = fahrt === 'faehrt' ? 'Bremsen' : wahl === 'getriebe' ? 'Schalten' : PRALL[wahl] ? S.crash == null ? 'Aufprall' : 'Nochmal' : 'Losfahren';
  markiere(zerlegt ? null : wahl); stelleGlas(glas); stelleZer(zerlegt); stelleArt(art === 'elektro'); platz();
}
const zahl = x => String(x).replace('.', ',');
function gangText() {
  const v = S.vor, n = v.gang; if (v.sch < .24) return 'Kupplung treten: Zwischen Motor und Getriebe entsteht ein Spalt. Der Motor dreht frei weiter.'; if (v.sch < .78) return `Hebel bewegen: Die kupferne Muffe rutscht aus dem ${v.von}. Gang und hält das Zahnrad vom ${n}. Gang fest.`; if (v.sch < 1) return `Kupplung loslassen: Die Scheibe wird wieder angepresst. Der Motor treibt die Räder im ${n}. Gang.`;
  return `${n}. Gang: ${n === 4 ? 'Beide Wellen drehen gleich schnell.' : `Der Motor dreht ${zahl(GAENGE[n - 1])}-mal, die Welle zu den Rädern einmal.`} ${['Viel Kraft zum Anfahren, aber wenig Tempo.', 'Noch viel Kraft, schon mehr Tempo.', 'Gut für die Stadt.', 'Gut für die Landstraße.', 'Wenig Kraft, viel Tempo, der Motor läuft ruhig.'][n - 1]}`;
}
// ---------- Tafeln ----------
const zu = () => { $('karte').hidden = true; document.body.classList.remove('tafelauf'); };
function tafel(h, zurueck = zu) { const k = $('karte'); k.innerHTML = h + `<div class="reihe"><button class="gold">Zurück</button></div>`; k.hidden = false; k.scrollTop = 0; document.body.classList.add('tafelauf'); k.querySelector('.gold').onclick = zurueck; k.focus({ preventScroll: true }); return k; }
const balken = (n, a, b, f) => `<div class="bal"><span>${n}</span><i><b style="width:${b}%;background:${f}66"></b><b style="width:${a}%;background:${f}"></b></i><em>${a} bis ${b}</em></div>`;
function vergleich() {
  const k = tafel(`<h2>Benzin oder Strom?</h2><p>Von 100 Teilen Energie aus Tank oder Akku kommen so viele an den Rädern an:</p>${balken('Benzin', 14, 30, '#ffa24a')}${balken('Elektro', 87, 91, '#5fd0ff')}<p>Beim Benziner geht das meiste als Wärme verloren. Beim Elektroauto ist mitgezählt, was beim Bremsen in den Akku zurückfließt. Verluste im Kraftwerk oder in der Raffinerie sind nicht dabei.</p><p>Dafür steckt im Benzin viel mehr Energie je Kilogramm. Darum ist der Akku so groß und schwer.</p><div class="reihe"><button data-t="e">Wer hat es erfunden?</button><button data-t="w">Was ist echt?</button></div>`);
  k.querySelector('[data-t=e]').onclick = () => tafel(`<h2>Wer hat es erfunden?</h2>${namen(ERFINDER)}<p><small>An vielen Teilen haben mehrere Menschen gearbeitet. Hier steht, wer einen wichtigen Schritt gemacht oder ein Patent angemeldet hat.</small></p>`, vergleich); k.querySelector('[data-t=w]').onclick = () => tafel(ECHT, vergleich);
}
const ERFINDER = [['1876', 'Nicolaus Otto', 'baute den ersten brauchbaren Viertaktmotor.'], ['1886', 'Carl Benz', 'meldete ein dreirädriges Auto mit Benzinmotor zum Patent an.'], ['1888', 'Andreas Flocken', 'baute in Coburg ein vierrädriges Elektroauto.'], ['1902', 'Frederick Lanchester', 'ließ eine Scheibenbremse für Autos patentieren.'], ['1951', 'Béla Barényi', 'beschrieb im Patent eine feste Zelle mit weichen Enden.'], ['1951', 'Walter Linderer', 'erhielt ein Patent auf ein aufblasbares Kissen.'], ['1958', 'Nils Bohlin', 'meldete den Dreipunktgurt an, wie wir ihn heute tragen.'], ['1973', 'Carl Keith und John Mooney', 'entwickelten den Katalysator, der drei giftige Gase zugleich umwandelt.']];
const ECHT = `<h2>Was ist echt?</h2><p>Dieses Auto gibt es nicht zu kaufen. Die Form ist selbst entworfen, im Stil der 1950er-Jahre. Darunter steckt heutige Technik, denn Autos von damals hatten weder Airbags noch Knautschzone und meist auch keine Gurte. Anders als manche Autos von damals hat es keine spitze Figur auf der Haube, dafür Blinker rundum, Rückstrahler, Kopfstützen und zwei Außenspiegel.</p><p>Der Motor ist derselbe wie auf der Seite „Feuer im Motor“, in echter Größe und vorn aufgeschnitten. Die Zellen im Akku sind so gebaut wie auf der Seite „Tief im Akku“.</p><p>Die Leuchtpunkte zeigen nur den Weg. Echter Strom und echtes Benzin leuchten nicht. Wenn du ein Teil ansiehst, dreht es sich viel langsamer als in Wirklichkeit.</p><p>Der Aufprall ist gerechnet, nicht gemessen: 50 km/h, ein halber Meter Knautschweg, 40‑fache Zeitlupe. Jedes echte Auto verhält sich etwas anders.</p><p>Die Maße stammen aus unserem Modell. Gewichte und Werkstoffe sind typische Werte für ein Auto dieser Größe, von uns geschätzt. Auf der Werkbank liegen Motor, Getriebe, Bremse und andere Baugruppen noch genauer: Auch das sind eigene, vereinfachte Entwürfe.</p>`;
const text = () => fahrt === 'faehrt' ? (art === 'benzin' ? 'Benzin fließt zum Motor, die Drehung zu den Vorderrädern. Hinten strömt Abgas hinaus.' : 'Strom fließt vom Akku zum Elektromotor, die Drehung zu den Hinterrädern. Abgas gibt es keins.')
  : fahrt === 'bremst' ? (art === 'benzin' ? 'Die Bremsscheiben werden heiß. Die Energie der Fahrt ist verloren.' : 'Der Motor wird zum Generator: Die Räder drehen ihn, und Strom fließt zurück in den Akku!')
  : zerlegt ? `${ebene ? `${S.TEILE.filter(t => S.da(t)).length} Einzelteile` : `${S.GRUPPEN.filter(g => g.name && g.teile.some(i => S.da(S.TEILE[i]))).length} Hauptteile`}. Tippe eins an! Dann siehst du, wozu es da ist.` : glas ? 'Tippe ein Teil an oder fahr los und verfolge den Weg der Energie!' : 'Von außen sieht man nicht, ob Benzin oder Strom das Auto antreibt.';
function bauLeiste() { $('leiste').textContent = ''; markiere = leiste($('leiste'), liste().map(i => [i, TEIL[i][0], NUR[art].includes(i) ? PUNKT[art] : '#8fa0c8']).concat([['mehr', 'Vergleich', '#ffc52e']]), i => i === 'mehr' ? vergleich() : waehle(i === wahl ? null : i)); $('leiste').scrollLeft = 0; }
// Ausschnitt für die Kamera in Metern am Auto, s: 1 rechts oder -1 links, v: 1 vorn oder -1 hinten, x: Mitte des Teils
const BILD = { wischer: () => [.35, .80, -.72, 1.25, 1.42, .72], tueren: (s, v) => [-.75, .05, s * .45, 1.25, 1.4, s * 1.5], haube: () => [.75, .25, -.75, 2.5, 1.65, .75], klappe: () => [-2.6, .3, -.7, -1.35, 1.6, .7], licht: (s, v) => v > 0 ? [1.5, .2, -.85, 3.3, 1.05, .85] : [-2.9, .2, -.85, -1.5, 1.2, .85], blinken: (s, v) => v > 0 ? [.9, .2, s * .2, 2.7, 1.15, s * .95] : [-2.8, .2, -.85, -1.5, 1.2, .85], stoss: (s, v) => v > 0 ? [1.5, .05, -.8, 3.3, 1.0, .8] : [-3.3, .05, -.8, -1.5, 1.1, .8], spritz: (s, v) => v > 0 ? [.95, .02, s * .5, 2.3, 1.05, s * 1.1] : [-2.3, .02, s * .5, -.85, 1.05, s * 1.1], spiegel: (s, v) => v > 0 ? [-.75, .72, s * .05, 1.0, 1.42, s * 1.1] : [-2.4, .7, -.6, .9, 1.45, .6] };
// Was der Vorgang braucht: Hülle fest oder gläsern, was hervortritt, wohin die Kamera schaut
function stelle(nrs = null) {
  if (nrs && nrs.length === 1 && S.TEILE[nrs[0]].g === 'airbags') { const t = S.TEILE[nrs[0]], f = q => Math.hypot(...q.mitte.map((v, i) => v - t.mitte[i])); nrs = [nrs[0], S.TEILE.filter(q => q.g === 'airbags' && q.fuge).sort((a, b) => f(a) - f(b))[0].nr]; }      // Päckchen und Kissen gehören zusammen
  const A = AUSSEN[wahl], Q = S.huelle, eigen = A?.teile ? A.teile(Q) : []; S.gl.waehle(wahl ? A ? null : INNEN[wahl] ? nrs && S.TEILE[nrs[0]].g || INNEN[wahl] : wahl : null); S.gl.glas(A ? false : glas); S.klar = aktion && !A; S.hell = aktion; S.huelle.seite = nrs && nrs.length && S.TEILE[nrs[0]].mitte[2] < -.12 ? -1 : 1; S.huelle.quer = nrs && nrs.length === 1 ? klemm(S.TEILE[nrs[0]].mitte[2], -.5, .5) : 0; S.hebe(nrs || [], nrs || []); if (!nrs && INNEN[wahl]) S.hebe([]);
  S.einzeln = !!nrs && !A && ebene === 1; S.schau = !wahl && !nrs ? null : A ? A.ganz ? null : nrs && nrs.length ? nrs : eigen : nrs && (ebene || ['raeder', 'bremsen', 'federung'].includes(wahl)) ? nrs : INNEN[wahl] ? Q.zeiger.flatMap(z => z.nr).concat(wahl === 'handbremse' ? Q.hand.nr : []) : null; if (wahl === 'handbremse') S.schau = Q.hand.nr; { const m = nrs && nrs.length ? S.TEILE[nrs[0]].mitte : [1, 0, 1], b = A && BILD[wahl]; S.bild = b ? b(m[2] < -.12 ? -1 : 1, m[0] < -.6 ? -1 : 1) : ['seite', 'last', 'heck'].includes(wahl) ? { seite: [-1.1, .05, -.8, 1.2, 1.45, .8], last: [-1.7, .1, -.8, 1.3, 1.75, .8], heck: [-3.2, .05, -.75, -.9, 1.1, .75] }[wahl] : null; if (wahl === 'zier' && nrs) S.schau = nrs; } S.eng = nrs && !A ? wahl === 'raeder' ? 1.5 : 2.1 : 1.25; S.platz = A?.platz || (ebene && nrs && !A ? 0 : INNEN[wahl] ? .42 : .24);
}
function waehle(i) { idle = false; if (i) { glas = true; if (i !== wahl) { S.dreh.a = S.dreh.b = 0; S.gerade(); } } else S.gerade(); wahl = i; seit = 0; S.crash = null; stelle(); if (i === 'bremsen' && fahrt === 'steht') { S.tempo = 1.7; fahrt = 'bremst'; } if (AUSSEN[i]?.tempo) fahrt = 'steht'; zeige(); }
function setzeGlas(an) { glas = an; if (!an && !zerlegt) { if (wahl) S.gerade(); wahl = S.crash = null; } stelle(); zeige(); }
// ---------- Zerlegen ----------
const nrsVon = n => n === null ? null : ebene ? [n] : S.GRUPPEN[n].teile.filter(i => S.da(S.TEILE[i]));
function baue(ab) { werkZu(); frei1(); idle = false; zerlegt = ab; aktion = false; teil = null; wahl = S.crash = null; fahrt = 'steht'; if (ab) glas = false; S.soll = ab ? 1 : 0; S.fahrt = true; S.gerade(); S.dreh.a = S.dreh.b = 0; if (!ab) glas = true; stelle(); zeige(); }
function fasse(n) { teil = n; if (n === null) allein = false; const nrs = nrsVon(n); S.zeigeNur(allein ? nrs : unter !== null ? S.GRUPPEN[unter].teile : null); S.hebe(allein ? [] : nrs || []); S.schau = nrs; S.eng = allein ? 1.1 : 1.5; S.platz = allein ? .02 : .24; S.gerade(); zeige(); }
const frei1 = () => { if (unter !== null) { ebene = S.ebene = stufe; } unter = null; allein = false; S.zeigeNur(null); };      // wieder das ganze Auto zeigen
function oben() { werkZu(); const t = teil; frei1(); S.soll = 1; S.fahrt = false; teil = null; S.dreh.a = S.dreh.b = 0; fasse(null); return t; }
// Geht es bei diesem Teil noch eine Ebene tiefer?
const weiterGeht = t => !!bankZu(t) || t.teile && da(t.teile).length > 1;
function weiter() { const t = dt1(), b = bankZu(t); if (t.teile && (b || weiterGeht(t))) return hinein(t.nr); if (b) return aufBank(b, t.name); allein = true; S.dreh.a = S.dreh.b = 0; fasse(teil); }
function hinein(g) { allein = false; unter = g; teil = null; ebene = S.ebene = 1; S.soll = 1; S.fahrt = false; S.dreh.a = S.dreh.b = 0; fasse(null); const b = bankZu(S.GRUPPEN[g]); if (b) aufBank(b); }
function aufBank(n, name) { werk = n; bank ||= Object.assign(new Werkbank(S.r, S.k, S.s), { ton: '#c98a00' }); const B = bank.lade(n, BANK[n], stufe); bd = { a: B.blick[0], b: B.blick[1], z: 1, x: 0, y: 0 }; bank.soll = 1; bank.fahrt = true; const k = name && kurz(name).replace('Lampentopf', 'Scheinwerfergehäuse'), p = k && B.teile.find(q => q.name === k || q.name.startsWith(k)); if (p) bank.waehle(p); zeige(); }
function werkZu() { if (!werk) return; bank.schalte(0); bank.waehle(null); werk = null; S.k.near = .1; S.k.far = 200; S.schatten = 2; }
function vorfuehren() { bank.schalte(); bank.allein = false; if (bank.gS) { if (bank.soll) { bank.soll = 0; bank.fahrt = true; } if (bank.wahl && bank.B.fort?.includes(bank.wahl.name)) bank.wahl = null; } bank.faerbe(); zeige(); }
function setzeEbene(x) { if (x === stufe) return; stufe = x; if (werk) { bank.ebene(x); return zeige(); } const t = teil; ebene = S.ebene = x; if (t !== null) teil = x ? S.GRUPPEN[t].teile.find(i => S.da(S.TEILE[i])) : S.TEILE[t].gruppe; S.zielK = null; fasse(teil); }
function los(n) {      // Teil an seinem Platz arbeiten lassen
  S.zeigeNur(null); teil = n; const t = dt1(), z = /^fensterH/.test(t.key || '') || !ebene && /^Seitenfenster hinten/.test(t.name) ? [0, 'wind'] : zweck(t), G0 = t.g, neu = z?.[1] && !(G0 && G0 !== 'innen' && !AUSSEN[z[1]] && !INNEN[z[1]] && TEIL[G0]) ? z[1] : G0 && TEIL[G0] ? G0 : z?.[1] || (G0 === 'innen' ? 'cockpit' : 'zier'); aktion = true; wahl = neu === 'knautsch' && t.mitte?.[0] < -1 ? 'heck' : neu; seit = 0; S.soll = 0; S.fahrt = false; S.crash = null; glas = true; fahrt = 'steht'; S.gerade(); S.dreh.a = S.dreh.b = 0; stelle(nrsVon(n)); start(); zeige();
}
function start() { seit = -.7; if (wahl === 'getriebe') S.vor.schalte(8); if (PRALL[wahl]) S.crash = -.6; if (wahl === 'bremsen') { S.tempo = 1.9; fahrt = 'bremst'; } }
function zumZerlegten() { aktion = false; glas = false; wahl = S.crash = null; fahrt = 'steht'; S.soll = 1; S.fahrt = false; const n = teil; stelle(); S.dreh.a = S.dreh.b = 0; fasse(n); }
// Der Reihe nach, gleiche Teile nur einmal
function folge() { const A = ebene ? S.TEILE : S.GRUPPEN, in1 = unter !== null ? new Set(S.GRUPPEN[unter].teile) : null, ok = ebene ? t => (!in1 || in1.has(t.nr)) && t.orte.length > 0 && !!t.name && !t.fuge && !(art === 'benzin' ? t.elektro : t.benziner) : g => !!g.name && g.teile.some(k => { const t = S.TEILE[k]; return t.orte.length > 0 && !!t.name && !t.fuge && !(art === 'benzin' ? t.elektro : t.benziner); }), l = A.filter(ok); return l.filter((t, i) => l.findIndex(q => kurz(q.name) === kurz(t.name)) === i).map(t => t.nr); }
function naechstes() { const A = ebene ? S.TEILE : S.GRUPPEN, l = folge(), i = teil === null ? -1 : l.findIndex(n => kurz(A[n].name) === kurz(dt1().name)), n = l[(i + 1) % l.length]; if (aktion) los(n); else { S.dreh.a = S.dreh.b = 0; fasse(n); } }
function bankNaechstes() { const l = bankTeile(), u = l.filter((p, i) => l.findIndex(q => q.name === p.name) === i), i = bank.wahl ? u.findIndex(p => p.name === bank.wahl.name) : -1, al = bank.allein; bank.waehle(u[(i + 1) % u.length]); bank.allein = al; bank.faerbe(); Object.assign(bd, { z: 1, x: 0, y: 0 }); zeige(); }
function setzeArt(a) { if (a === art) return; if (S.nur) frei1(); art = a; S.stelleArt(a); S.zielK = null; if (wahl && !liste().includes(wahl)) { wahl = GEGEN[wahl]; S.gerade(); } bauLeiste(); seit = 0; S.crash = null; teil = null; stelle(); zeige(); }

function platz() {                                                              // freie Fläche für das Bild
  const b = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > b * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = idle && !quer ? ti.bottom + 2 : flach ? 8 : quer ? 20 : 58; frei = { x: l, y: o, w: max(160, (quer ? u.left : b) - l), h: max(110, (quer ? h - 10 : u.top - 6) - o) };
}
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); });
addEventListener('resize', () => { platz(); Object.assign(F, frei); if (S) S.schatten = 2; });

// ---------- Bild für Bild ----------
function bewege(dt) {
  seit += dt; const rollt = wahl === 'wellenvorn' || wahl === 'wellenhinten', A = AUSSEN[wahl], ziel = fahrt === 'faehrt' ? 2.6 : A?.tempo && seit > 0 ? A.tempo : rollt || wahl === 'raeder' ? .35 : 0, hinten = teil !== null && aktion && (ebene ? S.TEILE[teil] : S.TEILE[S.GRUPPEN[teil].teile[0]]).mitte[0] < 0; S.tempo += (ziel - S.tempo) * (1 - exp(-dt * (fahrt === 'bremst' ? .55 : fahrt === 'faehrt' ? .45 : 2))); if (fahrt === 'bremst' && S.tempo < .12) { S.tempo = 0; fahrt = 'steht'; zeige(); }
  const an = fahrt === 'faehrt' ? 1 : 0, rueck = fahrt === 'bremst' ? klemm(S.tempo / 1.2) : 0, B = art === 'benzin', v = S.vor, ist = (...n) => n.includes(wahl) ? 1 : 0, z = glas ? 1 : 0, f = x => x * z, extra = A?.fluss && seit > 0 ? { [wahl !== 'spiegel' ? A.fluss : hinten ? 'durch' : aktion && S.huelle.seite > 0 ? 'blickR' : 'blick']: 1 } : S.huelle.druck ? { [wahl === 'last' ? 'dach' : S.huelle.seite > 0 ? 'querR' : 'querL']: 1 } : {};
  if (B && fahrt === 'faehrt' && v.sch >= 1 && (v.gang === 1 && S.tempo > .9 || v.gang === 2 && S.tempo > 1.9)) v.schalte(1.6); if (fahrt === 'steht' && !wahl && v.gang > 1 && v.sch >= 1) v.gang = v.von = 1;      // Beim Fahren schaltet der Fahrer
  S.schritt(dt, { seit, wahl, fahrt, schutz: PRALL[wahl], mensch: !!A?.mensch || wahl === 'seite', huelle: seit > 0 && (A || INNEN[wahl]) ? wahl : null, hinten, kette: glas && fahrt !== 'steht' && !wahl ? [...NUR[art], 'raeder', ...(B && rueck ? ['bremsen'] : [])] : null, lenken: wahl === 'lenkung' ? sin(max(0, seit - .5) * 1.7) : 0,
    fluss: B ? { benzin: f(max(an, ist('tank', 'motor'))), giftig: f(max(an, ist('kat', 'motor'))), abgas: f(max(an, ist('kat', 'auspuff'))), kraftB: f(max(an, ist('wellenvorn'))), heiss: ist('kuehler'), kalt: ist('kuehler'), luft: ist('kuehler'), licht: ist('bordnetz'), ...extra }
      : { strom: f(an - rueck || ist('elektronik')), wechsel: f(max(an, rueck, ist('elektronik', 'emotor'))), kraftE: f(an - rueck || ist('wellenhinten')), dose: ist('laden'), laden: ist('laden'), heiss: ist('kuehler'), kalt: ist('kuehler'), luft: ist('kuehler'), licht: ist('bordnetz'), ...extra } });
  if (wahl === 'getriebe') { const p = v.sch < .24 ? 0 : v.sch < .78 ? 1 : v.sch < 1 ? 2 : 3 + v.gang; if (p !== phase) { phase = p; zeige(); } }
  S.glut = B && fahrt === 'bremst' ? klemm(S.tempo / 2) : 0; for (const n of S.gl.teile.get('bremsen').netze) { n.material.emissive.set('#ff3a08'); n.material.emissiveIntensity = S.glueht = (S.glueht || 0) + (S.glut * 1.3 - (S.glueht || 0)) * (1 - exp(-dt * 1.2)); }
  const t = TEIL[wahl]; const seit2 = aktion && teil !== null && (A || ['raeder', 'bremsen', 'federung', 'seite'].includes(wahl)) ? (ebene ? S.TEILE[teil] : S.TEILE[S.GRUPPEN[teil].teile[0]]).mitte : null; S.blick(zerlegt && !aktion ? null : wahl, S.crash != null ? { a: 16, b: 9 } : t ? winkel(t, seit2) : allein ? { a: 34, b: 16 } : unter !== null && teil === null ? { a: 40, b: 18 } : idle ? { a: 38, b: 10 } : zerlegt && teil !== null ? { a: freiVon(S.schau), b: 16 } : { a: (art === 'benzin' ? 1 : -1) * (zerlegt ? F.h > F.w * .9 ? 50 : 34 : 24), b: zerlegt ? F.h > F.w * .9 ? 26 : 18 : 20 }, dt); if (frei) { const k = 1 - exp(-dt * 7); for (const q in F) F[q] += (frei[q] - F[q]) * k; }
}
// Zerlegt: von der Seite schauen, auf der das Teil liegt, schräg von vorn oder hinten
const freiVon = l => { const b = S.umriss(l.map(n => S.TEILE[n]), 1), x = b.min.x + b.max.x, z = b.min.z + b.max.z; return Math.atan2(klemm(x / 6, -1, 1) || .5, z < -1 ? -1 : 1) * 180 / PI; };
// Blick von der Seite, auf der das gewählte Teil sitzt
const winkel = (t, m) => { let a = t[4]; if (wahl === 'spiegel' && aktion && m && m[0] > -.6 && m[2] > .12) a = -28; else if (m && wahl !== 'spiegel' && wahl !== 'wischer') { const q = a * PI / 180, si = sin(q), co = Math.cos(q); a = Math.atan2(Math.abs(m[0]) > 1 && wahl !== 'haube' && wahl !== 'klappe' ? Math.abs(si) * Math.sign(m[0]) : si, Math.abs(m[2]) > .2 ? Math.abs(co) * Math.sign(m[2]) : co) * 180 / PI; } 
  // Hochkant: Langes schräg von vorn oder hinten, dann wird es größer
  if (F.h > F.w * .95 && S.crash == null && !['wischer', 'spiegel', 'cockpit', 'handbremse', 'seite'].includes(wahl)) { const h = S.ziel(wahl).getSize(S.jetzt.m.clone()); if (h.x > 2.1 * Math.max(h.y, h.z * .8)) { const q = a * PI / 180; a = Math.atan2(.78 * (Math.sign(sin(q)) || 1), .62 * (Math.sign(Math.cos(q)) || 1)) * 180 / PI; } } return { a, b: t[5] }; };
let zeigt = 0; function male() {
  if (zeigt !== S.offen) { zeigt = S.offen; if (S.fahrt || zeigt === S.soll) $('zr').value = S.soll && !S.fahrt ? S.soll * 100 : zeigt * 100; } S.groesse(innerWidth, innerHeight, F); S.male(); }
function bankBild(dt) { let neu = false; const k = 1 - exp(-dt * 7); for (const q in F) { const d = frei[q] - F[q]; if (Math.abs(d) > .3) neu = true; F[q] += d * k; } if (neu || S.w !== innerWidth || S.h !== innerHeight) bank.neu = max(bank.neu, 1); S.groesse(innerWidth, innerHeight, F); bank.bild(dt, bd, F, innerWidth, innerHeight); if (!bank.fahrt || bank.u === bank.soll) { if (bank.fahrt) bank.fahrt = false; } else $('zr').value = bank.u * 100; }
// Maßstab bei einzelnen Teilen: eine runde Länge, in Bildpunkten an der Mitte des Teils gemessen
let massJetzt = ''; function massstab() {
  const an = zerlegt && !aktion && (werk ? bank.allein && bank.wahl && !bank.gS : allein) && $('karte').hidden; $('mass').hidden = !an; if (!an) { massJetzt = ''; return; } let m; if (werk) { const k = S.k, a = bank.b.clone(), b = a.clone().set(10, 0, 0).applyQuaternion(k.quaternion).add(a); a.project(k); b.project(k); m = Math.hypot((b.x - a.x) * innerWidth, (b.y - a.y) * innerHeight) / 2 * 100; } else m = S.proMeter(); const L = [1, .5, .2, .1, .05, .02, .01, .005, .002, .001].find(q => q * m < F.w * .3) || .001, t = L >= 1 ? L + ' m' : L >= .01 ? Math.round(L * 100) + ' cm' : Math.round(L * 1000) + ' mm', s = t + Math.round(L * m) + Math.round(F.x + F.w) + Math.round(F.y + F.h); if (s === massJetzt) return; massJetzt = s;
  const e = $('mass'); e.style.width = L * m + 'px'; e.style.left = F.x + F.w - 16 - L * m + 'px'; e.style.top = F.y + F.h - 30 + 'px'; e.firstElementChild.textContent = t.replace(' ', '\u00a0');
}
const takt = dt => { if (werk) bankBild(dt); else { bewege(dt); male(); } massstab(); };
let alt = 0; function frame(t) { requestAnimationFrame(frame); const dt = min(.05, (t - alt) / 1000 || 0); if (dt <= 0) return; alt = t; takt(dt); }      // manche Bildschirme melden zweimal denselben Zeitpunkt

// ---------- Bedienung ----------
let letzter = 0; const einmal = f => e => { if (e.timeStamp - letzter < 280) return; letzter = e.timeStamp; f(); };      // Doppeltipp zählt einmal
$('eins').onclick = einmal(() => { if (idle) { S.gerade(); idle = false; glas = true; S.gl.glas(true); zeige(); return; } if (aktion) { if (einmalig()) { start(); zeige(); } else naechstes(); return; } if (werk) { if (bank.wahl && !bank.allein) { bank.allein = true; bank.faerbe(); Object.assign(bd, { z: 1, x: 0, y: 0 }); return zeige(); } return bankNaechstes(); } if (zerlegt) { if (teil !== null) return allein ? naechstes() : weiter(); if (S.soll <= .7) { S.soll = 1; S.fahrt = true; return zeige(); } return naechstes(); } if (wahl === 'airbags') return vergleich(); const l = liste(); waehle(l[(l.indexOf(wahl) + 1) % l.length]); });
function bankZurueck() { if (bank.gS) { bank.schalte(0); bank.soll = 1; bank.fahrt = true; bank.faerbe(); return zeige(); } if (bank.allein) { bank.allein = false; bank.faerbe(); Object.assign(bd, { z: 1, x: 0, y: 0 }); return zeige(); } if (bank.wahl) { bank.waehle(null); return zeige(); } werkZu(); if (teil !== null) return fasse(teil); zurueckEbene(); }      // Der Gurt liegt eine Ebene tiefer als seine Baugruppe, der Motor ist selbst eine
function zurueckEbene() { if (allein) { allein = false; return fasse(teil); } if (teil !== null) return fasse(null); if (unter !== null) { const g = unter; oben(); S.zielK = null; return fasse(ebene ? S.GRUPPEN[g].teile.find(i => S.da(S.TEILE[i])) : g); } baue(false); }
$('zurueck').onclick = einmal(() => { if (idle) return baue(true); if (aktion) return zumZerlegten(); if (werk) return bankZurueck(); if (zerlegt) return zurueckEbene(); const l = liste(), i = l.indexOf(wahl); if (i > 0) waehle(l[i - 1]); else if (i === 0) waehle(null); else { idle = true; fahrt = 'steht'; S.dreh.a = S.dreh.b = 0; S.gerade(); setzeGlas(false); } });
$('aktion').onclick = einmal(() => werk ? vorfuehren() : los(teil)); $('naechst').onclick = einmal(() => werk ? bankNaechstes() : naechstes());
$('zr').oninput = () => { const v = $('zr').value / 100; if (werk) { bank.soll = v; bank.fahrt = false; return; } S.soll = unter !== null ? .68 + .32 * v : v; S.fahrt = false; zeige(); }; for (const e of $('ebene').children) e.onclick = () => setzeEbene(+e.dataset.e);
$('fahren').onclick = einmal(() => { if (fahrt === 'steht' && wahl === 'getriebe') { S.vor.schalte(8); return; } if (fahrt === 'steht' && PRALL[wahl]) { S.crash = 0; S.dreh.a = S.dreh.b = 0; S.gerade(); zeige(); return; } if (fahrt === 'faehrt') fahrt = 'bremst'; else fahrt = 'faehrt'; if (wahl) waehle(null); glas = true; S.gl.glas(true); zeige(); });

{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(q => setTimeout(q, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); stelleGlas = schalter($('glas'), 'Hülle', 'Glas', setzeGlas); stelleZer = schalter($('zerlegt'), 'Zusammen', 'Zerlegt', an => { if (an !== zerlegt) baue(an); }); stelleArt = schalter($('art'), 'Benzin', 'Elektro', an => setzeArt(an ? 'elektro' : 'benzin')); $('art').classList.add('antrieb');
finger($('gl'), { dreh: (x, y) => { if (werk) { bd.a -= x * .008; bd.b = klemm(bd.b + y * .006, -1.3, 1.45); bank.neu = 2; return; } S.zieht = performance.now(); S.dreh.a -= x * .008; S.dreh.b = klemm(S.dreh.b + y * .006, -.6, 1.3); }, zoom: (f, x, y) => { if (werk) { bd.z = klemm(bd.z * f, .6, 6); bank.neu = 2; return; } if ($('karte').hidden) S.zoome(wahl, f, x, y); }, schieb: (x, y) => { if (werk) { bd.x += x; bd.y += y; bank.neu = 2; return; } if ($('karte').hidden) S.schieb(wahl, x, y); }, tipp: (x, y) => { if (idle) return S.gerade(); if (aktion) return; if (werk) { if (bank.allein) return; bank.waehle(bank.greif(x, y, innerWidth, innerHeight)); return zeige(); } if (zerlegt) { if (S.offen < .05 || allein) return; return fasse(S.greif(x, y)); } const n = S.greif(x, y, glas), t = n === null ? null : S.GRUPPEN[n], i = t && (t.g && TEIL[t.g] ? t.g : t.g === 'innen' ? 'cockpit' : zweck(t)?.[1]); waehle(TEIL[i] && liste().includes(i) ? i : null); } });
setInterval(() => { if (S.zieht && performance.now() - S.zieht > 300) S.zieht = 0; }, 100);
$('eins').disabled = false; bauLeiste(); zeige(); Object.assign(F, frei); S.blick(null, { a: 38, b: 10 }, 0, true); requestAnimationFrame(frame);
