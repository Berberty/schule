// Ablauf: vom Wald zum Himmel schwenken, Messgerät mit Helium prüfen, drei Verdächtige in beliebiger Folge, Monate warten, vermuten, Anruf aus Princeton, zurück zum Anfang, Ergebnis, frei. Nichts wird gespeichert.
import * as P from './physik.js';
import { Szene, lade } from './szene.js';
import { Kurve } from './kurve.js';
import { Ton } from './ton.js';
import { beschrifte, wischfest, auftritt } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, abs, round, exp, log, hypot, floor } = Math, NB = '\u00a0', G = Math.PI / 180;
const kom = (x, n = 1) => x.toFixed(n).replace('.', ','), kelvin = x => (x >= 100 ? gross(round(x)) : kom(x)) + NB + 'K', gross = x => x < 1e4 ? String(round(x)) : String(round(x)).replace(/\B(?=(\d{3})+$)/g, '\u202f');
const ton = new Ton(), START = { az: 326, h: 3 }; let S, K, wald, sicht = { x: 0, y: 0, w: innerWidth, h: innerHeight }, schritt = 'wald', seit = 0, uhr = 0, plan = [], wahl = null, fertig = {}, m = null, wert = 290, quelle = 'himmel', fahrt = null, sperre = {}, teil = 0, zeitQ = 0, geloest = false, balken = false, wink = null, ziele = 0, hoehe = 0, was = '';
const z = { t: P.STERNZEIT, tauben: 1, naht: 1, mond: null, wald: null };

// ---------- Bedienteile ----------
const VERD = [
  ['stadt', 'New York', '<path d="M3 32V20h6v12M9 32V13h6v19M15 32v-9h5v9M22 32V8l3-6 3 6v24M29 32V17h6v15M35 32V22h6v10M1 32.7h42" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>'],
  ['luft', 'die Luft', '<path d="M3 9c6-6 10 6 16 0s10 6 16 0c3-3 5-1 6 0M3 18c6-6 10 6 16 0s10 6 16 0c3-3 5-1 6 0M3 27c6-6 10 6 16 0s10 6 16 0c3-3 5-1 6 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'],
  ['tauben', 'die Antenne', '<path d="M3 17h7M10 13v8L32 31q9-11 9-28zM32 31L41 3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M18 9.800v14.600M25 7v20.500" stroke="currentColor" stroke-width="1.500"/>']];
$('verd').innerHTML = VERD.map(([n, t, b]) => `<button data-v="${n}"><svg viewBox="0 0 44 34" aria-hidden="true">${b}</svg>${t}</button>`).join('');
let text = $('satz').innerHTML; function satz(t) { t = `<p>${t}</p>`; if (t === text) return; text = t; $('satz').innerHTML = t; if ($('unten').offsetHeight !== hoehe) platz(); }
const fokus = e => { if (taste) e.focus({ preventScroll: true }); };      // Wer mit der Tastatur weitergeht, findet den nächsten Knopf oder Regler schon angewählt
const knopf = (e, t, f) => { const selbst = t && schritt !== 'wald' && schritt !== 'hand' && (e.hidden || e.textContent !== t) && performance.now() - seit > 80; e.hidden = !t; if (t) { e.textContent = t; e.onclick = v => { seit = performance.now(); taste = !v.detail; ton.start(); f(); }; } $('zur').hidden = schritt === 'wald'; $('haupt').hidden = $('los').hidden && $('zwei').hidden && $('zur').hidden; if (t && e === $('los')) { fokus(e); if (selbst) auftritt(e); } };
const gold = (t, f) => { $('los').className = 'gold'; knopf($('los'), t, f); platz(); }, gruen = (t, f) => { gold(t, f); $('los').className = 'gruen'; }, neben = (t, f) => { knopf($('zwei'), t, f); platz(); };
let taste = false, zug = null, R1 = null, R2 = null;                                           // Regler: { von, bis, name, text(v), beim(v), wort }
function regler(nr, r) { const f = $('f' + nr), e = $('r' + nr); if (nr === 1) R1 = r; else R2 = r; f.hidden = !r; zug = null; if (!r) return platz(); Object.assign(e, { min: r.von, max: r.bis, step: r.fein || 1 }); f.querySelector('label').textContent = r.name; if (nr === 1) { e.classList.toggle('ruft', !!r.wort); $('s1').firstElementChild.textContent = r.wort || ''; } e.disabled = false; stelle(nr, r.wert); if (nr === 1) fokus(e); platz(); }
/** zeigt den Wert v an; der Griff steht schon am Ziel, während die Antenne noch nachläuft */
function stelle(nr, v, ziel) { const r = nr === 1 ? R1 : R2; if (!r) return; const e = $('r' + nr); if (e !== zug) e.value = ziel ?? v; const t = r.text(v), o = $('o' + nr); if (o.innerHTML !== t) { o.innerHTML = t; e.setAttribute('aria-valuetext', o.textContent); } }
for (const nr of [1, 2]) { const e = $('r' + nr); e.addEventListener('input', () => { const r = nr === 1 ? R1 : R2; if (!r || fahrt && schritt !== 'anfang') return; zug = e; e.classList.remove('ruft'); r.beim(+e.value); }); for (const n of ['change', 'pointerup', 'pointercancel', 'touchend', 'blur']) e.addEventListener(n, () => zug = null); e.addEventListener('keydown', v => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key]; if (!d) return; v.preventDefault(); e.value = +e.value + d * (e.max - e.min) / 60; e.dispatchEvent(new Event('input')); e.dispatchEvent(new Event('change')); }); }
function platz() {                                                  // freie Fläche für das Bild: über dem Bedienfeld, auf breiten Schirmen links daneben
  const w = innerWidth, h = innerHeight, U = $('unten').getBoundingClientRect(), quer = U.left > w * .25, T = $('karte').hidden ? U : $('karte').getBoundingClientRect(), t = $('titel').getBoundingClientRect(), idle = schritt === 'wald'; hoehe = $('unten').offsetHeight;
  if (quer) sicht = { x: 0, y: h < 521 ? 6 : 50, w: max(200, T.left), h: h - (h < 521 ? 12 : 90) }; else { const o = idle ? t.bottom + 2 : 54; sicht = { x: 0, y: o, w, h: max(160, T.top - o) }; } K?.groesse();
}
addEventListener('resize', () => { platz(); if (S) { ff = null; S.groesse(innerWidth, innerHeight, { ...sicht }); } });
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
const fahrten = new Map(), fahre = (o, n, nach, dauer = 1, dann) => fahrten.set(n, { o, von: null, nach, dauer, t: 0, dann });
/** schwenkt selbst: Azimut auf dem kurzen Weg, Höhe */
function schwenk(az, h, dauer, dann) { const da = ((az - S.az + 540) % 360) - 180; fahrt = { a0: S.az, da, h0: S.h, dh: h - S.h, dauer, t: 0, dann }; }

