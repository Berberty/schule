// Ablauf: Kranzader verstopfen, Sonde vom Handgelenk zum Herz führen, Lücke im Kontrastbild finden, Draht durch den Pfropf, Ballon mit Stent aufpumpen, Blut strömt, Zeit ist Muskel. Danach frei. Nichts wird gespeichert, nichts läuft auf Zeit.
import { Szene, tot, glatt, klemm, misch } from './szene.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, round } = Math, NB = '\u00a0', C = document.body.classList;
const FOLGE = ['start', 'pfropf', 'sonde', 'luecke', 'draht', 'ballon', 'offen', 'zeit'];
const ton = new Ton(); let S, z = '', sperre = 0, tipp = '', offen = false, alt = 0, folge = null, zieh = null, tick = null, antippen = null, ort = .3, std = 0;

// ---------- Anzeige ----------
function satz(t) { if (t === tipp) return; const e = $('satz'), h = e.offsetHeight; tipp = t; e.innerHTML = `<p>${t}</p>`; if (e.offsetHeight !== h) platz(); }
// Der gelbe Knopf und was er tut. Kein Text wechselt von selbst.
function taste(t, f, sofort) { folge = f || null; C.toggle('m-los', !!t); if (t) $('los').textContent = t; platz(); if (t && !sofort) auftritt($('los'), 450); }
const WER = { sonde: 'Erster Herzkatheter am Menschen, im Selbstversuch: Werner Forßmann, 1929', ballon: 'Erster Ballon in einer Kranzader: Andreas Grüntzig, Zürich 1977' };
function zustand(n) { z = n; zieh = tick = antippen = null; C.toggle('idle', n === 'start'); C.toggle('frei', n === 'frei'); C.toggle('hell', n === 'sonde' || n === 'luecke'); wer(WER[n] || ''); const i = FOLGE.indexOf(n); weit($('unten'), i < 0 ? null : i / FOLGE.length); regler(null); lauf(null); taste(''); S.ringH.visible = S.ringR.visible = false; platz(); }
let rf = null; function regler(o) { const R = $('regler'), an = !!o; rf = o; if (R.hidden === an) R.hidden = !an; if (o) { const e = $('wert'); $('rname').textContent = o.name; e.min = o.min; e.max = o.max; e.step = o.step || 1; e.value = o.wert; e.setAttribute('aria-label', o.name); $('rwert').textContent = o.zeig(o.wert); e.classList.add('ruft'); } platz(); }
function stelleRegler(v) { $('wert').value = v; $('rwert').textContent = rf.zeig(+$('wert').value); rf.tu(+$('wert').value); }
function lauf(name, wert, k) { const an = !!name; if ($('lauf').hidden === an) { $('lauf').hidden = !an; platz(); } if (an) { $('lname').textContent = name; $('lwert').textContent = wert; $('lbalken').style.width = k * 100 + '%'; } }
const sieh = t => $('gl').setAttribute('aria-label', t), HILF = 'Mach es für mich', W = () => S.w_;

// ---------- Herz ----------
function herz(blick, aus, hart) { S.leer(); S.zeige('herz'); S.schau(blick, hart); S.ohnePf = false; S.puls = 1; W().uAus.value = aus; W().uTot.value = 0; S.pfropf(ort); }
function start(fokus) { herz('start', 0, true); zustand('start'); sieh('Ein schlagendes Herz von vorn, außen laufen feine rote Adern über den Muskel'); satz('Das Herz pumpt Blut durch den ganzen Körper. Aber wer versorgt das Herz selbst?'); taste('Die Adern außen', pfropf, true); if (fokus) $('los').focus({ preventScroll: true }); }
function verstopfe(s, text) { const a = W().uAus, von = a.value; S.leer(); ton.nein(); if (von > .5) { S.dann(.35, k => { a.value = von * (1 - k); }, () => { ort = s; S.pfropf(s); S.dann(1.3, k => { a.value = glatt(k); }); }); } else { ort = s; S.pfropf(s); S.dann(1.3, k => { a.value = glatt(k); }); } text?.(); }
const wieviel = s => s < .2 ? 'Weit oben verstopft: Fast die ganze Vorderwand bekommt kein Blut mehr.' : s < .45 ? 'Alles dahinter bekommt kein Blut mehr und schlägt kaum noch mit. Das ist ein Herzinfarkt.' : 'Weit unten verstopft: Nur die Spitze bekommt kein Blut mehr. Auch das ist ein Herzinfarkt.';
function pfropf() {
  herz('vorn', 0); zustand('pfropf'); sieh('Das Herz von vorn. Über die Vorderseite läuft eine große Ader nach unten.'); satz('Die Kranzgefäße bringen ihm Sauerstoff. Tippe auf die große Ader vorn und verstopfe sie!'); S.ringH.visible = true; tick = () => { S.K.vorn.getPointAt(.3, S.ringH.position); S.ringH.position.z += .5; };
  const zu = s => { S.ringH.visible = false; tick = null; verstopfe(s, () => { satz(wieviel(s)); sieh('Hinter dem Pfropf ist der Herzmuskel dunkel verfärbt und bewegt sich kaum'); taste('Und wie hilft man da?', sonde); }); }; antippen = (x, y) => { const s = S.stelle(x, y); if (s >= 0) zu(klemm(s, .1, .6)); }; taste(HILF, () => zu(.3), true);
}

// ---------- Sonde führen ----------
function durchleuchtung(spitze) { S.leer(); S.zeige('roentgen'); W().uAus.value = 1; W().uTot.value = 0; S.pfropf(ort); S.spitze = spitze; S.legeSonde(); S.kon.uStark.value = 0; S.kon.uFront.value = 0; S.puls = 1; }
const ENDE = { kopf: 'Hier geht es zum Kopf. Zieh ein Stück zurück und nimm die andere Abzweigung!', bauch: 'Hier geht es hinunter in den Bauch. Zieh zurück!', rechts: 'Das ist die rechte Kranzader, die ist frei. Verstopft ist die linke. Zurück!' };
function folgen(hart) { const p = S.kn[S.spitze].p, nah = klemm((p.y + 12) / 24, 0, 1); S.ziel = { m: p.clone().setZ(0), br: misch(21, 14, nah), ho: misch(21, 14, nah), a: 0, b: 0 }; S.ziel.m.y += .6; if (p.x > -5) S.ziel.m.x = misch(p.x, .6, .5); if (hart) S.nun = { ...S.ziel, m: S.ziel.m.clone() }; }
function sonde() {
  zustand('sonde'); S.blende(() => {
    durchleuchtung(3); folgen(true); sieh('Röntgenbild: Unterarm, Oberarm und Brustkorb. In der Ader am Handgelenk steckt eine dünne dunkle Sonde.'); satz('Der Weg zum Herz beginnt am Handgelenk. Zieh die Sonde mit dem Finger durch die Ader nach oben!'); const T = S.kn[S.ziel_].tief, zp = S.kn[S.spitze].p.clone(); let letztes = '', da = false;
    const melde = () => { const k = S.kn[S.spitze]; lauf('Weg bis zum Herz', round(klemm(k.tief / T, 0, 1) * 100) + NB + '%', klemm(k.tief / T, 0, 1)); if (k.art === 'da' && !da) { da = true; zieh = null; ton.fertig(); satz('Angekommen! Die Sonde steckt im Eingang der linken Kranzader, und die Brust blieb zu.'); taste('Kontrastmittel spritzen', luecke); return; } if (k.art && k.art !== letztes && ENDE[k.art]) { ton.nein(); satz(ENDE[k.art]); } if (k.art || k.tief % 40 === 0) letztes = k.art; if (!k.art && k.z === 'hals') return; if (k.z === 'stamm' && letztes !== 'bauch') satz('Jetzt in die Hauptschlagader. Nicht nach hinten abbiegen, sondern hinunter zum Herz!'); };
    zieh = (dx, dy) => { const a = S.ebene(0, 0, 0), b = S.ebene(dx, dy, 0), p = S.kn[S.spitze].p; zp.x += (b.x - a.x) * 1.5; zp.y += (b.y - a.y) * 1.5; const n = S.fuehre(zp, 4), q = S.kn[S.spitze].p, d = hypot(zp.x - q.x, zp.y - q.y); if (d > 2.6) { zp.x = q.x + (zp.x - q.x) * 2.6 / d; zp.y = q.y + (zp.y - q.y) * 2.6 / d; } if (n) { if (Math.random() < .3) ton.rausch('bandpass', 2200, 1500, .05, .05, 1.2); melde(); } };
    tick = () => folgen(); melde(); taste(HILF, () => { taste(''); zieh = null; const L = S.wegZum(S.ziel_); let i = 0; S.dann(L.length / 34, k => { const n = min(L.length, round(k * L.length)); if (n > i) { i = n; S.spitze = L[i - 1]; S.legeSonde(); melde(); } }); }, true);
  });
}
function kontrast() { const f = S.kon; f.uFront.value = 0; f.uStark.value = 1; ton.rausch('lowpass', 500, 1500, .9, .16); S.dann(2.2, k => { f.uFront.value = 1.6 * k; }); }
function luecke() {
  const neu = z !== 'sonde'; zustand('luecke'); if (neu || S.ort !== 'roentgen') { durchleuchtung(S.ziel_); } S.schau('kranz', neu); sieh('Röntgenbild des Herzens: Die Kranzgefäße sind mit dunklem Kontrastmittel gefüllt, eine Ader bricht ab'); satz('Kontrastmittel färbt die Adern dunkel. Eine bricht plötzlich ab. Tipp auf die Stelle!'); kontrast();
  const p = S.K.vorn.getPointAt(ort), fund = () => { antippen = null; ton.fertig(); S.ringR.position.copy(p); S.ringR.visible = true; satz('Genau, hier sitzt der Pfropf. Dahinter kommt nichts mehr an.'); taste('Ganz nah heran', draht); };
  antippen = (x, y) => { const q = S.aufs(p); if (hypot(q.x - x, q.y - y) < 42) fund(); else { ton.nein(); satz('Hier nicht. Such die dicke Ader, die stumpf endet.'); } }; taste(HILF, fund, true);
}

