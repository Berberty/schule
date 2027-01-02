// Ablauf: Brett bricht, Gerüst bauen, Laster immer schwerer, Bruch. Freiwillig: Rost im Verborgenen, Sturm. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { auftritt, wer } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { Bruecke, probe, ursache, stahl, MUSTER, GRUPPEN, WASSER } from './rechnung.js';
import { Haenge } from './wind.js';
import { Spann, ANFANG, ENDE, NASS } from './spann.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, random } = Math, NB = '\u00a0', ton = new Ton(), ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LAST = [10, 20, 40, 60, 80, 100, 130, 160, 200, 250], tonnen = t => String(t).replace('.', ',') + NB + 'Tonnen';
let S, b, h = null, art = 'start', bau = {}, last = 0, rekord = 0, schuld = '', spitzen = null, tempo = 1, seitBruch = -1, grund = '', fehl = 0, geschafft = false, rost = null, wind = 0, sturm = null, sp = null, dd = null, zeit = 0, modus = 'bau', aechz = 0, gestuerzt = false;
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;

// ---------- Was steht wann da ----------
const WARUM = {
  brett: 'Die Fahrbahn biegt sich durch und bricht. Sie braucht ein Gerüst!',
  klapp: 'Sie klappt zusammen. Vierecke verschieben sich, Dreiecke nicht. Setze schräge Stäbe!',
  zug: 'Ein Stab ist gerissen: Er wurde zu stark gezogen. Dann brach alles Übrige nach.',
  knick: 'Ein Stab ist eingeknickt: Er wurde zu stark gedrückt. Lange Stäbe knicken zuerst.',
  deck: 'Die Stäbe halten, aber die Fahrbahn selbst ist gerissen.' };