// ---------- Schritte: genau ein gelber oder grüner Knopf, sonst ein Regler mit Hinweis ----------
function setz(s, bar) {
  for (const n of ['monat', 'gerade', 'q', 'dreck']) fahrten.delete(n); schritt = s; plan = []; sperre = { az: 1, h: 1 }; S.heim = true; wink = null; balken = !!bar; $('verd').hidden = s !== 'verdacht'; $('streifen').hidden = !['stadt', 'luft', 'jahr'].includes(s); $('lauf').hidden = s !== 'dreck'; $('mess').hidden = false; document.body.classList.toggle('idle', s === 'wald'); document.body.classList.toggle('frei', s === 'frei'); regler(1); regler(2); neben(''); gold('');
}
// Zurück: ein Schritt nach dem anderen, was schon gemessen ist, steht wieder da (Norbert, 28.12.2026, zu zwei anderen Versuchen: „man kann nicht zurück“)
let pfad = [], geht = false, messung = {}; const merke = n => { if (!geht) pfad.push(n); };
function taubenNeu() { Object.assign(z, { tauben: 1, naht: 1 }); Object.assign(S, { vogel: 1, band: 0, nestDa: true }); S.dreckFl.material.opacity = 1; S.dreckNeu(); }
function zurueck() {
  if (schritt === 'wald') return; const mitten = ['hand', 'hoch'].includes(schritt) || ['dreck', 'band'].includes(schritt) && !fertig.tauben || schritt === 'kabine' && quelle === 'helium' || schritt === 'anfang' && teil > 0, von = schritt; if (!mitten) pfad.pop(); const n = pfad.at(-1) || 'wald';
  fahrten.clear(); fahrt = null; zieh = null; quelle = 'himmel'; zeitQ = 0; geloest = n === 'heute'; Object.assign(S, { ausHelium: 0, flug: 0, strahl: 1, ring: 0, wellen: 0, zAz: undefined, zH: undefined }); if (n !== 'heute' && n !== 'anfang') S.t = P.STERNZEIT; if (fertig.tauben) Object.assign(S, { vogel: 0, band: 1, nestDa: false }), Object.assign(z, { tauben: 0, naht: 0 }), S.dreckFl.material.opacity = 0; else taubenNeu();
  zuTafel(); geht = true; ({ wald: () => anfangen(true), zenit, kabine, verdacht, stadt, luft, tauben, jahr, anfang, heute })[n](); if (n === 'jahr' && von === 'anfang') telefon(); if (n === 'anfang' && von === 'heute') amAnfang(); if (n === 'heute' && von === 'frei') ergebnis(); geht = false;
}
$('zur').onclick = v => { seit = performance.now(); taste = !v.detail; zurueck(); if (taste && $('los').hidden) $('zur').focus({ preventScroll: true }); };
function anfangen(behalten) {                                               // Startbild: Die Antenne schaut auf den Wald, der erste Handgriff ist schon möglich
  pfad = ['wald']; if (behalten !== true) {
  fahrten.clear(); fahrt = null; zieh = null; messung = {}; Object.assign(z, { t: P.STERNZEIT, tauben: 1, naht: 1 }); Object.assign(S, { t: P.STERNZEIT, vogel: 1, flug: 0, band: 0, warm: 0, stern: 1, strahl: 0, ring: 0, nestDa: true, zAz: undefined, zH: undefined, ausHelium: 0 }); S.dreckFl.material.opacity = 1; S.dreckNeu(); fertig = {}; wahl = null; quelle = 'himmel'; zeitQ = 0; S.wellen = S.lage = 0; geloest = false; ziele = 0; $('karte').hidden = true; document.body.classList.remove('tafelauf');
  } S.strahl = 0;
  setz('wald'); S.geh('antenne', 1.6); schwenk(START.az, START.h, 1.4); satz('Die Antenne misst Radiowellen. Alles Warme sendet sie aus, auch der Wald. Und der Himmel?'); gold('Zum Himmel schwenken', hoch);
}
function hoch() { if (schritt === 'wald') setz('hoch'); sperre = { az: 1, h: 1 }; gold(''); fahre(S, 'strahl', 1, .6); satz('Vom kalten Himmel kommen viel schwächere Radiowellen. Hör zu: Es wird leiser!'); schwenk(S.az, 90, 3.6, zenit); }
function zenit() { merke('zenit'); setz('zenit', true); S.geh('antenne', 2); if (S.h < 90) schwenk(S.az, 90, .8); fahre(S, 'strahl', 1, .4); ton.ping(620, .4, .08); satz(`0${NB}Kelvin wäre ganz still. Luft und Antenne dürfen mit 3,2${NB}K rauschen. Es sind aber ${kelvin(gerechnet().summe)}!`); gold('Messgerät prüfen', kabine); }
function kabine() {
  merke('kabine'); setz('kabine', true); S.geh('kabine', 2.8); S.kab.lupe = 1; S.kab.nahe = 0; const kalt = () => { messung.kalt = true; satz(`Flüssiges Helium hält ihn auf 4,2${NB}K. Sein Rauschen ist also genau bekannt: ein Maßstab für die Antenne.`); neben('Warum schwarz?', schwarz); gold('Zum Strahler umschalten', () => { quelle = 'helium'; S.ausHelium = 1; S.kab.lupe = 0; ton.klack(); gold(''); neben(''); satz(`Jetzt wird der Strahler gemessen. Die Leitung rauscht mit 0,8${NB}K mit. Kommt 4,2 + 0,8 = 5,0${NB}K heraus?`); spaeter(2.7, () => { satz(`5,0${NB}K, genau wie erwartet. Das Messgerät stimmt, am Rauschen ist es nicht schuld!`); ton.ping(760, .5, .09); gold('Wer rauscht dann mit?', () => { quelle = 'himmel'; S.ausHelium = 0; ton.klack(); verdacht(); }); }); }); };
  if (messung.kalt) { S.kab.kalt = 1; return kalt(); }
  S.kab.kalt = 0; gold(''); satz('Der schwarze Strahler im Topf schluckt alle Radiowellen und sendet eigene aus: je kälter, desto schwächer.'); spaeter(3.8, () => fahre(S.kab, 'kalt', 1, 2.8, kalt));
}
// Norbert, 28.12.2026, 8:33 und 8:36 MEZ: „Was meinst du mit "schwarzem Stück"?“ „Das solltest du noch erwähnen.“
function schwarz() {
  const w = (x, a, f) => { let d = ''; for (let i = 0; i <= 60; i++) d += `${i ? 'L' : 'M'}${(x + a * Math.sin(i * .32)).toFixed(1)} ${8 + i}`; return `<path d="${d}" fill="none" stroke="${f}" stroke-width="2.6" stroke-linecap="round"/>`; }, st = (x, t) => `<path d="M${x - 26} 72h52v18h-52z" fill="#0c0f14" stroke="#8fa3d8" stroke-width="1.5"/><text x="${x}" y="106">${t}</text>`;
  tafel(`<h2>Was heißt hier schwarz?</h2><svg class="bild" viewBox="0 0 320 112" aria-hidden="true">${w(52, 5, '#ffe2a0')}<path d="M46 62l6 8 6-8" fill="none" stroke="#ffe2a0" stroke-width="2.6"/>${w(160, 13, '#d9ecff')}${w(268, 3, '#d9ecff')}${[[160, 13], [268, 3]].map(([x]) => `<path d="M${x - 6} 12l6-8 6 8" fill="none" stroke="#d9ecff" stroke-width="2.6"/>`).join('')}<g font-family="Barlow Condensed,sans-serif" font-weight="600" font-size="15" fill="#fff" text-anchor="middle">${st(52, 'schluckt alles')}${st(160, 'warm: sendet viel')}${st(268, 'kalt: sendet wenig')}</g></svg><p><b>Schwarz</b> heißt: Das Stück schluckt Radiowellen vollständig. Auf die Farbe kommt es nicht an.</p><p>Was gut schluckt, sendet auch gut aus. Wie stark, hängt dann nur von der Temperatur ab. Bei 4,2${NB}K weiß man es also genau.</p><p>Penzias und Wilson schalteten zwischen diesem Maßstab und der Antenne hin und her. So merkten sie, dass von der Antenne zu viel kam.</p>`);
}
function verdacht() {
  const n = VERD.filter(v => !fertig[v[0]]).length, r = P.rauschen(S.az, 90, z), zu = kelvin(r.summe - r.rechnung); merke('verdacht'); setz('verdacht', true); S.geh('antenne', S.ansicht === 'kabine' ? 2.6 : 2); fahre(S, 'ring', 0, .4); schwenk(S.az, 90, 2.2); for (const b of $('verd').children) { const f = !!fertig[b.dataset.v]; b.classList.toggle('weg', f); b.setAttribute('aria-label', b.textContent + (f ? ', ausgeschlossen' : '')); }
  satz(n === 3 ? `${zu} zu viel. Drei Verdächtige: Tippe einen an!` : n === 2 ? `Immer noch ${zu} zu viel. Tippe den nächsten an!` : n ? `Immer noch ${zu} zu viel. Einer bleibt noch: Tippe ihn an!` : `Alle drei ausgeschlossen, und immer noch sind es ${zu} zu viel!`); if (n) fokus($('verd').querySelector('button:not(.weg)')); else gold('Monatelang messen', jahr);
}
$('verd').onclick = e => { const b = e.target.closest('button'); if (!b || schritt !== 'verdacht') return; if (fertig[b.dataset.v]) return satz(`${b.textContent.replace('die', 'Die')} ist schon ausgeschlossen. ${VERD.some(v => !fertig[v[0]]) ? 'Tippe einen anderen an!' : 'Weiter mit dem gelben Knopf!'}`); seit = performance.now(); taste = !e.detail; ton.start(); ({ stadt, luft, tauben })[b.dataset.v](); };
const geprueft = (n, t) => { fertig[n] = true; ton.ping(760, .5, .09); neben(''); regler(1); gruen(t, verdacht); };
const HIMMEL = ['Nord', 'Ost', 'Süd', 'West', 'Nord'];
function stadt() {
  merke('stadt'); setz('stadt'); K.modus('kreis'); if (fertig.stadt) { K.kreis = messung.stadt; fahre(S, 'ring', 1, .6); schwenk(0, 17, 1.8); return stadtFertig(); } fahre(S, 'ring', 1, .6); satz('Rauscht New York zu uns herüber? Dreh die Antenne einmal ganz herum!');
  schwenk(0, 17, 1.8, () => { S.az = 0; K.leer(); sperre = { h: 1 }; }); regler(1, { von: 0, bis: 360, wert: 0, name: 'Richtung', wort: 'nach rechts', text: v => HIMMEL[round(v / 90)] || 'Nord', beim: v => { S.zAz = v; } });
}
function stadtFertig() { sperre = { az: 1, h: 1 }; satz('Nur die Milchstraße macht einen Buckel, New York nicht. Zu viel ist es überall: Die Stadt ist es nicht.'); messung.stadt = K.kreis; geprueft('stadt', 'New York ausschließen'); }
const hVon = x => { let a = 5, b = 90; for (let i = 0; i < 40; i++) { const c = (a + b) / 2; P.luftmenge(c) > x ? a = c : b = c; } return x <= 1.0001 ? 90 : (a + b) / 2; };
function luft() {
  merke('luft'); setz('luft'); K.modus('luft'); if (fertig.luft) { Object.assign(K, messung.luft, { gerade: 1 }); fahre(S, 'ring', 1, .6); schwenk(300, 90, 1.8); return luftSatz(); } fahre(S, 'ring', 1, .6); satz('Luft ist warm, aber für Radio fast durchsichtig. Kipp die Antenne: mehr Luft!');
  schwenk(300, 90, 1.8, () => { K.leer(); sperre = { az: 1 }; }); regler(1, { von: 100, bis: 400, wert: 100, name: 'Luft im Weg', wort: 'mehr', text: v => `${kom(v / 100)}-fach`, beim: v => { S.zH = hVon(v / 100); } });
}
const luftSatz = () => { satz(`Ganz ohne Luft bleiben ${kelvin(K.ohne)}, erwartet sind nur ${kelvin(P.ANT)}. Die Luft ist es nicht.`); geprueft('luft', 'Luft ausschließen'); };
function luftFertig() { K.ohne = gerechnet().summe - gerechnet().luft; sperre = { az: 1, h: 1 }; S.zH = undefined; regler(1); satz('Je mehr Luft, desto mehr Rauschen. Und ganz ohne Luft? Verlängern wir die Linie!'); messung.luft = { luft: K.luft, ohne: K.ohne }; fahre(K, 'gerade', 1, 1.8, luftSatz); }
const nahtSatz = () => { satz(`Auch das hilft kaum. ${kelvin(gerechnet().zuviel)} bleiben zu viel.`); geprueft('tauben', 'Antenne ausschließen'); };
function tauben() { merke('tauben'); if (fertig.tauben) { setz('band', true); S.geh('horn', 2.2); schwenk(S.az, 90, 1, nahtSatz); return; } setz('nest', true); schwenk(S.az, 90, 1); S.geh('horn', 2.2); satz('Im Horn wohnen zwei Tauben, und ihr Dreck rauscht mit. Raus mit ihnen!'); wink = { wort: 'antippen', ort: 'tauben' }; gold('Tauben verscheuchen', flieg); }
function flieg() { if (schritt !== 'nest') return; setz('dreck', true); ton.fluegel(); fahre(S, 'flug', 1.3, 1.5, () => { S.vogel = 0; }); putzstand(1); satz('Und jetzt wisch den Taubendreck weg!'); spaeter(.9, () => { if (schritt === 'dreck') wink = { wort: 'wischen', ort: 'dreck' }; }); neben('Für mich putzen', putz); fokus($('zwei')); }
function putzstand(r) { const q = min(1, max(0, (1 - r) / .78)); $('proz').textContent = round(q * 100) + NB + '%'; $('lauf').querySelector('i').style.width = q * 100 + '%'; }
function putz() { app.dreck = 1 - .78 * parseInt($('proz').textContent) / 100; wink = null; neben(''); fahre(app, 'dreck', 0, 1.8, sauber); }
function sauber() { if (schritt !== 'dreck') return; fahrten.delete('dreck'); setz('band', true); fahre(S.dreckFl.material, 'opacity', 0, .5); S.nestDa = false; fahre(z, 'tauben', 0, 1); satz(`Sauber, aber nur 0,5${NB}K leiser. Rauschen vielleicht die Nähte im Blech?`); gold('Nähte abkleben', () => { gold(''); satz('Aluminiumband über jede Naht …'); ton.band(); fahre(S, 'band', 1, 2.6); fahre(z, 'naht', 0, 2.6, nahtSatz); }); }
function jahr() {
  const ende = () => { satz(`Tag und Nacht, Sommer und Winter: immer ${kelvin(P.REST)} zu viel.`); gold('Was kann das sein?', frage); }; merke('jahr'); setz('jahr'); K.modus('jahr'); if (messung.jahr) { S.jahr0 = S.t; Object.assign(K, { jahr: messung.jahr, monat: 1 }); S.geh('himmel', 2); schwenk(150, 90, 2); return ende(); } satz('Neun Monate im Zeitraffer. Ändert sich das Rauschen mit der Jahreszeit?'); S.geh('himmel', 2); fahre(S, 'ring', 0, .3); schwenk(150, 90, 2, () => { S.jahr0 = S.t; fahre(K, 'monat', 1, 9, () => { messung.jahr = K.jahr; ton.ping(560, .6, .09); ende(); }); });
}

