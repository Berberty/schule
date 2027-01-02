// Ablauf: erst Magnet und Spule, dann Eisenring und Netzgerät. Immer ein Satz und ein gelber Knopf, den Magneten bewegt man mit dem Finger oder mit dem Knopf. Danach ist alles frei. Nichts wird gespeichert.
import { MASS } from './mass.js';
import { Kreis, linien, RING } from './physik.js';
import { Szene } from './szene.js';
import { beschrifte } from './buehne.js';
import { Ton } from './ton.js';
const $ = i => document.getElementById(i), cv = document.getElementById('gl'), { min, max, abs, round, hypot, exp } = Math, AUS = MASS.magnet.aussen, ENDE = MASS.magnet.ende, B = document.body.classList;
const ton = new Ton(), K = new Kreis(); let S = null;
const MUSEUM = location.hash === '#museum' && parent !== window && parent; if (MUSEUM) B.add('museum');
let schritt = 0, dauer = 0, ruhe = 0, spitze = 0, d = AUS, soll = AUS, griff = null, fahrt = null, wegen = null, gesehen = false, richtig = false, vermutet = '', frei = false, sperre = 0, tippSatz = '', knopf = '', gefragt = false, geschoben = false, zurueck = false, ruht = !!MUSEUM, ohne = 0;

// ---------- Der rote Faden ----------
// satz: was man sieht und tun soll; los: gelber Knopf; weiter: Bedingung, geprüft in jedem Takt; wink: gelbes Schildchen am Magneten; von: geht nach so vielen Sekunden von selbst auf
const DRIN = .06, hinein = T => schiebe(0, T || .6), heraus = T => schiebe(AUS, T || .6), sieht = () => gesehen ||= ruhe > .7 && dauer > 1.6;
const FADEN = [
  { ort: 'magnet', satz: 'Die Nadel zeigt Strom an. Achte auf sie und schieb den Magneten hinein!', los: ['Magnet hineinschieben', () => hinein()], wink: 'hinein', namen: true, weiter: () => d < .04 },
  { ort: 'magnet', satz: () => d > DRIN ? 'Schieb den Magneten wieder hinein und lass ihn dann liegen.' : 'Die Nadel hat gezuckt: Da war Strom! Lass den Magneten jetzt liegen.', los: () => d > DRIN && dauer > 5 && !griff && !fahrt ? ['Magnet hineinschieben', () => hinein()] : null, wink: () => d > DRIN ? 'hinein' : '', weiter: () => d <= DRIN && !griff?.bewegt && ruhe > .8 && dauer > 2.4 },
  { ort: 'magnet', satz: 'Kein Strom mehr, obwohl der Magnet noch in der Spule steckt. Zieh ihn heraus!', los: ['Magnet herausziehen', () => heraus()], wink: 'heraus', weiter: () => d > .15 },
  { ort: 'magnet', satz: () => nochmal ? 'Je schneller, desto mehr Strom. Das hast du schon geschafft.' : dauer < 2.6 ? 'Jetzt nach links: Der Strom floss andersherum!' : dauer > 16 && spitze < 60 ? 'Je schneller, desto mehr Strom. Schieb mit Schwung!' : 'Schieb den Magneten selbst, so schnell du kannst! Schaffst du 60 Grad?', los: () => nochmal ? ['Weiter', () => gehe(4)] : dauer > 24 && spitze < 60 && !fahrt ? ['Schnell schieben', () => d > .1 ? hinein(.14) : heraus(.14)] : null, wink: () => dauer > 2.6 && !griff && !fahrt && spitze < 60 ? 'beide' : '', wert: 'spitze', an: () => { if (!nochmal) spitze = 0; }, weiter: () => !nochmal && dauer > 2.6 && spitze >= 60, gut: true },
  { ort: 'magnet', satz: 'Geschafft! Wann genau fließt also Strom?', los: ['Antworten', () => frageStrom()], wert: 'spitze', von: [1.6, () => frageStrom()], weiter: () => richtig },
  { ort: 'magnet', satz: () => dauer > 9 ? 'Schieb den Magneten ganz hinein und wieder ganz heraus.' : 'Faraday dachte sich die Magnetkraft als Linien. Beweg den Magneten hin und her!', los: () => dauer > 14 && !griff && !fahrt ? (d > .1 ? ['Magnet hineinschieben', () => hinein()] : ['Magnet herausziehen', () => heraus()]) : null, wink: () => griff || fahrt ? '' : 'beide', wert: 'linien', linien: true, an: () => { wegen = { lo: 1, hi: 0 }; }, weiter: () => { const l = linien(d); wegen.lo = min(wegen.lo, l); wegen.hi = max(wegen.hi, l); return dauer > 2 && wegen.lo < .15 && wegen.hi > .85 && ruhe > .5; } },
  { ort: 'magnet', satz: 'In der Spule fließt nur Strom, solange sich die Zahl der Linien in ihr ändert.', los: ['Weiter zum Eisenring', () => gehe(7)], wert: 'linien', linien: true },
  { ort: 'ring', satz: 'Jetzt ohne Magnet: zwei Drähte um einen Eisenring. Sie berühren sich nicht.', los: ['Was wird passieren?', () => vermuten()], namen: true, linien: true, an: () => { vermutet = ''; }, weiter: () => vermutet },
  { ort: 'ring', satz: 'Schalte den Strom ein und schau auf die Nadel!', los: ['Strom einschalten', () => kontakt(true)], tipp: () => true, namen: true, linien: true, weiter: () => K.an },
  { ort: 'ring', satz: () => sieht() ? 'Im roten Draht fließt weiter Strom, doch die Nadel ruht. Schalte ihn aus!' : 'Die Nadel zuckt, während der Ring magnetisch wird!', los: () => sieht() ? ['Strom ausschalten', () => kontakt(false)] : null, tipp: () => sieht(), linien: true, weiter: () => !K.an },
  { ort: 'ring', satz: 'Wieder ein Zucken, diesmal nach links!', los: () => sieht() ? ['Was heißt das?', () => ergebnis()] : null, linien: true },
];
// Zurück: wohin, wo der Magnet dann liegt und ob der Draht anliegt. Schritte, die von selbst weitergehen (1 und 4), werden übersprungen. Der Bestwert bleibt stehen.
const HIN = { 1: [0, AUS], 2: [0, AUS], 3: [2, 0], 4: [3, AUS], 5: [3, AUS], 6: [5, AUS], 7: [6, AUS], 8: [7, AUS], 9: [8, AUS], 10: [9, AUS, true] };
let nochmal = false; function zurueck_() {
  if (S.nah || !frei && !schritt) return; ton.klick(); sperre = performance.now() + 350; if (frei) { frei = false; if (ort !== 'ring') stelle('ring'); schritt = 10; gefragt = true; knopf = tippSatz = ''; K.an = S.fl.an = false; return folgen(); }
  const [n, x, an] = HIN[schritt]; fahrt = griff = null; d = soll = vor = x; K.lam = null; K.th = K.v = K.I = 0; gehe(n, true); K.an = S.fl.an = !!an; K.ring = an ? 1 : 0; seit = 9; geschaltet = !!an; zeige();
}
const FREI = {
  magnet: { ort: 'magnet', satz: 'Schieb mal schnell, mal langsam! Wie weit zuckt die Nadel?', los: () => d > .1 ? ['Magnet hinein', () => hinein()] : ['Magnet heraus', () => heraus()], zwei: ['Zum Eisenring', () => stelle('ring')], wink: () => griff || fahrt || S.nah || geschoben ? '' : 'beide', wert: 'linien', linien: true, tipp: () => false },
  ring: { ort: 'ring', satz: 'Schalte den Strom ein und aus, so oft du willst.', los: () => K.an ? ['Ausschalten', () => kontakt(false)] : ['Einschalten', () => kontakt(true)], zwei: ['Zur Spule', () => stelle('magnet')], linien: true, tipp: () => true },
};
let seit = 9, geschaltet = false;                                                // Zeit seit dem Schalten in Sekunden des Versuchs
const tempo = () => ort !== 'ring' || seit > 1 ? 1 : seit < .13 ? .08 : min(.28, .08 + (seit - .13) * 1.6);      // Zeitlupe nach dem Schalten: In Wirklichkeit dauert der Stromstoß nur eine Zehntelsekunde
let ort = 'magnet'; const wert = x => typeof x === 'function' ? x() : x, nun = () => frei ? FREI[ort] : FADEN[schritt];
const PFEIL = { hinein: ['M33 8H4M11 2L3 8l8 6', 'hineinschieben'], heraus: ['M1 8H30M23 2l8 6-8 6', 'herausziehen'], beide: ['M4 8H30M10 2L3 8l7 6M24 2l7 6-7 6', 'hin und her'] };
let winkt = '', karteAuf = false;
function zeige() {                                                             // Satz, Knöpfe, Messwert und Schildchen zum Schritt
  const F = nun(), t = wert(F.satz), faehrt = !!S.nah || S.ort !== ort, l = faehrt ? null : wert(F.los), z = F.zwei, L = $('los'); let neu = false;
  if (t !== tippSatz) { tippSatz = t; $('satz').innerHTML = `<p>${t}</p>`; neu = true; }
  const k = (l ? l[0] : '') + '|' + (z ? z[0] : '') + faehrt; if (k !== knopf) { knopf = k; const hatte = [L, $('zwei')].includes(document.activeElement); if (l) L.textContent = l[0]; L.classList.toggle('weg', !l); $('zwei').hidden = !z; $('zwei').classList.toggle('weg', faehrt); if (z) $('zwei').textContent = z[0]; if (hatte && !l) { zurueck = true; cv.focus({ preventScroll: true }); } else if (l && zurueck && !karteAuf) { zurueck = false; if (document.activeElement === cv) L.focus({ preventScroll: true }); } sperre = performance.now() + 300; neu = true; }      // der zweite Tipp eines Doppeltipps trifft nicht schon den nächsten Schritt
  { const Z = $('zur'), h = !frei && !schritt; if (Z.hidden !== h) { Z.hidden = h; neu = true; } Z.classList.toggle('weg', faehrt); }
  const w = F.wert || ''; if ($('wert').dataset.w !== w) { $('wert').dataset.w = w; $('wert').hidden = !w; $('wert').classList.toggle('zehn', w === 'linien'); neu = true; } messe(w);
  const h = !karteAuf && wert(F.wink) || ''; if (h !== winkt) { winkt = h; $('wink').hidden = !h; if (h) $('wink').innerHTML = h === 'heraus' ? `${PFEIL[h][1]}${pfeil(h)}` : `${pfeil(h)}${PFEIL[h][1]}`; }
  if (neu) platz();
}
const pfeil = h => `<svg viewBox="0 0 34 16"><path d="${PFEIL[h][0]}" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
let letzt = ''; function messe(w) {
  if (!w) return; const l = ort === 'ring' ? K.ring : linien(d), n = w === 'spitze' ? round(spitze) : round(l * 10), s = w + ort + n; if (s === letzt) return; letzt = s; const [a, o, b] = $('wert').children;
  a.textContent = w === 'spitze' ? 'Dein Bestwert' : ort === 'ring' ? 'Linien im Eisenring' : 'Linien in der Spule'; o.textContent = w === 'spitze' ? `${n}\u00a0Grad` : `${n}`; o.classList.toggle('gut', w === 'spitze' && n >= 60); b.firstElementChild.style.width = `${w === 'spitze' ? min(100, n / .6) : n * 10}%`;
}
function gehe(n, wieder = false) {
  nochmal = wieder; schritt = n; dauer = 0; richtig = gesehen = gefragt = false; const F = FADEN[n]; if (F.ort !== ort) stelle(F.ort); F.an?.(); B.toggle('idle', !n); S.zeigt = !!F.linien; S.heim = true; zeige();
}
function stelle(o) { ort = o; S.wechsel(o); K.an = S.fl.an = false; seit = 9; geschaltet = false; fahrt = griff = null; S.heim = true; if (frei) zeige(); }
function kontakt(an) { if (K.an === an || S.nah) return; ton.start(); K.an = S.fl.an = an; seit = 0; geschaltet = true; ton.klick(an); if (frei) zeige(); }
function schiebe(nach, T) { if (S.nah) return; ton.start(); griff = null; fahrt = { von: soll, nach, t: 0, T: max(.1, T * abs(nach - soll) / AUS) }; }

// ---------- Tafeln ----------
function tafel(html, zuTun = () => {}) { const k = $('karte'); k.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + html; k.hidden = false; k.scrollTop = 0; k.zuTun = zuTun; karteAuf = true; griff = um = null; B.add('tafelauf'); $('unten').inert = cv.inert = true; { const h = k.querySelector('h2'); h.id = 'ueber'; h.tabIndex = -1; h.focus({ preventScroll: true }); } sperre = performance.now() + 300; ton.gleiten(0); zeige(); platz(); return k; }
function zu(nichts) { const f = $('karte').zuTun; $('karte').hidden = true; karteAuf = false; B.remove('tafelauf'); $('unten').inert = cv.inert = false; sperre = performance.now() + 300; if (!nichts) f?.(); zeige(); platz(); if (!karteAuf) { const L = $('los'); if (L.classList.contains('weg')) { zurueck = true; cv.focus({ preventScroll: true }); } else L.focus({ preventScroll: true }); } }
$('karte').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || performance.now() < sperre) return; if (b.classList.contains('zu')) return zu(); TAT[b.dataset.t]?.(b); });
const SPULE = x => `<g stroke="#b97342" stroke-width="3.200" stroke-linecap="round">${[...Array(9)].map((_, i) => `<path d="M${34 + i * 6.5} 24v24"/>`).join('')}</g><rect x="${x}" y="31" width="62" height="10" rx="2" fill="#dfe4ec"/><path d="M34 24v24M60 24v24" stroke="none"/>`, VORN = `<g stroke="#e29a63" stroke-width="3.200" stroke-linecap="round">${[...Array(9)].map((_, i) => `<path d="M${37 + i * 6.5} 24v24"/>`).join('')}</g>`;
const LIEGT = `<svg viewBox="0 0 120 70" aria-hidden="true">${SPULE(32)}${VORN}</svg>`, BEWEGT = `<svg viewBox="0 0 120 70" aria-hidden="true">${SPULE(56)}${VORN}<path d="M64 60H110M71 54l-7 6 7 6M103 54l7 6-7 6" fill="none" stroke="#ffc52e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const zeiger = (w, f = '#ff6a5c', o = 1) => `<g transform="rotate(${w} 60 60)" opacity="${o}"><path d="M56.500 60L60 16l3.500 44z" fill="${f}"/></g>`, SKALA = `<path d="M12 62A48 48 0 0 1 108 62z" fill="#0b1c3c" stroke="#d3dae2" stroke-width="2"/><g stroke="#dcebff" stroke-width="2">${[-75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75].map(a => `<path d="M60 16v${a % 30 ? 5 : 8}" transform="rotate(${a} 60 62)"/>`).join('')}</g>`;
const BLEIBT = `<svg viewBox="0 0 120 70" aria-hidden="true">${SKALA}${zeiger(45, '#ff4a35')}<circle cx="60" cy="61" r="4" fill="#d3dae2"/></svg>`, ZUCKT = `<svg viewBox="0 0 120 70" aria-hidden="true">${SKALA}${zeiger(45, '#ff4a35', .28)}${zeiger(24, '#ff4a35', .42)}${zeiger(0, '#ff4a35')}<circle cx="60" cy="61" r="4" fill="#d3dae2"/></svg>`;
const frageStrom = () => (gefragt = true, tafel(`<h2>Wann fließt Strom?</h2><p>Denk an die Nadel: Wann hat sie gezuckt?</p><div class="bilder"><button data-t="liegt">${LIEGT}<b>Magnet liegt</b>Er steckt in der Spule.</button><button data-t="bewegt">${BEWEGT}<b>Magnet bewegt sich</b>Er kommt oder geht.</button></div>`));
const vermuten = () => tafel(`<h2>Was glaubst du?</h2><p>Gleich fließt im roten Draht Strom. Was macht die Nadel am blauen Draht?</p><div class="bilder"><button data-t="bleibt">${BLEIBT}<b>Sie bleibt schräg</b></button><button data-t="zuckt">${ZUCKT}<b>Sie zuckt nur</b></button></div><div class="reihe"><button data-t="offen">Erst ausprobieren</button></div>`);
const ZUR = '<svg class="zpf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-7-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function kurve() {                                                             // Ausschlag der Nadel beim Ein- und Ausschalten, mit derselben Rechnung wie im Versuch
  const k = new Kreis(), an = 1, ab = 3.6, E = 5.6; let p = '', m = 0; const q = []; for (let i = 0; i <= 336; i++) { const t = i / 60; k.an = t >= an && t < ab; k.schritt(1 / 60, AUS); q.push(k.grad); m = max(m, abs(k.grad)); } const X = t => (74 + t / E * 240).toFixed(1); q.forEach((g, i) => { p += `${i ? 'L' : 'M'}${X(i / 60)} ${(94 - g / m * 27).toFixed(1)}`; });
  return `<svg viewBox="0 0 320 143" role="img" aria-label="Oben der Strom im roten Draht: Er fließt vom Einschalten bis zum Ausschalten. Unten die Nadel: Sie zuckt nur in diesen beiden Augenblicken."><g stroke="#7f95cf" stroke-width="1.500" stroke-dasharray="4 4"><path d="M${X(an)} 10V126M${X(ab)} 10V126"/></g><path d="M74 44H${X(an)}V20H${X(ab)}V44H314" fill="#ff8a4533" stroke="#ff8a45" stroke-width="2.500" stroke-linejoin="round"/><path d="${p}" fill="none" stroke="#ffc52e" stroke-width="2.800" stroke-linejoin="round"/><g font-family="Barlow Condensed,sans-serif" font-weight="600" font-size="16" fill="#f4f7ff"><text x="2" y="30">Strom im</text><text x="2" y="46">roten Draht</text><text x="2" y="99">Nadel</text></g><g font-family="Barlow Condensed,sans-serif" font-weight="600" font-size="15" fill="#c9d5f7" text-anchor="middle"><text x="${X(an)}" y="137">Strom ein</text><text x="${X(ab)}" y="137">Strom aus</text></g></svg>`;
}
const ergebnis = () => tafel(`<h2>Nur die Änderung zählt</h2>${kurve()}<p>${vermutet === 'zuckt' ? 'Du hast richtig vermutet. ' : vermutet === 'offen' ? 'Die Nadel zuckt nur. ' : 'Die Nadel blieb nicht schräg, sie zuckte nur. '}Der Strom im roten Draht macht das Eisen magnetisch. Nur während die Linien im Ring entstehen oder verschwinden, fließt im blauen Draht Strom.</p><p>Michael Faraday hatte seit 1824 mehrmals dauernden Strom erwartet. Dass er nur kurz fließt, merkte er erst 1831.</p><div class="reihe"><button class="gold" data-t="folgen">Was daraus wurde</button><button data-t="vorher">${ZUR}Zurück</button></div>`, folgen);
function folgen() { tafel(`<h2>Was daraus wurde</h2><p><b>Grundlage der Elektrotechnik.</b> Ändern sich die Linien in einer Spule, entsteht eine Spannung, die Strom antreibt: Das heißt Induktion. In Kraftwerken drehen sich Magnete vor Spulen, so entsteht der meiste Strom aus der Steckdose. Auch der Transformator im Ladegerät arbeitet wie der Eisenring. Mit Voltas Batterie (1800) und Faradays Induktion (1831) begann der Weg zur Elektrifizierung.</p><p><b>Grundlage des Feldbegriffs.</b> Die Linien zeigen, wie ein Magnet um sich herum wirkt. Heute heißt das Feld. James Clerk Maxwell fasste es 1865 in Gleichungen und folgerte: Auch Licht ist eine Welle in solchen Feldern.</p><div class="reihe"><button class="gold" data-t="frei">Frei weiterprobieren</button><button data-t="belegt">Was ist belegt?</button><button data-t="vor">${ZUR}Zurück</button></div>`, los_); }
function los_() { frei = true; knopf = tippSatz = ''; S.zeigt = true; zeige(); }
const BELEG = `<h2>Was ist belegt?</h2><ul>
<li><b>Das Gerät ist modern nachgestellt.</b> Netzgerät, Leuchtanzeige, Lochplatte und Stahl gab es 1831 nicht. Der Ablauf und die Maße von Spule, Magnet und Eisenring folgen Faraday.</li>
<li><b>So war es.</b> Am 29. August 1831 nahm Faraday den Eisenring: 15&nbsp;cm breit, die Kupferdrähte mit Stoff und Bindfaden getrennt, dazu eine Batterie aus zehn Plattenpaaren. Erst sieben Wochen später, am 17. Oktober, folgte die Spule: rund 67&nbsp;m Kupferdraht auf einer Papierröhre und ein Stabmagnet von 22&nbsp;cm Länge.</li>
<li><b>Der Strommesser.</b> Faraday beschreibt zwei entgegengesetzt magnetisierte Nähnadeln an einem Seidenfaden unter Glas, darum 16 oder 18 Windungen Draht. Fließt darin Strom, wirken sie wie ein Magnet und drehen die Nadeln. Am 29. August nahm er noch eine einfache Magnetnadel unter einem Draht.</li>
<li><b>Angenommen.</b> Die 2&nbsp;Ampere am Netzgerät, der Schalter (Faraday legte den Draht von Hand an die Batterie), die Skala mit den Gradzahlen, die Farben der Drähte und der gemeinsame Tisch. Beide Versuche hängen hier an derselben Nadel.</li>
<li><b>Vereinfacht.</b> In Wirklichkeit stand der Strommesser weit weg, die Drähte dorthin waren etwa 1,5&nbsp;m lang. So nah wie hier würde der Magnet die Nadel schon von selbst ablenken. Das schloss Faraday aus: Außen an der Spule entlang bewegt, bewirkte der Magnet nichts. Nach dem Schalten läuft der Versuch in Zeitlupe: In Wirklichkeit ist der Stromstoß sehr kurz, hier ist rund eine Zehntelsekunde angenommen. Strommesser und Eisenring sind vergrößert gezeichnet, zweite Nadel und Windungen fehlen. Die Nadel ist träge und schwingt noch nach, wenn der Strom schon vorbei ist. Beim Magneten schlägt sie hier stärker aus als bei Faraday, er nannte die Wirkung nicht groß, und sie kommt schneller zur Ruhe. Bei Faraday lagen acht Drähte übereinander, auf dem Ring drei auf der einen und zwei auf der anderen Seite. Gezeichnet ist jeweils nur einer. Ein echter Eisenring bleibt nach dem Abschalten ein wenig magnetisch.</li>
<li><b>Die Linien.</b> Faraday meinte die Linien, die Eisenspäne um einen Magneten bilden. Gezeichnet sind zehn, in Wahrheit erfüllt das Feld den ganzen Raum. Die Zahl in der Spule ist ein Mittelwert über alle Windungen. Dass es auf diese Zahl ankommt, ist die heutige Fassung. Faraday sagte 1831: Der Draht schneidet die Linien.</li></ul>
<small>Quellen: Faradays Labortagebuch vom 29. August und 17. Oktober 1831. Faraday, Experimental Researches in Electricity, 1. Reihe, gelesen am 24. November 1831.</small>`;
const TAT = {
  liegt: () => { ton.klick(false); tafel('<h2>Noch nicht.</h2><p>Schieb den Magneten in die Spule und lass ihn liegen. Wo steht die Nadel nach zwei Sekunden?</p><div class="reihe"><button class="gold" data-t="zu">Ausprobieren</button></div>'); },
  bewegt: () => { ton.gut(); tafel('<h2>Richtig!</h2><p>Der Magnet allein genügt nicht. Es kommt auf die Bewegung an, und schneller heißt mehr Strom. Warum, siehst du gleich.</p><div class="reihe"><button class="gold" data-t="zu">Weiter</button></div>', () => { richtig = true; }); },
  bleibt: () => { vermutet = 'bleibt'; zu(); }, offen: () => { vermutet = 'offen'; zu(); }, vor: () => ergebnis(), vorher: () => { gefragt = true; zu(true); }, zuckt: () => { vermutet = 'zuckt'; zu(); }, zu: () => zu(), folgen: () => folgen(), frei: () => zu(), belegt: () => tafel(BELEG, folgen),
};

