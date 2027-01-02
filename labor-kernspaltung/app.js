// Ablauf in sieben Schritten (Norbert, 27.12.2026: „Ich verstehe nicht, was da passiert.“, danach: „Ich verstehe die Basis nicht.“): Frage, Vergleich in einer Flüssigkeit, Kristalle, neuer Stoff, echtes Radium, Schluss, Kernspaltung.
// Je Schritt eine Zeichnung, höchstens drei kurze Sätze und ein goldener Knopf, der weiterführt. Die Kurven stehen am Ende unter „Mehr dazu“. Nichts wird gespeichert.
import * as P from './physik.js';
import { Szene, ORT, V, FARBE, ROEM } from './szene.js';
import { Ton } from './ton.js';
import { BILD } from './daten/felder.js';
import { bestrahlung, trick, wachsen, schalen, muster, legende, NEU, RAD } from './bilder.js';
const ORDNER = 'labor-kernspaltung/daten/';
const $ = i => document.getElementById(i), { min, max, abs, round, PI, floor, sqrt } = Math, NB = '\u00a0';
const br = (a, b) => `<span class="br"><i>${a}</i><i>${b}</i></span>`, komma = (x, n = 1) => String(+x.toFixed(n)).replace('.', ',');
const ton = new Ton(); let S, z = 'intro', t = P.FERTIG, wahl = -1, wach = 9, lauf = null, reise = null, satzT = 0, auto = null, frei = null, film = null;
let nr = 1, teil = 0, waechst = false, tropf = 0, gezaehlt = false; const M = { 4: [null, null, null], 5: [null, null, null] };      // nr = Schritt, teil = davor oder danach, M = Treffer in 10 Minuten am Samstag (4) und am Dienstag (5)
const MUSEUM = location.hash === '#museum' && parent !== window && parent; if (MUSEUM) { document.body.classList.add('museum'); $('intro').hidden = true; }

// ---------- Bilder, Zeit ----------
const lade = b => b && new Promise((ja, nein) => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode() : Promise.resolve()).catch(() => 0).then(() => ja({ img: i, feld: b.feld })); i.onerror = () => nein(new Error(b.datei)); i.src = window.BILDER?.[b.datei] || ORDNER + b.datei; });
const START = 14, DAUER = 10, SA = P.FERTIG, DI = P.FERTIG + 72;      // 14:00 Uhr am Samstag, 17. Dezember 1938; gezählt wird je 10 Minuten (so streuen die blauen Säulen wenig genug, dass „kein großer Unterschied“ auch zu sehen ist), am Samstag und am Dienstag ab 14:30 Uhr; jede Zählung ist auf den Beginn umgerechnet, damit die Säulen vergleichbar sind
const ABEND = -23.5, stunde = x => ((START + x) % 24 + 24) % 24, tag = x => 17 + floor((START + x) / 24), WT = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], wtag = x => WT[(tag(x) + 3) % 7];
const uhrzeit = x => { const m = round(stunde(x) * 60 + 1e-6) % 1440; return `${floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
function zeigeZeit(sofort) { S.wanduhr(stunde(t)); S.licht_(stunde(t)); S.kalender(tag(t), sofort); }
function stelle(x) { if (abs(x - t) < 1e-9) return; t = x; zeigeZeit(true); }

// ---------- Blick ----------
function satz(s, d = 3.4) { $('satz').innerHTML = s; $('satz').classList.toggle('da', !!s); satzT = d; }
function klasse() { const c = document.body.classList; c.toggle('idle', z === 'intro'); c.toggle('auto', !!auto); c.toggle('tafelauf', !$('karte').hidden); c.toggle('spaltet', tropf === 2); $('live').hidden = !auto; platz(); wach = 3; }
function platz() {                                                  // freie Fläche für das Bild, ohne Bedienfeld
  const w = innerWidth, h = innerHeight, o = min(52, h * .12), f = { x: 0, y: o, w, h: h - o }, k = !$('karte').hidden ? $('karte') : auto ? $('live') : z === 'intro' ? $('in') : $('tun'), r = k.getBoundingClientRect();
  if (tropf === 2 && $('karte').hidden) f.w = w; else if (h > w || r.width > w * .72 || z !== 'intro' && w - r.right > 60) f.h = max(120, r.top - o); else if (z !== 'intro') f.w = max(180, r.left); else f.h = max(150, r.top - o);
  frei = f; if (S) S.soll = f; if (S && !S.w) S.groesse(w, h, { ...f }); else if (S) S.groesse(w, h, S.frei); wach = 3;
}
addEventListener('resize', () => { passe(); platz(); if (S) S.frei = { ...frei }; ziel(); if (S) wo(); });
let blickAuf = 'raum';
function ziel(sofort) {
  if (!S) return;
  if (blickAuf === 'raum') S.richte(-.5, frei && frei.w > frei.h * .9 ? -21 : -17, 25.5, sofort, 2.1, .78);
  if (blickAuf === 'tisch') S.blick(ORT.tisch, .245, sofort, 2.6);
  if (blickAuf === 'wand') S.blick(ORT.wand, 1.02, sofort);
  if (blickAuf === 'rohr') S.blick(ORT.rohr, .15, sofort, 1.5);
}
const schau = (w, sofort) => { blickAuf = w; S.heim = true; ziel(sofort); wach = 3; };

// ---------- Die sieben Schritte ----------
const fertig = n => M[n].every(v => v !== null), leer = n => z !== 'zaehl' && M[n].every(v => v === null), offen = n => M[n].findIndex(v => v === null), saeule = live => muster({ sa: M[4], di: nr > 4 ? M[5] : [null, null, null], nr, live });
const messKnoepfe = n => { const i = offen(n); return [[`Portion ${ROEM[i]} messen`, () => messen([i])], ...(M[n].filter(v => v === null).length > 1 ? [['Alle messen', () => messen([0, 1, 2].filter(i => M[n][i] === null))]] : [])]; };
const SCHRITT = {
  1: () => teil === 1 ? { h: 'Eine Nacht lang', bild: bestrahlung, d: 5.5, mit: k => { t = k < .16 ? ABEND + 7.5 * k / .16 : min(-4, -16 + 12 * (k - .16) / .78); zeigeZeit(); }, nach: () => { teil = 2; zeige(); }, p: 'Das Paraffin bremst die Neutronen (weiße Punkte). Langsame fängt ein Urankern viel leichter ein.', k: [['Wird bestrahlt …', null]] }
    : teil ? { h: 'Zwölf Stunden später', bild: () => bestrahlung(1), p: 'Im Uran ist ein neuer radioaktiver Stoff entstanden. Halbwertszeit: nur 83\u00a0Minuten. Vorversuche lassen zwei Möglichkeiten.', f: 'Radioaktives Radium oder radioaktives Barium?', n: 'Bisher tippten sie auf Radium: Es ist fast so schwer wie Uran, Barium viel leichter.', k: [['Prüfen', () => geh(2)]] }
    : { h: 'Berlin, Dezember 1938', bild: () => bestrahlung(0), p: 'In einem anderen Raum bestrahlen Otto Hahn und Fritz Straßmann Uran eine Nacht lang mit Neutronen.', f: 'Was entsteht dabei?', k: [['Uran bestrahlen', () => geh(1, 1)]] },
  2: () => ({ h: 'Der Trick: ein direkter Vergleich', bild: trick, d: 3.6, p: 'Sie trennen den neuen Stoff vom Uran. Dazu kommen echtes Radium und gewöhnliches Barium, das nicht strahlt, alles in dieselbe Flüssigkeit. Atome eines Elements verhalten sich chemisch gleich, egal wie sie strahlen.', f: 'Ist der neue Stoff Radium, muss er dort landen, wo das echte Radium landet.', k: [['Weiter', () => geh(3)]] }),
  3: () => waechst ? { h: `Portion ${ROEM[teil]} wächst`, bild: k => wachsen(teil, k), d: 5, nach: () => { waechst = false; teil++; zeige(); }, leg: [0, 1, 3], p: 'Radium geht schneller hinein als Barium. Wie viel vom neuen Stoff, verdeckt das Milchglas.', k: [['Kristalle wachsen …', null]] }
    : { h: 'Drei Portionen Kristalle', bild: () => wachsen(teil), leg: [0, 1, 3], p: ['Tropft man Säure in die Lösung, wachsen am Boden Kristalle aus Bariumsalz. Radium wird bevorzugt eingebaut, denn sein Salz löst sich schlechter.', 'Die ersten Kristalle haben schon das meiste Radium aus der Lösung geholt.', 'Für Portion\u00a0II war nur noch wenig Radium übrig, für Portion\u00a0III ist es noch weniger.', 'Die Portionen sind gleich groß: gleich viel Barium, aber immer weniger Radium. Darin unterscheiden sie sich.'][teil],
      f: teil > 2 ? 'Und der neue Stoff?<br>Vor allem in\u00a0I: Dann ist er Radium.<br>Überall gleich viel: Dann ist er radioaktives Barium.' : '', k: [teil > 2 ? ['Strahlung messen', () => geh(4)] : [`Portion ${ROEM[teil]} wachsen lassen`, () => { waechst = true; film = null; ton.start(); zeige(); }]] },
  4: () => !fertig(4) ? { h: 'Samstag: den neuen Stoff messen', bild: () => saeule(), p: leer(4) ? 'Das Zählrohr misst jetzt fast nur den neuen Stoff. Das echte Radium wird erst später messbar, das gewöhnliche Barium strahlt nicht.' : '', f: 'Wie viel steckt in jeder Portion?', k: messKnoepfe(4) }
    : teil ? { h: 'Er gleicht dem Barium', bild: () => saeule(), p: 'Zur Gegenprobe: Steckt das echte Radium in denselben Kristallen wirklich vor allem in Portion\u00a0I? Das lässt sich messen, sobald der neue Stoff zerfallen ist.', k: [['Drei Tage warten', () => geh(5)]] }
    : { h: 'Samstag: der neue Stoff', bild: () => saeule(), p: 'Kleine Unterschiede sind beim Messen normal. Bei Radium wäre I mehr als viermal so hoch wie III.', f: 'Wem gleicht der neue Stoff?', k: [['Radium', () => zeige('Dann müsste in Portion\u00a0I viel mehr stecken als in Portion\u00a0III.'), 'wahl'], ['Barium', () => geh(4, 1), 'wahl']] },
  5: () => z === 'zeit' && !teil ? { h: 'Der neue Stoff zerfällt', bild: () => zerfall(), leg: [0, 1, 3], p: 'Halbwertszeit 83\u00a0Minuten: In dieser Zeit zerfällt jeweils die Hälfte. Achte auf die blauen Quadrate.', k: [['Warten …', null]] }
    : teil === 1 ? { h: z === 'zeit' ? 'Drei Tage vergehen' : 'Der neue Stoff ist fast weg', bild: () => zerfall(), leg: [0, 1, 3], p: 'Aus dem echten Radium entsteht nach und nach ein Folgestoff. Er strahlt kräftig (gelber Schein).', k: [z === 'zeit' ? ['Warten …', null] : ['Bis Dienstag warten', () => { z = 'zeit'; reise = { von: t, bis: DI, u: 0, d: 6 }; zeige(); }]] }
    : teil ? { h: 'Drei Tage später', bild: () => zerfall(), leg: [0, 1, 3], p: 'Der neue Stoff ist zerfallen. Jetzt strahlt nur noch, was aus dem echten Radium entstanden ist.', k: [['Zur Messung', () => geh(5)]] }
    : fertig(5) ? { h: 'Dienstag: das echte Radium', bild: () => saeule(), f: 'Das echte Radium steckt vor allem in Portion\u00a0I.', n: 'Der neue Stoff war in denselben Kristallen anders verteilt.', k: [['Was heißt das?', () => geh(6)]] }
    : { h: 'Dienstag: das echte Radium messen', bild: () => saeule(), p: leer(5) ? 'Es sind dieselben Kristalle, nur der neue Stoff ist zerfallen. Jetzt verrät der Folgestoff das echte Radium.' : '', f: 'Wie viel steckt in jeder Portion?', k: messKnoepfe(5) },
  6: () => ({ h: 'Kein Radium, sondern Barium', bild: () => schalen({ name: 'Ba', wann: 'So waren sie am Samstag verteilt' }), leg: [0, 1, 2], p: 'Atome eines Elements verhalten sich chemisch gleich. Als Radium müsste der neue Stoff also vor allem in Portion\u00a0I stecken. Er ist aber gleichmäßig verteilt, wie das Barium.', f: 'Radium scheidet aus. Übrig bleibt nur radioaktives Barium, Halbwertszeit 83\u00a0Minuten.', k: [['Woher kommt es?', () => geh(7)]] }),
  7: () => teil ? { h: 'Der Kern hat sich geteilt', p: `Das Neutron bringt den Kern zum Schwingen. Er schnürt sich ein und teilt sich, zum Beispiel in Barium und Krypton. Kein Proton geht verloren: 92${NB}=${NB}56${NB}+${NB}36.`, f: 'Das ist die Kernspaltung. So kam das Barium ins Uran.', k: [['Mehr dazu', mehr], ['Von vorn', () => neu()]] }
    : { h: 'Meitner und Frisch lösen das Rätsel', p: 'Wie wird aus Uran das viel leichtere Barium? Lise Meitner hat lange mit Hahn geforscht, bis sie vor den Nationalsozialisten fliehen musste. Mit ihrem Neffen Otto Frisch vergleicht sie den Urankern mit einem Wassertropfen.', f: 'Was macht ein Neutron mit dem Kern?', k: [['Neutron abschießen', spalte]] },
};
const zerfall = () => { const h = max(0, t - SA), r = 2 ** (-h / P.HWZ); const min_ = round(h * 60 / 5) * 5, uhr = h < 10 ? `${floor(min_ / 60)}:${String(min_ % 60).padStart(2, '0')}` : round(h), p = r * 100; return schalen({ wann: h > 0 ? `neuer Stoff nach ${uhr} h: ${p < 1 ? 'zerfallen' : `noch ${round(p)} %`}` : 'neuer Stoff am Samstag: 100 %', rest: r, hof: 1 - 2 ** (-h / P.HWZ_AC) }); };
const TEILE = ['Bestrahlen', 'Trennen', 'Messen', 'Verstehen'], faden = ort => `<span>${ort || `Schritt ${nr} von 7`}</span> <span class="faden">${TEILE.map((n, i) => { const j = [0, 0, 1, 1, 2, 2, 3, 3][nr]; return `<i class="${i < j ? 'war' : i === j ? 'da' : ''}">${n}</i>`; }).join(' ')}</span>`;      // roter Faden: Man sieht in jedem Schritt, was schon geschehen ist (Norbert, 27.12.2026: „Sollte hier nicht eine Bestrahlung mit Neutronen erfolgt sein?“)
function zeige(tipp) {                                              // Bedienfeld füllen
  if (z === 'intro') return; seit = performance.now(); const s = SCHRITT[nr](), zaehlt = z === 'zaehl'; if (zaehlt) { s.p = 'Das Zählwerk zählt, wie oft Strahlung das Zählrohr trifft.'; s.f = ''; } $('wo').innerHTML = faden(); $('her').disabled = nr === 1 && !teil || z === 'zeit';
  $('titel').textContent = s.h; $('text').innerHTML = `${s.p && !tipp ? `<p>${s.p}</p>` : ''}${tipp ? `<p class="tipp">${tipp}</p>` : ''}${s.f ? `<p class="f">${s.f}</p>` : ''}${s.n && !zaehlt ? `<p>${s.n}</p>` : ''}`; $('leg').innerHTML = s.leg ? legende(...s.leg) : ''; $('bild').hidden = !s.bild;
  if (!s.bild) film = null; else if (s.d && film?.nr === nr) { /* läuft schon */ } else { film = s.d && !tipp ? { nr, u: 0, d: s.d, f: s.bild, mit: s.mit, nach: s.nach } : null; $('bild').innerHTML = s.bild(film ? 0 : 1); } $('bild').classList.toggle('noch', !!s.d);
  $('knoepfe').innerHTML = ''; $('knoepfe').className = 'reihe' + (s.k[0][2] ? ' ' + s.k[0][2] : ''); (zaehlt ? [['Zählt …', null]] : s.k).forEach(([n, was, art], i) => { const b = document.createElement('button'); b.textContent = n; b.disabled = !was; if (!i && !art) b.className = 'gold'; if (was) b.onclick = was; $('knoepfe').append(b); });
  $('tun').scrollTop = 0; passe(); klasse(); ziel();
}
function passe() {                                                 // Reicht der Platz nicht, wird die Zeichnung kleiner, nicht der Text abgeschnitten
  const T = $('tun'), v = $('bild').querySelector('svg'); T.classList.remove('eng'); $('bild').style.setProperty('--h', 'none'); if (!v || $('bild').hidden) return; const zuviel = T.scrollHeight - T.clientHeight; if (zuviel > 0) $('bild').style.setProperty('--h', max(46, v.getBoundingClientRect().height - zuviel - 1) + 'px'); T.classList.toggle('eng', T.scrollHeight > T.clientHeight + 1);
}
function geh(n, tl = 0) {
  abbruch(); waechst = false; nr = n; teil = tl; tropf = n === 7 ? tl ? 3 : 1 : 0; S.tropf = tropf ? 1 : 0; gezaehlt = false; satz(''); film = null; if (tropf === 1) S.tropfen.ruhe(); if (tropf === 3) S.tropfen.ende();
  if (n < 4) { stelle(n > 1 ? SA : tl > 1 ? -4 : ABEND); lege(-1); schau('raum'); } if (n === 4) { stelle(SA); lege(-1); schau('tisch'); } if (n === 6) { stelle(DI + .25); lege(-1); schau('tisch'); }
  if (n === 5) { if (t < DI - 1) { lege(-1); z = 'zeit'; reise = { von: t, bis: SA + 6 * P.HWZ, u: -1.5, d: 15 }; schau('wand'); } else { stelle(DI); lege(-1); schau('tisch'); } } zeige(); wo();
}
function wo() {                                                    // Ort über dem Tropfen; ist dort kein Platz, steht er oben im Bedienfeld
  if (tropf !== 1) return; const D = S.tropfen; satz('Schweden, Weihnachten 1938', 1e9); D.massstab(frei); if ($('satz').getBoundingClientRect().bottom + 8 > D.mitte(frei) - 7.8 / D.fm) { satz(''); $('wo').innerHTML = faden('Schweden, Weihnachten 1938'); }
}
function zurueck() { if (nr === 5 && teil) return geh(4, 1); if (teil || waechst) return geh(nr); if (nr > 1) geh(nr - 1, nr === 2 ? 2 : nr === 4 ? 3 : nr === 5 && fertig(4) ? 1 : 0); }
function neu() { abbruch(); M[4].fill(null); M[5].fill(null); buch = []; S.zaehler(0); S.stopp(0); S.schreibe([]); geh(1); }

// ---------- Messen ----------
function lege(i) { if (i !== wahl) ton.schieb(); wahl = i; S.wahl = i; S.offen = false; wach = 4; }
function klappe() { if (z !== 'bereit' || auto) return; S.offen = !S.offen; ton.blei(); gezaehlt = false; if (S.offen) { schau('rohr'); satz('Das ist das Zählrohr. Die Strahlung der Probe kommt durch die dünne Wand aus Aluminium.', 7); } else { schau(nr > 3 ? 'tisch' : 'raum'); satz(''); } }
function messen(reihe) {                                            // zählt die Portionen der Reihe nach, je 10 Minuten
  if (z !== 'bereit' || auto || nr !== 4 && nr !== 5 || nr === 5 && teil || !$('karte').hidden) return; ton.start(); const alle = reihe.length > 1, i = reihe.shift(); S.eile = alle || reihe.schnell ? 1.9 : 1.15; reihe.schnell = alle || reihe.schnell; satz(''); gezaehlt = false; const vorher = M[nr][i]; M[nr][i] = null;
  stelle((nr === 4 ? SA : DI) + i * DAUER / 60); z = 'zaehl'; lege(i); if (!reihe.weiter) schau('tisch'); reihe.weiter = 1; lauf = { warte: 1, i, nr, vorher, reihe, min: DAUER, d: reihe.schnell ? 2.1 : 4, u: 0, k: 0, n: P.wuerfle(P.erwartet(i, nr === 4 ? SA : DI, DAUER)), t0: t }; S.zaehler(0); S.stopp(0); zeige();
}
function zaehle(dt) {
  if (lauf.warte) { if (!S.bereit() || S.auf > .04) return; lauf.warte = 0; if (!auto) ton.blei(); lauf.zt = Array.from({ length: lauf.n }, Math.random).sort((a, b) => a - b); }
  lauf.u = min(1, lauf.u + dt / lauf.d); let k = lauf.k; while (k < lauf.n && lauf.zt[k] <= lauf.u) k++;
  if (floor(k / 10) !== floor(lauf.k / 10) && (!auto || k % 25 < 5)) ton.klick(auto ? .35 : 1); lauf.k = k; S.zaehler(k); S.stopp(lauf.u * lauf.min * 60); t = lauf.t0 + lauf.u * lauf.min / 60; zeigeZeit();
  if (!auto) $('bild').innerHTML = saeule({ i: lauf.i, k }); if (lauf.u < 1) return; const l = lauf; lauf = null; z = 'bereit';
  if (auto) { const m = { i: l.i, t: l.t0 + l.min / 120, n: l.n, r: l.n / l.min }; buch.push(m); live(m); naechste(); return; }
  M[nr][l.i] = l.n; notiere(); if (l.reihe.length) return messen(l.reihe); S.eile = 1; gezaehlt = true; ton.fertig(); zeige();
}
function notiere() { S.schreibe([4, 5].flatMap(n => M[n].map((v, i) => v === null ? 0 : [n === 4 ? 'Samstag' : 'Dienstag', ROEM[i], String(v)]).filter(Boolean)), 'Treffer in 10 Minuten'); }
function reisen(dt) {                                               // drei Tage im Zeitraffer; am Anfang langsam, damit man den neuen Stoff zerfallen sieht
  const r = reise; r.u += dt; if (r.u < 0) return; const k = min(1, r.u / r.d), e = auto ? k * k * (3 - 2 * k) : teil ? k ** 1.4 : k; t = r.von + (r.bis - r.von) * e; zeigeZeit(); if (!auto) { const d = `${wtag(t)}, ${tag(t)}.${NB}Dezember`; if (r.d_ !== d) satz(r.d_ = d, 9); $('bild').innerHTML = zerfall(); }
  if (k < 1) return; t = r.bis; reise = null; z = 'bereit'; zeigeZeit(); if (auto) return misst(); teil++; satz(''); zeige();      // hier steht das Bild still, weiter geht es erst auf Knopfdruck
}
function abbruch() { if (auto) autoEnde(true); if (z === 'zaehl' && lauf) { if (!auto && lauf.nr) M[lauf.nr][lauf.i] = lauf.vorher; S.zaehler(0); S.stopp(0); } lauf = reise = null; S.eile = 1; if (z !== 'intro') z = 'bereit'; }

// ---------- Für die Oberstufe: Messreihe über drei Tage ----------
const ENDE = 76, REIHE = [.75, 1.5, 2.5, 4, 6, 9, 13, 18, 24, 36, 48, 72]; let buch = [];
function automatisch() { zu(); abbruch(); ton.start(); buch = []; hm = 0; hR = zR = 76; tropf = S.tropf = 0; stelle(SA); auto = { s: -1, p: [-1] }; S.eile = 5.2; klasse(); schau('raum'); live(); misst(); }
function naechste() { if (auto.p.length) return misst(); auto.s++; const T = REIHE[auto.s]; if (T === undefined) { autoEnde(true); return kurven(0); } auto.p = [0, 1, 2]; if (T > t) { z = 'zeit'; reise = { von: t, bis: T, u: 0, d: .34 }; } else misst(); }
function misst() { const i = auto.p.shift(); z = 'zaehl'; lege(i); lauf = { warte: 1, i, min: 10, d: .3, u: 0, k: 0, n: P.wuerfle(P.erwartet(i, t, 10)), t0: t }; S.zaehler(0); S.stopp(0); wach = 3; }
function autoEnde(still) { auto = null; S.eile = 1; lauf = reise = null; z = 'bereit'; stelle(DI + .25); if (!still) geh(7, 1); }
function live(neu) { $('lg').innerHTML = graph(334, 212, { R: ENDE, m: 0, neu }); $('lz').textContent = `${wtag(t)}, ${uhrzeit(t)} Uhr`; }
const nullrate = () => { const m = buch.filter(x => x.i < 0); return m.length ? m.reduce((a, x) => a + x.r, 0) / m.length : null; };
const punkte = i => { const o = nullrate() ?? 0; return buch.filter(m => m.i === i).map(m => ({ t: m.t, r: m.r - o, s: max(.6, sqrt(m.n + 1) / 10) })); };
const fit = i => { const p = punkte(i), f = p.length > 2 && p.some(m => m.t < 4) && p.some(m => m.t > 12) ? P.ausgleich(p) : null; return f; };
const zerf = (f, x) => f.A * 2 ** (-x / P.HWZ), wachs = (f, x) => f.B * (1 - 2 ** (-x / P.HWZ_AC));
function graph(w, h, { R, m, neu }) {
  const l = 32, r = w - 6, u = h - 36, o = 20, Y = 92, X = x => l + (r - l) * x / R, y = v => u - (u - o) * v / Y; let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Impulse pro Minute über der Zeit"><clipPath id="gc"><path d="M${l} 0H${r + 5}V${u}H${l}z"/></clipPath><g stroke="#2b3c78">`;
  for (const v of [20, 40, 60, 80]) s += `<path d="M${l} ${y(v)}H${r}"/>`; s += '</g>'; for (const v of [0, 20, 40, 60, 80]) s += `<text x="${l - 6}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
  if (R > 30) { s += '<g fill="#050a1c" opacity=".55">'; for (let d = 0; d < 4; d++) { const a = 1.9 + d * 24, b = a + 16.3; if (a < R) s += `<path d="M${X(a).toFixed(1)} ${o}H${X(min(R, b)).toFixed(1)}V${u}H${X(a).toFixed(1)}z"/>`; } s += '</g>'; }      // Nächte
  s += `<path d="M${l} ${o - 6}V${u}H${r}" fill="none" stroke="#c9d5f7" stroke-width="1.5"/>`; const st = R > 40 ? 12 : R > 18 ? 6 : 2; for (let x = st; x <= R; x += st) s += `<path d="M${X(x).toFixed(1)} ${u}v4" stroke="#c9d5f7"/><text x="${X(x).toFixed(1)}" y="${u + 17}" text-anchor="middle">${x}</text>`;
  s += `<text x="${r}" y="${h - 3}" text-anchor="end" class="ax">Zeit in Stunden</text><text x="${l + 6}" y="${o - 5}" class="ax">Impulse pro Minute</text><g clip-path="url(#gc)">`;
  const pfad = f => { let p = ''; for (let k = 0; k <= 120; k++) { const x = R * (k / 120) ** 1.6; p += (k ? 'L' : 'M') + X(x).toFixed(1) + ' ' + y(f(x)).toFixed(1); } return p; };
  [0, 1, 2].forEach(i => {
    const f = fit(i), pt = punkte(i); if (f) { s += `<path d="${pfad(x => zerf(f, x) + (1 - m) * wachs(f, x))}" fill="none" stroke="${m ? NEU : FARBE[i]}" stroke-width="2.4"/>`; if (m > 0) s += `<path d="${pfad(x => wachs(f, x) + (1 - m) * zerf(f, x))}" fill="none" stroke="${RAD}" stroke-width="2.4"/>`; else s += `<text x="${X(R * .81)}" y="${(y(zerf(f, R * .81) + wachs(f, R * .81)) - 8).toFixed(1)}" text-anchor="middle" style="fill:${FARBE[i]};font-weight:700">${ROEM[i]}</text>`; }
    for (const a of pt) for (const [v, c] of f && m > 0 ? [[a.r - m * wachs(f, a.t), NEU], [a.r - m * zerf(f, a.t), RAD]] : [[a.r, FARBE[i]]]) { const x = X(a.t); if (x > r + 4) continue; s += `<path d="M${x.toFixed(1)} ${y(v - a.s).toFixed(1)}V${y(v + a.s).toFixed(1)}" stroke="${c}" stroke-width="1.3" opacity="${(1 - .6 * m).toFixed(2)}"/><circle cx="${x.toFixed(1)}" cy="${y(v).toFixed(1)}" r="${(4.4 - 1.6 * m).toFixed(1)}" fill="${c}" stroke="#0d1a3a" stroke-width="1.3" opacity="${(1 - .3 * m).toFixed(2)}"/>`; }
  });
  if (m > .85) { const f = [0, 1, 2].map(fit), d = (m - .85) / .15; if (f.every(Boolean)) { s += `<g opacity="${d.toFixed(2)}" class="hell">`; if (R > 40) { f.forEach((g, i) => { s += `<text x="${X(52)}" y="${(y(wachs(g, 52)) - 7).toFixed(1)}" text-anchor="middle" style="fill:${RAD}">Radium in ${ROEM[i]}</text>`; }); s += `<text x="${X(3.2)}" y="${y(84)}" style="fill:${NEU}">neuer Stoff in I, II, III</text>`; } else { const A = (f[0].A + f[1].A + f[2].A) / 3; s += `<path d="M${l} ${y(A / 2)}H${X(P.HWZ)}V${u}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 3"/><text x="${X(P.HWZ) + 6}" y="${y(A / 2) - 6}">die Hälfte nach 83${NB}min</text>`; } s += '</g>'; } }
  if (neu && neu.i >= 0) s += `<circle cx="${X(neu.t).toFixed(1)}" cy="${y(neu.r - (nullrate() ?? 0)).toFixed(1)}" r="9.5" fill="none" stroke="#fff" stroke-width="2"/>`; return s + '</g></svg>';
}
let hv = 0, hm = 0, hR = 76, zR = 76, wandert = 0;                   // Ansicht, Anteil zerlegt, Länge der Zeitachse jetzt und am Ziel
function gleite(m1, R1) { cancelAnimationFrame(wandert); zR = R1; const m0 = hm, R0 = hR, t0 = performance.now(), tu = () => { const k = min(1, (performance.now() - t0) / 1300), e = k * k * (3 - 2 * k); hm = m0 + (m1 - m0) * e; hR = R0 * (R1 / R0) ** e; const g = $('hg'); if (!g || $('karte').hidden) { hm = m1; hR = R1; return; } g.innerHTML = graph(334, 214, { R: hR, m: hm }); if (k < 1) wandert = requestAnimationFrame(tu); }; tu(); }
function kurven(v) {
  cancelAnimationFrame(wandert); hR = zR; hv = v; if (!v || hm) hm = v;
  tafel(`<div class="hl"><h2>${v ? 'Zwei Stoffe, zerlegt' : 'Drei Tage lang gemessen'}</h2></div><div id="hg">${graph(334, 214, { R: hR, m: hm })}</div><div class="hr"><div class="leg">${v ? `<span><i style="background:${NEU}"></i>neuer Stoff</span><span><i style="background:${RAD}"></i>Radium</span>` : [0, 1, 2].map(i => `<span><i style="background:${FARBE[i]}"></i>${ROEM[i]}</span>`).join('')}<button id="hz">${hR > 20 ? 'Erste 8 Stunden' : 'Alle drei Tage'}</button></div>`
    + (v ? '<p>Der neue Stoff steckt in jeder Portion gleich viel und zerfällt mit 83 Minuten Halbwertszeit. Vom Radium steckt das meiste in Portion I.</p><small>Radium-228 selbst merkt das Zählrohr kaum. Gezählt wird sein Folgeprodukt Actinium-228, das in Stunden nachwächst.</small>' : `<p>Jede Kurve fällt erst und steigt dann wieder. In jeder Portion strahlen also zwei Stoffe.</p><small>Die Nullrate von ${komma(nullrate() ?? 0)} Impulsen pro Minute ist schon abgezogen.</small>`)
    + `<div class="reihe tun"><button class="gold" id="hw">${v ? 'Fertig' : 'In zwei Stoffe zerlegen'}</button>${v ? '<button id="hn">Neu messen</button>' : ''}</div></div>`, 'kurven', ende);
  $('hz').onclick = () => { const kurz = zR > 20; $('hz').textContent = kurz ? 'Alle drei Tage' : 'Erste 8 Stunden'; gleite(hv, kurz ? 8 : 76); }; $('hw').onclick = () => v ? ende() : kurven(1); if (v) { $('hn').onclick = automatisch; if (!hm) gleite(1, hR); }
}
const ende = () => { zu(); hm = 0; hR = zR = 76; geh(7, 1); };

// ---------- Karten: Mehr dazu ----------
let seit = 0, ort = [0, 0];                                          // Der zweite Tipp eines Doppeltipps gilt nicht dem, was unter dem Finger gerade erst erschienen ist
addEventListener('click', e => { const zweiter = e.detail && performance.now() - seit < 300 && Math.hypot(e.clientX - ort[0], e.clientY - ort[1]) < 30; ort = [e.clientX, e.clientY]; if (zweiter) { e.stopPropagation(); e.preventDefault(); } }, true);
let beimZu = null;
function tafel(html, art = '', schluss = null) { const k = $('karte'); k.className = 'tafel ' + art; k.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + html; k.hidden = false; k.scrollTop = 0; seit = performance.now(); beimZu = schluss; k.querySelector('.zu').onclick = schliesse; klasse(); ziel(); return k; }
function zu() { seit = performance.now(); beimZu = null; $('karte').hidden = true; klasse(); if (S) ziel(); }
function schliesse() { const f = beimZu; zu(); if (f) f(); }
function mehr() { const k = tafel('<h2>Mehr dazu</h2><div class="wahl"><button>Wie viel Energie wird frei?</button><button>Und danach?</button><button>Drei Tage lang messen (Oberstufe)</button><button>Was ist belegt?</button></div>'), w = [() => blatt(ENERGIE), () => blatt(DANACH), automatisch, () => blatt(BELEG)]; [...k.querySelectorAll('.wahl button')].forEach((b, i) => b.onclick = w[i]); }
function blatt(html) { const k = tafel(html + '<div class="wahl"><button class="mitte">Zurück</button></div>', '', mehr); k.querySelector('.mitte').onclick = mehr; }
const ENERGIE = `<h2>Rund 200 Millionen Elektronenvolt</h2><p>Die zwei Kerne sind beide positiv geladen. Sie stoßen sich ab und fliegen auseinander. Im Augenblick der Teilung liegen ihre Mitten schätzungsweise r${NB}=${NB}14,5${NB}fm auseinander:</p><p class="fo">E = ${br('1', '4π · ε<sub>0</sub>')} · ${br('56' + NB + 'e · 36' + NB + 'e', 'r')} ≈ 200${NB}MeV</p><p>Zusammen sind die Teile um rund ein Fünftel einer Protonenmasse leichter als vorher. Das ergibt etwa dasselbe:</p><p class="fo">E = Δm · c² ≈ 200${NB}MeV</p><p>Ein Kohlenstoffatom liefert beim Verbrennen nur 4${NB}eV, rund 50 Millionen Mal weniger.</p>`;
const DANACH = '<h2>Und danach?</h2><p>Hahn und Straßmann veröffentlichen ihre Entdeckung im Januar 1939, Meitner und Frisch ihre Erklärung im Februar. Das Wort „fission“, Spaltung, übernimmt Otto Frisch dafür aus der Biologie.</p><p>Den Nobelpreis für Chemie 1944 bekommt Otto Hahn allein. Lise Meitner, Fritz Straßmann und Otto Frisch gehen leer aus.</p>';
const BELEG = `<h2>Was ist belegt?</h2><ul><li><b>Belegt:</b> der Versuch vom 17.${NB}Dezember 1938 mit zwölf Stunden Bestrahlung, Neutronenquellen im Paraffinblock und drei Portionen Kristallen aus Bariumbromid, dass chemisch nur Radium oder Barium in Frage kamen, die Messwerte (neuer Stoff 81, 72, 81, Radium 67,6, 25, 11 Impulse pro Minute), Zählrohr im Bleiblock, Röhrenverstärker, mechanische Zählwerke und Batterien in Reihe unter dem Tisch (am Tisch im Deutschen Museum sind es zwölf zu je 90${NB}Volt). Der gelbe Stuhl und die Papierrollen neben Telefon und Türklinke gehörten zu den Regeln gegen radioaktiven Schmutz.</li><li><b>Mitgearbeitet haben</b> Irmgard Bohne und Clara Lieber.</li><li><b>Vereinfacht:</b> Im Uran entstanden viele Stoffe zugleich, hier geht es um einen davon. Bestrahlt wurden rund 15${NB}Gramm Uran als Pulver einer Uranverbindung, danach wartete man zweieinhalb Stunden, bis kurzlebige Stoffe zerfallen waren. Das Barium half schon beim Trennen: Es nahm den neuen Stoff und das Radium gemeinsam aus der Uranlösung mit. Bestrahlt, getrennt und gezählt wurde in drei verschiedenen Räumen. Hier siehst du nur den Messraum. Damals zählte man drei Tage lang immer wieder und rechnete die zwei Anteile heraus. Hier genügen zwei Zählungen. Der Computer würfelt sie neu, passend zu den Messwerten von damals und auf denselben Zeitpunkt umgerechnet. In jeder Zahl stecken rund 50 Treffer aus der Umgebung. Die gestrichelten Säulen folgen den Messwerten von damals, die gemalten Punkte zeigen nur die Verteilung. In Wahrheit kommen auf ein Atom des neuen Stoffs Billiarden Bariumatome.</li><li><b>Angenommen:</b> Dass man die Kristalle am 17.${NB}Dezember durch Zutropfen von Bromwasserstoffsäure gewann, wie es für den 28.${NB}November überliefert ist. Raum, Möbel, Farben, Form der Geräte, genaue Uhrzeiten, auch die der Nacht im Bestrahlungsraum, und die Nullrate von 5 Impulsen pro Minute (überliefert sind 10 bis 20). Die zwei Personen sind keine Porträts.</li><li><b>Heute weiß man:</b> Der neue Stoff war Barium-139 mit 83${NB}min Halbwertszeit. Damals maß man 86${NB}min. Es entsteht meist auf einem Umweg: Der Kern teilt sich in andere Paare, und eines der Teile wird durch weitere Zerfälle zu Barium.</li></ul>`;

// ---------- Lise Meitner und Otto Frisch: der Kern als Tropfen ----------
function spalte() { if (tropf !== 1) return; tropf = 2; satz(''); klasse(); ton.start(); S.tropfen.los(); }
const tr = [0, 1, 2].map(() => { const d = document.createElement('div'); d.className = 'sch tr'; d.hidden = true; $('schilder').append(d); return d; });
function tropfenlauf(alt) { const D = S.tropfen, s = D.s; if (tropf !== 2) return; if (alt < 1.3 && s >= 1.3) ton.treffer(); if (D.riss && !D.laut) ton.riss(); D.laut = !!D.riss; if (D.fertig) { teil = 1; tropf = 3; zeige(); } }
function tropfenschilder() {
  const D = S.tropfen, u = D.u; if (!tropf) { for (const d of tr) d.hidden = true; return; } const [a, b, c] = tr;
  const set = (d, html, x, y) => { const p = D.bild(x, y, S.frei); p.y = min(p.y, S.frei.y + S.frei.h - 30, innerHeight - 30); d.hidden = !html || p.x < 30 || p.x > innerWidth - 30; if (d.hidden) return; if (d.h !== html) d.innerHTML = d.h = html; setz(d, p, -50); };
  if (tropf === 3 || D.riss) { set(a, '<b>Barium</b>56 Protonen', u.b1x.value, -8.6); set(b, '<b>Krypton</b>36 Protonen', u.b2x.value, -8.6); c.hidden = true; }
  else { set(a, '<b>Uran</b>92 Protonen', 0, -10.6 - .8 * abs(u.dehn.value) * 5); b.hidden = c.hidden = true; if (tropf === 2 && D.s < 1.2) set(c, '<b>Neutron</b>', max(u.neu.value[0].x, D.xfm(38, S.frei)), 3.4); }
}

// ---------- Schilder im Raum ----------
const schild = (k, h) => { const d = document.createElement('div'); d.className = 'sch ' + k; d.hidden = true; d.innerHTML = h; $('schilder').append(d); return d; }, dn = ROEM.map(n => schild('boot', n)), dr = schild('boot', 'Zählrohr<br>im Bleiblock');
const setz = (d, p, my = 0) => { d.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,${my}%)`; };
function beschrifte() {
  tropfenschilder(); if (tropf) { for (const d of [...dn, dr]) d.hidden = true; return; } const unten = frei.y + frei.h, a = S.bild(ORT.boot(0)), b = S.bild(ORT.boot(1)), eng = abs(b.x - a.x) < 40;
  dn.forEach((d, i) => { const g = S.boote[i], im = g.userData.k > .6, p = S.bild(im ? ORT.fach : g.position.clone().add(V(0, -.050, -.004))); d.hidden = z === 'intro' || blickAuf === 'rohr' || eng || !p.da || p.y > unten - 28 || g.userData.k > .1 && !im; if (!d.hidden) setz(d, p, im ? -20 : 0); });
  dr.hidden = z === 'intro' || blickAuf !== 'tisch' || nr !== 4 && nr !== 5 || eng || !!auto; if (!dr.hidden) { const p = S.bild(ORT.block); dr.hidden = !p.da || p.y > unten - 40 || p.y < 74 && p.x - dr.offsetWidth / 2 < 116 || S.lupe && p.x - dr.offsetWidth / 2 - 4 < S.lupe.x + S.lupe.d && p.y - dr.offsetHeight / 2 - 2 < S.lupe.y + S.lupe.d; if (!dr.hidden) setz(dr, p, -50); }
}

// ---------- Takt ----------
let alt = 0;
function frame(jetzt) { requestAnimationFrame(frame); const dt = min(.05, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (z !== 'bereit' && z !== 'intro' || tropf || film || satzT > 0 && satzT < 1e6) wach = 2; wach -= dt; if (wach < 0 || !S) return; bewege(dt); S.male(); beschrifte(); }
function bewege(dt) {
  if (z === 'zaehl') zaehle(dt); else if (z === 'zeit' && reise) reisen(dt); if (film) { film.u = min(1, film.u + dt / film.d); film.mit?.(film.u); $('bild').innerHTML = film.f(film.u); if (film.u >= 1) { const nach = film.nach; film = null; nach?.(); } }
  if (S.heim) { const k = Math.exp(-dt * 5), d = S.dreh; d.a *= k; d.b *= k; d.z = 1 + (d.z - 1) * k; if (abs(d.a) + abs(d.b) + abs(d.z - 1) < .01) S.heim = false; }
  const k = 1 - Math.exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) S.frei[i] += (frei[i] - S.frei[i]) * k;
  const da = !tropf && (auto || z === 'zaehl' || gezaehlt && z === 'bereit' && blickAuf === 'tisch') && $('karte').hidden, D = round(min(150, frei.w * .36, frei.h * .42)); S.lupe = da ? { x: innerWidth > 700 ? 32 : 14, y: round(frei.y + (MUSEUM ? 14 : 8)), d: D } : null;
  const L = $('lupe'); if (L.hidden === da) L.hidden = !da; if (da) { L.style.left = S.lupe.x - 4 + 'px'; L.style.top = S.lupe.y - 4 + 'px'; L.style.width = L.style.height = D + 8 + 'px'; }
  const s0 = S.tropfen.s; S.schritt(dt, 3.4); if (tropf) tropfenlauf(s0); if (satzT > 0 && (satzT -= dt) <= 0) $('satz').classList.remove('da');
}