// ---------- Zurück zum Anfang ----------
const ZMAX = 1095, alterVon = (() => { const Om = .31, Or = 9.1e-5, OL = 1 - Om - Or, H = 14.44; return y => { let s = 0; const n = 400, a1 = log(1 / y), a0 = a1 - 14; for (let i = 0; i < n; i++) { const a = exp(a0 + (a1 - a0) * (i + .5) / n); s += 1 / Math.sqrt(Om / a ** 3 + Or / a ** 4 + OL); } return s * (a1 - a0) / n * H * 1e9; }; })();
const stand = q => { const y = exp(q * log(ZMAX)); return { y, T: 2.725 * y, alter: q > .996 ? 380000 : alterVon(y) }; }, runde = (x, n = 2) => { const p = 10 ** (floor(Math.log10(x)) - n + 1); return round(x / p) * p; };
const alterText = a => a > 1e9 ? kom(a / 1e9) + NB + 'Mrd. Jahre' : a > 1e6 ? gross(runde(a / 1e6)) + NB + 'Mio. Jahre' : gross(runde(a)) + NB + 'Jahre';
const app = { get q() { return zeitQ; }, set q(v) { zeitQ = v; stelle(1, v * 1000); }, get dreck() { return S.dreckFl.material.opacity; }, set dreck(v) { S.dreckFl.material.opacity = v; putzstand(v); } };
function anfang() {
  merke('anfang'); zuTafel(); setz('anfang'); S.geh('all', 2.4); schwenk(150, 90, 1.4); fahre(S, 'strahl', 0, .8); fahre(S, 'wellen', 1, 1.6); teil = 0; satz('Die Linien sind die Strahlung vom Himmel. Ab hier wird gerechnet: Schieb die Zeit zurück!');
  regler(1, { von: 0, bis: 1000, wert: zeitQ * 1000, name: 'Alter des Weltalls', wort: 'zurück', text: v => alterText(stand(v / 1000).alter), beim: v => { if (teil) return; zeitQ = v / 1000; } }); $('r1').disabled = false;
}
function amAnfang() { teil = 1; app.q = 1; zug = null; $('r1').value = 1000; $('r1').disabled = true; ton.ping(220, 1.6, .10); satz('Das ganze junge Weltall glüht. Sein Licht kommt heute als Radiorauschen an!'); gold('Zurück nach heute', () => { gold(''); satz('Das Licht ist unterwegs zu uns. Das Weltall dehnt sich, und die Wellen werden mitgedehnt.'); teil = 2; fahre(app, 'q', 0, 6, heute); }); }
function heute() { merke('heute'); geloest = true; setz('heute', true); S.geh('himmel', 2.4); fahre(S, 'strahl', 1, 1.5); fahre(S, 'wellen', .55, 2); schwenk(150, 90, 1.6); $('r1').disabled = false; ton.ping(620, .9, .09, 'sine', 1.5); satz('Jetzt wird wieder gemessen: Das Licht von damals kommt als Rauschen von überall an, 1100-mal gedehnt.'); gold('Zufall oder Experiment?', ergebnis); }