// ---------- In der Ader ----------
function ader(o, blick = 'ader', hart = true) { S.leer(); S.zeige('ader'); Object.assign(S.ad, { rb: .5, rs: 0, draht: 14, ballon: 15.5, stent: false, stentY: 15.5, tempo: 0, fluss: false, zu: 1, mitB: false }, o); S.ze.forEach(c => { if (!S.ad.fluss) c.da = true; }); S.formAder(); S.schau(blick, hart); }
function draht() {
  zustand('draht'); S.blende(() => {
    ader({ draht: 7.4 }); sieh('Die Ader, der Länge nach aufgeschnitten: links gelbes Fett in der Wand, davor ein dunkelroter Pfropf. Von oben ragt ein Draht herein.'); satz('In der Wand hat sich Fett gesammelt. Es ist aufgerissen, darauf klebt ein Pfropf aus Blut. Schieb den Draht hindurch!'); let fertig = false; const setz = y => { S.ad.draht = klemm(y, -8, 7.4); S.formAder(); if (S.ad.draht < -7.2 && !fertig) { fertig = true; zieh = null; ton.plopp(true); satz('Durch! Auf diesem Draht gleitet jetzt ein Ballon heran. Um ihn liegt ein feines Gitter aus Metall.'); taste('Ballon vorschieben', ballon); } };
    zieh = (dx, dy, x, y) => { const d = S.laengs(x, y) - S.laengs(x - dx, y - dy); setz(S.ad.draht + d * 1.25); }; taste(HILF, () => { taste(''); zieh = null; const a = S.ad.draht; S.dann(1.6, k => setz(misch(a, -8, glatt(k)))); }, true);
  });
}
const weite = b => .5 + 1.2 * glatt(klemm(b / 10.5, 0, 1)) + .02 * max(0, b - 10.5), bar = v => (+v).toFixed(0) + NB + 'bar';
function ballon() {
  const da = z === 'draht' && S.ort === 'ader'; zustand('ballon'); const los = () => { let fertig = false; const tu = b => { const a = S.ad; a.rb = weite(b); a.rs = max(a.rs, a.rb + .05); a.zu = 1 - glatt(klemm((a.rs - .9) / .6, 0, 1)); S.formAder(); if (b >= 11 && !fertig) { fertig = true; ton.fertig(); regler(null); satz('Das Gitter sitzt, das Fett ist zur Seite gedrückt. Ein Autoreifen hat rund 2 bar, dieser Ballon 11.'); taste('Ballon herausziehen', offenA); } }; regler({ name: 'Druck im Ballon', min: 0, max: 12, step: .5, wert: 0, zeig: bar, tu }); taste(HILF, () => { taste(''); const a = +$('wert').value; S.dann(2, k => rf && stelleRegler(a + (11.5 - a) * k)); }, true); };
  const ein = () => { S.ad.draht = -8; S.ad.mitB = S.ad.stent = true; S.ad.rs = .55; satz('Zusammengefaltet passt der Ballon durch die enge Stelle. Pump ihn auf, bis das Gitter an der Wand liegt!'); S.dann(1.8, k => { S.ad.ballon = S.ad.stentY = misch(15.5, 0, glatt(k)); S.formAder(); }, los); }; if (da) ein(); else S.blende(() => { ader({ draht: -8 }); ein(); });
}
function offenA() {
  const da = z === 'ballon' && S.ort === 'ader' && S.ad.rs > 1.6; zustand('offen'); const los = () => { const a = S.ad, r = a.rb; sieh('Die Ader ist weit offen, innen liegt ein Gitter aus Metall, rote Blutkörperchen strömen hindurch'); satz('Ballon und Draht kommen heraus, das Blut strömt wieder. Das Gitter bleibt für immer in der Ader, es heißt Stent.'); S.dann(.9, k => { a.rb = misch(r, .5, glatt(k)); S.formAder(); }, () => S.dann(1.5, k => { a.ballon = misch(0, 16, k * k); a.draht = misch(-8, 14, k * k); S.formAder(); }, () => { a.mitB = false; a.fluss = true; S.ze.forEach(c => { if (c.y < 4.1) c.da = false; }); S.formAder(); ton.rausch('lowpass', 300, 900, 1.6, .2, .6, 0, .3); S.dann(1, k => { a.tempo = 7 * glatt(k); }); taste('Und der Herzmuskel?', zeit); })); };
  if (da) los(); else S.blende(() => { ader({ draht: -8, ballon: 0, stentY: 0, mitB: true, stent: true, rb: 1.7, rs: 1.75, zu: 0 }); los(); });
}