// ---------- Umschauen und Antippen ----------
const ptr = new Map(); let pz = 0, tipp = null; const cv = $('gl'), gpp = () => 2 * min(max(60, S.sicht.f), S.sicht.f / S.dreh.z) / S.frei.w;
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pz = 0; tipp = ptr.size === 1 ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; });
cv.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p || !S || tropf) return; const n = [e.clientX, e.clientY]; if (tipp && Math.hypot(n[0] - tipp.x, n[1] - tipp.y) > 9) tipp = null; if (ptr.size === 1) { const g = min(.35, gpp()); S.dreh.a -= (n[0] - p[0]) * g; S.dreh.b = max(-80 - S.sicht.b, min(80 - S.sicht.b, S.dreh.b + (n[1] - p[1]) * g)); S.heim = false; } ptr.set(e.pointerId, n); if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pz) { S.dreh.z = max(.4, min(6, S.dreh.z * d / pz)); S.heim = false; } pz = d; } wach = 3; });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { ptr.delete(e.pointerId); pz = 0; if (n === 'pointerup' && tipp && performance.now() - tipp.t < 450) tippe(tipp); tipp = null; });
function tippe(p) {                                                // Portion, Zählwerk, Stoppuhr: messen. Bleiblock: aufklappen
  if (!S || z !== 'bereit' || auto || tropf || !$('karte').hidden || performance.now() - seit < 300) return; ton.start(); const nah = [], ding = (o, f, rad) => { const q = S.bild(o); if (!q.da) return; const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < rad) nah.push([d / rad, f]); }, m = S.frei.w / 2 / Math.tan(S.sicht.f / S.dreh.z * PI / 180);      // m = Bildpunkte je Meter in 1 m Abstand
  if (nr === 4 || nr === 5) { const i = offen(nr), los = () => messen([i]); S.boote.forEach((g, j) => { if (g.userData.k < .1) ding(g.position, () => messen([j]), max(26, .045 * m)); }); if (i >= 0) { ding(ORT.zahl, los, max(24, .05 * m)); ding(ORT.stopp, los, max(20, .035 * m)); } } ding(ORT.block, klappe, max(26, .07 * m)); nah.sort((a, b) => a[0] - b[0]); if (nah.length) nah[0][1]();
}
cv.addEventListener('wheel', e => { e.preventDefault(); if (!S || tropf) return; S.dreh.z = max(.4, min(6, S.dreh.z * Math.exp(-e.deltaY * .0012))); S.heim = false; wach = 3; }, { passive: false });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });

// ---------- Anschlüsse ----------
$('her').onclick = zurueck; $('halt').onclick = () => autoEnde(); $('bild').onclick = () => { const s = SCHRITT[nr](); if (s.d && !film) film = { nr, u: 0, d: s.d, f: s.bild, mit: s.mit, nach: s.nach }; wach = 3; };
addEventListener('keydown', e => { if (e.code !== 'Escape') return; if (MUSEUM && $('karte').hidden && !auto) MUSEUM.postMessage({ versuch: 'zu' }, '*'); if (auto) autoEnde(); else if (!$('karte').hidden) schliesse(); });
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
$('beleg').onclick = () => { $('intro').hidden = true; tafel(BELEG, '', () => { $('intro').hidden = false; platz(); ziel(); }); };
const beginne = () => { seit = performance.now(); z = 'bereit'; geh(1); wach = 8; };
$('go').onclick = () => { ton.start(); $('intro').hidden = true; beginne(); };
document.addEventListener('visibilitychange', () => { if (document.hidden && auto) autoEnde(); wach = 3; });

// ---------- Im Museum ----------
// Das Museum lädt die Seite mit #museum unsichtbar über seinen Raum und blendet sie ein, sobald man den Versuch beginnt. Raum und Seite zeigen dasselbe Rundbild vom selben Augpunkt, der Blick wird übergeben: Man bleibt, wo man ist.
let laut = true;
function imMuseum(e) {
  const m = e.data; if (e.source !== MUSEUM || !m) return;
  if (m.versuch === 'an') { seit = performance.now(); if (!laut) { laut = true; ton.schalte(true); } platz(); S.sicht = { a: m.a, b: m.b, f: m.f }; S.dreh = { a: 0, b: 0, z: 1 }; S.frei = { ...m.frei }; if (z === 'intro') beginne(); else geh(nr, teil); wach = 8; focus(); }
  if (m.versuch === 'aus') { zu(); abbruch(); if (nr === 7) teil ? neu() : geh(6); else if (nr === 5 && t < DI) geh(4, 1); if (ton.an) { laut = false; ton.schalte(false); } }      // der Raum bleibt stehen, der Tropfen nicht
}
if (MUSEUM) addEventListener('message', imMuseum);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('intro').append(f); }      // Fußzeile mit Logo steht auf der Startansicht, schon beim Laden
const namen = Object.keys(BILD), geladen = await Promise.all(namen.map(n => lade(BILD[n]))).catch(e => { const g = $('go'); g.textContent = 'Neu laden'; g.disabled = false; g.onclick = () => location.reload(); $('in').querySelector('p').textContent = 'Ein Bild wurde nicht geladen. Prüfe die Verbindung und lade die Seite neu.'; throw e; });
S = new Szene(cv, Object.fromEntries(namen.map((n, i) => [n, geladen[i]]))); cv.addEventListener('webglcontextrestored', () => { S.spiegel(); wach = 3; }); S.kalender(17, true); zeigeZeit(); klasse(); S.frei = { ...frei }; ziel(true); requestAnimationFrame(frame);
$('go').disabled = false; $('go').textContent = 'Selbst messen'; platz(); S.frei = { ...frei }; ziel(true); if (MUSEUM) MUSEUM.postMessage({ versuch: 'bereit' }, '*');