// ---------- Tafeln ----------
let tippOrt = [0, 0];                                               // Der zweite Tipp eines Doppeltipps gilt nicht dem, was gerade erst erschienen ist
addEventListener('click', e => { const zweiter = e.detail && performance.now() - seit < 300 && hypot(e.clientX - tippOrt[0], e.clientY - tippOrt[1]) < 30; tippOrt = [e.clientX, e.clientY]; if (zweiter) { e.stopPropagation(); e.preventDefault(); } }, true);
function tafel(html, zurueck) { const k = $('karte'); k.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + html; k.hidden = false; k.scrollTop = 0; seit = performance.now(); document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zurueck || zuTafel; fokus(k.querySelector('.zu')); platz(); return k; }
function zuTafel() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); if (!$('los').hidden) fokus($('los')); platz(); }
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) $('karte').querySelector('.zu').click(); });
const punkte = (n, f) => { let s = 7, o = ''; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < n; i++) o += f(r(), r(), r()); return o; };
const BILDER = {
  nah: ['Erde', 'etwas in unserer Nähe', `<circle cx="50" cy="60" r="19" fill="#2f6fc4"/><path d="M38 52q8-7 14 0t9 9q-9 7-13 0t-12-2zM52 74q6-4 11-2-3 5-9 6z" fill="#58a05f"/><g fill="none" stroke="#ffc52e" stroke-width="3" stroke-linecap="round"><path d="M22 32a42 42 0 0 1 56 0M29 41a31 31 0 0 1 42 0"/></g><rect x="45" y="12" width="10" height="9" rx="2" fill="#dfe6ff"/><path d="M28 13h14v7H28zM58 13h14v7H58z" fill="#7fa2ff"/>`],
  milch: ['Milchstraße', 'unsere eigene Sterneninsel', `<g transform="rotate(-24 50 50)">${punkte(150, (a, b, c) => { const t = a * 9, r = 5 + t * 4.6, w = t + (b < .5 ? 0 : Math.PI); return `<circle cx="${(50 + r * Math.cos(w) + c * 5).toFixed(1)}" cy="${(50 + r * .42 * Math.sin(w) + c * 3).toFixed(1)}" r="${(.7 + c * 1.3).toFixed(1)}" fill="${c < .4 ? '#ffe3a6' : '#cfdcff'}"/>`; })}<ellipse cx="51" cy="51" rx="10" ry="6" fill="#ffe9ba"/></g>`],
  all: ['Weltall', 'alles, von überall her', `<rect width="100" height="100" fill="#ffc52e" opacity=".20"/>${punkte(90, (a, b, c) => `<ellipse cx="${(a * 100).toFixed(1)}" cy="${(b * 100).toFixed(1)}" rx="${(.8 + c * 2.6).toFixed(1)}" ry="${(.6 + c * 1.1).toFixed(1)}" transform="rotate(${(c * 180) | 0} ${(a * 100).toFixed(1)} ${(b * 100).toFixed(1)})" fill="${c < .5 ? '#fff' : '#bcd0ff'}"/>`)}`]
};
function frage() {
  const k = tafel(`<h2>Was glaubst du?</h2><p>Die Milchstraße macht einen Buckel, aber 3,5${NB}K sind überall zu viel. Woher kommt dieser Sockel?</p><div class="bilder">${Object.entries(BILDER).map(([n, [t, u, b]]) => `<button data-w="${n}"><svg viewBox="0 0 100 100" aria-hidden="true">${b}</svg><span><b>${t}</b>${u}</span></button>`).join('')}</div><div class="reihe"><button class="z">Zurück</button><button class="o">Weiter ohne Tipp</button></div>`); k.querySelector('.z').onclick = zuTafel; k.querySelector('.o').onclick = () => { wahl = null; telefon(); };
  for (const x of k.querySelectorAll('[data-w]')) x.onclick = () => { wahl = x.dataset.w; telefon(); };
}
const HORN = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${f}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M0 14h8M8 9v10L34 28q10-13 10-28zM34 28L44 0M17 6.500v16M26 4v21"/><path d="M12 20L6 38M30 27l6 11M2 38h40"/></g>`;
function telefon() {
  const v = { nah: 'Etwas in unserer Nähe käme aus einer bestimmten Richtung. Der Sockel ist aber überall gleich hoch: Die Erde ist es nicht.', milch: `Die Milchstraße rauscht wirklich, das war der Buckel in der Kurve. Aber auch weit daneben bleiben 3,5${NB}K zu viel. Den Sockel macht sie nicht.`, all: 'Eine kühne Idee!' }[wahl] || '';
  const k = tafel(`<h2>Die Lösung kam am Telefon</h2><svg class="bild" viewBox="0 0 320 84" aria-hidden="true">${HORN(34, 14, 1.15, '#ffc52e')}${HORN(244, 25, .8, '#9fd0ff')}<path d="M100 44C140 14 190 14 230 44" fill="none" stroke="#fff" stroke-width="2.200" stroke-dasharray="2 7" stroke-linecap="round"/><g font-family="Barlow Condensed,sans-serif" font-weight="600" font-size="16" fill="#fff" text-anchor="middle"><text x="165" y="50">40 km</text><text x="62" y="80">Penzias, Wilson</text><text x="262" y="80">Dicke, Peebles</text></g></svg><p>${v} Auch Penzias und Wilson waren ratlos.</p><p>Da hörte Penzias von Robert Dicke und Jim Peebles in Princeton. Sie erwarteten genau so ein Rauschen, als Rest vom heißen Anfang der Welt, und bauten schon eine eigene Antenne dafür. Penzias rief an.</p><div class="reihe"><button class="z">Zurück</button><button class="gold">Bis zum Anfang zurückrechnen</button></div>`); k.querySelector('.z').onclick = frage; k.querySelector('.gold').onclick = anfang;
}
function ergebnis() {
  const k = tafel(`<h2>Zufall oder Experiment?</h2><p><b>Eher Zufall:</b> Penzias und Wilson wollten die Milchstraße vermessen. Das Rauschen störte sie nur. Das geplante Experiment in Princeton war noch im Bau.</p><p><b>Aber kein Glückstreffer:</b> Sie schlossen monatelang eine Störquelle nach der anderen aus, bis keine bekannte mehr übrig war.</p><p class="gross">2,7${NB}K aus jeder Richtung</p><p>1965 maßen sie 3,5${NB}K, heute misst man genauer. Es ist die <b>kosmische Hintergrundstrahlung</b>, ein starker Beleg für den heißen Anfang des Weltalls. 1978 bekamen Penzias und Wilson den Nobelpreis, 2019 auch Jim Peebles.</p><div class="reihe"><button class="z">Zurück</button><button class="gold">Frei weitermessen</button><button class="b">Was ist belegt?</button></div>`);
  k.querySelector('.z').onclick = zuTafel; k.querySelector('.gold').onclick = freiheit; k.querySelector('.b').onclick = () => belegt(ergebnis);
}
function belegt(dann) {
  const k = tafel(`<h2>Was ist belegt?</h2><ul><li><b>Die Strahlung.</b> Radiowellen mit 7,35${NB}cm Wellenlänge, also Mikrowellen, zwischen denen von WLAN bei 2,4 und 5${NB}GHz. Gezeichnet sind sie stark vergrößert. Kelvin gibt an, wie warm ein schwarzer Körper wäre, der gleich stark strahlt.</li><li><b>Der Messwert.</b> Penzias und Wilson veröffentlichten 1965: senkrecht nach oben 6,7${NB}K, davon Luft 2,3${NB}K und Antenne 0,9${NB}K. Es bleiben 3,5${NB}K, auf 1${NB}K genau. Gleich in allen Richtungen, von Juli 1964 bis April 1965.</li><li><b>Heute</b> kennt man den Wert genau: 2,725${NB}K.</li><li><b>Die Tauben</b> gab es wirklich. Gefangen und fortgeschickt kamen sie zurück und wurden schließlich erschossen.</li><li><b>Die Fehlersuche.</b> Zuerst lasen sie rund 7,5${NB}K ab. Putzen und Abkleben, erst im Frühjahr 1965, halfen nur wenig. Angenommen sind hier 0,5${NB}K für die Tauben, 0,3${NB}K für die Nähte und 5,0${NB}K für Vergleichsstrahler und Leitung. Er ist ein Stück Material, das Radiowellen fast ganz schluckt. So ein Körper heißt schwarz und strahlt genau so, wie es zu seiner Temperatur passt. Die Form ist hier frei gezeichnet.</li><li><b>Der Vorgänger.</b> Schon 1961 las Edward Ohm an derselben Antenne rund 3${NB}K zu viel ab. Es lag noch im Bereich seiner Messfehler.</li><li><b>Hier vereinfacht.</b> Die Antenne ist nach dem Bauplan von 1961 gerechnet, Sterne und Mond stehen wie am 21.${NB}Mai 1964. Das Messgerät in der Kabine, der Wald, das Licht und die Farben sind frei gestaltet, New York ist doppelt so hoch gezeichnet. Alle Messwerte berechnet der Computer, für Mond und Milchstraße nur grob.</li><li><b>Der Blick zurück</b> ist gerechnet. Nachgemessen ist er an Wasserdampf in einer fernen Galaxie, 880 Millionen Jahre nach dem Urknall: 16 bis 30${NB}K, gerechnet sind 20${NB}K. Die Wellen sind riesig vergrößert.</li></ul><small>Quellen: Penzias und Wilson, Astrophysical Journal 142 (1965) 419. Wilson, Nobelvortrag 1978. Crawford, Hogg und Hunt, Bell System Technical Journal 40 (1961) 1095. Ohm, ebenda, 1065. Riechers und andere, Nature 602 (2022) 58.</small>`, dann);
}
// ---------- Alles frei ----------
const ZIELE = [['Zum Mond schwenken', () => S.mondOrt(), 'Der Mond ist warm. Er rauscht viel lauter als der Himmel daneben.'], ['Zur Milchstraße schwenken', () => { const c = P.lage(P.zentrum(S.t)); return [c.az, c.h]; }, 'In der Mitte der Milchstraße rauscht es mehr, aber nur dort.'], ['Nach New York schwenken', () => [23, 9], 'Knapp über New York: Hier rauscht vor allem die viele Luft.'], ['Senkrecht nach oben', () => [S.az, 90], 'Senkrecht nach oben ist es am leisesten.']];
function freiheit() {
  merke('frei'); zuTafel(); geloest = true; zeitQ = 0; quelle = 'himmel'; setz('frei', true); fahre(S, 'wellen', 0, .8); fahre(S, 'strahl', 1, .8); wert = gerechnet().summe; S.geh('antenne', 2); fahre(S, 'ring', 1, 1); schwenk(215, 30, 2, () => { sperre = {}; }); satz('Jetzt gehört die Antenne dir. Findest du den Mond?');
  regler(1, { von: 0, bis: 359, wert: 215, name: 'Richtung', text: v => HIMMEL[round(v / 90)] || 'Nord', beim: v => { S.zAz = v; } }); regler(2, { von: 0, bis: 90, wert: 30, name: 'Höhe', text: v => round(v) + '°', beim: v => { S.zH = v; } }); ziele = 0; ziel();
}
function ziel() { const i = ziele, [t, o, s] = ZIELE[i % ZIELE.length]; gold(t, () => { const [a, h] = o(); sperre = { az: 1, h: 1 }; ziele = i + 1; schwenk(a, h, 2.2, () => { sperre = {}; satz(s); ziel(); }); }); neben('Von vorn', anfangen); }

