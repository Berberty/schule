// Gemeinsamer Ablauf der Entdeckungs-Stationen (Vorbild: Rastertunnelmikroskop). Nichts schaltet von selbst weiter, nichts wird gespeichert.
// Ein Schritt: bau (3D-Gruppe), sicht (Ansicht), text(), knopf() (leer = kein Knopf), wer, regler [Name, Wert(), Hinweis], ziel(v), ende (Reglerstellung beim Zurückgehen), ab (letzter Abschnitt),
// dauer (so lange läuft der letzte Abschnitt), lauf (Name des Balkens), laufwert(a), werte() [[Name, Wert], …], ein(zurueck), tipp() (true: Knopf selbst behandelt), takt(dt), wirkt(v), art { namen, wahl(), waehle(i) }, freiTeil
import { auftritt, wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import * as T from '../saturn-v/lib/three.module.min.js';
import { Ton } from './ton.js';
const { min, max, abs, hypot, exp, round } = Math, $ = i => document.getElementById(i), klemm = (x, a = 0, b = 1) => min(b, max(a, x));
export const NB = '\u00a0', komma = (x, n) => x.toFixed(n).replace('.', ','), ton = new Ton(), Z = { st: 0, v: 0, p: 0, t: 0, fertig: false }, F = { x: 0, y: 0, w: 1, h: 1 };
export function starte({ szene, schritte, schluss, erfinder, belege, orte, vorab, zieh }) {
  const FREI = schritte.findIndex(q => q.freiTeil), LETZT = FREI - 1, s = () => schritte[Z.st], phase = () => !s().ab || Z.p >= s().ab, laeuft = () => !!s().dauer && phase() && (s().ab ? Z.p > 0 : true), durch = () => laeuft() && Z.t >= s().dauer;
  let S, frei = null, uhr = 0, plan = [], bereit = true, seit = 0, satzJetzt = '', schlange = [], frisch = true, knopfJetzt = '', blende = 0, blendeZu = 0, dann = null, amEnde = false;
  const mitRegler = () => !!s().regler && phase();
  const satz = t => { if (t !== satzJetzt) { satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; } }, setze = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  // Norbert, 02.01.2027: „Der vorherige Text verschwindet zu schnell“, „Der knopf zum WEITER kommt manchmal etwas spät“. Ein Text, den die Zeit ablöst, wartet darum in der Schlange: Der alte bleibt stehen, bis man „Weiter“ tippt. Nach Tipp oder am Regler wechselt er sofort.
  const text = () => { const t = s().text(); if (frisch || mitRegler() || !satzJetzt || satzJetzt.length < 10) { frisch = false; schlange = []; satz(t); } else if (t !== (schlange.at(-1) ?? satzJetzt)) schlange.push(t); }, knopf = () => schlange.length ? 'Weiter' : s().knopf() || '';
  // ---------- Anzeige ----------
  function zeige() {
    const q = s(); text(); const k = bereit && knopf(); knopfJetzt = k || ''; document.body.classList.toggle('idle', Z.st === 0); document.body.classList.toggle('ruhig', !!q.regler || !!q.lauf || !!q.ruhig); $('zurueck').hidden = Z.st === 0; $('eins').style.visibility = k ? 'visible' : 'hidden'; if (k) setze($('eins'), k);
    wer((typeof q.wer === 'function' ? q.wer() : q.wer) || ''); $('regler').hidden = !mitRegler(); $('werte').hidden = !q.werte; $('lauf').hidden = !q.lauf || !laeuft(); const a = $('art'); a.hidden = !q.art; if (q.art) { if (a.dataset.st !== '' + Z.st) { a.dataset.st = Z.st; a.style.gridTemplateColumns = `repeat(${q.art.namen.length},1fr)`; a.innerHTML = q.art.namen.map(n => `<button>${n}</button>`).join(''); [...a.children].forEach((b, i) => b.onclick = () => { ton.start(); s().art.waehle(i); frisch = true; zeige(); }); } [...a.children].forEach((b, i) => b.setAttribute('aria-pressed', i === q.art.wahl())); }
    werte(); weit($('unten'), q.freiTeil ? null : (Z.st + (q.ab ? Z.p / q.ab * .5 : 0)) / LETZT); platz();
  }
  function werte() {
    const q = s(); if (q.regler) { setze($('rl'), q.regler[0]); setze($('wert'), q.regler[1]()); }
    if (q.werte) { const w = q.werte(); $('werte').classList.toggle('eins', w.length < 2); $('n2').parentNode.hidden = w.length < 2; w.forEach(([n, x], i) => { setze($('n' + (i + 1)), n); setze($('w' + (i + 1)), x); }); }
    if (q.lauf && laeuft()) { const a = klemm(Z.t / q.dauer), l = $('lauf'); setze(l.children[0], q.lauf); setze(l.children[1], q.laufwert ? q.laufwert(a) : round(a * 100) + NB + '%'); l.querySelector('i').style.width = a * 100 + '%'; }
  }
  function platz() {
    const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 66 : 0, o = Z.st === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 10 : 60; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 8;
    if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
  }
  const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
  function ruf(wort) { $('schieb').hidden = !wort; $('rw').classList.toggle('ruft', !!wort); if (wort) $('schieb').firstChild.textContent = wort; }
  const wirkt = () => s().wirkt?.(Z.v);
  // ---------- von Schritt zu Schritt ----------
  function richte(n, zurueck) { Z.st = n; frisch = true; const q = s(); Z.p = zurueck ? q.ab || 0 : 0; Z.t = zurueck ? 999 : 0; Z.fertig = !!zurueck && !!q.ziel; Z.v = Z.fertig ? q.ende ?? 1 : q.anfang ?? 0; $('rw').value = Z.v; ruf(q.regler && !Z.fertig ? q.regler[2] : ''); S.dreh.a = S.dreh.b = 0; q.ein?.(!!zurueck); wirkt(); S.zeig(q.bau); }
  function geh(n, zurueck) {
    if (!bereit) return; bereit = false; const b = schritte[n], gleich = b.bau === s().bau && !zurueck; seit = performance.now(); ton.ping(zurueck ? 480 : 260, .9, .05, 'sine', zurueck ? .5 : 2);
    if (gleich) { richte(n); S.fahr(b.sicht, .9); zeige(); } else blendeZu = 1;
    spaeter(.34, () => { if (!gleich) { richte(n, zurueck); S.fahr(b.sicht, 0); zeige(); platz(); Object.assign(F, frei); } blendeZu = 0; }); spaeter(.7, () => { bereit = true; zeige(); if ($('karte').hidden && document.activeElement === document.body) $('eins').focus({ preventScroll: true }); });
  }
  function los() {
    const q = s(); if (!bereit || !knopf()) return; ton.start(); if (schlange.length) { satz(schlange.shift()); seit = performance.now(); return zeige(); } if (q.freiTeil) return abschluss(); if (q.tipp?.()) { frisch = true; return zeige(); } if (q.ab && Z.p < q.ab) { frisch = true; Z.p++; Z.t = 0; seit = performance.now(); q.weiter?.(); wirkt(); if (q.regler && phase() && !Z.fertig) ruf(q.regler[2]); return zeige(); }
    if (Z.st >= LETZT) return abschluss(); geh(Z.st + 1);
  }
  function zurueck() { ton.start(); if (!$('karte').hidden) return zu(); if (!Z.st || !bereit) return; const q = s(); if (q.freiTeil) return abschluss(); if (q.zurueck?.() || q.ab && Z.p) { richte(Z.st); return zeige(); } geh(Z.st - 1, true); }
  function schiebe() { const q = s(); ton.start(); ruf(''); Z.v = +$('rw').value; wirkt(); if (q.ziel && !Z.fertig && bereit && q.ziel(Z.v)) { Z.fertig = true; ton.gut(); zeige(); auftritt($('eins')); } else { text(); werte(); } }
  // ---------- Tafeln ----------
  function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), { ...schluss, mehr: [['frei', schluss.frei], ['namen', 'Wer hat es entdeckt?'], ['belegt', 'Was ist belegt?']] }, { zurueck: () => raus(Z.st === FREI ? () => geh(LETZT, true) : null), fertig: heim, frei: () => raus(() => Z.st === FREI ? zeige() : geh(FREI)), namen: () => tafel('Wer hat es entdeckt?', liste(erfinder)), belegt: () => tafel('Was ist belegt?', `<ul>${belege.map(t => `<li>${t}</li>`).join('')}</ul>`) }); platz(); }
  function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
  function tafel(titel, html) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = zu; platz(); }
  // ---------- Takt ----------
  let alt = 0, mittel = 0, traege = 0;
  function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); mittel += (ganz - mittel) * .04; traege = mittel > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
  function bewege(dt) {
    uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; blende += Math.sign(blendeZu - blende) * min(abs(blendeZu - blende), dt * 3.4); $('schwarz').style.opacity = blende;
    const q = s(); if (bereit) { const vor = Z.t < q.dauer; Z.t += dt; if (laeuft() && vor && Z.t >= q.dauer) { ton.gut(); zeige(); } }
    q.takt?.(dt); text(); const kn = bereit && knopf() || ''; if (bereit && kn !== knopfJetzt) { const neu = !knopfJetzt && kn; zeige(); if (neu) auftritt($('eins')); } werte(); S.groesse(innerWidth, innerHeight); S.stell(Z, dt);
  }
  function male() { S.groesse(innerWidth, innerHeight); S.setze(F); S.male(); const o = {}; if (bereit && $('karte').hidden && !S.fahrt && blende < .1) orte((n, x, y, z, dx, dy, ohne) => { const p = S.auf3D(new T.Vector3(x, y, z)); o[n] = { ...p, tx: p.x + dx * F.w / 100, ty: p.y + dy, ohne }; }); schilder(o); }
  const alle = {};
  function schilder(orte) {                                                     // Wort mit feiner Linie zu einem Punkt, immer ganz im Bild
    const feld = $('schilder'), da = []; for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n.replace(/#.*/, '') }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
    for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = o ? 'visible' : 'hidden'; l.style.visibility = o && !o.ohne ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 6, h = w.offsetHeight / 2, x = max(F.x + b, min(F.x + F.w - b, o.tx)); let y = max(F.y + h, min(F.y + F.h - h, o.ty)); for (let i = 0; i < 3; i++) for (const q of da) if (abs(q.x - x) < q.b + b - 8 && abs(q.y - y) < q.h + h) y = q.y + (y >= q.y ? 1 : -1) * (q.h + h + 1); da.push({ x, y, b, h }); const dx = x - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
  }
  // ---------- Bedienung ----------
  addEventListener('resize', () => { platz(); Object.assign(F, frei); }); $('rw').oninput = schiebe; $('eins').onclick = los; $('zurueck').onclick = zurueck;
  $('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
  let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true); addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);      // wer beim Warten weitertippt, überspringt nichts
  { const g = $('gl'), f = new Map(); g.addEventListener('pointerdown', e => { f.set(e.pointerId, [e.clientX, e.clientY]); g.setPointerCapture(e.pointerId); zieh?.('an', e.clientX, e.clientY, S); }); g.addEventListener('pointermove', e => { const a = f.get(e.pointerId); if (!a || !bereit || f.size > 1) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; a[0] = e.clientX; a[1] = e.clientY; if (zieh?.('zieh', e.clientX, e.clientY, S)) { werte(); return; } S.dreh.a = klemm(S.dreh.a - dx * .006, -.9, .9); S.dreh.b = klemm(S.dreh.b + dy * .005, -.5, .6); }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { f.delete(e.pointerId); zieh?.('aus'); }); }
  // ---------- Start ----------
  (async () => {
    try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
    { const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); } S = szene(); vorab?.(S); $('eins').disabled = false; richte(0); S.fahr(s().sicht, 0); zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
  })();
}
