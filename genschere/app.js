// Ablauf: Leitstück wählen, der Schere beim Abklopfen zusehen, einrasten lassen, schneiden, die Reparatur der Zelle wählen und sehen, was aus der Anleitung wird. Danach ist alles frei. Nichts wird gespeichert.
import * as G from './genetik.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, round, floor, random } = Math, NB = '\u00a0', C = document.body.classList;
const ALLE = ['start', 'suche', 'treffer', 'schnitt', 'repariert', 'frei', 'frei-schnitt'];
let jagd = false;      // im freien Teil: die Schere darf auch an die fast passende Stelle
const ton = new Ton(); let S, z = 'start', sperre = 0, tipp = '', offen = false, leit = null, lauf = null, gepruefte = 0, stelle = null, art = '', folge = null, alt = 0;

// ---------- Anzeige ----------
function satz(t) { if (t === tipp) return; const e = $('satz'), h = e.offsetHeight; tipp = t; e.innerHTML = `<p>${t}</p>`; if (e.offsetHeight !== h) platz(); }
function knopf(t, geht = true) { const k = $('los'); C.toggle('m-los', !!t); if (t) k.textContent = t; k.setAttribute('aria-disabled', !geht); platz(); }
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in ERFINDER
const WER = { start: 'Genschere: Emmanuelle Charpentier und Jennifer Doudna, 2012', suche: 'Wozu das PAM da ist: Francisco Mojica u. a., 2009', schnitt: 'Schnitt im Reagenzglas: Martin Jinek u. a., 2012', repariert: 'In menschlichen Zellen: Feng Zhang und George Church, 2013' };
function zustand(n) { z = n; for (const s of ALLE) C.toggle('z-' + s, s === n); C.toggle('idle', n === 'start'); C.toggle('frei', n === 'frei' || n === 'frei-schnitt'); wer(jagd ? '' : WER[n]); weit($('unten'), jagd || ALLE.indexOf(n) > 4 ? null : ALLE.indexOf(n) / 5); platz(); }
function werte(n) { const an = n !== null; $('werte').hidden = !an; if (an) { $('wn').textContent = n; $('wt').textContent = G.suchdauer(n).toFixed(2).replace('.', ',') + NB + 's'; } platz(); }
const lupe = t => { $('lupe').textContent = t; };
const sieh = t => $('gl').setAttribute('aria-label', t);

// Buchstabenband: ein Fenster aus dem Erbgut, PAM gelb, die getroffene Stelle grün, nach dem Flicken in Dreiergruppen
function band(s, von, bis, { pam, ziel, neu, dreierAb, falsch } = {}) {
  C.add('m-text'); let h = '', vor = '';
  for (let i = von; i < bis; i++) {
    const k = [];
    if (pam && i >= pam[0] && i < pam[1]) k.push('pam');
    if (ziel && i >= ziel[0] && i < ziel[1]) k.push(falsch && falsch.includes(i) ? 'weg' : 'ziel');
    if (neu && i >= neu[0] && i < neu[1]) k.push('neu');
    if (dreierAb !== undefined && i >= dreierAb) { const n = floor((i - dreierAb) / 3), g = s.slice(dreierAb + n * 3, dreierAb + n * 3 + 3); if (['TAA', 'TAG', 'TGA'].includes(g)) k.push('stopp'); if ((i - dreierAb) % 3 === 2) k.push('grp'); }
    h += `<b class="${k.join(' ')}">${s[i]}</b>`;
  }
  $('buchstaben').classList.toggle('eng', bis - von > 26); $('buchstaben').innerHTML = vor + h; $('buchstaben').setAttribute('aria-label', 'Erbgut: ' + s.slice(von, bis)); platz();
}
const bandAus = () => { C.remove('m-text'); platz(); };

// Vergleich: oben die Buchstaben des Erbguts samt PAM, darunter das Leitstück. Passende grün, unpassende rot. So sieht man, warum sie loslässt oder einrastet.
function vergleich(p, u) {
  C.add('m-text'); const pam = G.pamText(S.erb.oben, p), e = $('buchstaben');
  let o = '', l = '';
  for (let k = 0; k < 20; k++) { const gut = u.stueck[k] === leit.s[k]; o += `<b>${u.stueck[k]}</b>`; l += `<b class="${gut ? 'ziel' : 'weg'}">${leit.s[k]}</b>`; }
  e.classList.add('eng'); e.classList.add('zwei');
  e.innerHTML = `<div><i>Erbgut</i>${o}<b class="pam">${pam}</b></div><div><i>Leitstück</i>${l}<b class="leer">···</b></div>`;
  e.setAttribute('aria-label', `Erbgut ${u.stueck} ${pam}, Leitstück ${leit.s}, ${u.fehler.length} Buchstaben passen nicht`); platz();
}

// ---------- Schritte ----------
function start(fokus) {
  S.leer(); S.farbeAlle(); S.rna.visible = false; S.heile(.01); S.luecke = 0; leit = null; stelle = null; art = ''; gepruefte = 0; folge = null;
  zustand('start'); werte(null); bandAus(); lupe(''); S.setzeSchere(S.erb.ziel + 26, 1, 5.5); S.blickAuf(S.posMitte(S.erb.ziel + 8), 24, 11);
  sieh('Eine lange Doppelhelix aus Erbgut, darüber schwebt die Genschere: zwei weiche Lappen mit einer Rinne für die DNA');
  satz('Oben die Schere, unten das Erbgut. Gib ihr ein Leitstück mit!'); knopf('Leitstück einsetzen'); if (fokus) $('los').focus({ preventScroll: true });
}
function wahl() {
  karte(`<h2>Welches Leitstück passt?</h2><p>Gesucht ist diese Stelle im Erbgut:</p><p><code class="ziel">${G.ZIEL}</code></p>
<p>Das Leitstück trägt dieselbe Buchstabenfolge wie die gesuchte Stelle. Vergleich selbst!</p>
<div class="wahl">${G.LEITSTUECKE.map(l => `<button data-l="${l.id}"><b>${l.name}</b><code>${l.s}</code></button>`).join('')}</div>`);
}
function suche(gewaehlt) {
  if (gewaehlt) leit = gewaehlt; zustand('suche'); S.rna.visible = true; S.farbeAlle(); gepruefte = 0; werte(0); bandAus(); lupe('stark vergrößert und verlangsamt');
  sieh('Die Genschere springt durch die Zelle und hält kurz an Stellen, an denen zwei G nebeneinander stehen');
  const passt = S.pam.filter(p => G.pruefe(S.erb.oben, p, leit.s).fehler.length === 0), rest = S.pam.filter(p => !passt.includes(p));
  folge = mische(rest).slice(0, 13); if (passt.length) folge.push(passt[0]); folge.push(...mische(rest).slice(13, 40));
  satz('Sie liest nicht. Sie probiert – und nur dort, wo zwei G nebeneinander stehen.'); knopf(''); naechste();
}
const mische = a => a.map(x => [random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
function naechste() {
  if (z !== 'suche') return; const p = folge.shift();
  if (!p) { bandAus(); satz(`${gepruefte} Stellen abgeklopft, keine passt. Dieses Leitstück findet hier nichts.`); knopf('Anderes Leitstück'); auftritt($('los')); return; }
  const langsam = gepruefte < 3;
  stelle = p; S.springe(p, langsam ? .8 : .45 + random() * .2, () => {
    if (z !== 'suche') return; const u = G.pruefe(S.erb.oben, p, leit.s); gepruefte++; werte(gepruefte); ton.tick();
    S.blickAuf(S.posMitte(p.i - 6), langsam ? 16 : 24, langsam ? 9 : 11);
    if (u.fehler.length === 0) return treffer(p, u);
    const nah = u.fehler[u.fehler.length - 1];                                   // der Fehler, der dem PAM am nächsten liegt
    S.oeffne(p, langsam ? .5 : .18, langsam ? .5 : .22, () => {
      vergleich(p, u);
      if (langsam) satz(gepruefte === 1 ? 'Zwei G: Sie hält an und legt ihr Leitstück an das Erbgut.' : nah < 3 ? 'Schon neben dem PAM passt es nicht. Sie lässt sofort los.' : `${u.fehler.length} von 20 passen nicht. Sie lässt los.`);
      else if (gepruefte === 4) satz('So geht das weiter, Stelle für Stelle.');
      else if (u.nah && u.fehler.length <= 4) satz(`Fast! ${u.fehler.length} Buchstaben passen nicht, und zwar dicht am PAM.`);
      S.dann(langsam ? 2.2 : .45, () => { }, () => S.schliesse(p, langsam ? .3 : .18, naechste));
    });
  });
}
function treffer(p, u) {
  zustand('treffer'); stelle = p; ton.plopp(true); lupe('stark vergrößert und verlangsamt');
  satz('Alle 20 passen! Die Schere rastet ein und trennt die Helix auf.');
  vergleich(p, u);
  sieh('Die Schere hat eingerastet: Die Doppelhelix ist aufgetrennt, das Leitstück liegt am Erbgut an, 20 Sprossen leuchten grün');
  S.blickAuf(S.posMitte(p.i - 8), 10, 7); S.oeffne(p, 1, 1.9, () => { knopf('Schneiden'); auftritt($('los')); });
}
function schneiden() {
  zustand('schnitt'); const c = G.schnittstelle(stelle); ton.knack();
  satz('Zwei Schneiden sitzen in der Schere, je eine pro Strang: glatt durch, drei Buchstaben vor dem PAM.');
  sieh('Beide Stränge sind glatt durchtrennt, die Enden stehen auseinander');
  band(S.erb.oben, stelle.vor - 3, stelle.i + 4, { pam: [stelle.i, stelle.i + 3], ziel: [stelle.vor, stelle.vor + 20] });
  S.schneide(stelle, 1.6, () => { satz('Der Strang ist durch. Was macht die Zelle damit?'); knopf('Die Zelle flickt'); auftritt($('los')); });
}
function flickWahl() {
  karte(`<h2>Wie wird geflickt?</h2><p>Die Zelle klebt die Enden sofort wieder zusammen. Mit einer passenden Vorlage kann sie die Stelle auch genau nach Plan neu aufbauen.</p>
<div class="wahl"><button data-f="dazu"><b>Ohne Vorlage</b><span>Die Zelle klebt die Enden zusammen, so gut es geht.</span></button>
<button data-f="vorlage"><b>Mit Vorlage</b><span>Wir legen ein passendes Stück DNA dazu.</span></button></div>`);
}
function flicke(a) {
  art = a; zustand('repariert'); const r = G.reparatur(S.erb.oben, stelle, a), c = G.schnittstelle(stelle);
  S.blickAuf(S.posMitte(c - 2), 13, 8); S.loesen(1.4);                                                                // die Schere lässt los, die Helix schließt sich wieder
  S.heile(1.4, () => {
    S.schliesse(stelle, .5, () => { const f = a === 'dazu' ? '#ffc52e' : '#9fd0ff'; for (const k of a === 'dazu' ? [c] : [c - 3, c - 2, c - 1]) { S.farbe(k, 1, f); S.farbe(k, -1, f); } });
    const ab = stelle.vor + 2, stopp = G.stoppNach(r.oben.slice(ab));      // in diesem Leserahmen liest die Zelle dieses Gen
    band(r.oben, ab, stelle.i + 8, { neu: r.geaendert, pam: [stelle.i + (a === 'dazu' ? 1 : 0), stelle.i + 3 + (a === 'dazu' ? 1 : 0)], dreierAb: ab });
    if (a === 'dazu') { satz(`Ein Buchstabe zu viel: ${r.buchstabe}. Alle Dreiergruppen verschieben sich, nach ${stopp} Gruppen steht Stopp.`); ton.nein(); }
    else { satz('Nach Vorlage neu aufgebaut: drei Buchstaben, die Gruppen bleiben im Takt.'); ton.fertig(); }
    knopf('Was heißt das?'); auftritt($('los'));
  });
  sieh(a === 'dazu' ? 'Die Enden sind wieder zusammen, ein Buchstabe steht zu viel darin' : 'Die Lücke ist nach Vorlage neu aufgebaut');
}
function erklaerung() {
  if (!stelle) stelle = S.pam.find(q => q.strang === 1 && q.vor === S.erb.ziel) || S.pam[0];
  const r = G.reparatur(S.erb.oben, stelle, art || 'dazu'), s = G.stoppNach(r.oben.slice(stelle.vor + 2));
  karte(`<h2>So arbeitet die Genschere</h2>
<ul><li><b>Suchen:</b> Die Schere liest das Erbgut nicht durch. Sie stößt blind dagegen und hält nur dort an, wo zwei G nebeneinander stehen. Dieses kurze Zeichen heißt <b>PAM</b>. Erst dann vergleicht sie 20 Buchstaben mit ihrem Leitstück.</li>
<li><b>Prüfen:</b> Passt etwas nicht, lässt sie nach weniger als einer dreißigstel Sekunde wieder los. In einer Bakterienzelle dauert es deshalb im Mittel rund <b>sechs Stunden</b>, bis sie ihre Stelle gefunden hat.</li>
<li><b>Schneiden:</b> Passen alle 20, schneidet sie beide Stränge glatt durch, drei Buchstaben vor dem PAM.</li>
<li><b>Ändern:</b> Geändert wird nicht durch die Schere, sondern durch die <b>Reparatur</b> der Zelle. Ohne Vorlage bleibt meist ein Buchstabe zu viel oder zu wenig zurück: Die Zelle liest in Dreiergruppen, alle folgenden Gruppen verrutschen${s >= 0 && art === 'dazu' ? `, und schon nach ${s} Gruppen steht ein Stopp` : ''} – das Gen ist aus. Mit Vorlage lässt sich die Stelle gezielt neu schreiben.</li>
<li><b>Woher sie kommt:</b> Bakterien wehren damit Viren ab. Das PAM ist ihr Schutz vor sich selbst: In ihrem eigenen Gedächtnis steht kein PAM, darum schneiden sie sich nicht selbst.</li></ul>
<div class="reihe"><button class="gold" data-t="ende">Zum Schluss</button><button data-t="namen">Wer hat es entdeckt?</button><button data-t="echt">Was ist belegt?</button></div>`);
}
const ERFINDER = [
  ['1987', 'Yoshizumi Ishino und Mitarbeiter', 'stoßen in Bakterien auf seltsam wiederholte Stücke im Erbgut. Wozu sie da sind, weiß noch niemand.'],
  ['2005', 'Francisco Mojica', 'erkennt: Dazwischen stecken Stücke von Viren. Bakterien wehren sich damit.'],
  ['2012', 'Emmanuelle Charpentier und Jennifer Doudna', 'zeigen mit Martin Jinek und anderen, dass man die Schere auf jede gewünschte Stelle lenken kann. 2020 erhalten beide den Nobelpreis.'],
  ['2012', 'Virginijus Šikšnys', 'kommt in Litauen unabhängig zu ähnlichen Ergebnissen. Seine Arbeit erscheint etwas später.'],
  ['2013', 'Feng Zhang und George Church', 'setzen die Schere mit ihren Gruppen in menschlichen Zellen ein. Um die Patente wird bis heute gestritten.'],
];
const BELEGT = `<h2>Was ist belegt?</h2><ul class="echt">
<li><b>Der Bau</b> von Cas9 mit Leitstück und DNA ist aus Strukturaufnahmen bekannt (Nishimasu u. a. 2014, Anders u. a. 2014). Unser Modell gibt nur die grobe Form wieder: zwei Lappen mit einer Rinne. Größen stimmen: Die Schere ist rund 10 nm groß, die Doppelhelix 2 nm dick, ein Basenpaar 0,34 nm.</li>
<li><b>PAM und Schnitt:</b> Cas9 braucht neben der Zielstelle das kurze Zeichen NGG und schneidet beide Stränge drei Basenpaare davor (Jinek u. a. 2012; Anders u. a. 2014).</li>
<li><b>Die Suche</b> wurde an lebenden Bakterien vermessen: unter 30 ms je geprüfter Stelle, im Mittel rund 6 Stunden bis zum Treffer (Jones u. a. 2017).</li>
<li><b>Fehler nahe am PAM</b> wiegen schwerer als Fehler am anderen Ende des Leitstücks (Hsu u. a. 2013). Darum lässt unsere Schere bei Leitstück C los.</li>
<li><b>Der Flicken:</b> Am häufigsten bleibt ein einzelner Buchstabe zu viel zurück, abgeschrieben vom vierten Buchstaben vor dem PAM. Der Fehler ist dadurch in Zellen sogar vorhersagbar.</li>
<li><b>Vereinfacht:</b> Unser Erbgut-Stück hat 240 Buchstaben statt 3 Milliarden, die Schere springt sichtbar langsam, und sie springt im Bild nur hin und her statt frei in alle Richtungen.</li></ul>
<small>Quellen: Jinek u. a., Science 337 (2012) 816. Anders u. a., Nature 513 (2014) 569. Nishimasu u. a., Cell 156 (2014) 935. Hsu u. a., Nature Biotechnology 31 (2013) 827. Jones u. a., Science 357 (2017) 1420.</small><div class="reihe"><button class="gold" data-t="zurueck">Zurück</button></div>`;

// Die fast passende Stelle: zwei Buchstaben anders, aber weit weg vom PAM. Die Schere schneidet trotzdem.
function fehlschnitt() {
  if (!leit) leit = G.LEITSTUECKE[0]; jagd = true; zustand('suche'); S.leer(); S.farbeAlle(); S.rna.visible = true; bandAus(); werte(null);
  const p = S.pam.find(q => q.strang === 1 && q.vor === S.erb.fast); if (!p) return frei();
  const u = G.pruefe(S.erb.oben, p, leit.s); stelle = p; satz('Woanders im Erbgut: Hier passen 18 von 20.');
  S.blickAuf(S.posMitte(p.i - 8), 10, 7); S.springe(p, .9, () => {
    S.oeffne(p, 1, 1.8, () => {
      zustand('treffer'); ton.plopp(true);
      vergleich(p, u);
      satz(`Zwei Buchstaben passen nicht – aber weit weg vom PAM. Das reicht ihr.`);
      knopf('Hier schneiden'); auftritt($('los'));
    });
  });
}
const THERAPIE = `<h2>Was man heute damit macht</h2>
<ul><li><b>Sichelzellkrankheit:</b> Ein falscher Buchstabe im Bauplan des roten Blutfarbstoffs verformt die roten Blutkörperchen zu Sicheln. Sie bleiben in feinen Gefäßen stecken, das tut sehr weh.</li>
<li><b>Der Trick:</b> Die zugelassene Behandlung bessert diesen falschen Buchstaben gar nicht aus. Sie schneidet an einer ganz anderen Stelle, an einem <b>Schalter</b>. Der schaltet nach der Geburt den Blutfarbstoff ab, den wir als Ungeborene hatten. Ist der Schalter kaputt, läuft dieser alte Blutfarbstoff weiter – und der sichelt nicht.</li>
<li><b>So läuft es ab:</b> Man holt Blutstammzellen aus dem Körper, schneidet außerhalb, und gibt sie zurück. Im Körper selbst wird nicht geschnitten.</li>
<li><b>Wie gut wirkt es:</b> In der entscheidenden Studie blieben 29 von 30 Behandelten mindestens ein Jahr lang ohne schwere Schmerzkrise, alle 30 ohne Krankenhausaufenthalt deswegen. Zugelassen ist die Behandlung seit Dezember 2023.</li>
<li><b>Und die Grenzen:</b> Die Vorbehandlung ist hart, die Behandlung sehr teuer, und Fehlschnitte lassen sich nie ganz ausschließen. 2023 fand man sogar eine Genvariante, die bei Menschen afrikanischer Herkunft häufig ist und erst eine zusätzliche Fehlschnittstelle schafft – bei denen also, um die es hier geht.</li></ul>
<small>Quellen: Frangoul u. a., N Engl J Med 390 (2024) 1649. Cancellieri u. a., Nature Genetics 55 (2023) 34. EMA und FDA, Zulassungen Dezember 2023 bis Februar 2024.</small><div class="reihe"><button class="gold" data-t="zurueck2">Zurück</button></div>`;

function frei() {
  zustand('frei'); jagd = false; $('karte').hidden = true; tafel(); knopf(''); satz('Jetzt du: anderes Leitstück, Fehlschnitt ansehen, oder was man heute damit macht.'); $('anderes').focus({ preventScroll: true });
}

// ---------- Tafeln ----------
function tafel() { offen = !$('karte').hidden; C.toggle('tafelauf', offen); sperre = performance.now() + (offen ? 600 : 300); }
function karte(h) { const K = $('karte'); K.classList.remove('ende'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<h2>', '<h2 id="karte-titel">'); K.hidden = false; K.scrollTop = 0; tafel(); K.focus({ preventScroll: true }); }
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Wie findet die Schere die eine Stelle?', antwort: 'Sie probiert, bis ihr Leitstück passt.', punkte: [['ziel', 'Sie stößt überall an und hält nur, wo zwei G nebeneinander stehen.'], ['brechen', 'Passen dort die 20 Buchstaben, schneidet sie beide Stränge durch.'], ['kreislauf', 'Die Zelle flickt den Schnitt. Erst dabei ändert sich das Erbgut.']], mehr: [['frei', 'Selbst ausprobieren'], ['heil', 'Was man damit macht'], ['namen', 'Wer hat es entdeckt?']] };
let amEnde = false; const raus = f => { amEnde = false; zu(); f?.(); };
const NAMEN = () => karte(`<h2>Wer hat es entdeckt?</h2>${namen(ERFINDER)}<div class="reihe"><button class="gold" data-t="zurueck">Zurück</button></div>`);
function abschluss() { amEnde = true; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, frei: () => raus(frei), heil: () => karte(THERAPIE), namen: NAMEN }); tafel(); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; tafel(); $(C.contains('frei') ? 'warum' : 'los').focus({ preventScroll: true }); }
$('karte').addEventListener('click', e => {
  if (e.target.closest('.zu')) return zu(); const b = e.target.closest('[data-l],[data-f],[data-t]'); if (!b || performance.now() < sperre) return; sperre = performance.now() + 350; ton.tupf();
  if (b.dataset.l) { $('karte').hidden = true; tafel(); return suche(G.LEITSTUECKE.find(l => l.id === b.dataset.l)); }
  if (b.dataset.f) { $('karte').hidden = true; tafel(); return flicke(b.dataset.f); }
  const t = b.dataset.t; if (t === 'ende') abschluss(); else if (t === 'echt') karte(BELEGT); else if (t === 'namen') NAMEN(); else if (t === 'zurueck') amEnde ? abschluss() : erklaerung(); else if (t === 'zurueck2') zu();
});

// ---------- Bedienung ----------
const geht = id => $(id).getAttribute('aria-disabled') !== 'true';
const frisch = (id, f) => { $(id).onclick = () => { if (performance.now() < sperre || !geht(id) || offen) return; sperre = performance.now() + 350; ton.start(); f(); }; };
frisch('los', () => {
  if (z === 'start') return wahl();
  if (z === 'suche') return wahl();
  if (z === 'treffer') return schneiden();
  if (z === 'schnitt') return flickWahl();
  if (z === 'repariert') return erklaerung();
});
function zurueck() {
  S.leer();
  if (z === 'suche') return start(true);
  if (z === 'treffer') { S.schliesse(stelle, .3); return suche(leit); }
  if (z === 'schnitt') { S.heile(.5); return treffer(stelle, G.pruefe(S.erb.oben, stelle, leit.s)); }
  if (z === 'repariert') { S.schneide(stelle, .5); zustand('schnitt'); satz('Der Strang ist durch. Was macht die Zelle damit?'); return knopf('Die Zelle flickt'); }
  if (C.contains('frei')) return start(true);
}
frisch('zurueck', zurueck); frisch('ende', abschluss);
frisch('anderes', wahl); frisch('nochmal', () => { if (stelle) schneiden(); }); frisch('warum', erklaerung); frisch('neu', () => start(true));
frisch('fehlschnitt', fehlschnitt); frisch('therapie', () => karte(THERAPIE));
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); });
{ const p = new Map(), g = $('gl'); g.addEventListener('pointerdown', e => { if (offen) return; p.set(e.pointerId, { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }); g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => { const q = p.get(e.pointerId); if (q && p.size === 1) { S.dreh.a = max(-1.2, min(1.2, q.a - (e.clientX - q.x) * .006)); S.dreh.b = max(-.5, min(.7, q.b + (e.clientY - q.y) * .005)); } }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => p.delete(e.pointerId)); }

// ---------- Bild ----------
function platz() { const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > W * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 52 : t.bottom + 2; S?.groesse(W, H, quer ? { x: 0, y: 44, w: u.left, h: H - 54 } : { x: 0, y: a, w: W, h: max(150, u.top - a - 4) }); }
function bewege(dt) { S?.schritt(dt); }
function zeichne() {
  S?.male(); if (!S || offen) return;
  const u = $('unten').getBoundingClientRect(), quer = u.left > 20, o = S.schilder();
  beschrifte($('schilder'), o, { l: 12, r: quer ? u.left - 6 : innerWidth, o: quer ? 116 : 72, u: (quer ? innerHeight : u.top) - 8 });
  for (const e of $('schilder').children) e.hidden = !(e.textContent in o);      // beschrifte räumt nicht auf: was gerade nicht im Bild ist, wird ausgeblendet
}
function rahmen(t) { requestAnimationFrame(rahmen); const dt = min(.1, max(0, (t - alt) / 1000)); alt = t; bewege(dt); zeichne(); }
addEventListener('resize', platz); addEventListener('visibilitychange', () => ton.ruhe?.(document.hidden));

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
try { S = new Szene($('gl')); } catch (e) { $('ohne3d').hidden = false; }
if (S) { { const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); } start(); platz(); document.fonts?.ready.then(platz); requestAnimationFrame(rahmen); $('los').disabled = false; }