// ---------- Zeit ist Muskel ----------
const stunden = v => v < 1 ? round(v * 60) + NB + 'Minuten' : (v % 1 ? String(v).replace('.', ',') : v) + NB + (+v === 1 ? 'Stunde' : 'Stunden');
function zeit() {
  zustand('zeit'); S.blende(() => {
    S.leer(); S.zeige('scheibe'); S.schau('scheibe', true); S.sch.uF.value = 0; S.sch.uRett.value = 0; sieh('Eine Scheibe durch das Herz: dicker Ring der linken Kammer, daneben die dünne rechte Kammer. Ein Stück des Rings ist dunkel.'); satz('Eine Scheibe aus dem Herz. Das dunkle Stück bekam kein Blut. Stell ein, wie lange die Ader zu war!'); let da = false;
    const tu = v => { v = +v; const t = tot(v); S.sch.uF.value = t; lauf('Davon abgestorben', round(t * 100) + NB + '%', t); if (v > .01) satz(v <= .34 ? 'Nach 20 Minuten lebt noch alles. Kommt jetzt wieder Blut, erholt sich der Muskel.' : v < 2 ? 'Jetzt stirbt der Muskel, von innen nach außen. In der ersten Stunde geht am meisten verloren.' : v < 7 ? 'Mehr als die Hälfte ist tot. Herzmuskel wächst nicht nach, es bleibt eine Narbe.' : 'Kaum noch etwas zu retten. Darum heißt es: Zeit ist Muskel.'); if (v >= 2 && !da) { da = true; taste('Zum Schluss', abschluss); } };
    regler({ name: 'Ader war zu', min: 0, max: 12, step: .25, wert: 0, zeig: stunden, tu }); lauf('Davon abgestorben', '0' + NB + '%', 0); taste(HILF, () => { taste(''); const a = +$('wert').value; S.dann(4, k => rf && stelleRegler(a + (6 - a) * k)); }, true);
  });
}
function frei() {
  const neu = S.ort !== 'herz'; zustand('frei'); const los = () => { herz('vorn', 1, true); std = 0; satz('Tipp eine andere Stelle der Ader an. Darunter stellst du ein, wie viel Zeit vergeht.'); antippen = (x, y) => { const s = S.stelle(x, y); if (s >= 0) { const k = klemm(s, .06, .8); verstopfe(k, () => satz(wieviel(k))); } }; regler({ name: 'Ader war zu', min: 0, max: 12, step: .25, wert: 0, zeig: stunden, tu: v => { W().uTot.value = tot(+v) / .85; } }); }; neu ? S.blende(los) : los();
}

