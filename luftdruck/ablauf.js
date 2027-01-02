// Ablauf für alle Stationen „Stoffe und Wärme“: Schritte, Bedienfeld, Zurück, Regler, Auswahl, Schilder, Abschluss, Tafeln. Nichts schaltet von selbst weiter, nichts wird gespeichert.
// Ein Schritt: { bau, sicht, phasen (letzter Abschnitt), regler {name, wert, ruf, ziel(v), ende, an()}, lauf {name, dauer, wert, ab}, wahl {liste, tipp(i), an(), frage}, text(), knopf(), wer, werte(), ein(zurueck), phase(p), takt(dt), freiTeil }
import { auftritt, wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round } = Math;
export const NB = '\u00a0', klemm = (x, a = 0, b = 1) => min(b, max(a, x)), komma = (x, n = 0) => x.toFixed(n).replace('.', ',').replace('-', '−'), glatt = k => k * k * (3 - 2 * k);
export const Z = { v: 0, p: 0, t: 0, wahl: -1, fertig: false };                 // Regler, Abschnitt, Zeit im Abschnitt, Auswahl, Ziel erreicht
export function starte({ schritte, S, ton, ende, tafeln, orte, bild }) {
  const F = { x: 0, y: 0, w: 1, h: 1 }, FREI = schritte.findIndex(q => q.freiTeil), LETZT = (FREI < 0 ? schritte.length : FREI) - 1; let frei = null, st = 0, uhr = 0, plan = [], bereit = true, seit = 0, satzJetzt = '', blende = 0, blendeZu = 0, dann = null, amEnde = false;
  const s = () => schritte[st], spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
  const reglerAn = () => { const r = s().regler; return !!r && (!r.an || r.an()); }, laufAn = () => { const l = s().lauf; return !!l && Z.p >= (l.ab ?? 1) && Z.p <= (l.bis ?? 99); }, laeuft = () => laufAn() && Z.t < s().lauf.dauer, wahlAn = () => { const w = s().wahl; return !!w && (!w.an || w.an()); };
  const setze = (e, t) => { if (e.textContent !== t) e.textContent = t; }, satz = t => { if (t !== satzJetzt) { satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; } };
  function zeige() {
    const q = s(), k = bereit && !laeuft() && q.knopf(); document.body.classList.toggle('idle', st === 0 && Z.p === 0); document.body.classList.toggle('ruhig', !!q.regler || !!q.lauf); $('zurueck').hidden = st === 0 && Z.p === 0; $('eins').style.visibility = k ? 'visible' : 'hidden'; if (k) setze($('eins'), k);
    satz(q.text()); wer((typeof q.wer === 'function' ? q.wer() : q.wer) || ''); $('regler').hidden = !reglerAn(); $('lauf').hidden = !laufAn(); $('werte').hidden = !q.werte || !q.werte(); const w = $('wahl'); w.hidden = !wahlAn();
    if (!w.hidden) { const n = q.wahl.liste.join(); if (w.dataset.n !== n) { w.dataset.n = n; w.innerHTML = q.wahl.liste.map((t, i) => `<button data-i="${i}">${t}</button>`).join(''); for (const b of w.children) b.onclick = () => { ton.start(); Z.wahl = +b.dataset.i; q.wahl.tipp?.(Z.wahl); ton.tock(); zeige(); }; } w.classList.toggle('frage', !!q.wahl.frage); for (const b of w.children) b.setAttribute('aria-pressed', +b.dataset.i === Z.wahl); }
    werte(); weit($('unten'), q.freiTeil ? null : (st + (q.phasen ? Z.p / (q.phasen + 1) : 0)) / LETZT); platz();
  }
  function werte() {
    const q = s(); if (reglerAn()) { setze($('rl'), q.regler.name); setze($('wert'), q.regler.wert()); }
    const w = q.werte?.(); if (w) { $('werte').classList.toggle('eins', w.length < 2); $('n2').parentNode.hidden = w.length < 2; w.forEach(([n, t], i) => { setze($('n' + (i + 1)), n); setze($('w' + (i + 1)), t); }); }
    if (laufAn()) { const a = klemm(Z.t / q.lauf.dauer); setze($('lauf').children[0], q.lauf.name); setze($('lauf').children[1], q.lauf.wert ? q.lauf.wert() : round(a * 100) + NB + '%'); $('lauf').querySelector('i').style.width = a * 100 + '%'; }
  }
  function platz() {                                                            // freie Fläche für das Bild
    const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), l = quer && h <= 520 ? 66 : 0, o = st === 0 && !quer && ti.height ? ti.bottom + 4 : quer && h <= 520 ? 10 : 60; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 8;
    if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
  }
  const ruf = t => { $('schieb').hidden = !t; $('rw').classList.toggle('ruft', !!t); if (t) $('schieb').firstChild.textContent = t; };
  function richte(n, zurueck) {                                                 // stellt einen Schritt her, rückwärts seinen Endzustand
    st = n; const q = s(); Z.p = zurueck ? q.phasen || 0 : 0; Z.t = zurueck ? 99 : 0; if (!zurueck) Z.wahl = -1; Z.fertig = zurueck && !!q.regler; Z.v = Z.fertig ? q.regler.ende ?? 1 : q.regler?.start ?? 0; $('rw').value = Z.v; ruf(q.regler && !Z.fertig ? q.regler.ruf : ''); q.ein?.(!!zurueck); S.zeig(q.bau); S.dreh.a = S.dreh.b = 0;
  }
  const sicht = () => { const q = s(); return typeof q.sicht === 'function' ? q.sicht() : q.sicht; };
  function geh(n, zurueck) {
    if (!bereit) return; bereit = false; seit = performance.now(); ton.ping(zurueck ? 480 : 260, .9, .05, 'sine', zurueck ? .5 : 2); const fertig = () => { bereit = true; zeige(); if ($('karte').hidden && document.activeElement === document.body) $('eins').focus({ preventScroll: true }); };
    if (schritte[n].bau === s().bau && !zurueck) { richte(n); zeige(); spaeter(.35, fertig); return; }      // gleicher Aufbau: nur die Kamera fährt
    blendeZu = 1; spaeter(.34, () => { richte(n, zurueck); zeige(); Object.assign(F, frei); S.fahr(sicht(), true); blendeZu = 0; }); spaeter(.7, fertig);
  }
  function los() {
    const q = s(); if (!bereit || laeuft() || !q.knopf()) return; ton.start(); if (q.freiTeil) return abschluss(); const sprung = q.sprung?.(); if (sprung !== undefined) return geh(sprung);
    if (Z.p < (q.phasen || 0)) { Z.p++; Z.t = 0; seit = performance.now(); q.phase?.(Z.p); ton.tock(); return zeige(); } if (st >= LETZT) return abschluss(); geh(st + 1);
  }
  function zurueck() { ton.start(); if (!$('karte').hidden) return zu(); if (!bereit) return; const q = s(); if (q.freiTeil) return abschluss(); if (Z.p) { richte(st); S.fahr(sicht(), true); return zeige(); } if (st) geh(st - 1, true); }
  function schiebe() {
    const q = s(), r = q.regler; ton.start(); ruf(''); Z.v = +$('rw').value; r.schiebt?.(Z.v); if (!Z.fertig && bereit && r.ziel(Z.v)) { Z.fertig = true; ton.gut(); zeige(); auftritt($('eins')); } else { satz(q.text()); werte(); if (r.immer) zeige(); }
  }
  // ---------- Tafeln ----------
  function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }, tu = { zurueck: () => raus(st === FREI ? () => geh(LETZT, true) : null), fertig: heim, frei: () => raus(() => st === FREI ? zeige() : geh(FREI)) }; for (const n in tafeln) tu[n] = () => tafel(tafeln[n].titel, tafeln[n].namen ? liste(tafeln[n].namen) + (tafeln[n].html || '') : tafeln[n].html); oeffne($('karte'), ende, tu); platz(); }
  function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
  function tafel(titel, html) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = zu; platz(); }
  // ---------- Takt ----------
  let alt = 0, takt = 0, traege = 0;
  function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
  function bewege(dt) {
    uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; blende += Math.sign(blendeZu - blende) * min(abs(blendeZu - blende), dt * 3.4); $('schwarz').style.opacity = blende;
    const q = s(), lief = laeuft(); Z.t += dt; q.takt?.(dt); if (lief && !laeuft()) { q.nachLauf?.(); ton.gut(); zeige(); auftritt($('eins')); } satz(q.text()); werte(); S.fahr(sicht(), false); S.stell(Z, dt, st, s());
  }
  const alle = {};
  function schilder(o) {                                                        // Wort mit feiner Linie zu einem Punkt, immer ganz im Bild. Schilder weichen einander aus
    const feld = $('schilder'), da = []; for (const n in o) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n.replace(/#.*/, '') }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
    for (const n in alle) { const { w, l } = alle[n], e = o[n]; w.style.visibility = e ? 'visible' : 'hidden'; l.style.visibility = e && !e.ohne ? 'visible' : 'hidden'; if (!e) continue; const b = w.offsetWidth / 2 + 6, h = w.offsetHeight / 2, x = max(F.x + b, min(F.x + F.w - b, e.tx)); let y = max(F.y + h, min(F.y + F.h - h, e.ty)); for (let i = 0; i < 3; i++) for (const q of da) if (abs(q.x - x) < q.b + b - 8 && abs(q.y - y) < q.h + h) y = q.y + (y >= q.y ? 1 : -1) * (q.h + h + 1); da.push({ x, y, b, h }); const dx = x - e.x, dy = y - e.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${e.x}px,${e.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
  }
  function male() { S.groesse(innerWidth, innerHeight); bild?.(F, st, bereit && blende < .5); S.setze(F); S.male(); const o = {}; if (bereit && $('karte').hidden && blende < .1) orte(st, (n, p, dx, dy, ohne) => { const e = p.isVector3 ? S.auf3D(p) : p; o[n] = { ...e, tx: e.x + dx * F.w, ty: e.y + dy, ohne }; }); schilder(o); }
  // ---------- Bedienung ----------
  addEventListener('resize', () => { platz(); Object.assign(F, frei); S.fahr(sicht(), true); }); $('rw').oninput = schiebe; $('eins').onclick = los; $('zurueck').onclick = zurueck;
  $('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
  let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true); addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);      // Wer beim Warten weitertippt, überspringt nichts
  { const g = $('gl'), f = new Map(); let mein = false; g.addEventListener('pointerdown', e => { f.set(e.pointerId, [e.clientX, e.clientY]); g.setPointerCapture(e.pointerId); mein = f.size === 1 && bereit && !!s().greif?.(e.clientX, e.clientY, 'an'); if (mein) { ton.start(); zeige(); } }); g.addEventListener('pointermove', e => { const a = f.get(e.pointerId); if (!a || !bereit || f.size > 1) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; a[0] = e.clientX; a[1] = e.clientY; if (mein) { s().greif(e.clientX, e.clientY, 'zieh'); return; } S.dreh.a = klemm(S.dreh.a - dx * .006, -1.2, 1.2); S.dreh.b = klemm(S.dreh.b + dy * .005, -.12, .6); }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { f.delete(e.pointerId); if (mein) { mein = false; s().greif(e.clientX, e.clientY, 'los'); zeige(); } }); }
  { const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
  $('eins').disabled = false; richte(0); zeige(); Object.assign(F, frei); S.groesse(innerWidth, innerHeight); S.fahr(sicht(), true); requestAnimationFrame(frame);
  return { S, Z, F, schritte, zeige, geh, los, zurueck, bewege, male, get st() { return st; }, get bereit() { return bereit; }, get da() { return bereit && !laeuft() && !!s().knopf(); }, get text() { return satzJetzt; }, fertigmelden() { zeige(); auftritt($('eins')); }, spring(n, fertig, p) { plan = []; bereit = true; blende = blendeZu = 0; richte(n, !!fertig); if (p !== undefined) { Z.p = p; Z.t = 0; for (let i = 1; i <= p; i++) s().phase?.(i); } zeige(); Object.assign(F, frei); S.fahr(sicht(), true); } };
}
export const schriften = async () => { try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ } };
