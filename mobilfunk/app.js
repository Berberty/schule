// Ablauf: Anruf durch Funk und Glas, Ziffern auf der Welle, viele Handys in einer Zelle, Farbmuster der Zellen, Fahrt von Mast zu Mast, Überblick. Danach freiwillig tiefer: gerichtete Strahlen, schwacher Empfang, Strahlung im Körper. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { werDran, streit, grenzen, waben, muster, pegel, wechsel, balken, gesendet, empfange, SCHWINGUNGEN, RAUSCH, amplitude, zufallsPaar, lies, feld, leistung } from './netz.js';
import { Ton } from './ton.js';
import { Szene, N } from './szene.js';
import { auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, blende = null;
// stufe: 0 Start, 1 Anruf, 2 Welle, 3 Zelle, 4 Zellen (erst zwei Masten am Rand, dann Muster), 5 Fahrt, 6 Überblick und Auswahl, 7 gerichteter Strahl, 8 schwacher Empfang, 9 Strahlung im Körper
const WO = ['karte', 'karte', 'welle', 'zelle', 'muster', 'fahrt', 'karte', 'strahl', 'welle', 'kopf'];
const LUFT = 2.4, GLAS = 2.6, MASTEN = [-5, 0, 5], VON = -5.6, BIS = 5.6;
const Z = { ruf: { k: -1, r: 0, da: 0, pause: 0 }, w: { phase: 0, bits: [0, 1, 1, 0, 1, 0], emp: [], gelesen: 0, lauf: -1, a: .62, stoer: Array(18).fill(0), wt: 0 }, handys: 1, takt: 0, dran: (t, s) => werDran(t, s, Z.handys), farben: waben(4).map(() => 1), weit: 0, funkt: 0, rand: { phase: 0 }, getippt: 0, x: VON, mast: 0, faehrt: 0, wechsel: 0,
  a: { phase: 0, s: [0, 0], o: [[2.2, 4.6], [-1.6, 4.9]], wert: [1, 0], hin: 0, t: 0, traf: false },                      // Strahl: Sinus der Richtung, Orte der Handys, Signal
  e: { phase: 3, bits: [0, 1, 1, 0, 1, 0], emp: [0, 1, 1, 0, 1, 0], gelesen: 6, lauf: -1, a: .62, stoer: Array(18).fill(0), wt: 9, d: 1, mal: 1, uhr: 0, liste: [] },      // schwacher Empfang
  k: { phase: 0, emp: 0, w: 1, art: 0, bruch: false, treffer: false } }; Z.jetzt = Z.w;
const NAHT = grenzen(waben(1)), F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, fahrtFertig = false, umgeschaltet = 0;

// ---------- Text und Knöpfe ----------
let satzJetzt = '';
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const stoerungen = () => streit(Z.farben.slice(0, 7), NAHT).length;
function text() {
  const r = Z.ruf, w = Z.w, n = Z.handys;
  return [() => 'Vorn stehst du mit deinem Handy, hinten liegt Hamburg. Sag Hallo!',
    () => r.da ? `Dein Handy hat nur bis zum Mast gefunkt. Die 500${NB}Kilometer dazwischen lief dein Hallo als Licht durch Glas.` : r.k < 1 ? 'Dein Handy funkt in alle Richtungen, aber nur bis zum nächsten Mast.' : r.k < 3 ? 'Der Mast macht aus Funk Lichtblitze. Die Vermittlung schickt sie zum richtigen Mast in Hamburg.' : 'Erst für das letzte Stück wird wieder gefunkt.',
    () => [`Sprechen ist Schwingen. Das Handy schneidet deine Stimme in Stücke von 20${NB}Tausendstelsekunden.`, 'Aus dem blauen Stück werden rund 260 Ziffern, nur Nullen und Einsen. Hier sind sechs davon.', 'Bei 0 schwingt die Funkwelle wie die dünne Linie, bei 1 genau umgedreht. Tippe Ziffern an und sieh zu!', w.gelesen < N ? 'Der Mast vergleicht mit der dünnen Linie: gleich heißt 0, umgedreht heißt 1.' : 'Angekommen! So reisen auch Bilder und Filme: alles nur Nullen und Einsen.'][w.phase],
    () => n === 1 ? 'Der Mast verteilt kleine Felder aus Zeit und Frequenz. Noch gehören alle dir, dein Bild lädt schnell.' : n === 4 ? 'Jedes Feld gehört genau einem Handy, so kommt keines dem anderen in die Quere. Du bekommst nur noch jedes vierte.' : 'Zwölf Handys, für dich bleibt jedes zwölfte Feld. Darum stockt das Netz im vollen Stadion.',
    () => amRand() ? ['Ein zweiter Mast schafft Platz für mehr Handys. Noch ist er aus. Du stehst auf der Grenze, dein Bild kommt klar an.', 'Der Nachbarmast schickt einem fremden Handy eine Blume. Beide funken auf derselben Frequenz, darum kommt bei dir beides durcheinander an.', 'Der Nachbar funkt jetzt auf einer tieferen Frequenz. Dein Handy empfängt nur seine eigene, wie ein Radio nur einen Sender.'][Z.rand.phase]
      : Z.weit ? 'Drei Frequenzen reichen fürs ganze Land! Weit genug weg darf dieselbe Frequenz wieder funken, ohne zu stören.' : !stoerungen() ? 'Alle Bilder sind klar! Keine Zelle hat dieselbe Farbe wie ihre Nachbarn.' : Z.getippt ? 'Ziel: Nachbarn sollen nie dieselbe Farbe haben. Dann wird das Handy auf der Grenze grün.' : 'Gleiche Farbe heißt gleiche Frequenz: Auf jeder Grenze ist ein Handy gestört. Tippe eine Zelle an, dann wechselt sie die Frequenz!',
    () => umgeschaltet > 0 ? `Mast ${Z.mast + 1} ist jetzt deutlich stärker. Das Netz reicht dich weiter, mitten im Gespräch!` : fahrtFertig ? `Zweimal weitergereicht, und das Gespräch lief einfach weiter. Fahr ruhig noch einmal hin und her!` : Z.faehrt || Z.x > VON + .1 ? `Dein Handy hängt an Mast ${Z.mast + 1}. Unterwegs misst es ständig, wie stark die Nachbarn sind.` : 'Du telefonierst im Auto. Was passiert, wenn du aus der Zelle herausfährst?',
    () => 'Funk, Glas, Funk: Kabellos ist nur das kleinste Stück des Wegs.',
    () => [`Eine Antenne funkt nach allen Seiten. Bei deinem Handy kommt nur wenig davon an.`, 'Acht Antennen im gleichen Takt: Geradeaus treffen Berg auf Berg, dort wird es stark. Seitlich löschen sich die Wellen aus.', Z.a.traf ? 'Treffer, siebenmal so stark wie eine Antenne! Bewegt hat sich nichts, nur der Takt der Antennen ist leicht versetzt.' : 'Jede Antenne etwas später als die nächste, schon schwenkt der Strahl. Triff dein Handy!', 'Die Strahlen folgen den Handys. Beide funken zur selben Zeit auf derselben Frequenz, denn sie treffen sich kaum.'][Z.a.phase],
    () => Z.e.mal > 1 ? `Jede Ziffer kommt ${Z.e.mal}-mal, der Mast zählt alles zusammen. ${Z.e.mal === 6 ? 'Fast alles stimmt wieder, aber nur mit einem Sechstel des Tempos.' : 'Das hilft, kostet aber Tempo.'}` : Z.e.d < 1.25 ? 'Die Welle zittert ein wenig, das ist Rauschen. Es ist immer da. Geh jetzt vom Mast weg!' : Z.e.d < 2.1 ? 'Die Welle wird schwächer, das Rauschen bleibt gleich. Noch geht es gut.' : 'Jetzt ist die Welle kaum stärker als das Rauschen. Der Mast verliest sich, rot sind die Fehler.',
    () => Z.k.phase ? ['Lauter winzige Stupser: Die Atome wackeln etwas mehr, das ist Wärme. Eine Bindung bricht dabei nicht.', 'Rotes Licht ist je Lichtteilchen über hunderttausendmal so stark. Auch das wärmt nur.', Z.k.bruch ? 'Ein einziges Lichtteilchen aus UV-Licht reicht, und die Bindung bricht. Darum schadet Sonnenbrand den Zellen, Handyfunk so nicht.' : 'Und jetzt ein Lichtteilchen aus dem UV-Licht der Sonne …'][Z.k.art] : Z.k.emp < .35 ? 'Schlechter Empfang: Das Handy funkt mit voller Kraft. Ein Teil dringt wenige Zentimeter ein und wärmt, im Gehirn um höchstens etwa 0,1 Grad.' : Z.k.emp < .75 ? 'Je besser der Empfang, desto leiser funkt dein Handy und desto weniger wärmt es.' : 'Mast in der Nähe: Das Handy flüstert nur noch. Dein Kopf bekommt kaum noch etwas ab.'][stufe]();
}
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in ERFINDER
const WER = { 0: 'Erster Anruf mit einem Handy: Martin Cooper, 1973', 1: 'Daten durch Glasfaser: Charles Kao, 1966', '2.1': 'Stimme als Ziffern: Alec Reeves, 1937', '2.2': 'Funkwellen nachgewiesen: Heinrich Hertz, 1886 bis 1888', '2.3': 'Funkwellen nachgewiesen: Heinrich Hertz, 1886 bis 1888', 4: 'Viele kleine Zellen: Douglas Ring und W. Rae Young, 1947', 5: 'Von Mast zu Mast weiterreichen: Amos Joel, 1970', '7.1': 'Funk mit mehreren Antennen richten: Ferdinand Braun, 1905', '7.2': 'Funk mit mehreren Antennen richten: Ferdinand Braun, 1905', 8: 'Rauschen begrenzt das Tempo: Claude Shannon, 1948' };
function zeige() {
  const e = $('eins'), w = Z.w, r = Z.ruf, aus = herkunft ? 'Zum Abschluss' : 'Zur Auswahl'; let da = true, nt = ''; const t = [() => '„Hallo“ sagen', () => { da = r.da > 0; nt = da ? r.k < 0 ? 'Antwort anhören' : '' : ''; return 'Wie wird Stimme zu Funk?'; }, () => { da = w.phase < 3 || w.gelesen >= N; return ['In Ziffern verwandeln', 'Auf die Welle legen', 'Zum Mast funken', 'Viele Handys zugleich'][w.phase]; }, () => Z.handys === 1 ? 'Drei Handys dazu' : Z.handys === 4 ? 'Noch acht dazu' : 'Mehr Masten bauen', () => amRand() ? ['Nachbarn einschalten', 'Nachbarn umstellen', 'Sieben Masten ansehen'][Z.rand.phase] : Z.weit ? 'Losfahren' : stoerungen() ? 'Eine Zelle umstellen' : 'Muster fortsetzen', () => { da = !Z.faehrt; if (fahrtFertig) nt = 'Noch einmal fahren'; return fahrtFertig ? 'Das ganze Netz' : 'Gas geben'; }, () => 'Zum Schluss', () => ['Sieben Antennen dazu', 'Strahl schwenken', Z.a.traf ? 'Zweites Handy dazu' : 'Schwenk für mich', aus][Z.a.phase], () => { if (Z.e.mal === 6) return aus; if (Z.e.mal === 1 && Z.e.d < 2.1) return 'Vom Mast weggehen'; return Z.e.mal === 1 ? 'Jede Ziffer 3-mal' : 'Jede Ziffer 6-mal'; }, () => { da = Z.k.art < 2 || Z.k.bruch || !Z.k.phase; return !Z.k.phase ? 'Kann Funk Zellen schaden?' : ['Rotes Licht nehmen', 'UV-Licht nehmen', aus][Z.k.art]; }][stufe]();
  if (!stufe) nt = 'Themen';
  if (e.textContent !== t) seit = performance.now(); e.textContent = t; e.style.visibility = da ? '' : 'hidden'; e.setAttribute('aria-disabled', !bereit); $('noch').textContent = nt; $('neben').hidden = !nt; $('noch').setAttribute('aria-disabled', !bereit);
  const re = stufe === 5 || stufe === 7 && Z.a.phase === 2 || stufe === 8 || stufe === 9 && !Z.k.phase; $('regler').hidden = !re; if (re) messwert();
  const s = stufe === 4 && !Z.weit && !amRand(); $('legende').hidden = !(stufe === 4 && !amRand()); $('wert').hidden = !(stufe === 1 || stufe === 3 || s || stufe === 8 || stufe === 9 && Z.k.phase); if (stufe === 8) fehler(); if (stufe === 9 && Z.k.phase) { $('wl').textContent = 'Energie je Teilchen'; $('wo').textContent = ['1', `120${NB}000`, `290${NB}000`][Z.k.art] + '-fach'; } if (stufe === 1) { $('wl').textContent = 'zurückgelegt'; strecke(); } if (stufe === 3) { $('wl').textContent = 'für dich'; $('wo').textContent = Z.handys === 1 ? 'alle Felder' : `1 von ${Z.handys} Feldern`; } if (s) { $('wl').textContent = 'gestörte Handys'; $('wo').textContent = `${stoerungen()} von ${NAHT.length}`; } $('wert').classList.toggle('gut', s && !stoerungen()); $('wert').classList.toggle('falsch', s && stoerungen() > 0 || stufe === 8 && quote() > .04);
  document.body.classList.toggle('idle', stufe === 0); $('zurueck').hidden = stufe === 0; if (bereit) { satz(text()); wer(WER[stufe === 2 ? `2.${Z.w.phase}` : stufe === 7 ? `7.${Z.a.phase}` : stufe]); } weit($('unten'), stufe < 7 ? stufe / 6 : null); platz();
}
// Regler: bei jedem Schritt mit eigener Bedeutung
function messwert() { const [l, w] = stufe === 5 ? ['Auto', `Mast ${Z.mast + 1}`] : stufe === 7 ? ['Signal am Handy', `${Z.a.wert[0].toFixed(1).replace('.', ',')}-fach`] : stufe === 8 ? ['zum Mast', `${Z.e.d.toFixed(1).replace('.', ',')}${NB}km`] : ['Empfang', `${leistung(Z.k.emp) >= 10 ? Math.round(leistung(Z.k.emp)) : leistung(Z.k.emp).toFixed(1).replace('.', ',')}${NB}mW Funk`]; $('rl').textContent = l; $('ro').textContent = w; }
function schiebe(q) { if (stufe === 7) { Z.a.hin = 0; Z.a.s[0] = -.72 + 1.44 * q; } if (stufe === 8) { const d = 1 + 1.8 * q; if (abs(d - Z.e.d) > .02) Z.e.liste = []; Z.e.d = d; Z.e.geht = 0; } if (stufe === 9) { Z.k.emp = q; Z.k.w = (leistung(q) / 200) ** .6; } zeige(); }
function stelle(q) { $('reg').value = q * 1000; }
const quote = () => Z.e.liste.length ? Z.e.liste.reduce((a, b) => a + b, 0) / Z.e.liste.length : 0;
function fehler() { const l = Z.e.liste; $('wl').textContent = 'falsch gelesen'; $('wo').textContent = `${l.reduce((a, b) => a + b, 0)} von ${l.length}`; }
function strecke() { const k = Z.ruf.da || Z.ruf.k < 0 ? 4 : Z.ruf.k, km = min(k, 1) * .5 + max(0, min(k, 3) - 1) * 250 + max(0, k - 3) * .5; $('wo').textContent = `${km.toFixed(1).replace('.', ',')}${NB}km`; }
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = stufe === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 12 : 58; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };

// ---------- Übergang von Bild zu Bild ----------
function schnitt(n, von, hinein) { const c = $('blende'), g = $('gl'); S.setze(); S.male(); c.width = g.width; c.height = g.height; c.getContext('2d').drawImage(g, 0, 0); blende = { t: 0, d: .6, hinein }; blendeZeigen(); S.setzeStufe(n); S.fahr(von, 0); }
function blendeZeigen() { const c = $('blende'); if (!blende) { c.style.opacity = 0; return; } const k = blende.t / blende.d, s = blende.hinein === null ? 1 : blende.hinein ? 1 + k * .9 : 1 - k * .45; c.style.opacity = 1 - k * k * (3 - 2 * k); const x = F.x + F.w / 2, y = F.y + F.h / 2; c.style.transform = `translate(${x - x * s}px,${y - y * s}px) scale(${s})`; }
const WEIT = { karte: 'karteOben', welle: 'welleWeit', zelle: 'zelleWeit', rand: 'randWeit', muster: 'musterWeit', fahrt: 'fahrt', strahl: 'strahlWeit', kopf: 'kopfWeit' };
const amRand = () => WO[4] === 'rand';                                          // Schritt 4 beginnt zwischen zwei Masten
const blick = n => n === 4 && Z.weit && !amRand() ? 'musterWeit' : n === 2 && !Z.w.phase ? 'stimme' : WO[n];
function gehe(n) {
  plan = []; const alt = stufe, vor = n > alt; stufe = n; S.dreh.a %= 6.283; anfang(n, vor); ton.ping(vor ? 240 : 480, 1.1, .05, 'sine', vor ? 2 : .5);
  if (WO[alt] === WO[n] && n !== 6) { S.fahr(blick(n), .8); return zeige(); }
  bereit = false; zeige(); const an = () => { bereit = true; zeige(); if (n === 6) abschluss(); }, ziel = blick(n);
  if (WO[alt] === 'karte' && n === 2) { S.fahr('handyNah', 1.3); spaeter(1.3, () => { schnitt('welle', 'welleWeit', true); S.fahr(ziel, 1.2); spaeter(1.2, an); }); }
  else { schnitt(WO[n], n === 5 ? { ...S.B.fahrt, b: 16, h: 12 } : WEIT[WO[n]], null); S.fahr(ziel, 1.3); spaeter(1.3, an); }
}

function anfang(n, vor) {                                                       // Ausgangslage eines Schritts. Beim Zurückgehen bleibt Geschafftes stehen
  Z.faehrt = 0; umgeschaltet = 0; Z.jetzt = n === 8 ? Z.e : Z.w; if (n === 7) { Object.assign(Z.a, { phase: 0, s: [0, 0], hin: 0, t: 0, traf: false, o: [[2.2, 4.6], [-1.6, 4.9]] }); stelle(.5); } if (n === 8) { Object.assign(Z.e, { d: 1, mal: 1, liste: [], uhr: 0, geht: 0 }); stelle(0); } if (n === 9) { Object.assign(Z.k, { phase: 0, emp: 0, w: 1, art: 0, bruch: false, treffer: false }); stelle(0); }
  if (n === 1 && vor) Object.assign(Z.ruf, { k: 0, r: 0, da: 0 }); if (n === 0) Object.assign(Z.ruf, { k: -1, da: 0 }); if (n === 6 || n === 1 && !vor) Object.assign(Z.ruf, { k: -1, da: 1, pause: .8, r: 0 });
  if (n === 2) { if (vor) Object.assign(Z.w, { phase: 0, gelesen: 0, lauf: -1, wt: 0 }); } if (n === 3) Z.handys = vor ? 1 : 12; if (n === 4) { WO[4] = vor ? 'rand' : 'muster'; if (vor) { Z.farben.fill(1); Z.weit = Z.getippt = Z.rand.phase = 0; } } if (n === 5 && vor) { Z.x = VON; Z.mast = 0; Z.wechsel = 0; fahrtFertig = false; S.B.fahrt.m.x = -4.2; S.xAlt = VON; regle(); }
}

// ---------- Handgriffe ----------
function kippe(i) { const w = Z.w; if (stufe !== 2 || !w.phase || w.lauf >= 0 || !bereit) return; w.bits[i] = 1 - w.bits[i]; if (w.phase === 3) { w.phase = 2; w.gelesen = 0; } ton.ping(w.bits[i] ? 420 : 260, .12, .16, 'triangle', w.bits[i] ? 1.5 : .7); zeige(); }
function farbe(i) { if (stufe !== 4 || amRand() || Z.weit || !bereit) return; Z.getippt++; Z.farben[i] = (Z.farben[i] + 1) % 3; danach(); }
function danach() { const s = stoerungen(); ton.ping([300, 380, 470][Z.farben[0]], .14, .14, 'triangle', 1.2); if (!s) ton.spaeter(.15, () => ton.gut()); zeige(); }
function hilf() { const f = Z.farben.slice(0, 7), W = waben(1).map(muster); let best = null; for (let p = 0; p < 3; p++) for (const q of [1, 2]) { const soll = W.map(m => (p + m * q) % 3), n = soll.filter((v, i) => v !== f[i]).length; if (!best || n < best.n) best = { n, soll }; } const i = f.findIndex((v, i) => v !== best.soll[i]); if (i >= 0) { Z.getippt++; Z.farben[i] = best.soll[i]; danach(); } }
function weiter() { const W = waben(4), f = [0, 0, 0]; W.forEach((w, i) => { if (i < 7) f[muster(w)] = Z.farben[i]; }); W.forEach((w, i) => { Z.farben[i] = f[muster(w)]; }); Z.weit = 1; S.fahr('musterWeit', 2.6); ton.gut(); zeige(); }
function randZu(wo) { WO[4] = wo; bereit = false; zeige(); schnitt(wo, wo === 'rand' ? S.B.muster : { ...S.B.muster, b: 2.6, h: 2.5 }, wo === 'rand'); S.fahr(wo, 1.2); spaeter(1.2, () => { bereit = true; zeige(); }); ton.ping(360, .4, .1, 'sine', 1.5); }      // vom Handy auf der Grenze zu den sieben Zellen und zurück
function regle() { $('reg').value = (Z.x - VON) / (BIS - VON) * 1000; $('reg').setAttribute('aria-valuetext', `Mast ${Z.mast + 1}`); }
function fahre(x) { Z.x = x; const p = MASTEN.map(m => pegel(x - m)), n = wechsel(Z.mast, p); if (n !== Z.mast) { Z.mast = n; Z.wechsel++; umgeschaltet = 2.6; ton.ping(520, .22, .16, 'triangle', 1.5); S.wellen.sende(S.mF[n], 2.2, .9, undefined, 3, 1.4); zeige(); } }
function los() {
  if (!bereit) return; ton.start(); const w = Z.w; if (stufe === 0) { ton.ping(330, .25, .12, 'triangle', 1.3); return gehe(1); } if (stufe === 1) return Z.ruf.da ? gehe(2) : null;
  if (stufe === 2) { if (w.phase === 3) return w.gelesen >= N ? gehe(3) : null; w.phase++; if (w.phase === 1) S.fahr('welle', 1); if (w.phase === 2) w.wt = 0; if (w.phase === 3) { w.gelesen = 0; w.lauf = 0; w.emp = empfange(x => gesendet(w.bits, x), N).map(v => v < 0 ? 1 : 0); } ton.ping(300 + 90 * w.phase, .25, .12, 'triangle', 1.4); return zeige(); }
  if (stufe === 3) { if (Z.handys === 12) return gehe(4); Z.handys = Z.handys === 1 ? 4 : 12; ton.ping(500, .2, .12, 'triangle', .8); return zeige(); } if (stufe === 4 && amRand()) { if (Z.rand.phase === 2) return randZu('muster'); Z.rand.phase++; ton.ping([0, 470, 300][Z.rand.phase], .3, .14, 'triangle', 1.2); if (Z.rand.phase === 2) ton.spaeter(.2, () => ton.gut()); return zeige(); } if (stufe === 4) return Z.weit ? gehe(5) : stoerungen() ? hilf() : weiter();
  if (stufe === 5) { if (fahrtFertig) return gehe(6); Z.faehrt = 1; return zeige(); }
  if (stufe === 7) { const a = Z.a; if (a.phase === 3) return themaAus(); if (a.phase === 2 && !a.traf) { a.hin = 1; return; } a.phase++; a.t = 0; if (a.phase === 2) stelle(.5); ton.ping(330 + 60 * a.phase, .3, .12, 'triangle', 1.4); return zeige(); }
  if (stufe === 8) { const e = Z.e; if (e.mal === 6) return themaAus(); if (e.mal === 1 && e.d < 2.1) { e.geht = 1; return; } e.mal = e.mal === 1 ? 3 : 6; e.liste = []; e.uhr = 9; ton.ping(420, .25, .12, 'triangle', 1.4); return zeige(); }
  if (stufe === 9) { const k = Z.k; if (!k.phase) { k.phase = 1; k.art = 0; k.bruch = k.treffer = false; schnitt('molekuel', 'molekuelWeit', true); S.fahr('molekuel', 1.1); return zeige(); } if (k.art === 2) return k.bruch ? themaAus() : null; k.art++; k.bruch = k.treffer = false; if (k.art === 2) S.licht_[0].t = 0; ton.ping([0, 420, 760][k.art], .3, .12, 'triangle', 1.3); return zeige(); }
  abschluss();
}
function noch() { if (!bereit) return; ton.start(); if (!stufe) { herkunft = 0; return auswahl(); } if (stufe === 1) { Object.assign(Z.ruf, { k: 0, r: 1 }); return zeige(); } if (stufe === 5) { Z.x = VON; Z.mast = 0; fahrtFertig = false; S.xAlt = VON; Z.faehrt = 1; regle(); return zeige(); } }
function zurueck() {
  ton.start(); if (!$('karte').hidden) return ($('karte').querySelector('[data-s=zurueck]') || { click: zu }).click(); if (!stufe) return; const w = Z.w; if (!bereit) { plan = []; blende = null; blendeZeigen(); bereit = true; if (S.wo !== WO[stufe] && !(stufe === 9 && Z.k.phase)) { S.setzeStufe(WO[stufe]); } S.fahr(blick(stufe), 0); }
  if (stufe === 7 && Z.a.phase) { Z.a.phase--; Z.a.traf = false; Z.a.hin = 0; if (Z.a.phase < 2) Z.a.s[0] = 0; Z.a.o[0] = [2.2, 4.6]; stelle((Z.a.s[0] + .72) / 1.44); return zeige(); } if (stufe === 8 && Z.e.mal > 1) { Z.e.mal = Z.e.mal === 6 ? 3 : 1; Z.e.liste = []; Z.e.uhr = 9; return zeige(); } if (stufe === 9 && Z.k.phase) { const k = Z.k; k.bruch = k.treffer = false; if (k.art) k.art--; else { k.phase = 0; schnitt('kopf', 'kopf', false); } return zeige(); } if (stufe > 6) return gehe(herkunft);
  if (stufe === 2 && w.phase) { w.phase--; w.lauf = -1; w.gelesen = 0; w.wt = 9; if (!w.phase) S.fahr('stimme', .9); return zeige(); } if (stufe === 3 && Z.handys > 1) { Z.handys = Z.handys === 12 ? 4 : 1; return zeige(); } if (stufe === 4 && !amRand()) { if (!Z.weit) { Z.rand.phase = 2; return randZu('rand'); } Z.weit = 0; S.fahr('muster', 1.2); return zeige(); } if (stufe === 4 && Z.rand.phase) { Z.rand.phase--; return zeige(); } gehe(stufe - 1);
}