// ---------- Größe ----------
function platz() {
  if (!S) return; const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), t = $('titel').getBoundingClientRect(), k = karteAuf ? $('karte').getBoundingClientRect() : null, quer = u.left > W * .3, tief = H < 521;
  if (quer) { const l = k ? min(k.left, u.left) : u.left, x = tief ? 62 : 0; S.groesse(W, H, l - x > 200 ? { x, y: tief ? 6 : 40, w: l - x, h: H - (tief ? 12 : 56) } : S.freiZiel); return; }
  const a = t.height ? t.bottom + 2 : 54, b = k ? k.top : u.top; if (b - a > 150) S.groesse(W, H, { x: 0, y: a, w: W, h: b - a - 4 }); else S.groesse(W, H, S.freiZiel || { x: 0, y: a, w: W, h: 200 });
}
addEventListener('resize', () => { griff = null; platz(); });

// ---------- Takt ----------
let alt = 0, vor = AUS;
function frame(t) {
  requestAnimationFrame(frame); if (ruht) { alt = t; return; } if (ohne) { alt = t; if (t - ohne > 3000 && !karteAuf) { ohne = Infinity; stoerung('Das Bild ist verschwunden. Lade die Seite neu.'); } return; }
  const dt = min(.05, max(.001, (t - alt) / 1000)); alt = t; bewege(dt); S.male(); schilder();
}
const stoerung = t => { $('satz').innerHTML = `<p>${t}</p>`; const L = $('los'); $('zur').hidden = true; L.textContent = 'Neu laden'; L.classList.remove('weg'); L.disabled = false; L.onclick = () => location.reload(); };
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ohne = performance.now(); ton.gleiten(0); griff = um = null; }); cv.addEventListener('webglcontextrestored', () => { if (ohne === Infinity) return; ohne = 0; requestAnimationFrame(() => S.heile()); });      // erst wenn three.js wieder steht
function bewege(dt) {
  if (fahrt) { fahrt.t = min(fahrt.T, fahrt.t + dt); const k = fahrt.t / fahrt.T; soll = fahrt.von + (fahrt.nach - fahrt.von) * k * k * (3 - 2 * k); if (k === 1) fahrt = null; }
  const te = tempo(), dv = dt * te; seit = min(9, seit + dv); const n = max(1, Math.ceil(dt / .009)), h = dv / n; for (let i = 0; i < n; i++) { d += (soll - d) * (1 - exp(-h * 34)); if (abs(soll - d) < 2e-5) d = soll; const q = K.lam, r = K.ring; K.schritt(h, d); S.fl.weg += (K.lam - (q ?? K.lam)) + (K.ring - r) * RING.hub; if (schritt !== 3 || dauer > 2.6) spitze = max(spitze, abs(K.grad)); }      // beim Wettbewerb zählt erst der eigene Schub
  const v = abs(d - vor) / dt; if (d <= .0006 && vor > .0006) ton.anschlag(min(1, v)); vor = d; ton.gleiten(d < .195 ? v : v * .3);
  S.d = d; S.grad = K.grad; S.fl.strom = K.I; S.fl.ring = K.ring; ruhe = abs(K.grad) < 1.2 && abs(K.v) < .1 && abs(K.I) < .05 && seit > .5 ? ruhe + dt : 0; S.schritt(dt);
  if (!karteAuf && !S.nah) { dauer += dt; const F = nun(); if (!frei && F.von && dauer > F.von[0] && !gefragt && ruhe > .3) { gefragt = true; F.von[1](); } else if (!frei && F.weiter?.()) { if (F.gut) ton.gut(); gehe(schritt + 1); } else zeige(); }
}
const PN = ['N', 'S'];
function schilder() {
  const U = $('unten').getBoundingClientRect(), quer = U.left > innerWidth * .3, orte = S.schilder(), F = nun(), da = {}, an = F.namen && !S.nah && (!karteAuf || ort === 'ring'); if (an) for (const n in orte) if (!(n === 'Magnet' && d < .12)) da[n] = orte[n];
  if (S.zeigt && S.ort === 'magnet' && !S.nah) PN.forEach((n, i) => { const e = S.stab(i ? 1 : -1); da[n] = { x: e.x + (i ? 4 : -4), y: e.y - 24 }; });
  const art = {}; if (ort === 'ring' && S.ort === 'ring' && !S.nah && (an || !karteAuf)) {      // rechts: erst die Namen der Drähte, nach dem Schalten, was in ihnen geschieht
    const l = S.lage(), z = (k, n, p) => { da[n] = p; art[n] = k; }; if (!geschaltet) { z('rot', 'roter Draht', l.rot); z('blau', 'blauer Draht', l.blau); } else { z(K.an ? 'rot' : 'nichts', K.an ? 'Strom fließt' : 'kein Strom', l.rot); if (K.ring > .1) z('feld', 'magnetisch', l.ring); const s = S.hell > .25; z(s ? 'blau' : 'nichts', s ? 'kurz Strom!' : 'kein Strom\u200b', l.blau); }
  }
  if (S.ort === 'magnet' && !S.nah && !karteAuf && S.hell > .25 && schritt !== 0) { da['Strom!'] = S.strom(); art['Strom!'] = 'kupfer'; }
  $('lupe').hidden = !(ort === 'ring' && geschaltet && seit < 1 && !karteAuf); { const f = S.frei; $('lupe').style.transform = `translate(${f.x + f.w / 2}px,${max(24, f.y - 18)}px) translate(-50%,-50%)`; }
  const ziel = F.wert === 'spitze' && !S.nah && !karteAuf; for (const [i, n] of ['60', '60\u200b'].entries()) if (ziel) da[n] = S.sechzig(i ? 1 : -1);      // zweimal dasselbe Schild, darum ein unsichtbares Zeichen dahinter
  const feld = $('schilder'); beschrifte(feld, da, karteAuf && quer ? { l: S.freiZiel.x, r: S.freiZiel.x + S.freiZiel.w, u: innerHeight } : { r: quer ? (U.top < 60 || innerHeight < 521 ? U.left : innerWidth) : innerWidth, u: quer ? innerHeight : U.top }); for (const e of feld.children) { e.classList.toggle('weg', !(e.textContent in da)); e.classList.toggle('pol', PN.includes(e.textContent)); for (const k of ['rot', 'blau', 'feld', 'kupfer', 'nichts']) e.classList.toggle(k, art[e.textContent] === k); if (e.textContent.startsWith('60')) { e.classList.add('ziel'); e.classList.toggle('gut', spitze >= 60); } }
  if (winkt) {
    const w = $('wink'), m = S.stab(winkt === 'hinein' ? .1 : winkt === 'heraus' ? 1 : 0), b = w.offsetWidth / 2 + 8, re = (quer ? U.left : innerWidth) - b, y = m.y + 40; let x = max(b, min(re, m.x + (winkt === 'heraus' ? 30 : 0)));
    const e = [...feld.children].find(e => e.textContent === 'Spule aus Draht'), o = da['Spule aus Draht']; if (e && o) { const h = e.offsetWidth / 2, c = max(h + 6, o.x); if (abs(o.y - y) < 32 && c + h > x - b + 4) { x = re; e.style.transform = `translate(${max(h + 6, min(c, re - b - h))}px,${o.y}px) translate(-50%,-50%)`; } }      // große Schrift: das Schildchen rückt nach rechts, das Schild der Spule nach links
    w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
  }
}

