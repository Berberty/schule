// Ablauf: Anfrage zum Verteiler, zum Server, in den Server, zurück zum Handy. Dann Andrang, Ausfall und Kühlung zum Selbermachen, danach vier freiwillige Vertiefungen. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { Last, Verbund, Raum, Notstrom, wohnungen, KALT } from './modell.js';
import { NAME, STUECK, schirm } from './handy.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import { auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, floor } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, ph = 0, plan = [], uhr = 0, bereit = true, seit = 0, blende = null, lang = 0;      // ph: Teilschritt innerhalb einer Stufe
const Z = { raum: new Raum(), last: new Last(), verbund: new Verbund(), not: new Notstrom(), ki: { wasser: false }, stadt: { mw: 5, offen: false }, wolke: null }, war = new Set();
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;                          // Fläche, die Text und Bedienfeld frei lassen: jetzt und Ziel
const WO = ['raum', 'raum', 'raum', 'server', 'raum', 'last', 'verbund', 'raum', 'raum', 'strom', 'wolke', 'ki', 'stadt'], RUHE = ['raum', 'verteiler', 'ziel', 'server', 'raum', 'last', 'verbund', 'schnittbild', 'raum', 'strom', 'wolke', 'ki', 'stadt'];
const grad = t => `${round(t)}${NB}°C`, zahl = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');

// ---------- Texte ----------
let satzJetzt = $('satz').firstElementChild.textContent; const ANFANG = satzJetzt;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
function text() {
  const l = Z.last, v = Z.verbund, r = Z.raum, n = Z.not, w = Z.wolke;
  switch (stufe) {
    case 0: return ANFANG;
    case 1: return 'Dein Tippen kam als Lichtblitz durch die Glasfaser. Der Verteiler sucht jetzt einen freien Server.';
    case 2: return 'Dieser hier ist frei. Ein Server ist ein Computer, nur flach und ohne Bildschirm.';
    case 3: if (!ph) return 'Alles, was ein Computer braucht, manches doppelt. Was macht er mit deiner Anfrage?'; if (Z.stand < 2.5) return 'Die Anfrage kommt an. Der Prozessor versteht, was du willst …'; if (Z.stand < 3.7) return '… er sucht das Video im Speicher …'; if (!lang) return '… holt es in den schnellen Arbeitsspeicher und schickt es los.'; return 'So geht es Stück für Stück weiter, solange du schaust.';
    case 4: return `Das Video kommt in kleinen Päckchen zurück. In Wirklichkeit dauert der ganze Weg meist unter einer Zehntelsekunde.`;
    case 5: if (!ph) return 'Eine Kugel ist eine Anfrage. Für wenige reicht ein Server.'; if (ph === 1) return l.gesamt() > 8 ? 'Stau! Ein Server allein schafft das nicht, und dein Video stockt.' : 'Plötzlich wollen viele dasselbe Video sehen …';
      if (!l.teilen) return 'Wieder nur einer: Sofort wächst die Schlange.'; if (!l.an.some(x => x)) return 'Alle aus. Jetzt antwortet niemand mehr.'; if (l.gesamt() > 12) return l.rate < l.an.filter(x => x).length * 1.08 ? 'Der Stau löst sich auf: Alle arbeiten gleichzeitig.' : l.an.every(x => x) ? 'So viele schaffen auch sechs nicht. Dann schaltet man weitere Server dazu.' : 'Die Schlangen wachsen: Es sind zu wenige Server.'; if (!l.an.every(x => x)) return 'Einer fehlt, die anderen übernehmen seine Arbeit.'; return 'Viele Server teilen sich die Arbeit. Tippe auf einen, um ihn auszuschalten!';
    case 6: if (v.stockt) return `Zu viel auf einmal: Das Stück „${NAME[v.stueck]}“ gibt es nirgends mehr.`; if (!ph) return 'Das Video liegt in vier Stücken bereit, jedes auf drei Servern. Mach etwas kaputt!'; if (ph === 1) return 'Das Video läuft! Jeder Server hat zwei Netzteile an zwei getrennten Leitungen.'; if (ph === 2) return v.jobs.length ? 'Das Stück liegt noch auf zwei anderen Servern. Sofort entsteht eine neue dritte Kopie.' : 'Repariert, ganz von selbst. Kein Zuschauer hat etwas gemerkt.';
      return v.jobs.length ? 'Die anderen übernehmen und legen fehlende Kopien neu an.' : v.heil() ? 'Alles ist mehrfach da. Tippe selbst auf Platten, Stecker und Schalter: Wann stockt das Video?' : 'Es läuft noch, aber die Sicherheit schrumpft: Von manchen Stücken fehlt die dritte Kopie.';
    case 7: if (r.tot) return `Nach ${max(1, round(r.minuten))}${NB}Minuten ist es zu heiß. Die Server schalten sich selbst ab, um sich zu schützen.`; if (!r.kuehlung) return 'Die Server heizen weiter. Hier vergehen 20 Sekunden in einer.'; if (!r.getrennt) return ph ? 'Ohne Glas schwappt die warme Luft wieder nach vorne.' : 'Fast der ganze Strom wird zu Wärme. Oben schwappt sie nach vorne zurück, dort atmen die Server heiße Luft.'; return 'Das Glas hält kalte und warme Luft auseinander. Jetzt bekommen alle Server kühle Luft.';
    case 8: return 'Viele teilen sich die Arbeit, alles ist mehrfach da, und die Wärme muss hinaus.';
    case 9: if (n.netz) return ph ? 'Der Strom ist zurück, der Akku lädt wieder.' : 'Der Strom kommt aus dem Netz. Und wenn er ausfällt?'; if (!n.quelle()) return 'Akku leer, alles aus. Darum testet man den Generator regelmäßig, oft gibt es mehrere.'; if (n.quelle() === 'diesel') return 'Der Generator übernimmt. Er läuft, solange Treibstoff da ist, oft Tage.'; if (n.kaputt) return n.t > 12 ? 'Der Generator springt nicht an! Der Akku reicht nur für etwa zehn Minuten.' : 'Der Akku springt sofort ein. Und der Generator?'; return 'Der Akku springt sofort ein, ohne Lücke. Inzwischen läuft der Dieselmotor an.';
    case 10: { const an = w.an.filter(x => x).length; if (!w.da[0]) return '„In der Cloud“ heißt: auf fremden Computern in echten Gebäuden.'; if (!w.da[2]) return 'Dein Foto wird kopiert, in Gebäude weit voneinander entfernt.'; if (!an) return 'Alle drei aus: Jetzt kommst du nicht an dein Foto. Darum liegen die Gebäude weit auseinander.'; if (w.zeigt) return an < 3 ? `Dein Foto ist da! Es kommt aus Gebäude ${w.von + 1}.` : 'Dein Foto ist da. Tippe auf ein Gebäude, um es auszuschalten!'; return an < 3 ? 'Ein ganzes Gebäude fällt aus. Ist dein Foto verloren?' : 'Dreimal dasselbe Foto an drei Orten.'; }
    case 11: return Z.ki.wasser ? 'Wasser trägt die Wärme fort: Ein Liter nimmt rund 3.500\u2011mal so viel auf wie ein Liter Luft.' : ph ? 'Mit Luft allein wird der Schrank viel zu heiß.' : 'Ein Schrank voller KI-Chips heizt wie 65 Heizlüfter. Luft reicht da nicht mehr.';
    case 12: return Z.stadt.offen ? 'Jedes helle Haus steht für 800 Wohnungen. Eine Wärmepumpe macht das Wasser vorher noch heißer.' : 'Die ganze Wärme bläst das Rechenzentrum in die Luft. Schade drum!';
  }
}
function werte() {
  const l = Z.last, r = Z.raum, n = Z.not; if (stufe === 5 && ph) return [['Es warten', l.gesamt() > 25 ? 'über 25' : l.gesamt(), l.gesamt() > 8 ? 'rot' : l.teilen ? 'gut' : '']];
  if (stufe === 7) { const f = t => t > 32 ? 'rot' : t < 27 ? 'gut' : ''; return [['Luft vorne: oben', grad(r.ein[8]), f(r.ein[8])], ['unten', grad(r.ein[0]), f(r.ein[0])]]; }
  if (stufe === 9 && !n.netz) return [['Ausfall seit', n.t < 60 ? `${floor(n.t)}${NB}s` : `${floor(n.t / 60)}${NB}min`, ''], ['Akku', `${round(n.akku * 100)}${NB}%`, n.akku < .3 ? 'rot' : '']];
  if (stufe === 11) return [['üblicher Schrank', `10${NB}kW`, ''], ['KI', `130${NB}kW`, '']]; return [];
}
function extra() {                                                              // blaue Knöpfe zum Ausprobieren: [Wort, was geschieht]
  const l = Z.last, v = Z.verbund, r = Z.raum, n = Z.not, w = Z.wolke;
  if (stufe === 5 && ph > 1) return [[l.teilen ? 'Nur ein Server' : 'Auf alle verteilen', () => { l.teilen = !l.teilen; l.an.fill(true); klick(l.teilen); }]];
  if (stufe === 6 && ph > 2) return [['Alles wieder einsetzen', () => { const { stueck, zeit } = v; Z.verbund = Object.assign(new Verbund(), { stueck, zeit }); klick(1); }]];
  if (stufe === 7 && ph) return [[r.kuehlung ? 'Kühlung ausschalten' : 'Kühlung einschalten', () => { r.kuehlung = !r.kuehlung; r.minuten = 0; r.tot = false; klick(r.kuehlung); }], ...(r.kuehlung ? [[r.getrennt ? 'Glas entfernen' : 'Glas einbauen', () => { r.getrennt = !r.getrennt; klick(r.getrennt); }]] : [])];
  if (stufe === 9 && ph && n.netz) return [['Ausfall mit defektem Generator', () => { ausfall(true); }]]; if (stufe === 10 && w.an.some(x => !x)) return [['Alle Gebäude einschalten', () => { w.an.fill(true); klick(1); }]]; if (stufe === 11 && ph) return [[Z.ki.wasser ? 'Nur mit Luft kühlen' : 'Mit Wasser kühlen', () => { Z.ki.wasser = !Z.ki.wasser; klick(Z.ki.wasser); }]]; return [];
}
function haupt() {                                                              // [gelber Knopf, was geschieht]
  const v = Z.verbund, r = Z.raum, n = Z.not, w = Z.wolke, weiter = () => geh(stufe + 1), wahl = [herkunft ? 'Zum Abschluss' : 'Zur Auswahl', themaAus];
  switch (stufe) {
    case 0: return ['Video antippen', weiter]; case 1: return ['Zum Server', weiter]; case 2: return ['Server herausziehen', weiter];
    case 3: return !ph ? ['Anfrage bearbeiten', () => { ph = 1; Z.arbeit = 1; lang = 0; bereit = false; ton.ping(330, .3, .14, 'triangle', 1.5); spaeter(6.7, () => { lang = 1; bereit = true; ton.gut(); zeige(); auftritt($('eins')); }); }] : ['Ab zum Handy', weiter];
    case 4: return ['Und bei Tausenden?', weiter];
    case 5: return !ph ? ['Viele Anfragen schicken', () => { ph = 1; Z.last.rate = 4; ton.ping(200, .6, .14, 'sine', 2.4); }] : ph === 1 ? ['Auf sechs Server verteilen', () => { ph = 2; Z.last.teilen = true; klick(1); }] : ['Und wenn etwas ausfällt?', weiter];
    case 6: return !ph ? ['Stecker ziehen', () => { ph = 1; const q = v.quelle(v.stueck); v.stecker(q[0], 0); aus(); }] : ph === 1 ? ['Platte herausziehen', () => { ph = 2; v.platte(...(v.quelle(v.stueck) || [0, 0])); aus(); }] : ph === 2 ? ['Ganzen Server ausschalten', () => { ph = 3; const q = v.quelle(v.stueck); if (q) v.schalter(q[0]); aus(); }] : ['Und die Wärme?', weiter];
    case 7: return !ph ? ['Kalt und warm trennen', () => { ph = 1; r.getrennt = true; klick(1); }] : ['Zum Schluss', weiter];
    case 8: return ['Zum Schluss', abschluss];
    case 9: return n.netz && !ph ? ['Stromausfall auslösen', () => ausfall(false)] : !n.netz ? ['Strom wieder einschalten', () => { n.netz = true; n.kaputt = false; klick(1); }] : wahl;
    case 10: return !w.da[0] && !w.art ? ['Foto in die Cloud legen', () => { w.art = 'auf'; w.t = 0; w.zeigt = false; klick(1); }] : w.da[2] && w.an.every(x => x) && !ph ? ['Ein Gebäude ausschalten', () => { ph = 1; haus(0); }] : w.da[2] && !w.zeigt && w.an.some(x => x) ? ['Foto ansehen', () => { holen(); }] : ph > 1 ? wahl : null;
    case 11: return !ph ? ['Mit Wasser kühlen', () => { ph = 1; Z.ki.wasser = true; klick(1); }] : wahl;
    case 12: return !ph ? ['Wärme in die Stadt leiten', () => { ph = 1; Z.stadt.offen = true; klick(1); }] : wahl;
  }
}
const klick = an => ton.ping(an ? 420 : 260, .14, .16, 'triangle', an ? 1.5 : .7), aus = () => { ton.knack(); ton.ping(180, .3, .2, 'triangle', .5); };
const ausfall = kaputt => { Z.not = Object.assign(new Notstrom(), { netz: false, kaputt }); ph = 1; aus(); }, haus = i => { const w = Z.wolke; w.an[i] = !w.an[i]; w.zeigt = false; w.art = ''; w.an[i] ? klick(1) : aus(); }, holen = () => { const w = Z.wolke; w.von = w.an.indexOf(true); w.art = 'ab'; w.t = 0; w.zeigt = false; ph = 2; klick(1); };