function inhalt() {                                                             // [Satz, gelb, blau]
  const t = LAST[last], leer = !Object.values(bau).some(Boolean);
  if (art === 'start') return ['Nur ein Streifen Fahrbahn über der Schlucht. Trägt er einen Lieferwagen?', 'Lieferwagen losschicken'];
  if (art === 'bau') return [leer ? 'Tippe auf die gestrichelten Linien und setze Stäbe. Die andere Hälfte baut sich mit.' : schuld && schuld !== '-' ? 'Der rote Stab gab zuerst nach. Tippe ihn an: So wird er dicker.' : zaehl < 3 ? 'Gut. Tippst du einen Stab noch einmal an, wird er dicker, danach verschwindet er.' : 'Baue, bis du ihr traust. Dann schick den Laster los!', tonnen(t) + ' losschicken', leer || fehl > 1 ? 'Beispiel' : 'Leeren'];
  if (art === 'fahrt') return [seitBruch >= 0 ? { brett: 'Sie bricht!', klapp: 'Sie klappt um!', zug: 'Ein Stab reißt!', knick: 'Ein Stab knickt ein!', deck: 'Die Fahrbahn reißt!' }[grund] : modus === 'rost' ? `Laster ${rost.n} fährt darüber. Alles sieht gut aus.` : modus === 'brett' ? 'Der Lieferwagen fährt ferngesteuert, niemand sitzt darin.' : `${tonnen(b.wagen.t)}, ferngesteuert. Die Pfeile zeigen die Kräfte!`];
  if (art === 'halt') return b.kaputt ? ['Ein Stab ist gebrochen, aber die anderen tragen seine Last mit. Das war knapp!', 'Umbauen'] : b.wagen.t < 40 ? ['Hält! Je kräftiger die Farbe, desto mehr muss ein Stab aushalten.', `Jetzt ${tonnen(t)}`, 'Umbauen'] : b.wagen.t === 40 ? [`Hält! Mehr als 40${NB}Tonnen darf ein Laster bei uns normalerweise nicht wiegen. Wann bricht sie?`, `Jetzt ${tonnen(t)}`, 'Umbauen'] : b.wagen.t >= 250 ? ['Auch 250 Tonnen hält sie. Schwerere Laster haben wir nicht. Großartig gebaut!', 'Zum Schluss', 'Umbauen'] : [`Hält immer noch! Traust du ihr ${tonnen(t)} zu?`, `Jetzt ${tonnen(t)}`, 'Umbauen'];
  if (art === 'bruch') return modus === 'brett' ? [WARUM.brett, 'Gerüst bauen', 'Nochmal'] : geschafft ? [WARUM[grund], 'Zum Schluss', 'Umbauen'] : [WARUM[grund], 'Umbauen', 'Nochmal'];
  if (art === 'rost') return ['50 Jahre später. Jeden Tag fahren schwere Laster darüber. Von außen sieht sie gut aus.', 'Weiter fahren lassen', 'Erst prüfen'];
  if (art === 'rostbruch') return ['Ein Stab war innen durchgerostet. Von außen sah man nichts, und es gab keine Warnung.', 'Nochmal, diesmal prüfen', 'Zum Abschluss'];
  if (art === 'pruefen') return rost.fund ? [`Nur noch 4${NB}Millimeter Stahl! Dieser Stab hätte nicht mehr lange gehalten.`, 'Stab austauschen'] : [rost.g.size ? 'In Ordnung. Such weiter!' : 'Tippe auf die Stäbe. Das Messgerät zeigt, wie dick der Stahl innen noch ist.', 'Weiter fahren lassen'];
  if (art === 'rostgut') return ['Gefunden, bevor etwas passiert. Straßenbrücken werden bei uns alle sechs Jahre gründlich geprüft, drei Jahre später noch einmal einfach.', 'Zum Abschluss', 'Nochmal'];
  if (art === 'sturm') { const wand = h.form === 'wand', d = sturm.d;
    if (sturm.ende) return [`Die echte Brücke riss bei 68${NB}km/h, das ist kein Orkan. Verdrehte sie sich, schob der Wind sie jedes Mal noch weiter.`, 'Flacher bauen', 'Nochmal']; if (h.ereignis.length) return [h.gefallen ? 'Die Fahrbahn stürzt ab!' : 'Die ersten Seile reißen!'];
    if (!wand) return sturm.gut ? ['Der Wind gleitet vorbei. So flach baut man seit 1966, und Modelle prüft man vorher im Windkanal.', 'Zum Abschluss', 'Hohe Seiten'] : ['Dieselbe Brücke mit flacher Fahrbahn. Schiebe den Wind ganz hoch!'];
    return [d > .16 ? 'Jetzt verdreht sie sich, und jeder Schwung wird größer!' : h.u > 28 ? h.u > 60 ? 'Sie wiegt sich auf und ab. Warte einen Moment …' : 'Sie wiegt sich auf und ab. Mehr Wind!' : 'Die neue Hängebrücke schaukelte schon bei wenig Wind. Man kam extra, um darüberzufahren. Schiebe ihn hoch!']; }
  if (art === 'dresden') { const r = sp.gerissen, j = round(sp.jahr);
    if (dd.ende) return dd.teil === 0 ? [`Mitten in der Nacht stürzten rund 100${NB}Meter in die Elbe. Verletzt wurde niemand. 18${NB}Minuten vorher fuhr noch eine Straßenbahn.`, 'Hineinsehen', 'Nochmal'] : dd.teil === 1 ? ['Im Beton fehlten am Ende zu viele Seile. Außen waren keine breiten Risse zu sehen.', 'Und wenn man horcht?', 'Nochmal'] : ['Zu spät! Die Brücke hat hörbar gewarnt. Sperre sie früher!', 'Nochmal', 'Zum Abschluss'];
    if (sp.faellt) return ['Sie stürzt ein!']; if (dd.gesperrt) return [`Gesperrt, bevor etwas passiert! Reißt Stahl, hört man es mit Messfühlern. Das ist der einzige Weg, solche Schäden zu bemerken.`, 'Zum Abschluss', 'Selbst suchen'];
    if (dd.teil === 0) return [j < 1975 ? 'Die Brücke ist neu, aus Beton und Stahl. Schiebe die Jahre weiter!' : j < 2022 ? `${j}: Von außen sieht alles in Ordnung aus. Weiter!` : 'Alle Prüfungen sind gemacht. Niemand ahnt etwas …'];
    if (dd.teil === 1) return [r ? `${r} von 10 Seilen sind gerissen. Von außen sieht man nichts davon.` : 'Im Beton halten gespannte Stahlseile die Brücke zusammen. Schon beim Bau bekamen sie feine Risse.'];
    return r >= 3 ? [`${r}-mal hat es geknackt! Wann sperrst du die Brücke?`, 'Brücke sperren!'] : ['Grün sind Messfühler. Sie hören jeden Riss im Stahl. Schiebe die Jahre weiter!']; }
  return [''];
}
let zaehl = 0, satzJetzt = '', stand = '';
function zeige(neu) {
  const [s, gold = '', blau = ''] = inhalt(), e = $('los'), n = $('noch'); if (s !== satzJetzt) { satzJetzt = s; $('satz').innerHTML = `<p>${s}</p>`; } e.textContent = gold || NB; e.style.visibility = gold ? '' : 'hidden'; n.textContent = blau; n.hidden = !blau; document.body.classList.toggle('idle', art === 'start'); $('zurueck').hidden = art === 'start';
  const di = art === 'dresden', st = art === 'sturm', ba = modus === 'bau' && ['bau', 'halt', 'fahrt'].includes(art); $('rs').hidden = di ? dd.ende || sp.faellt || dd.gesperrt : !st || sturm.ende || (h.ereignis.length > 0); wer(di ? dd.ende && !dd.teil ? 'Carolabrücke, 11. September 2024, 2:58 Uhr' : 'Carolabrücke in Dresden' : st ? h.form === 'wand' ? sturm.ende ? 'Tacoma, 7. November 1940' : 'Tacoma, USA, 1940' : 'Nach dem Vorbild der Severn-Brücke, England 1966' : ''); if (di) { setze('rl', 'Jahr'); setze('wo', String(round(sp.jahr))); } $('werte').hidden = !(ba && art !== 'fahrt'); $('farben').hidden = !(ba && (art !== 'bau' || spitzen) && seitBruch < 0);
  if (ba) { setze('n1', 'Stahl'); setze('w1', stahl(bau).toFixed(1).replace('.', ',') + NB + 't'); setze('n2', 'hielt schon'); setze('w2', rekord + NB + 't'); } if (st) setze('rl', 'Wind'); if (st) setze('wo', wind + NB + 'km/h');
  weit($('unten'), modus === 'bau' || modus === 'brett' ? art === 'bruch' && geschafft ? 1 : art === 'start' ? 0 : modus === 'brett' ? .12 : min(.9, .25 + .2 * LAST.findIndex(t => t > rekord)) : null); platz(); if (neu && gold) auftritt(e);
}
const setze = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && H <= 520, l = flach ? 60 : 0, o = art === 'start' && !quer && ti.height ? ti.bottom + 2 : flach ? 10 : 58; let r = quer ? u.left : w, d = quer ? H - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else d = min(d, max(k.top - 6, o + 110)); } frei = { x: l, y: o, w: max(180, r - l), h: max(110, d - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const geh = (a, neu) => { art = a; zeit = 0; zeige(neu); };

// ---------- Bauen und fahren ----------
const ansehen = () => { b = new Bruecke(bau, () => .5, true); if (spitzen) for (const s of b.staebe) s.sp = spitzen[s.g + s.seite] ?? 0; S.leeren(); };
function bauen() { modus = 'bau'; h = null; S.welt('tag'); seitBruch = -1; ansehen(); S.fahr('bau', 1); geh('bau'); }
function anfang() { modus = 'brett'; bau = {}; last = rekord = zaehl = fehl = 0; spitzen = null; schuld = ''; geschafft = false; h = null; S.welt('tag'); S.leeren(); seitBruch = -1; b = new Bruecke({}); S.fahr('brett', .9); geh('start'); }
function fahre(t) {
  ton.start(); S.leeren(); if (modus !== 'rost' || rost.n < 2) b = new Bruecke(modus === 'brett' ? {} : bau); if (modus === 'rost') schwaeche(); seitBruch = -1; grund = ''; tempo = 1; gestuerzt = false; b.ereignis = []; b.stoesse = []; b.schicke(t); S.fahr(modus === 'brett' ? 'brett' : 'lauf', 1.2); geh('fahrt');
}
function tippe(x, y) {
  if (S.fahrt) return; const t = S.treffer(x, y); if (!t) return; ton.start();
  if (art === 'bau') { bau[t.g] = ((bau[t.g] || 0) + 1) % 3; zaehl++; if (schuld === t.g || !bau[t.g]) schuld = ''; spitzen = null; ton.ping(bau[t.g] ? 300 + 120 * bau[t.g] : 170, .22, .14, 'triangle'); ansehen(); S.ruettel = 0; for (const [p, q] of GRUPPEN[t.g]) if (bau[t.g]) { const A = b.k[p], B = b.k[q]; for (let i = 0; i < 8; i++) S.teil.neu(A.x + (B.x - A.x) * (i % 2), A.y + (B.y - A.y) * (i % 2), 3.9, random() * 6 - 3, random() * 5, random() * 3, .4, .16, [1, .8, .4], {}); } zeige(); }
  if (art === 'pruefen' && !rost.fund) { const s = b.staebe.find(q => q.g === t.g && q.seite === t.i); if (!s) return; if (s.i === rost.i) { rost.fund = true; rost.g.set(s.i, 'schlecht'); ton.ping(880, .5, .2, 'square', .5); } else { rost.g.set(s.i, 'gut'); ton.ping(1200, .09, .1); } zeige(rost.fund); }
}

// ---------- Rost: ein Stab wird heimlich schwach ----------
const gesehen = [];
function rosten() {
  modus = 'rost'; h = null; S.welt('tag'); S.leeren(); const gut = rost?.bau || (rekord >= 40 && probe(bau, 40).haelt ? { ...bau } : { ...MUSTER }); bau = gut; const p = probe(gut, 40).b, k = p.staebe.filter(s => !s.deck && s.spitze > 170), neu = k.filter(s => !gesehen.includes(s.g)), w = neu.length ? neu : k, s = w[Math.floor(random() * w.length)]; if (!neu.length) gesehen.length = 0; gesehen.push(s.g);
  rost = { bau: gut, i: s.i, spitze: s.spitze, n: 1, von: 2 + Math.floor(random() * 3), g: new Map(), fund: false, heil: false }; b = new Bruecke(gut, () => .5); seitBruch = -1; S.fahr('lauf', 1); geh('rost');
}
function schwaeche() { if (rost.heil) return; const s = b.staebe[rost.i], v = rost.n >= rost.von ? .78 : 1.25; s.zug = s.druck = rost.spitze * v; for (const q of b.staebe) if (q !== s && !q.deck) { q.zug = max(q.zug, q.spitze * 1.1); } }

// ---------- Sturm ----------
function sturmAn(form = 'wand') { ton.start(); modus = 'sturm'; h = new Haenge(form); sturm = { ende: false, gut: false, u: 0, seit: -1, d: 0 }; wind = form === 'wand' ? 0 : 20; $('wind').value = wind; ruf(true); S.welt('sturm'); S.leeren(); S.fahr('sturm', art === 'sturm' ? .6 : 0); geh('sturm'); }
function ruf(an) { $('rs').querySelector('.schieb').hidden = !an; $('wind').classList.toggle('ruft', an); }
$('wind').oninput = () => { ton.start(); ruf(false); if (art === 'dresden') { dd.ziel = ANFANG + +$('wind').value / 120 * (ENDE - ANFANG); return; } wind = +$('wind').value; zeige(); };
// ---------- Dresden: Stahl reißt im Beton ----------
// teil 0: von außen, 1: Beton durchsichtig, 2: mit Messfühlern
function dresdenAn(teil = 0) { ton.start(); modus = 'dresden'; h = null; sp = new Spann(); dd = { teil, ziel: ANFANG, ende: false, gesperrt: false, seit: 0, nacht: false }; $('wind').value = 0; ruf(true); S.welt('dresden'); S.leeren(); seitBruch = -1; S.fahr(teil ? sp.seite > 0 ? 'innen' : 'innenL' : 'dresden', art === 'dresden' ? 1.2 : 0); geh('dresden'); }
function altern(dt) {
  if (!sp.faellt && !dd.gesperrt) { const weg = dd.ziel - sp.jahr; sp.stelle(sp.jahr + Math.sign(weg) * min(abs(weg), dt * 12)); } for (const s of sp.neu.splice(0)) { if (dd.teil) { ton.stoss('haenger', dd.teil === 2 ? .8 : .45); if (dd.teil === 2) sp.hall = { x: s.x, t: 0 }; S.ruettel = max(S.ruettel, .12); } }
  const nacht = sp.jahr > ENDE - .3; if (nacht !== dd.nacht) { dd.nacht = nacht; S.welt(nacht ? 'nacht' : 'dresden'); } if (sp.jahr >= ENDE - .01 && !sp.faellt && !dd.gesperrt) { dd.seit += dt; if (dd.seit > 1.4) { sp.brich(); S.fahr('dresden', 1.4); zeige(); } } else if (!sp.faellt) dd.seit = 0;
  const t = dt * (sp.faellt && sp.t < .5 ? .3 : 1); for (let r = t; r > 1e-5; r -= 1 / 240) sp.schritt(1 / 240); for (const e of sp.stoesse.splice(0)) { S.stoss({ ...e, y0: NASS }, 7); ton.stoss(e.art, e.kraft); } if (sp.faellt && !dd.ende && sp.t > 5) { dd.ende = true; zeige(true); }
}

// ---------- Knöpfe ----------
function los() {
  if ($('los').style.visibility === 'hidden') return; ton.start();
  if (art === 'start') { modus = 'brett'; return fahre(3.5); } if (art === 'bau') return fahre(LAST[last]);
  if (art === 'halt') return b.kaputt ? umbauen() : b.wagen.t >= 250 ? abschluss() : fahre(LAST[last]); if (art === 'bruch') return modus === 'brett' ? bauen() : geschafft ? abschluss() : umbauen();
  if (art === 'rost') return fahre(40); if (art === 'rostbruch') { rosten(); return geh('pruefen'); } if (art === 'pruefen') { if (rost.fund) { rost.heil = true; rost.n = 1; } return fahre(40); } if (art === 'rostgut') return abschluss(); if (art === 'dresden') { if (dd.gesperrt) return abschluss(); if (!dd.ende) { dd.gesperrt = true; ton.gut(); return zeige(); } return dresdenAn(min(2, dd.teil + 1)); } if (art === 'sturm') return sturm.ende ? sturmAn('fluegel') : abschluss();
}
function noch() {
  ton.start(); if (art === 'bau') { const leer = $('noch').textContent === 'Beispiel'; bau = leer ? { ...MUSTER } : {}; zaehl = leer ? 9 : 0; fehl = 0; schuld = ''; spitzen = null; ansehen(); ton.ping(leer ? 520 : 200, .3, .12, 'triangle'); return zeige(); }
  if (art === 'halt' || (art === 'bruch' && geschafft)) return umbauen(); if (art === 'bruch') { if (modus === 'brett') return anfang(); return fahre(b.wagen.t); } if (art === 'rost') { S.fahr('bau', 1); return geh('pruefen'); } if (art === 'rostbruch') return abschluss(); if (art === 'rostgut') return rosten(); if (art === 'dresden') return dd.gesperrt ? rosten() : dd.teil === 2 ? abschluss() : dresdenAn(dd.teil); if (art === 'sturm') return sturmAn('wand');
}
function umbauen() { spitzen = {}; for (const s of b.staebe) if (s.g && !s.von) spitzen[s.g + s.seite] = s.sp; const e = b.ereignis[0]; schuld = b.kaputt && e?.g ? e.g : ''; if (b.kaputt || grund) last = max(0, LAST.indexOf(b.wagen.t)); bauen(); }
function zurueck() {
  ton.start(); if (!$('karte').hidden) return zu(); if (art === 'pruefen' || (modus === 'rost' && art !== 'rost')) { if (art === 'pruefen') { S.fahr('lauf', .8); return geh('rost'); } return rosten(); } if (art === 'rost') return abschluss(); if (art === 'dresden') return dd.teil ? dresdenAn(dd.teil - 1) : abschluss(); if (art === 'sturm') return h.form === 'fluegel' ? sturmAn('wand') : abschluss(); if (modus === 'brett') return anfang(); if (art === 'bau') return anfang(); umbauen();
}
// ---------- Karten ----------
const SCHLUSS = { frage: 'Wo sitzt die schwächste Stelle?', antwort: 'Dort, wo der erste Stab nachgibt.', punkte: [['<path d="M6 40L24 9l18 31z"/><path d="M6 40h36" stroke="#7ff0a8"/>', 'Dreiecke halten ihre Form, Vierecke klappen um.'], ['<path d="M4 14h13M31 14h13M10 8l-6 6 6 6M38 8l6 6-6 6" stroke="#ff9d4a"/><path d="M4 35h10q10-10 20 0h10"/>', 'Gezogene Stäbe reißen, gedrückte knicken ein.'], ['kette', 'Bricht einer, müssen die anderen seine Last tragen.']], mehr: [['sturm', 'Tacoma 1940'], ['dresden', 'Dresden 2024'], ['echt', 'Was ist belegt?']] };
function abschluss() { ton.gut(); if (modus !== 'bau') { modus = 'bau'; h = sp = null; S.welt('tag'); S.leeren(); b = new Bruecke(bau = Object.values(bau).some(Boolean) ? bau : { ...MUSTER }, () => .5); S.fahr('lauf', 0); seitBruch = -1; grund = ''; art = 'bau'; spitzen = null; zeige(); } oeffne($('karte'), SCHLUSS, { zurueck: () => { zu(); }, fertig: heim, sturm: () => { zu(); sturmAn(); }, dresden: () => { zu(); dresdenAn(); }, echt }); platz(); }
function zu() { $('karte').hidden = true; $('karte').classList.remove('ende'); document.body.classList.remove('tafelauf'); if (art === 'bau') bauen(); else zeige(); }
function echt() { const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.setAttribute('aria-label', 'Was ist belegt?'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul><li><b>Tacoma:</b> Am 7. November 1940, vier Monate nach der Eröffnung, rissen nach einer Dreiviertelstunde die Seile, bei 68${NB}km/h (Wikipedia, ähnlich American Physical Society). Kein Mensch starb, nur ein Hund in einem verlassenen Auto. Oft heißt es, der Wind habe zufällig im richtigen Takt geblasen. Richtig ist: Die Brücke holte sich durch ihre eigene Verdrehung immer neue Kraft aus dem Wind. Die neue Brücke von 1950 bekam hohe, steife Fachwerke. Die flache Form kam 1966.</li><li><b>Einknicken:</b> 1907 brach in Québec eine halb fertige Brücke zusammen, weil gedrückte Stäbe einknickten. Man hatte ihr eigenes Gewicht zu niedrig angesetzt (Structure Magazine).</li><li><b>Dresden:</b> Die Carolabrücke wurde 1967 bis 1971 gebaut. Ihr Spannstahl bekam schon dabei Risse durch Wasserstoff, der Verkehr ließ sie wachsen. An der Bruchstelle waren zuletzt mehr als 68${NB}Prozent der Spannglieder stark geschädigt. Die Stadt hatte alle vorgeschriebenen Prüfungen gemacht. Solche Schäden bemerkt man nur, wenn man auf das Reißen horcht (Gutachten von Steffen Marx, TU Dresden).</li><li><b>Prüfung:</b> Hauptprüfung alle sechs Jahre, einfache Prüfung drei Jahre danach (DIN${NB}1076).</li></ul><h3>Was haben wir vereinfacht?</h3><ul><li>Die Kräfte rechnet die Seite wirklich aus, Stab für Stab. Dieselbe Rechnung lässt die Brücke einstürzen. Jeder Stab ist zufällig etwas stärker oder schwächer.</li><li>Maße, Festigkeit und Gewichte sind von uns gewählt. Die Brücke biegt sich viel stärker durch als eine echte.</li><li>Echte Brücken haben große Reserven. Sie brechen nicht schon, wenn ein Laster etwas zu schwer ist.</li><li>In welchem Jahr welches Seil riss, weiß niemand, wir würfeln es. Der Betonträger und seine 10 Seile sind vereinfacht, die Stadt dahinter ist erfunden.</li><li>Die Hängebrücke ist stark verkürzt, ihr Einsturz dauert in Wirklichkeit viel länger.</li></ul><div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.scrollTop = 0; k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = abschluss; platz(); k.focus({ preventScroll: true }); }

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; schrittweite = min(.06, ganz); bewege(schrittweite); male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  zeit += dt; const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; const t = dt * tempo;
  if (h) { h.u += (wind - h.u) * (1 - exp(-dt * .9)); for (let r = dt; r > 1e-4; r -= 1 / 240) h.schritt(min(r, 1 / 240)); stuerme(dt); } else if (art === 'dresden') altern(dt); else if (['fahrt', 'halt', 'bruch', 'rostbruch', 'rostgut'].includes(art)) { b.laufe(t); rolle(dt); }
  S.lauf(h ? dt : t > 0 && seitBruch >= 0 && art === 'fahrt' ? t : dt); if (!h) ton.lauf(art === 'fahrt' && b.wagen?.an ? min(1, .45 + b.wagen.t / 120) : 0, .06); else ton.lauf(0, h.u / 110);
  const s = inhalt().join(); if (s !== stand) { stand = s; zeige(); }
}
function rolle(dt) {
  for (const e of b.stoesse.splice(0)) { S.stoss(e); ton.stoss(e.art, e.kraft); if (e.art === 'platsch' && navigator.vibrate && e.kraft > 1) navigator.vibrate(60); }
  if (art !== 'fahrt') return; const last_ = max(0, ...b.staebe.map(s => s.kaputt || s.deck ? 0 : s.f > 0 ? s.f / s.zug : -s.f / s.druck)); aechz -= dt; if (aechz < 0 && seitBruch < 0 && last_ > .6) { ton.aechz(); aechz = .5 + random() * .9 * (1.4 - last_); }
  if (seitBruch < 0 && (b.kaputt || b.schief > (b.kipp ? .7 : 1.5))) { seitBruch = 0; grund = ursache(b) || 'klapp'; if (b.kipp) grund = 'klapp'; tempo = .1; S.fahr('sturz', 1.6); zeige(); }
  if (seitBruch >= 0) { seitBruch += dt; tempo = seitBruch < 1.5 ? .1 : min(1, .1 + (seitBruch - 1.5) * .7); if (seitBruch > 7.5 || (b.hinueber && seitBruch > 2)) { tempo = 1; if (b.hinueber && b.schief < 1.6) { return fertigGefahren(); } return gebrochen(); } }
  else if (b.hinueber) fertigGefahren(); else if (zeit > 17) { grund = 'klapp'; gebrochen(); }
}
function gebrochen() { if (modus === 'rost') return geh('rostbruch', true); if (modus === 'bau') { fehl++; if (b.wagen.t > 40 && rekord >= 40) geschafft = true; } geh('bruch', true); }
function fertigGefahren() { if (modus === 'rost') { if (rost.heil) { ton.gut(); return geh('rostgut', true); } if (b.kaputt) return geh('rostbruch', true); rost.n++; return fahre(40); } if (modus === 'brett') return geh('bruch', true); if (!b.kaputt) { rekord = max(rekord, b.wagen.t); last = min(LAST.length - 1, LAST.indexOf(b.wagen.t) + 1); fehl = 0; ton.gut(); } geh('halt', true); }
function stuerme(dt) {
  sturm.d = max(h.drehung, sturm.d * exp(-dt * .5));
  for (const e of h.stoesse.splice(0)) { ton.stoss(e.art, .7); const s = e.x === undefined ? null : h.s[e.i]; if (!s) continue; if (e.art === 'platsch') S.stoss({ art: 'platsch', x: e.x, y: WASSER, kraft: .7 }); else if (e.art === 'haenger') { const z = e.j ? 2.2 : -2.2; for (let i = 0; i < 22; i++) S.teil.neu(e.x, s.d[e.j], z, random() * 10 - 5, random() * 9, random() * 10 - 5, .7, .2, [1, .8, .4], {}); S.ruettel = max(S.ruettel, .25); } else S.ruettel = max(S.ruettel, .3); }
  if (h.ereignis.length) { if (sturm.seit < 0) { sturm.seit = 0; sturm.u = round(h.u); } sturm.seit += dt; if (!sturm.ende && h.gefallen && sturm.seit > 8) { sturm.ende = true; wind = 25; zeige(true); } } else if (h.form === 'fluegel' && !sturm.gut && h.u > 95) { sturm.gut = true; zeige(true); }
}
// Schilder: Ursache am Bruch, Messwerte beim Prüfen
const sch = {};
function schilder() {
  const o = {}; if (art !== 'dresden' && (!S.fahrt || seitBruch >= 0)) { const e = b.ereignis[0]; if (!h && e && (art === 'fahrt' || art === 'bruch' || art === 'rostbruch') && seitBruch >= 0 && seitBruch < 5) { const s = e.s, p = s ? S.punkt((art === 'fahrt' ? s.b.x : e.x), (art === 'fahrt' ? s.b.y : e.y) + 1.6) : S.punkt(e.x, e.y + 2); o[{ zug: 'gerissen', knick: 'eingeknickt', biege: 'durchgebrochen' }[e.art]] = [p, 'ruf']; }
    if (art === 'pruefen') for (const [i, m] of rost.g) { const s = b.staebe[i]; o[i] = [S.punkt((s.a.x + s.b.x) / 2, (s.a.y + s.b.y) / 2), m, m === 'gut' ? 14 + (i % 2) + NB + 'mm' : '4' + NB + 'mm']; } }
  if (!h && art === 'fahrt') S.zahl.forEach(([x, y, t, kl], i) => { o['z' + kl + i] = [S.punkt(x, y, 4.5), 'zahl ' + kl, t]; });
  for (const n in o) if (!sch[n]) sch[n] = $('schilder').appendChild(Object.assign(document.createElement('div'), { className: 'sch' })); for (const n in sch) { const e = sch[n], q = o[n]; e.hidden = !q || !$('karte').hidden; if (e.hidden) continue; e.className = 'sch ' + q[1]; const t = q[2] || n; if (e.textContent !== t) e.textContent = t; const w = e.offsetWidth / 2 + 6; e.style.transform = `translate(${max(F.x + w, min(F.x + F.w - w, q[0].x))}px,${max(F.y + 14, min(F.y + F.h - 16, q[0].y))}px) translate(-50%,-50%)`; }
}
let schrittweite = 1 / 60;
function male() {
  S.groesse(innerWidth, innerHeight, F); if (h) S.sturm.zeichne(h, schrittweite); else if (art === 'dresden') { S.dresden.zeichne(sp, { glas: dd.teil > 0, ohren: dd.teil === 2, nacht: dd.nacht }, schrittweite); } else { const mess = {}; if (art === 'pruefen') for (const [i, m] of rost.g) mess[i] = m; if (art === 'bau' && schuld) for (const s of b.staebe) if (s.g === schuld) mess[s.i] = 'schlecht'; S.zeichne(b, { bau, offen: art === 'bau' && $('karte').hidden, kraft: modus === 'bau' && ['fahrt', 'halt', 'bau'].includes(art) ? 1 : 0, spitze: art === 'halt' || art === 'bau', mess }); S.kraefte(b, modus === 'bau' && art === 'fahrt' || modus === 'rost' && art === 'fahrt'); } schilder(); if (h || art === 'dresden') S.brockenMalen(); S.male();
}
$('haupt').prepend($('zurueck')); $('los').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck; $('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) $('karte').classList.contains('ende') ? zu() : abschluss(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false }); document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
{ const g = $('gl'), P = new Map(); let weg = 0, ab = null; g.addEventListener('pointerdown', e => { P.set(e.pointerId, [e.clientX, e.clientY]); g.setPointerCapture(e.pointerId); if (P.size === 1) { weg = 0; ab = [e.clientX, e.clientY]; } else weg = 99; });
  g.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (P.size === 2) { const q = [...P.entries()].find(([i]) => i !== e.pointerId)[1], v = hypot(p[0] - q[0], p[1] - q[1]), n = hypot(e.clientX - q[0], e.clientY - q[1]); if (v > 5) S.zoom = max(.6, min(3, S.zoom * n / v)); } else { weg = max(weg, hypot(e.clientX - ab[0], e.clientY - ab[1])); if (weg > 9 && !S.fahrt) { S.dreh.a = max(-1.3, min(1.3, S.dreh.a - dx * .006)); S.dreh.b = max(-.2, min(.9, S.dreh.b + dy * .005)); } } P.set(e.pointerId, [e.clientX, e.clientY]); });
  const aus = e => { const war = P.delete(e.pointerId); if (war && !P.size && weg <= 9 && e.type === 'pointerup') tippe(e.clientX, e.clientY); }; g.addEventListener('pointerup', aus); g.addEventListener('pointercancel', aus); g.addEventListener('wheel', e => { e.preventDefault(); S.zoom = max(.6, min(3, S.zoom * exp(-e.deltaY * .0012))); }, { passive: false }); }

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); S.ruhig = ruhig; $('los').disabled = false; anfang(); S.fahr('brett', 0); Object.assign(F, frei);
if (location.hash === '#bauen') { bauen(); S.fahr('bau', 0); } if (location.hash === '#sturm' || location.hash === '#tacoma') sturmAn(); if (location.hash === '#dresden') dresdenAn(); if (location.hash === '#rost') rosten(); requestAnimationFrame(frame);