// ---------- Tafeln ----------
function tafel() { offen = !$('karte').hidden; C.toggle('tafelauf', offen); sperre = performance.now() + (offen ? 600 : 300); }
function karte(h) { const K = $('karte'); K.classList.remove('ende'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<h2>', '<h2 id="karte-titel">'); K.hidden = false; K.scrollTop = 0; tafel(); K.focus({ preventScroll: true }); }
const SCHLUSS = { frage: 'Wie öffnet man eine Ader am Herzen, ohne die Brust aufzuschneiden?', antwort: 'Von innen: mit Draht, Ballon und Stent, vom Handgelenk aus.', punkte: [['<path d="M24 42S6 31 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/><path d="M25 14l-5 10h8l-5 10"/>', 'Ein Pfropf in einer Kranzader lässt den Herzmuskel dahinter hungern.'], ['<path d="M4 24h9M35 24h9"/><rect x="13" y="15" width="22" height="18" rx="8"/><path d="M17 15l7 18M24 15l7 18M31 15l-7 18M24 15l-7 18"/>', 'Der Ballon drückt ein Gitter auf, das die Ader offen hält.'], ['<circle cx="24" cy="25" r="17"/><path d="M24 14v11l8 5"/>', 'Der Muskel stirbt in Stunden. Bei Verdacht sofort 112 rufen.']], mehr: [['hilfe', 'Woran erkennt man ihn?'], ['frei', 'Andere Stelle verstopfen'], ['echt', 'Was ist belegt?']] };
const zk = '<div class="reihe"><button class="gold" data-t="zurueck">Zurück</button></div>';
const HILFE = `<h2>Woran erkennt man einen Herzinfarkt?</h2><ul><li><b>In der Brust:</b> starker Druck, Brennen oder Schmerz, der länger als fünf Minuten anhält, auch in Ruhe.</li><li><b>Ausstrahlung:</b> Der Schmerz zieht oft in Arm, Rücken, Hals, Kiefer oder Oberbauch.</li><li><b>Dazu:</b> kalter Schweiß, blasses Gesicht, Übelkeit, Atemnot, Angst.</li><li><b>Auch anders:</b> Gerade bei Frauen sind Atemnot, Übelkeit und Schmerzen im Oberbauch manchmal die einzigen Zeichen.</li></ul><p><b>Bei Verdacht sofort 112 anrufen</b>, auch nachts und auch, wenn man sich nicht sicher ist. Nicht selbst ins Krankenhaus fahren.</p>${zk}`;
const BELEGT = `<h2>Was ist belegt?</h2>${namen([['1929', 'Werner Forßmann', 'schiebt sich in Eberswalde selbst einen Schlauch durch eine Vene bis ins Herz und lässt sich damit röntgen. Nobelpreis 1956.'], ['1977', 'Andreas Grüntzig', 'weitet in Zürich zum ersten Mal eine Kranzader mit einem Ballon.'], ['1977', 'Keith Reimer, Robert Jennings', 'messen an Hunden, wie schnell der Herzmuskel ohne Blut abstirbt. Daher stammen die Zahlen am Schieberegler.'], ['1986', 'Jacques Puel, Ulrich Sigwart', 'setzen die ersten Stents in Kranzadern ein.']])}<ul class="echt"><li><b>Zeit:</b> Im Tierversuch waren nach 40 Minuten 38 %, nach 3 Stunden 57 %, nach 6 Stunden 71 % der unversorgten Wand tot. Beim Menschen schwankt das stark, weil manche Herzen kleine Umwege für das Blut haben.</li><li><b>Modell:</b> Das Herz ist selbst gebaut, in etwa echter Größe. Jedes Herz hat etwas andere Adern.</li><li><b>Vereinfacht:</b> Die Blutkörperchen in der Ader sind rund 90-mal zu groß gezeichnet, sonst sähe man sie nicht. Hinter der Sonde, die du führst, kommt in Wirklichkeit noch ein Führungsschlauch. Dazu gibt man Mittel, die verhindern, dass neue Pfropfe entstehen.</li><li><b>Farben:</b> Der hungernde Muskel sieht wirklich bläulich dunkel aus. Totes Gewebe wird erst nach Stunden bis Tagen blass gelblich, wir zeigen es sofort.</li></ul>${zk}`;
const ERKLAERUNG = `<h2>Was siehst du?</h2><ul><li><b>Dunkler Fleck auf der Ader:</b> der Pfropf.</li><li><b>Bläulich dunkel:</b> Dieser Muskel bekommt kein Blut. Er zieht sich kaum noch zusammen.</li><li><b>Blass bräunlich:</b> abgestorbener Muskel.</li><li><b>Je weiter oben</b> die Ader zu ist, desto größer ist der Infarkt.</li></ul>${zk}`;
let amEnde = false;
function abschluss() { amEnde = true; const raus = f => { amEnde = false; $('karte').hidden = true; tafel(); f?.(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, frei: () => raus(frei), hilfe: () => karte(HILFE), echt: () => karte(BELEGT) }); tafel(); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; tafel(); $('los').focus({ preventScroll: true }); }
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return zu(); if (!e.target.closest('[data-t]') || performance.now() < sperre) return; ton.tupf(); zu(); });