// ---------- Finger, Maus, Tasten: Magnet schieben, sonst umschauen ----------
let um = null;
const amMagnet = (x, y) => { if (ort !== 'magnet' || S.nah) return false; const p = S.stab(-1), q = S.stab(1), t = max(0, min(1, ((x - p.x) * (q.x - p.x) + (y - p.y) * (q.y - p.y)) / ((q.x - p.x) ** 2 + (q.y - p.y) ** 2))); return hypot(x - p.x - t * (q.x - p.x), y - p.y - t * (q.y - p.y)) < 46; };
const amDraht = (x, y) => ort === 'ring' && !S.nah && S.draht().some(p => hypot(x - p.x, y - p.y) < 46);
cv.addEventListener('pointerdown', e => {
  if (e.button || griff) return; ton.start(); if (karteAuf) return; const m = amMagnet(e.clientX, e.clientY); if (um && !m) return; cv.setPointerCapture(e.pointerId);      // ein ruhender Daumen am Rand stört das Schieben nicht
  if (m) { fahrt = um = null; geschoben = true; soll = d; griff = { id: e.pointerId, ab: d - S.achse(e.clientX, e.clientY), bewegt: false }; } else um = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, a: S.dreh.a, b: S.dreh.b, t: performance.now() };
});
cv.addEventListener('pointermove', e => {
  if (griff?.id === e.pointerId) { const n = max(0, min(ENDE, S.achse(e.clientX, e.clientY) + griff.ab)); if (abs(n - soll) > .002) griff.bewegt = true; clearTimeout(griff.u); const g = griff; g.u = setTimeout(() => { g.bewegt = false; }, 160); soll = n; }
  else if (um?.id === e.pointerId) { if (hypot(e.clientX - um.sx, e.clientY - um.sy) > 6) { S.heim = false; S.dreh.a = max(-.8, min(.8, um.a - (e.clientX - um.x) * .006)); S.dreh.b = max(-.55, min(.5, um.b + (e.clientY - um.y) * .005)); } }
  else if (e.pointerType === 'mouse') { cv.classList.toggle('schiebt', amMagnet(e.clientX, e.clientY)); cv.classList.toggle('tipp', !!nun().tipp?.() && amDraht(e.clientX, e.clientY)); }
});
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => {
  if (griff?.id === e.pointerId) griff = null; if (um?.id !== e.pointerId) return; const p = um; um = null; if (n === 'pointerup' && hypot(e.clientX - p.sx, e.clientY - p.sy) < 9 && performance.now() - p.t < 600 && p.t > sperre && nun().tipp?.() && amDraht(e.clientX, e.clientY)) kontakt(!K.an);
});
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (karteAuf) zu(); else if (MUSEUM) MUSEUM.postMessage({ versuch: 'zu' }, '*'); return; }
  if (karteAuf || ort !== 'magnet' || S.nah || e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); ton.start(); fahrt = null; soll = max(0, min(max(AUS, soll), soll + (e.key === 'ArrowLeft' ? -1 : 1) * (e.shiftKey ? .012 : .055)));
});
const druck = f => () => { if (performance.now() < sperre) return; ton.start(); f(); };
$('los').onclick = druck(() => wert(nun().los)?.[1]()); $('zur').onclick = druck(zurueck_); $('zwei').onclick = druck(() => nun().zwei?.[1]());
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { ton.gleiten(0); griff = um = null; } });
// Im Museum läuft die Seite mit #museum unsichtbar über dem Raum und wird eingeblendet, sobald man den Versuch beginnt
let laut = true; if (MUSEUM) addEventListener('message', e => { const m = e.data; if (e.source !== MUSEUM || !m) return; if (m.versuch === 'an') { ruht = false; if (!laut) { laut = true; ton.schalte(true); } sperre = performance.now() + 300; platz(); focus(); } if (m.versuch === 'aus') { ruht = true; ton.gleiten(0); griff = null; if (ton.an) { laut = false; ton.schalte(false); } } });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
S = new Szene(cv); await document.fonts?.load('700 92px "Barlow Condensed"').then(() => S.karteNeu(), () => {}); K.schritt(.01, d); gehe(0); platz(); S.frei = { ...S.freiZiel }; document.fonts?.ready.then(platz); $('los').disabled = false; $('los').textContent = 'Magnet hineinschieben'; S.male(); schilder(); requestAnimationFrame(frame); if (MUSEUM) MUSEUM.postMessage({ versuch: 'bereit' }, '*');