// ---------- Messen ----------
function gerechnet() { const o = quelle === 'helium' ? { luft: 0, rechnung: P.HELIUM, summe: P.HELIUM, rest: 0, mond: 0, milch: 0 } : P.rauschen(S.az, S.h, z); o.zuviel = o.summe - o.rechnung; return o; }
const streu = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.1;
function miss(dt) {
  m = gerechnet(); if (schritt === 'anfang') { const s = stand(zeitQ); wert = s.T; S.laut = .06 + .3 * zeitQ; return s; }
  wert += (m.summe - wert) * (1 - exp(-dt * 9)); if (abs(m.summe - wert) < .04) wert = m.summe; S.laut = quelle === 'helium' ? 0 : min(1, .035 * (wert / 7) ** .85); return null;
}
let anzeigeT = 0; const WAS = { wald: `Wald: 17${NB}°C, in Kelvin`, zenit: 'Rauschen senkrecht oben', kabine: 'Rauschen vom Himmel', verdacht: 'Rauschen vom Himmel', heute: 'Rauschen insgesamt', stadt: 'Schräg durch mehr Luft', jahr: 'Rauschen senkrecht oben' };
function anzeige(dt, s) {
  anzeigeT -= dt; if (anzeigeT > 0) return; anzeigeT = s ? .05 : .1; const w = $('wert'), ohne = schritt === 'luft' && K.gerade >= 1, t = ohne ? kelvin(K.ohne) : s ? s.T >= 100 ? gross(runde(s.T)) + NB + 'K' : kelvin(s.T) : kelvin(wert); if (w.textContent !== t) w.textContent = t;
  const n = s ? zeitQ < .01 ? 'heute genauer gemessen' : 'Temperatur, gerechnet' : ohne ? 'Rauschen ganz ohne Luft' : quelle === 'helium' ? 'Strahler und Leitung' : WAS[schritt] || 'Rauschen'; if (n !== was) $('was').textContent = was = n;
  const an = balken && !s; $('balken').hidden = !an; $('legende').hidden = !an && schritt !== 'luft' && schritt !== 'stadt'; if (!$('legende').hidden) {                        // blau erwartet, rot zu viel, grün geklärt
    const erw = ohne ? P.ANT : m.rechnung, f = wert / max(.1, m.summe), r = m.rechnung * f, g = geloest ? m.rest * f : 0, zu = max(0, wert - r - g), voll = max(8.6, wert * 1.06), [b, ro, gr] = $('balken').children, br = x => `${(x / voll * 100).toFixed(1)}%`; b.style.width = br(r); ro.style.width = zu > .06 ? br(zu) : 0; gr.style.width = br(g); $('balken').style.gap = zu > .06 || g > .06 ? '2px' : 0;
    const L = `<span><i style="background:#5f7fd8"></i>erwartet <b>${kelvin(erw)}</b></span>` + (g > .06 ? `<span><i style="background:#7ff0a8"></i>vom Anfang der Welt <b>${kelvin(m.rest)}</b></span>` : '') + (m.zuviel - (geloest ? m.rest : 0) > .12 ? `<span><i style="background:#ff8d7a"></i>${geloest ? m.mond > m.milch ? 'Mond' : 'Milchstraße' : 'zu viel'} <b>${kelvin(m.zuviel - (geloest ? m.rest : 0))}</b></span>` : ''); if ($('legende').innerHTML !== L) $('legende').innerHTML = L;
  }
  if ($('unten').offsetHeight !== hoehe) platz();
}
function pruefe() {                                                 // Ist der Handgriff getan? Sonst sagt der Satz, wie es weitergeht
  if (schritt === 'hand' && !fahrt && S.h > 82) zenit();
  if (schritt === 'stadt' && !fertig.stadt && !fahrt) { const a = S.az, v = K.voll('kreis'); if (v >= 1 || v > .97 && !zieh && !zug) stadtFertig(); else if (v > .02) satz(a > 14 && a < 42 ? 'New York: kein bisschen lauter! Dreh weiter.' : a > 142 && a < 172 ? 'Die Milchstraße: nur ein schmaler Buckel. Dreh weiter!' : a < 14 && v < .06 ? 'Weiter drehen! Gleich kommt New York.' : v < .6 ? 'Weiter drehen, einmal ganz herum!' : a > 357 && zug ? 'Es fehlt noch ein Stück. Dreh zurück zur Lücke!' : 'Weiter drehen, bis keine Lücke mehr bleibt!'); }
  if (schritt === 'luft' && !fertig.luft && !K.gerade && !fahrt && !fahrten.has('gerade')) { const x = P.luftmenge(S.h); if (K.voll('luft') >= .99) luftFertig(); else if (x > 1.08) satz(x < 2.6 ? 'Mehr Luft, mehr Rauschen. Kipp weiter!' : 'Fast. Noch etwas schräger!'); }
  if (schritt === 'anfang' && teil === 0) { if (zeitQ >= .985) { fahrten.delete('q'); amAnfang(); } else if (zeitQ > .04) satz(zeitQ < .2 ? 'Das Weltall war kleiner, die Wellen waren kürzer. Weiter zurück!' : zeitQ < .36 ? 'Früher war alles enger und wärmer. Weiter zurück!' : zeitQ < .55 ? 'Kleiner und heißer. Weiter zurück!' : zeitQ < .82 ? 'Noch kein Stern, nur Gas und Strahlung. Weiter zurück!' : 'Es beginnt zu glühen. Noch weiter!'); }
  if (schritt === 'frei' && !fahrt && m.mond > 4 && ziele === 0) { ziele = 1; schwenk(...S.mondOrt(), .5); ton.ping(760, .5, .09); satz('Getroffen! Der Mond ist warm, darum rauscht er so laut.'); ziel(); }
}