// ---------- Bedienung ----------
const druck = (id, f) => { $(id).onclick = () => { if (performance.now() < sperre || offen) return; sperre = performance.now() + 350; ton.start(); f(); }; };
druck('los', () => { const f = folge; if (f && !S.wechsel) { folge = null; f(); } });
druck('zurueck', () => { ({ pfropf: () => start(true), sonde: pfropf, luecke: sonde, draht: () => { zustand('luecke'); S.blende(() => { z = ''; luecke(); }); }, ballon: draht, offen: () => { z = ''; ballon(); }, zeit: () => { z = ''; offenA(); } })[z]?.(); });
druck('ende', abschluss); druck('warum', () => karte(ERKLAERUNG)); druck('neu', () => { amEnde = false; ort = .3; start(true); });
$('wert').oninput = e => { if (!rf || offen) return; ton.start(); e.target.classList.remove('ruft'); $('rwert').textContent = rf.zeig(+e.target.value); rf.tu(+e.target.value); };
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); });
let zeiger = null; const g = $('gl');
g.addEventListener('pointerdown', e => { if (offen || zeiger) return; ton.start(); zeiger = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, a: S.dreh.a, b: S.dreh.b, weg: 0 }; try { g.setPointerCapture(e.pointerId); } catch { } });
g.addEventListener('pointermove', e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; q.weg = max(q.weg, hypot(e.clientX - q.x, e.clientY - q.y)); const dx = e.clientX - q.lx, dy = e.clientY - q.ly; q.lx = e.clientX; q.ly = e.clientY; if (zieh) return S.wechsel ? 0 : zieh(dx, dy, e.clientX, e.clientY); if (q.weg > 8 && S.ort !== 'roentgen') { const w = S.ort === 'ader' ? [-.5, .5, -.25, .3] : S.ort === 'scheibe' ? [-.8, .8, -.5, .7] : [-9, 9, -.7, .8]; S.dreh.a = klemm(q.a - (e.clientX - q.x) * .008, w[0], w[1]); S.dreh.b = klemm(q.b + (e.clientY - q.y) * .005, w[2], w[3]); } });
for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; zeiger = null; if (n !== 'pointerup' || q.weg > 8 || performance.now() < sperre || S.wechsel) return; if (z === 'start') { sperre = performance.now() + 350; return pfropf(); } antippen?.(e.clientX, e.clientY); });