// ---------- Tafel ----------
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Wie weit funkt dein Handy?', antwort: 'Nur bis zum nächsten Mast.', punkte: [['faser', 'Den weiten Weg nimmt dein Anruf als Licht durch Glasfaser.'], ['welle', 'Auf der Funkwelle reisen nur Nullen und Einsen.'], ['mast', 'Unterwegs reicht dich ein Mast an den nächsten weiter.']], mehr: [['mehr', 'Tiefer gehen'], ['vorn', 'Von vorn']] };
const THEMEN = [['Strahlen, die folgen', 7], ['Schwacher Empfang', 8], ['Strahlung im Körper', 9], ['Wer hat es erfunden?', 'wer'], ['Was ist belegt?', 'belegt']]; let herkunft = 6;
function weg() { $('karte').hidden = true; $('karte').classList.remove('ende'); document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); }
function zu() { weg(); if (stufe === 6) return abschluss(); $('eins').focus({ preventScroll: true }); }
function abschluss() { herkunft = 6; ton.gut(); oeffne($('karte'), SCHLUSS, { zurueck: () => { weg(); zurueck(); }, fertig: heim, mehr: auswahl, vorn: () => { weg(); gehe(0); } }); platz(); }
function themaAus() { herkunft ? gehe(6) : auswahl(); }                        // Thema zu Ende: zurück zum Abschluss oder, vom Startbild aus, zur Auswahl
function auswahl() {
  $('karte').innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Tiefer gehen</h2><div class="reihe" id="wahl">${THEMEN.map(([t, n]) => `<button data-n="${n}">${t}</button>`).join('')}</div><div class="reihe"><button class="gold">${stufe === 6 ? 'Zum Abschluss' : 'Schließen'}</button></div>`; tafelAuf(zu);
  for (const b of $('wahl').children) b.onclick = () => { const n = b.dataset.n; if (n === 'wer') return erfinder(); if (n === 'belegt') return belegt(); weg(); gehe(+n); };
}
const ERFINDER = [
  ['1886', 'Heinrich Hertz', 'weist bis 1888 Funkwellen nach. James Clerk Maxwell hatte sie vorhergesagt.'],
  ['1937', 'Alec Reeves', 'hat die Idee, Sprache als Ziffern zu übertragen.'],
  ['1947', 'Douglas Ring und W. Rae Young', 'schlagen vor, das Land in viele kleine Funkzellen zu teilen.'],
  ['1948', 'Claude Shannon', 'berechnet, wie viele Ziffern trotz Rauschen durch eine Leitung passen.'],
  ['1966', 'Charles Kao und George Hockham', 'sagen voraus, dass Licht in sehr reinem Glas weit genug kommt. Kao erhält 2009 den Nobelpreis.'],
  ['1970', 'Amos Joel', 'meldet das Weiterreichen von Zelle zu Zelle zum Patent an.'],
  ['1973', 'Martin Cooper', 'führt in New York den ersten Anruf mit einem Handy. Er ruft einen Konkurrenten an.'],
];
function belegt() {
  const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul>
<li>Masten stehen in Städten einige Hundert Meter auseinander, auf dem Land einige Kilometer. In Deutschland waren Ende 2024 rund 222${NB}000 Funkstationen in Betrieb (Bundesnetzagentur). An einem Mast hängen oft mehrere.</li>
<li>Die Masten sind mit Glasfaser oder mit Richtfunk angebunden, das sind gebündelte Funkstrahlen von Mast zu Mast. Gezeigt ist nur die Glasfaser.</li>
<li>Licht läuft in Glas rund 200${NB}000 Kilometer in der Sekunde. 500${NB}Kilometer dauern also rund 2,5${NB}Tausendstelsekunden, im Bild einige Sekunden. Geräte unterwegs kosten zusätzlich Zeit.</li>
<li>Moderne Sprachverfahren arbeiten mit Stücken von 20${NB}Tausendstelsekunden. Bei 13,2${NB}Kilobit in der Sekunde sind das 264${NB}Ziffern je Stück. Vor dem Senden kommen Verschlüsselung und Zusatzziffern dazu, mit denen der Empfänger Fehler ausbessert.</li>
<li>Eine Ziffer durch Umdrehen der Welle zu senden, ist das einfachste echte Verfahren (Zweiphasenumtastung). Bei gutem Empfang nutzen Netze feinere Stufen und packen mehrere Ziffern auf einmal auf die Welle. Eine echte Welle schwingt je Ziffer viel öfter als hier zweimal.</li>
<li>Im 4G-Netz ist ein Feld 180${NB}Kilohertz breit und eine Tausendstelsekunde lang. Auf einem 20${NB}Megahertz breiten Kanal passen 100${NB}Felder nebeneinander, also 100${NB}000 in der Sekunde. Echte Masten verteilen sie nicht reihum, sondern nach Empfang und Bedarf.</li>
<li>Kommen zwei gleich starke Signale auf derselben Frequenz an, kann das Handy sie nicht trennen. In Wirklichkeit sieht man dann kein Bildergemisch: Der Empfang bricht ab oder wird sehr langsam. Die Blume im Bild macht die Störung nur sichtbar.</li>
<li>Das Dreifarbenmuster zeigt die Grundidee der Funkzellen, mit der die ersten Netze gebaut wurden. Heutige Netze nutzen in jeder Zelle alle Frequenzen. Dafür sprechen sich Nachbarmasten am Zellrand ab. Echte Zellen sind keine sauberen Sechsecke.</li>
<li>Das Netz reicht dich erst weiter, wenn der neue Mast deutlich stärker ist, hier um das Doppelte. Sonst ginge es an der Grenze ständig hin und her. Probiere es aus: Auf dem Rückweg wechselt das Auto an einer anderen Stelle.</li>
<li>5G-Masten haben oft 64 und mehr kleine Antennen in einer Platte und schwenken damit Strahlen in Bruchteilen von Tausendstelsekunden. Die Wellen am Boden sind im Bild aus acht Antennen wirklich ausgerechnet, bei gleicher Gesamtleistung. Mit zwei Strahlen bekommt jeder die Hälfte davon.</li>
<li>Rauschen und Lesefehler werden im Bild echt gewürfelt und gerechnet. Heutige Netze wiederholen nicht einfach, sie senden geschickt gewählte Zusatzziffern. Der Preis ist derselbe: weniger Tempo. Eine 23${NB}Zentimeter dicke Betonwand schwächt Funk bei 3,5${NB}Gigahertz auf etwa ein Achtzigstel. Das wirkt, als wäre der Mast dreieinhalbmal so weit weg.</li>
<li>Gesichert ist beim Handyfunk eine Wirkung: Er erwärmt ein wenig. Rechnungen mit Kopfmodellen ergeben im Gehirn höchstens 0,1 bis 0,2${NB}Grad, an der Haut etwas mehr. Bei 3${NB}Gigahertz sinkt die Wirkung nach rund 1,6${NB}Zentimetern auf gut ein Drittel. Der Grenzwert am Kopf ist 2${NB}Watt je Kilogramm Gewebe.</li>
<li>Eine Auswertung von 63${NB}Studien im Auftrag der Weltgesundheitsorganisation (2024) fand für Handys am Kopf wahrscheinlich kein erhöhtes Risiko für Hirntumore. Zu Sendemasten gibt es weniger Studien, dort ist die Aussage unsicherer. Geforscht wird weiter.</li>
<li>Verglichen sind Funk mit 3,5${NB}Gigahertz, rotes Licht mit 700${NB}Nanometern und UV-Licht mit 300${NB}Nanometern. Das Wackeln der Punkte und Atome ist stark übertrieben, die Atomkette ist frei erfunden. Auch viele Lichtteilchen auf einmal brechen beim Funk keine Bindung, sie wärmen nur stärker.</li>
<li>Funkwellen und das Licht in der Glasfaser sind unsichtbar. Rötlich steht hier für wenig Energie, bläulich für mehr. Handys, Autos und Masten sind gegenüber der Landschaft stark vergrößert, die Stimmkurve ist gezeichnet.</li></ul><div class="reihe"><button class="gold">Zur Auswahl</button></div>`;
  tafelAuf();
}
function erfinder() { $('karte').innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Wer hat es erfunden?</h2>${namen(ERFINDER)}<div class="reihe"><button class="gold">Zur Auswahl</button></div>`; tafelAuf(); }
function tafelAuf(danach = auswahl) { const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', k.querySelector('h2').textContent); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); for (const x of k.querySelectorAll('button')) x.onclick = danach; platz(); }
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#eins') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 1.5 && S.nach.guete > 1) { S.nach.guete = 0; traege = 0; } else if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); laufe(dt); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt);
}
function laufe(dt) {
  const r = Z.ruf, w = Z.w;
  if (stufe === 7) { const a = Z.a, soll = i => a.o[i][0] / hypot(...a.o[i]); if (a.phase === 2 && a.hin) { a.s[0] += max(-dt * .45, min(dt * .45, soll(0) - a.s[0])); stelle((a.s[0] + .72) / 1.44); if (abs(a.s[0] - soll(0)) < .002) a.hin = 0; } if (a.phase === 3) { a.t += dt; a.o = [[2.2 * Math.cos(a.t * .35), 4.6], [-1.9 * Math.cos(a.t * .35 + .5 * Math.sin(a.t * .2)), 4.9 - .5 * Math.sin(a.t * .4)]]; for (const i of [0, 1]) a.s[i] += (soll(i) - a.s[i]) * (1 - exp(-dt * 8)); }      // Die Handys gehen umher, die Strahlen folgen
    a.wert = [0, 1].map(i => feld(a.o[i][0], a.o[i][1], a.s[i], a.phase ? 8 : 1) * (a.phase > 2 ? .5 : 1)); if (a.phase === 2) { messwert(); if (!a.traf && a.wert[0] > 7) { a.traf = true; ton.gut(); zeige(); } } }
  if (stufe === 8) { const e = Z.e; if (e.geht) { e.d = min(2.8, e.d + dt * .5); stelle((e.d - 1) / 1.8); messwert(); satz(text()); if (e.d >= 2.8) { e.geht = 0; e.liste = []; zeige(); } } e.a = amplitude(e.d); if ((e.uhr += dt) > .9) { e.uhr = 0; for (let i = 0; i < N; i += e.mal) { const b = Math.random() < .5 ? 0 : 1; for (let k = 0; k < e.mal; k++) e.bits[i + k] = b; } for (let i = 0; i < 9; i++) { const [x, y] = zufallsPaar(); e.stoer[i * 2] = x * RAUSCH; e.stoer[i * 2 + 1] = y * RAUSCH; }
      const P = 2 * Math.PI, st = empfange(x => { const i = min(N - 1, Math.floor(x)), u = x - i; return e.a * gesendet(e.bits, x) + e.stoer[i * 3] * Math.sin(P * SCHWINGUNGEN * u) + e.stoer[i * 3 + 1] * Math.sin(P * (SCHWINGUNGEN + 1) * u) + e.stoer[i * 3 + 2] * Math.sin(P * (SCHWINGUNGEN * 2 + 3) * u); }, N); e.emp = lies(st, e.mal); for (let i = 0; i < N; i += e.mal) e.liste.push(e.emp[i] === e.bits[i] ? 0 : 1); e.liste = e.liste.slice(-60); fehler(); $('wert').classList.toggle('falsch', quote() > .04); } }
  if (stufe === 9 && Z.k.treffer && !Z.k.bruch) { Z.k.bruch = true; ton.ping(900, .5, .16, 'triangle', .3); zeige(); auftritt($('eins')); }
  if (stufe === 1 || stufe === 6) { if (r.k >= 0) { const a = Math.floor(r.k); r.k += dt / (a === 0 || a === 3 ? LUFT : GLAS); const b = Math.floor(r.k); if (a !== b) { ton.ping([0, 700, 820, 520, 660][b], .2, .1, 'triangle', 1.3); if (r.k >= 4) { r.k = -1; r.pause = 3; const erst = !r.da; r.da = 1; if (stufe === 1) { zeige(); if (erst) { ton.gut(); auftritt($('eins')); } } } else if (stufe === 1 && bereit) satz(text()); } if (stufe === 1) strecke(); } else if (r.da && (r.pause -= dt) < 0) { r.k = 0; r.r = 1 - r.r; if (stufe === 1) zeige(); } }      // Das Gespräch geht von selbst weiter
  if (stufe === 2 && w.lauf >= 0) { w.lauf += dt / .62; const g = min(N, Math.floor(w.lauf)); if (g > w.gelesen) { w.gelesen = g; ton.ping(w.emp[g - 1] ? 520 : 390, .12, .13, 'triangle'); } if (w.lauf >= N) { w.lauf = -1; ton.gut(); zeige(); auftritt($('eins')); } }
  if (stufe === 5) { if (umgeschaltet > 0 && (umgeschaltet -= dt) <= 0) { umgeschaltet = 0; satz(text()); } if (Z.faehrt) { const v = 1.25 * min(1, .25 + (Z.x - VON) * 1.2, .15 + (BIS - Z.x) * 1.2); fahre(min(BIS, Z.x + v * dt)); regle(); if (Z.x >= BIS - .02) { Z.faehrt = 0; fahrtFertig = true; umgeschaltet = 0; zeige(); auftritt($('eins')); } } }
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt am Teil, immer ganz im Bild
  const feld = $('schilder'); for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = l.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 8, h = w.offsetHeight / 2, x = max(F.x + b, min(F.x + F.w - b, o.tx)), y = max(F.y + h, min(F.y + F.h - h - 2, o.ty)), dx = x - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
const chips = [0, 1, 2].map(i => { const e = Object.assign(document.createElement('div'), { className: 'pegel', innerHTML: `<span>Mast ${i + 1}</span><div>${[7, 10, 13, 16, 20].map(h => `<i style="height:${h}px"></i>`).join('')}</div>` }); $('schilder').append(e); return e; }), achsen = ['Zeit →', '↑ Frequenz'].map(t => { const e = Object.assign(document.createElement('div'), { className: 'achse', textContent: t }); $('schilder').append(e); return e; });
function anzeigen(da) {
  chips.forEach((e, i) => { const an = da && stufe === 5, p = an && S.ort(S.mF[i].x, S.mF[i].y + .35, S.mF[i].z), drin = an && p.x > F.x - 10 && p.x < F.x + F.w + 10; e.style.visibility = drin ? 'visible' : 'hidden'; if (!drin) return; const b = e.offsetWidth / 2 + 4; e.style.transform = `translate(${max(F.x + b, min(F.x + F.w - b, p.x))}px,${max((p.x < 175 ? 52 : F.y) + e.offsetHeight, p.y)}px) translate(-50%,-100%)`; e.classList.toggle('aktiv', i === Z.mast); const n = balken(pegel(Z.x - MASTEN[i])); [...e.lastChild.children].forEach((q, j) => q.classList.toggle('an', j < n)); });
  achsen.forEach((e, i) => { const an = da && stufe === 3; e.style.visibility = an ? 'visible' : 'hidden'; if (!an) return; const p = S.gitter.localToWorld(S.gitter.position.clone().set(i ? -3.65 : 3.6, i ? 1.05 : -1.05, .1)), q = S.ort(p.x, p.y, p.z); e.style.transform = `translate(${q.x}px,${q.y}px) translate(${i ? '0,-110%' : '-100%,15%'})`; });
}
function male() { S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); const da = bereit && $('karte').hidden && !S.fahrt; schilder(da && (stufe !== 1 || Z.ruf.k < 0) ? S.orte(Z) : {}); anzeigen(da || stufe === 5 && bereit); }
$('eins').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck; $('reg').oninput = e => { ton.start(); Z.faehrt = 0; const zu_ = VON + (BIS - VON) * e.target.value / 1000, n = Math.ceil(abs(zu_ - Z.x) / .1), von = Z.x; if (stufe !== 5) return schiebe(e.target.value / 1000); for (let i = 1; i <= n; i++) fahre(von + (zu_ - von) * i / n); if (Z.wechsel >= 2) fahrtFertig = true; zeige(); };
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.5, min(1, q.b + dy * .005)); } });
  g.addEventListener('pointerup', e => { if (q && !q.zog && bereit) { ton.start(); const i = stufe === 2 || stufe === 4 ? S.bei(e.clientX, e.clientY) : -1; if (i >= 0) stufe === 2 ? kippe(i) : farbe(i); } q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger, Tippen auf Ziffern und Zellen

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); $('eins').disabled = false; zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