// ---------- Finger im Bild ----------
let zieh = null; const gl = $('gl');
gl.addEventListener('pointerdown', e => {
  if (!S || !$('karte').hidden) return; gl.setPointerCapture?.(e.pointerId); if (schritt === 'nest' && S.weg >= 1 && S.taubeBei(e.clientX, e.clientY)) { ton.start(); flieg(); return; }
  if (zieh && zieh.id !== e.pointerId) return; if (schritt === 'dreck') { zieh = { id: e.pointerId, wisch: true }; S.letzt = null; wisch(e); return; }
  zieh = { id: e.pointerId, x: e.clientX, y: e.clientY, weit: 0 };
});
gl.addEventListener('pointermove', e => {
  if (!zieh || zieh.id !== e.pointerId) return; if (e.pointerType === 'mouse' && !(e.buttons & 1)) return void (zieh = null); if (zieh.wisch) return wisch(e);
  // Was die Antenne in diesem Schritt nicht mitmacht, dreht das Bild: Kein Zug bleibt ohne Wirkung.
  const g = 130 / min(560, sicht.w), dx = e.clientX - zieh.x, dy = e.clientY - zieh.y; zieh.x = e.clientX; zieh.y = e.clientY;
  if (schritt === 'wald' && !fahrt) { zieh.weit -= dy; if (zieh.weit < 10) { S.zAz = (S.zAz ?? S.az) + dx * g; return; } setz('hand'); sperre = {}; S.strahl = 1; ton.start(); satz('Zieh weiter nach oben, bis die Antenne senkrecht schaut!'); gold('Zum Himmel schwenken', hoch); }
  const az = !fahrt && !sperre.az, ho = !fahrt && !sperre.h; if (!az || !ho) S.umschauen(az ? 0 : dx, ho ? 0 : dy); if (az || ho) $('r1').classList.remove('ruft'); if (az) S.zAz = (S.zAz ?? S.az) + dx * g * (schritt === 'stadt' ? 1.4 : 1); if (ho) S.zH = max(schritt === 'luft' ? hVon(4) : 0, min(90, (S.zH ?? S.h) - dy * g));
});
wischfest(gl);
const lass = e => { if (e.type === 'pointerup') ton.start();      /* erst das Loslassen gilt am Handy als Geste, die Ton erlaubt */ if (zieh?.id === e.pointerId) zieh = null; }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) gl.addEventListener(n, lass);
function wisch(e) { const r = S.wisch(e.clientX, e.clientY); if (r == null || fahrten.has('dreck')) return; wink = null; ton.wisch(); putzstand(r); if (r < .22) { zieh = null; sauber(); } }