// ---------- Bild ----------
function platz() { const B = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > B * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 52 : t.bottom + 2; S?.groesse(B, H, quer ? { x: 0, y: 44, w: u.left, h: H - 54 } : { x: 0, y: a, w: B, h: max(140, u.top - a - 4) }); }
function bewege(dt) { if (offen || !S) return; if (!S.wechsel?.f) tick?.(dt); S.schritt(dt); }
function schilder() {
  const o = {}; if (S.dunkel > .3) return o; const P = (n, x, y, q = 0, dx = 0, dy = 0) => { const p = S.aufs(S.k.position.clone().set(x, y, q)); o[n] = { x: p.x + dx, y: p.y + dy }; }, A = (n, x, y, dx = 0, dy = 0) => { const p = S.aufsA(x, y); o[n] = { x: p.x + dx, y: p.y + dy }; }, quer = S.g_ader.rotation.z > 1;
  if (z === 'start' && abs(S.dreh.a) < .6) { P('Hauptschlagader', -1.1, 6.6, .6); P('Kranzgefäß', 3.3, -2.4, 2.9, 20); } if ((z === 'pfropf' || z === 'frei') && S.pf.visible && abs(S.dreh.a) < .7) { const p = S.aufs(S.pf.position); o['Pfropf'] = { x: p.x + 46, y: p.y - 18 }; }
  if (z === 'sonde' && S.spitze < 22) { const p = S.aufs(S.kn[S.spitze].p); o['Sonde'] = { x: p.x + 52, y: p.y }; } if (z === 'draht' || (z === 'ballon' && S.ad.rb < .7)) { if (S.ad.zu > .6) { A('Fett', -1.9, .3, 0, quer ? 0 : 0); A('Pfropf', .95, z === 'ballon' ? -2.1 : -.4); } A('Wand', 2.35, 5.6); if (z === 'draht') A('Draht', 0, max(-5, S.ad.draht + 1.4), quer ? 0 : 44, quer ? -24 : 0); } if (z === 'offen' && !S.ad.mitB) { A('Stent', .9, 0, 20); A('Fett', -2.1, 2); }
  if (z === 'zeit') { const q = S.g_scheibe.position.x; P('linke Kammer', q, 0, .7); P('rechte Kammer', q - 3.7, -.6, .7); } return o;
}
function zeichne() { if (!S) return; S.male(); if (offen) return; const u = $('unten').getBoundingClientRect(), quer = u.left > 20, o = schilder(); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); beschrifte($('schilder'), o, { l: quer && innerHeight < 520 ? 52 : 6, r: quer ? u.left - 6 : innerWidth - 4, o: quer ? 70 : 62, u: (quer ? innerHeight : u.top) - 4 }); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); }
let zaeh = 0;
function rahmen(t) { requestAnimationFrame(rahmen); const dt = min(.1, max(.001, (t - alt) / 1000)); alt = t; if (!S.spar && !document.hidden) { zaeh = dt > .045 ? zaeh + dt : max(0, zaeh - dt); if (zaeh > 2.5) { S.spar = true; S.px_ = 0; } } bewege(dt); zeichne(); }      // langsames Gerät: weniger Bildpunkte
addEventListener('resize', platz);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
try { const q = new URL('herz.bin', import.meta.url).href, d = q.startsWith('data:') ? Uint8Array.from(atob(q.slice(q.indexOf(',') + 1)), c => c.charCodeAt(0)).buffer : await (await fetch(q)).arrayBuffer(); S = new Szene($('gl'), d); } catch (e) { console.error(e); $('ohne3d').hidden = false; }
if (S) { S.beimSchlag = () => { if (!offen && S.ort === 'herz' && ton.c) { ton.ping(64, .12, .16, 'sine', .7); ton.ping(82, .08, .1, 'sine', .7, .28); } }; start(); platz(); S.schau('start', true); document.fonts?.ready.then(platz); requestAnimationFrame(rahmen); $('los').disabled = false; }