// ---------- Bedienfeld ----------
let stand = '';
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in ERFINDER
const WER = { 0: 'Erster Webserver: Tim Berners-Lee, 1990', 1: 'Daten durch Glasfaser: Charles Kao, 1966', 4: 'Daten in Päckchen: Paul Baran und Donald Davies, 1960er-Jahre', 6: 'Drei Kopien: Sanjay Ghemawat, Howard Gobioff und Shun-Tak Leung, 2003' };
function zeige() {                                                              // baut nur neu, was sich geändert hat, sonst verlöre die Tastatur ihren Platz
  const e = $('eins'), n = $('noch'), h = haupt(), x = bereit ? extra() : [], nt = !stufe ? 'Themen' : ''; if (h && e.textContent !== h[0]) { seit = performance.now(); e.textContent = h[0]; } e.disabled = false; e.style.visibility = h ? '' : 'hidden'; e.setAttribute('aria-disabled', !bereit || !h); n.hidden = !nt; n.textContent = nt; $('zurueck').hidden = !stufe;
  const s = stufe + '|' + x.map(q => q[0]).join('|'); if (s !== stand) { stand = s; $('extra').hidden = !x.length; $('extra').replaceChildren(...x.map((q, i) => { const b = document.createElement('button'); b.textContent = q[0]; b.onclick = () => { if (!bereit) return; ton.start(); extra()[i]?.[1](); zeige(); }; return b; })); }
  const reg = stufe === 5 && ph > 1 ? ['Andrang', .8, 8, .1, Z.last.rate, `${round(Z.last.rate * 10) * 100} gleichzeitig`] : stufe === 12 && ph ? ['Größe', 1, 20, 1, Z.stadt.mw, `${Z.stadt.mw}${NB}Megawatt`] : null; $('reg').hidden = !reg; if (reg) { const r = $('r'); $('reg').firstElementChild.textContent = reg[0]; [r.min, r.max, r.step] = reg.slice(1, 4); if (document.activeElement !== r) r.value = reg[4]; $('ro').textContent = stufe === 5 ? ['wenig', 'mittel', 'viel', 'riesig'][min(3, floor(Z.last.rate / 2.1))] : reg[5]; }
  document.body.classList.toggle('idle', !stufe); $('mini').hidden = stufe < 5 || stufe > 7; live(); weit($('unten'), stufe < 9 ? stufe / 8 : null); platz();
}
let werteJetzt = '';
function live() { const w = bereit ? werte() : [], s = w.map(q => `<div>${q[0]} <b class="${q[2]}">${q[1]}</b></div>`).join('') + (stufe === 12 && ph && bereit ? `<div>Wärme für rund <b>${zahl(round(wohnungen(Z.stadt.mw) / 100) * 100)}</b> Wohnungen</div>` : ''); if (s !== werteJetzt) { const da = !!werteJetzt; werteJetzt = s; $('werte').innerHTML = s; $('werte').hidden = !s; if (da !== !!s) platz(); } if (bereit || stufe === 3) { satz(text()); if (wer(WER[stufe])) platz(); } }
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 66 : 0, o = !stufe && !quer && ti.height ? ti.bottom + 2 : flach ? 10 : stufe > 4 && stufe < 8 && !quer ? 108 : 44; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };

// ---------- Von Stufe zu Stufe ----------
function schnitt(n, von, hinein) { const c = $('blende'), g = $('gl'); S.setze(); S.male(); c.width = g.width; c.height = g.height; c.getContext('2d').drawImage(g, 0, 0); blende = { t: 0, d: .5, hinein }; blendeZeigen(); S.setzeStufe(n); S.fahr(von, 0); }
function blendeZeigen() { const c = $('blende'); if (!blende) { c.style.opacity = 0; return; } const k = blende.t / blende.d, s = blende.hinein === null ? 1 : blende.hinein ? 1 + k * .6 : 1 - k * .3; c.style.opacity = 1 - k * k * (3 - 2 * k); const x = F.x + F.w / 2, y = F.y + F.h / 2; c.style.transform = `translate(${x - x * s}px,${y - y * s}px) scale(${s})`; }
const fern = (n, q) => { const b = S.B[n]; return { ...b, b: b.b * q, h: b.h * q }; };
function ruhe() {                                                               // Ausgangslage der Stufe, in die man gerade kommt
  ph = 0; lang = 0; Object.assign(Z, { luft: stufe === 7, raus: 0, zielAn: stufe === 2, verteilt: stufe === 1, strom3: stufe === 4, ruft: stufe === 0, arbeit: 0, stand: 0, phaseWeg: stufe === 0 ? undefined : stufe, vschritt: 0 }); S.lauf = null;
  if (stufe === 5) { Z.last = new Last(); S.kugel = {}; } if (stufe === 6) Z.verbund = new Verbund(); Z.raum = new Raum(); S.zu = 0; if (stufe === 9) Z.not = new Notstrom(); if (stufe === 10) Z.wolke = { da: [false, false, false], an: [true, true, true], art: '', t: 0, von: -1, zeigt: true }; if (stufe === 11) Z.ki.wasser = false; if (stufe === 12) Z.stadt = { mw: 5, offen: false };
}
function geh(n) {
  const alt = stufe, vor = n === alt + 1; plan = []; if (!bereit) { blende = null; } bereit = false; stufe = n; if (alt > 8) war.add(alt); S.dreh.a = S.dreh.b = 0; const da = () => { bereit = true; zeige(); if (n === 8) return abschluss(); if (vor) auftritt($('eins'), 500); }; ton.ping(vor || n > 8 ? 220 : 480, 1.2, .06, 'sine', vor || n > 8 ? 2.2 : .5);
  if (vor && n === 1) { ruhe(); Z.verteilt = false; Z.phaseWeg = 0; S.sende([[S.funk, 1.3, '#ffd23e'], [S.hin, 3.6, '#ffd23e']]); satz('Per Funk zum nächsten Mast, dann als Licht durch die Glasfaser …'); spaeter(1.5, () => S.fahr('verteiler', 3.2)); spaeter(4.95, () => { Z.verteilt = true; Z.phaseWeg = 1; ton.ping(660, .4, .12); da(); }); }
  else if (vor && n === 2) { ruhe(); Z.zielAn = false; Z.verteilt = true; S.sende([[S.rein, 3.2, '#ffd23e']]); satz('Über die Kabelwege zum richtigen Schrank …'); spaeter(.5, () => S.fahr('ziel', 2.6)); spaeter(3.2, () => { Z.zielAn = true; Z.verteilt = false; ton.ping(660, .4, .12); da(); }); }
  else if (vor && n === 3) { Z.raus = 1; satz('Deckel auf …'); spaeter(.8, () => S.fahr('zielNah', 1.1)); spaeter(1.9, () => { ruhe(); schnitt('server', 'serverNah', true); S.fahr('server', 1.5); }); spaeter(3.4, da); }
  else if (vor && n === 4) { satz('Durch dieselben Glasfasern zurück …'); S.fahr('serverNah', .8); spaeter(.8, () => { ruhe(); Z.strom3 = false; schnitt('raum', 'zielNah', false); S.fahr('raum', 2.4); }); spaeter(2, () => { Z.strom3 = true; }); spaeter(3.4, da); }
  else if (WO[alt] === 'raum' && WO[n] === 'raum' && alt !== 7 && n !== 7) { ruhe(); S.fahr(RUHE[n], 1.3); spaeter(1.3, da); satz(n > alt ? 'Einen Schritt zurück …' : 'Wieder ein Stück zurück …'); }
  else { ruhe(); schnitt(WO[n], n === 7 ? 'reihe' : fern(RUHE[n], 1.3), n > alt); S.fahr(RUHE[n], n === 7 ? 1.8 : 1.1); spaeter(n === 7 ? 1.8 : 1.1, da); }
  zeige();
}
function zurueck() { ton.start(); if (!$('karte').hidden) return ($('karte').querySelector('[data-s=zurueck]') || { click: zu }).click(); if (!stufe) return; if (blende) { blende = null; blendeZeigen(); } if (S.wo !== WO[stufe]) S.setzeStufe(WO[stufe]); geh(stufe > 8 ? herkunft : stufe - 1); }
function los() { const h = haupt(); if (!bereit || !h) return; ton.start(); h[1](); zeige(); }
function noch() { if (!bereit) return; ton.start(); herkunft = 0; auswahl(); }