// ---------- Schilder ----------
function schilder() {
  const o = {}, ant = S.ansicht === 'antenne' && S.weg > .9 && $('karte').hidden, f = sicht, drin = p => p.da && p.x > 0 && p.x < f.x + f.w && p.y > f.y - 8 && p.y < f.y + f.h; if (S.drin && S.ansicht === 'kabine' && S.weg > .9 && $('karte').hidden) Object.assign(o, S.kab.schilder());
  if (ant && schritt === 'wald' && !fahrt) Object.assign(o, S.schilder()); if (ant && ['stadt', 'frei'].includes(schritt)) { const setze = (n, az, h, dy) => { const p = S.fernPunkt(az, h); if (drin(p)) o[n] = { x: p.x, y: p.y + dy }; }, c = P.lage(P.zentrum(S.t)), d = S.mondOrt(); setze('New York', 28, 0, 16); if (c.h > 5) setze('Milchstraße', c.az, c.h + 9, 0); if (schritt === 'frei' && d[1] > 4) setze('Mond', d[0], d[1], 34); }
  if (ant && !fahrt && S.h < 60 && (['stadt', 'luft'].includes(schritt) && $('r1').classList.contains('ruft') || schritt === 'frei' && !ziele && P.winkel(P.richtung(S.az, S.h), z.mond) > 15)) { const p = S.fernPunkt(S.az, S.h); if (drin(p)) o['Blick der Antenne'] = { x: p.x, y: p.y + 36 }; }
  if (schritt === 'anfang' && S.ansicht === 'all' && S.weg > .9 && $('karte').hidden) o[zeitQ < .2 ? 'lange Wellen: Radio' : zeitQ < .8 ? 'kürzere Wellen: Wärme' : 'kurze Wellen: Wärme und Licht'] = { x: f.x + f.w / 2, y: f.y + f.h * .9 };
  const pf = $('pfeil'), los = ant && schritt === 'wald' && !fahrt; pf.toggleAttribute('hidden', !los); if (los) { const p = S.antPunkt(12.6, 9.4, 0), l = min(80, p.y - f.y - 34); p.x = min(p.x, f.x + f.w - 44); pf.style.height = l + 'px'; pf.style.transform = `translate(${(p.x - 15).toFixed(1)}px,${(p.y - l - (S.ruhig ? 0 : 3 + 3 * Math.sin(S.zeit * 3))).toFixed(1)}px)`; o.Himmel = { x: p.x, y: p.y - l - 20 }; }
  const E = $('schilder'); for (const c of E.children) c.hidden = !(c.textContent in o); beschrifte(E, o, { r: f.x + f.w, o: f.y + 14, u: f.y + f.h });
  const w = $('wink'), an = !!wink && S.ansicht === 'horn' && S.weg >= 1 && $('karte').hidden; w.hidden = !an; if (an) { if (w.dataset.w !== wink.wort) { w.dataset.w = wink.wort; w.className = wink.ort === 'tauben' ? 'auf' : ''; w.innerHTML = wink.wort + (wink.ort === 'dreck' ? '<svg viewBox="0 0 40 16"><path d="M3 8h34M9 2L3 8l6 6M31 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''); } const p = wink.ort === 'tauben' ? S.taubenOrt() : { x: f.x + f.w / 2 + (S.ruhig ? 0 : Math.sin(S.zeit * 2.4) * min(70, f.w * .16)), y: f.y + f.h * .72 }; w.style.transform = `translate(${p.x.toFixed(1)}px,${(p.y - (wink.ort === 'tauben' ? 14 + (S.ruhig ? 0 : 4 * Math.sin(S.zeit * 4)) : 0)).toFixed(1)}px) translate(-50%,-100%)`; }
}

// ---------- Takt ----------
let alt = 0;
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1]();
  for (const [n, f] of [...fahrten]) { f.t += dt; f.von ??= f.o[n]; const k = min(1, f.t / f.dauer), g = n === 'monat' || n === 'flug' ? k : k * k * (3 - 2 * k); f.o[n] = f.von + (f.nach - f.von) * g; if (k >= 1 && fahrten.get(n) === f) { fahrten.delete(n); f.dann?.(); } }
  if (fahrt) { const f = fahrt; f.t += dt; const k = min(1, f.t / f.dauer), g = k * k * (3 - 2 * k); S.az = (f.a0 + f.da * g + 720) % 360; S.h = f.h0 + f.dh * g; if (k >= 1 && fahrt === f) { fahrt = null; S.zAz = S.zH = undefined; f.dann?.(); } }
  else { const q = 1 - exp(-dt * 9); if (S.zAz !== undefined) { S.az += max(-150 * dt, min(150 * dt, (S.zAz - S.az) * q)); if (abs(S.zAz - S.az) < .05) S.az = S.zAz; if (S.az > 360) { S.az -= 360; S.zAz -= 360; } if (S.az < 0) { S.az += 360; S.zAz += 360; } } if (S.zH !== undefined) { S.h += max(-150 * dt, min(150 * dt, (S.zH - S.h) * q)); if (abs(S.zH - S.h) < .03) S.h = S.zH; } }
  if (['stadt', 'luft'].includes(schritt) && $('r1').disabled !== !!fahrt) { $('r1').disabled = !!fahrt; if (!fahrt) fokus($('r1')); } if (schritt === 'jahr' && fahrten.has('monat')) S.t = S.jahr0 + 360 * K.monat; z.t = S.t; z.mond = P.richtung(...S.mondOrt()); if (schritt === 'stadt' && !fahrt) stelle(1, S.az, S.zAz); if (schritt === 'luft' && !fahrt) stelle(1, P.luftmenge(S.h) * 100, S.zH === undefined ? undefined : P.luftmenge(S.zH) * 100); if (schritt === 'frei') { stelle(1, S.az, S.zAz); stelle(2, S.h, S.zH); } if (schritt === 'anfang') stelle(1, zeitQ * 1000);
  S.warm = schritt === 'anfang' ? 2.725 * exp(zeitQ * log(ZMAX)) : 0; S.stern = schritt === 'anfang' ? 1 - min(1, max(0, (zeitQ - .28) / .18)) : 1; S.zeiger = wert; S.lage = schritt === 'anfang' ? zeitQ : 0; S.groesse(innerWidth, innerHeight, weich(dt));
  S.nurAz = !fahrt && !sperre.az; S.nurH = !fahrt && !sperre.h; const s = miss(dt); S.bewege(dt); K.takt(dt, { az: S.az, h: S.h, r: m.rechnung, w: m.summe + streu() * .07, z: m.zuviel - m.milch - m.mond, still: !!fahrt, q: zeitQ, schritt }); anzeige(dt, s); pruefe(); ton.pegel(schritt === 'anfang' ? 3 + zeitQ * 6 : wert, S.dunkel || 0); $('blende').style.opacity = S.dunkel || 0;
}
let ff = null; function weich(dt) { ff ||= { ...sicht }; const q = 1 - exp(-dt * 5); let nah = true; for (const n of ['x', 'y', 'w', 'h']) { ff[n] += (sicht[n] - ff[n]) * q; if (abs(ff[n] - sicht[n]) > .5) nah = false; } if (nah) ff = { ...sicht }; return { ...ff }; }
let traege = 0; function frame(jetzt) { requestAnimationFrame(frame); if (jetzt - alt > 45 && jetzt - alt < 400) { if (++traege > 70 && S && S.R.getPixelRatio() > 1.1) { traege = 0; S.R.setPixelRatio(max(1, S.R.getPixelRatio() * .75)); S.groesse(innerWidth, innerHeight, { ...sicht }); } } else traege = max(0, traege - 2); const dt = min(.05, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; bewege(dt); zeichne(); }
function zeichne() { S.male(); K.male(); schilder(); }
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden)); gl.addEventListener('contextmenu', e => e.preventDefault());
gl.addEventListener('webglcontextlost', e => e.preventDefault()); gl.addEventListener('webglcontextrestored', () => setTimeout(() => { S.umgebung(); S.schattenAlt = ''; }, 0));

// ---------- Start ----------
platz(); document.fonts?.ready.then(() => { platz(); S?.kab.schrift(); });
(async () => {
  const los = $('los'); try {
    const d = await lade(); wald = (window.BILDER || {})['wald.json'] ? JSON.parse(atob(window.BILDER['wald.json'].split(',')[1])) : await (await fetch(new URL('./daten/wald.json', import.meta.url))).json(); z.wald = az => { const i = ((az % 360 + 360) % 360) / 360 * wald.length, a = floor(i), f = i - a; return max(0, wald[a % wald.length] * (1 - f) + wald[(a + 1) % wald.length] * f); };
    { const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
    S = new Szene(gl, d, matchMedia('(prefers-reduced-motion:reduce)').matches); K = new Kurve($('bild')); Object.assign(S, { az: START.az, h: START.h, kAz: START.az, kH: START.h, ansicht: 'antenne', weg: 1, vogel: 1 }); S.groesse(innerWidth, innerHeight, { ...sicht }); los.disabled = false; anfangen(); fahrt = null; platz(); ff = { ...sicht }; S.groesse(innerWidth, innerHeight, { ...sicht }); requestAnimationFrame(frame);
  } catch (f) { console.error(f); los.disabled = false; if (!document.createElement('canvas').getContext('webgl2')) { los.textContent = 'Dieses Gerät zeigt hier leider keine 3D-Bilder'; los.disabled = true; } else { los.textContent = 'Bild fehlt. Neu laden'; los.onclick = () => location.reload(); } platz(); }
})();