// ---------- Tafel ----------
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Woher kommt das Video?', antwort: 'Aus einem Raum voller Computer.', punkte: [['teilen', 'Viele Server teilen sich die Anfragen.'], ['doppelt', 'Alles ist mehrfach da. Fällt etwas aus, läuft das Video weiter.'], ['thermometer', 'Fast der ganze Strom wird zu Wärme. Die muss hinaus.']], mehr: [['mehr', 'Tiefer gehen'], ['vorn', 'Von vorn']] };
const THEMEN = [['Wenn der Strom ausfällt', 9], ['Was ist die Cloud?', 10], ['Schränke für KI', 11], ['Heizen mit Servern', 12], ['Wer hat es erfunden?', 'wer'], ['Was ist belegt?', 'belegt']]; let herkunft = 8;
function weg() { $('karte').hidden = true; $('karte').classList.remove('ende'); document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); }
function zu() { weg(); if (stufe === 8) return abschluss(); $('eins').focus({ preventScroll: true }); }
function abschluss() { herkunft = 8; ton.gut(); oeffne($('karte'), SCHLUSS, { zurueck: () => { weg(); zurueck(); }, fertig: heim, mehr: auswahl, vorn: () => { weg(); geh(0); } }); platz(); }
function themaAus() { herkunft ? geh(8) : auswahl(); }                        // Thema zu Ende: zurück zum Abschluss oder, vom Startbild aus, zur Auswahl
function auswahl() {
  $('karte').innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Tiefer gehen</h2><div class="reihe" id="wahl">${THEMEN.map(([t, n]) => `<button data-n="${n}"${war.has(n) ? ' class="war"' : ''}>${t}</button>`).join('')}</div><div class="reihe"><button class="gold">${stufe === 8 ? 'Zum Abschluss' : 'Schließen'}</button></div>`; tafelAuf(zu);
  for (const b of $('wahl').children) b.onclick = () => { const n = b.dataset.n; if (n === 'wer') return erfinder(); if (n === 'belegt') return belegt(); weg(); geh(+n); };
}
const ERFINDER = [
  ['1964', 'Paul Baran', 'schlägt ein Netz vor, das Nachrichten in kleine Stücke teilt und auch dann läuft, wenn Teile ausfallen.'],
  ['1965', 'Donald Davies', 'kommt in England unabhängig auf dieselbe Idee und nennt die Stücke Pakete.'],
  ['1966', 'Charles Kao und George Hockham', 'sagen voraus, dass Licht in sehr reinem Glas weit genug kommt, um Daten zu tragen. Kao erhält 2009 den Nobelpreis.'],
  ['1988', 'David Patterson, Garth Gibson und Randy Katz', 'beschreiben, wie viele billige Festplatten zusammen sicherer sind als eine teure.'],
  ['1990', 'Tim Berners-Lee', 'startet am Forschungszentrum CERN den ersten Webserver.'],
  ['2003', 'Sanjay Ghemawat, Howard Gobioff und Shun-Tak Leung', 'beschreiben den Speicher von Google: Jedes Stück liegt dreimal auf verschiedenen Servern.'],
];
function belegt() {
  const k = $('karte'), li = [
    `Licht läuft in Glasfasern rund 200.000${NB}Kilometer in der Sekunde. Für 500${NB}Kilometer hin und zurück braucht es fünf Tausendstelsekunden. Fast die ganze übrige Zeit vergeht in Geräten und im Funknetz.`,
    'Drei Kopien auf verschiedenen Servern sind bei großen Speichern üblich. Manche sparen Platz und merken sich statt ganzer Kopien Prüfstücke, aus denen sich Verlorenes ausrechnen lässt.',
    `Ein großer Anbieter mit 344.000${NB}Festplatten zählte 2025 rund 1,4${NB}Prozent Ausfälle. Dort geht also im Schnitt etwa alle zwei Stunden eine Platte kaputt.`,
    `Empfohlen sind vorne am Server 18 bis 27${NB}°C. Dass sich die Luft im Server um 12${NB}Grad erwärmt und wie viel zurückschwappt, haben wir angenommen und daraus die Temperaturen berechnet.`,
    `Ohne Kühlung bleiben je nach Raum eine bis wenige Minuten. In einem Versuch, den ein Hersteller von Notstromanlagen bezahlt hat, schaltete ein Schrank mit 10${NB}Kilowatt schon nach einer Minute ab.`,
    `Notstromaggregate übernehmen meist nach 10 bis 30${NB}Sekunden, Akkus reichen für etwa 5 bis 15${NB}Minuten.`,
    `Rechenzentren in Deutschland brauchten 2025 rund 21${NB}Milliarden Kilowattstunden Strom, grob vier Prozent des ganzen Verbrauchs. Weltweit waren es 2024 rund 1,5${NB}Prozent.`,
    `Übliche Schränke brauchen um die 10${NB}Kilowatt oder weniger, Schränke voller KI-Chips 120 bis 140. Ein Heizlüfter hat hier 2${NB}Kilowatt.`,
    `Abwärme: gerechnet mit Dauerbetrieb und Wohnungen von 70${NB}m², die 130${NB}Kilowattstunden je Quadratmeter und Jahr brauchen. Im Sommer bleibt viel übrig, der wirkliche Nutzen ist also kleiner.`,
    'Vereinfacht: Alle Bewegungen des Lichts sind stark verlangsamt, Kopien entstehen in Wirklichkeit langsamer. Räume, Geräte und Farben sind frei gestaltet. Große Rechenzentren haben Tausende solcher Schränke.'];
  k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul>${li.map(t => `<li>${t}</li>`).join('')}</ul><small>Quellen: Bitkom und Borderstep (2025), Internationale Energieagentur (2025), ASHRAE TC 9.9, Backblaze (2025), AG Energiebilanzen und BDEW (2025), dazu Fachpresse.</small><div class="reihe"><button class="gold">Zur Auswahl</button></div>`;
  tafelAuf();
}
function erfinder() { $('karte').innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Wer hat es erfunden?</h2>${namen(ERFINDER)}<div class="reihe"><button class="gold">Zur Auswahl</button></div>`; tafelAuf(); }
function tafelAuf(danach = auswahl) { const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', k.querySelector('h2').textContent); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); for (const x of k.querySelectorAll('button')) x.onclick = danach; platz(); }
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#eins') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0, zk = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 1.5 && S.nach.guete > 1) { S.nach.guete = 0; traege = 0; } else if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k;
  if (stufe === 6) Z.vschritt = ph; if (stufe === 5) Z.last.schritt(dt); if (stufe === 6) Z.verbund.schritt(dt); if (stufe === 7) Z.raum.schritt(dt); if (stufe === 9) Z.not.schritt(dt); if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt); if ((zk += dt) > .15) { zk = 0; zeige(); }
}
function handy() {
  const v = Z.verbund; if (!stufe) return { art: 'wahl', t: uhr }; if (stufe < 4 || stufe === 4 && !Z.strom3) return { art: 'laedt', t: uhr }; if (stufe === 6) return { art: v.stockt ? 'stockt' : 'spielt', t: uhr, stueck: v.stueck, teil: v.zeit / 2.6 };
  const stockt = stufe === 5 ? Z.last.gesamt() > 8 || Z.last.teilen && !Z.last.an.some(x => x) : stufe === 7 && Z.raum.tot; if (!stockt) lauf += min(.1, max(0, uhr - zuletzt)); zuletzt = uhr; return { art: stockt ? 'stockt' : 'spielt', t: lauf, stueck: floor(lauf / 2.6) % 4, teil: lauf / 2.6 % 1 };
}
let lauf = 0, zuletzt = 0; const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt am Teil, immer ganz im Bild
  const feld = $('schilder'); for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = l.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 8, h = w.offsetHeight / 2, x = max(F.x + b, min(F.x + F.w - b, o.tx)), y = max(F.y + h, min(F.y + F.h - h - 2, o.ty)), dx = x - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; if (hypot(dx, dy) < 12) l.style.visibility = 'hidden'; }
}
let bn = 0;
function male() {
  const h = handy(); if (bn++ % 2 === 0) { if (!$('mini').hidden) schirm($('mini').getContext('2d'), 132, 264, h); if (WO[stufe] === 'raum' && !Z.luft) S.zeigeHandy(h); else if (stufe === 10) S.zeigeHandy({ art: 'leer', t: uhr }); }
  S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); schilder(bereit && $('karte').hidden && !S.fahrt ? S.orte(Z) : {});
}
function tippe(t) {
  if (!t) return; ton.start(); const [was, a, b] = t, v = Z.verbund;
  if (was === 'platte') { v.platte(a, b); v.s[a].platten[b].drin ? klick(1) : aus(); ph = max(ph, 2); } if (was === 'stecker') { v.stecker(a, b); v.s[a].kabel[b] ? klick(1) : aus(); ph = max(ph, 1); } if (was === 'schalter') { v.schalter(a); v.s[a].an ? klick(1) : aus(); ph = 3; }
  if (was === 'server' && ph > 1) { Z.last.schalte(a); Z.last.an[a] ? klick(1) : aus(); } if (was === 'haus' && Z.wolke.da[2]) { ph = max(ph, 1); haus(a); } zeige();
}
$('eins').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck;
$('r').addEventListener('input', e => { const x = +e.target.value; if (stufe === 5) Z.last.rate = x; else Z.stadt.mw = x; zeige(); });
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { const eng = stufe === 1 || stufe === 2 ? .35 : WO[stufe] === 'raum' ? .75 : 1.3; S.dreh.a = max(-eng, min(eng, q.a - dx * .006)); S.dreh.b = max(-.5, min(.9, q.b + dy * .005)); } });
  g.addEventListener('pointerup', e => { if (q && !q.zog && bereit) tippe(S.treffer(e.clientX, e.clientY, Z)); q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger, Tippen auf Platten, Stecker, Server, Gebäude

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); ruhe(); zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
