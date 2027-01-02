// Ablauf: passend machen, kippeln, belasten, frei formen. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { Vector3 } from '../saturn-v/lib/three.module.min.js';
import { auftritt } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { START, GRENZE, STOFF, SOLL_KIPP, SOLL_LAST, M, passt, kippen, liegt, spannung, bruchlast, gewicht, beine, ruecken, sitze, klemme } from './rechnung.js';
import { leer, sitzrand, lehnrand, lehnmass, K } from './umriss.js';
import { baubar, beinorte, beinlinie, unterkante, profil } from './frei.js';
import * as A from './atelier.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, random, PI, sin, cos } = Math, NB = '\u00a0', G = PI / 180, ton = new Ton(), V = (x, y, z) => new Vector3(x, y, z), komma = (x, n = 1) => x.toFixed(n).replace('.', ',');
let S, art = 'start', c = { ...START }, H = 16.5, wahl = 'h', kg = 0, rekord = 0, bruchBei = 0, fest = 1, neu = true, zeit = 0, ph = null, zug = null, zeigen = null, gezogen = false, schwenk = 0, puppeDa = true, gekippt = 0, allein = false, soll = { hub: 0, hoch: 26 };
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;
// Atelier: f ist der frei gestaltete Stuhl, gruppe das gewählte Teil, fw was daran gerade verändert wird
let f = null, gruppe = 'vorlage', fw = 'vorlage', direkt = false; const gemerkt = [], zuletzt = {}, istFrei = () => !!f && (art === 'frei' || art === 'andere'), stuhl = () => istFrei() ? f : c, sitzt = () => istFrei() ? A.passtFrei(f, H) : passt(c, H);

// ---------- Was man ändern kann ----------
const an = (k, x, y, z) => { const R = ruecken(c), q = [R.u[0] * y + R.n[0] * x, R.y + R.u[1] * y + R.n[1] * x]; return V(q[0], q[1], z); };
const TEIL = {
  h: { n: 'Höhe', w: v => round(v) + NB + 'cm', g: q => V(q.t / 20, q.h / 10 - .1, q.b / 20 + .1), v: 'Sitz' }, t: { n: 'Tiefe', w: v => round(v) + NB + 'cm', g: q => V(q.t / 10, q.h / 10 - .1, q.b / 40), v: 'Vorderkante' },
  l: { n: 'Lehne', w: v => round(v) + '°', g: q => { const e = (q.l - 90) * G, o = q.lh / 10; return V(-sin(e) * o, q.h / 10 + cos(e) * o, q.b / 20 * .8); } }, lh: { n: 'Lehnenhöhe', w: v => round(v) + NB + 'cm', g: q => { const e = (q.l - 90) * G, o = q.lh / 10; return V(-sin(e) * o, q.h / 10 + cos(e) * o, 0); } },
  s: { n: 'Beine schräg', w: v => round(v) + '°', g: q => V(beine(q)[1].unten[0], .25, beine(q)[1].unten[2]) }, d: { n: 'Dicke', w: v => round(v) + NB + 'mm' }, b: { n: 'Breite', w: v => round(v) + NB + 'cm', g: q => V(q.t / 20, q.h / 10 - .1, q.b / 20) },
  rund: { n: 'Rundung', w: v => v < .2 ? 'eckig' : v > .8 ? 'rund' : 'weich' }, mulde: { n: 'Mulde', w: v => komma(v * 1.5) + NB + 'cm' }, bein: { n: 'Beinform', w: v => v < .15 ? 'gerade' : v < .6 ? 'schlank' : 'bauchig' }, schwung: { n: 'Schwung', w: v => round(v * 100) + NB + '%' },
  stoff: { n: 'Gestell', k: [['fichte', 'Fichte'], ['buche', 'Buche'], ['stahl', 'Stahlrohr']] }, strebe: { n: 'Streben', k: [[0, 'ohne'], [1, 'mit Streben']] }, farbe: { n: 'Farbton', k: [[0, 'hell'], [1, 'Nussbaum'], [2, 'schwarz']] }, last: { n: 'Last', w: v => round(v) + NB + 'kg' }, H: { n: 'Körpergröße', w: v => komma(v / 10, 2) + NB + 'm' } };
const LISTE = { form: ['h', 't', 'l'], kipp: ['s'], last: ['last'], bau: ['d', 'stoff', 'strebe'], andere: ['H'] };
const grenze = k => k === 'last' ? [0, 600] : k === 'H' ? [12, 20] : GRENZE[k], wert = k => k === 'last' ? kg : k === 'H' ? H : c[k];
function setze(k, v) { if (k === 'last') return belaste(v); if (k === 'H') H = v; else c[k] = v; neu = true; }

// ---------- Sätze ----------
function rat(q = passt(c, H)) {
  const o = { h: q.h > 2 ? 'Die Füße baumeln, und die Kante drückt unter den Schenkeln. Tiefer!' : q.h > 0 ? 'Fast. Noch etwas tiefer, dann stehen die Füße ganz auf.' : q.h < 0 ? 'Die Knie stehen hoch, das ganze Gewicht drückt auf den Po. Höher!' : '',
    t: q.t > 0 ? 'Die Kante stößt an die Kniekehle. So rutscht man vor, und der Rücken wird rund. Kürzer!' : q.t < 0 ? 'Die Schenkel ragen weit über die Kante. Der Sitz darf länger sein!' : '', l: q.l < 0 ? 'Kerzengerade! So muss der Rücken ständig arbeiten. Lehne weiter zurück!' : q.l > 0 ? 'Gut zum Ausruhen. Am Tisch rutscht man so nach vorn. Steiler!' : '' };
  return o[wahl] || o.h || o.t || o.l;
}
function inhalt() {                                                             // [Satz, gelb, blau]
  const q = sitzt();
  if (art === 'start') return ['Die Füße baumeln, die Kante drückt. Rot heißt: Hier tut es weh.', 'Stuhl umformen', 'Frei gestalten'];
  if (art === 'form') return q.gut ? ['Die Füße stehen, die Kniekehle ist frei, der Rücken lehnt an. So sitzt man gut!', 'Weiter'] : [rat(q), '', 'Zeig es mir'];
  if (art === 'kipp') return [gekippt ? c.s > 3 ? 'Sie reichen jetzt weiter nach hinten. Reicht das?' : 'Stell die Beine schräger. Dann stehen sie weiter hinten auf.' : 'Passt! Aber steht er auch fest? Die Puppe stößt sich ab und kippelt.', gekippt ? 'Noch einmal kippeln' : 'Kippeln lassen'];
  if (art === 'kippt') return ['Die lange Linie zeigt, wo ihr Gewicht liegt. Die kurze: Hier stehen die Hinterbeine.']; if (art === 'hoch') return ['Am Seil geht es wieder nach oben.'];
  if (art === 'liegt') return ['Umgefallen! Ihr Gewicht lag hinter den Hinterbeinen. Dann gibt es kein Halten mehr.', 'Aufstellen'];
  if (art === 'steht') return [c.s > 19 ? 'Steht fest! Aber über so schräge Beine stolpert man leicht.' : 'Sie kommt zurück! Ihr Gewicht blieb vor den Hinterbeinen.', 'Weiter', 'Umbauen'];
  if (art === 'last') return kg >= SOLL_LAST ? [`Er hält ${round(kg)}${NB}kg! Das Gestell wiegt nur ${komma(gestellKg())}${NB}kg.`, 'Weiter', 'Leichter bauen'] : [kg < 5 ? `Wer sich fallen lässt, drückt kurz mit dem Mehrfachen seines Gewichts. Hält er ${SOLL_LAST}${NB}kg?` : rotGlut() > .55 ? 'Rot heißt: Hier wird das Bein am stärksten gebogen. Mehr?' : 'Der Stempel drückt. Schieb weiter!', '', kg < 5 && rekord + bruchBei ? 'Umbauen' : ''];
  if (art === 'bruch') return [STOFF[c.stoff].wand ? `Bei ${round(bruchBei)}${NB}kg knickt ein Bein ein, oben am Sitz. Dort biegt es die Last am stärksten.` : `Bei ${round(bruchBei)}${NB}kg bricht ein Bein, oben am Sitz. Dort biegt es die Last am stärksten.`, 'Neues Gestell bauen'];
  if (art === 'bau') return [wahl === 'strebe' ? c.strebe ? 'Streben halten die Beine zusammen. Sie biegen sich viel weniger.' : 'Streben verbinden die Beine miteinander. Probier es!' : wahl === 'stoff' ? { fichte: 'Fichte ist leicht und weich.', buche: 'Buche ist schwerer, hält aber etwa doppelt so viel.', stahl: 'Ein Rohr aus Stahl ist innen hohl. Es bricht nicht, es knickt.' }[c.stoff] : 'Ein doppelt so dickes Bein hält achtmal so viel. Aber ist es noch schön?', 'Belasten'];
  if (art === 'frei') return [A.satzFrei(f, H, fw), 'Zum Schluss', 'Würfeln'];
  if (art === 'andere') return [q.gut ? `Für ${komma(H / 10, 2)}${NB}m passt dein Stuhl genau.` : q.h > 0 ? 'Zu hoch: Die Füße baumeln. Ein Stuhl passt nie allen.' : q.h < 0 ? 'Zu niedrig: Die Knie stehen hoch. Ein Stuhl passt nie allen.' : q.t > 0 ? 'Zu tief: Die Kante stößt an die Kniekehle.' : 'Der Sitz ist zu kurz. Ein Stuhl passt nie allen.', 'Zum Abschluss'];
  return [''];
}
const gestellKg = () => gewicht(c) - gewicht({ ...c, d: .01, stoff: 'buche' }), rotGlut = () => spannung(c, kg) / fest;
let satzJetzt = '', stand = '', wahlStand = '';
function zeige(auf) {
  const [s, gold = '', blau = ''] = inhalt(), e = $('los'), n = $('noch'); if (s !== satzJetzt) { satzJetzt = s; $('satz').innerHTML = `<p>${s}</p>`; } const war = e.style.visibility; e.textContent = gold || NB; e.style.visibility = gold ? '' : 'hidden'; n.textContent = blau; n.hidden = !blau; document.body.classList.toggle('idle', art === 'start'); $('zurueck').hidden = art === 'start'; document.body.classList.toggle('frei', art === 'frei'); $('gruppen').hidden = $('werkzeug').hidden = art !== 'frei'; if (art === 'frei') zeigeFrei(); else {
  const L = LISTE[art] || [], T = TEIL[wahl]; if (L.length && !L.includes(wahl)) wahl = L[0]; const k = L.length ? wahl : '', R = k && !TEIL[k].k, schluessel = L.join() + k + (art === 'form' ? JSON.stringify(Object.values(passt(c, H)).slice(1)) : '');
  $('wahl').hidden = L.length < 2; if (schluessel !== wahlStand) { wahlStand = schluessel; if ($('wahl').dataset.l !== L.join()) { $('wahl').dataset.l = L.join(); $('wahl').innerHTML = L.map(x => `<button data-k="${x}">${TEIL[x].n}</button>`).join(''); $('wahl').scrollLeft = 0; } const q = passt(c, H); for (const b of $('wahl').children) { b.setAttribute('aria-pressed', b.dataset.k === k); b.classList.toggle('gut', art === 'form' && !q[b.dataset.k]); } }
  $('rs').hidden = !R; $('stoffe').hidden = !k || R; if (R) { const [a, b] = grenze(k), v = wert(k); setzeT('rl', TEIL[k].n); setzeT('wo', TEIL[k].w(v)); if (document.activeElement !== $('reg') || !zieht) $('reg').value = round((v - a) / (b - a) * 1000); $('reg').setAttribute('aria-valuetext', TEIL[k].w(v)); hinweis(k); }
  if (k && !R) { const html = TEIL[k].k.map(([w, t]) => `<button data-w="${w}" aria-pressed="${String(c[k]) === String(w)}">${t}</button>`).join(''); if ($('stoffe').innerHTML !== html) { $('stoffe').innerHTML = html; $('stoffe').dataset.s = ''; $('stoffe').className = 'reihe'; } } }
  $('ampel').hidden = art !== 'frei'; if (art === 'frei') { const a = A.ampelFrei(f, H), h = ['sitzt', 'steht', 'hält'].map((t, i) => `<span class="${a[i] ? 'gut' : ''}">${t}</span>`).join('') + `<b style="color:#fff">${komma(f.kg || 0)}${NB}kg</b>`; if ($('ampel').innerHTML !== h) $('ampel').innerHTML = h; }
  weit($('unten'), { start: 0, form: .1, kipp: .35, kippt: .4, liegt: .4, steht: .5, last: .6, bruch: .65, bau: .65, frei: .9 }[art] ?? null); platz(); if (gold && war === 'hidden' && auf !== false && !zieht) auftritt(e);
}
const setzeT = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
function hinweis(k) { const e = $('rs').querySelector('.schieb'), zeigt = !gezogen && (art === 'form' && k === 'h' || art === 'kipp' && gekippt && k === 's' && c.s < 4 || art === 'last' && kg < SOLL_LAST); e.hidden = !zeigt; $('reg').classList.toggle('ruft', zeigt); if (zeigt) { const links = art === 'form'; e.classList.toggle('links', links); const B = $('reg').offsetWidth - 38, v = +$('reg').value / 1000; e.style.right = links ? (1 - v) * B + 46 + 'px' : ''; e.style.left = links ? '' : v * B + 46 + 'px'; e.querySelector('b').textContent = links ? 'tiefer' : art === 'kipp' ? 'schräger' : 'belasten'; } }
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = art === 'start' && !quer && ti.height ? ti.bottom + 12 : flach ? 10 : 56; let r = quer ? u.left : w; if (quer && !flach && art === 'frei') { const q = $('werkzeug').getBoundingClientRect(); if (q.width && q.right < u.left) r = q.left; } let d = quer ? h - 10 : u.top - 8;
  if (k) { if (quer) r = min(r, k.left); else d = min(d, max(k.top - 6, o + 110)); } if (art === 'frei' && !quer) d -= $('ampel').offsetHeight + 8; frei = { x: l + 6, y: o, w: max(180, r - l - 12), h: max(110, d - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); neu = true; });
const geh = (a, auf) => { art = a; zeit = 0; gezogen = false; zeige(auf); };

// ---------- Schritte ----------
function formen() { art = 'form'; wahl = 'h'; S.fahr('sitz', 1); soll = { hub: 0, hoch: 26 }; puppeDa = true; S.winkel = 0; S.heb = 0; ph = null; geh('form'); }
function kippStart() { gekippt = 0; wahl = 's'; c.s = min(c.s, 3); neu = true; soll = { hub: 0, hoch: 26 }; puppeDa = true; kg = 0; S.fahr('kipp', 1); geh('kipp'); }
function kippeln() { ton.start(); const k = kippen(c, sitze(c, H)); ph = { art: 'stoss', w: 0, v: 0, t: 0, ab: k.winkel * G, r: k.y / 10 * 1.3, bis: liegt(c, sitze(c, H)) }; if (ph.ab < SOLL_KIPP * G) S.fahr('fall', 1.6); geh('kippt'); }
function kippt(dt) {
  const p = ph; p.t += dt; const soll_ = SOLL_KIPP * G;
  if (p.art === 'stoss') { const u = min(1, p.t / 2.2), w = soll_ * 1.02 * u * u * (3 - 2 * u); p.v = (w - p.w) / dt; p.w = w; if (w > p.ab + .004) { p.art = 'fall'; p.v = max(.12, min(p.v, .3)); } else if (u >= 1) { p.art = 'zurueck'; p.v = 0; } }
  else if (p.art === 'fall') { const t = dt * (p.w < .7 ? .55 : .8); p.v += 9.81 / p.r * sin(max(.02, p.w - p.ab)) * t; p.w += p.v * t; if (p.w >= p.bis) { p.w = p.bis; if (p.v > .7) { ton.stoss('schlag', min(1, p.v / 3)); S.ruettel = 1; navigator.vibrate?.(50); p.v *= -.16; } else { p.v = 0; p.art = 'aus'; } } }
  else if (p.art === 'zurueck') { p.v -= 9.81 / p.r * sin(max(.03, p.ab - p.w)) * dt; p.w += p.v * dt; if (p.w <= 0) { p.w = 0; if (p.v < -.2) { ton.ping(210, .09, .3, 'square', .6); ton.rausch('bandpass', 900, 300, .08, .5); p.v *= -.18; } else { p.v = 0; p.art = 'aus'; } } }
  S.winkel = p.w; S.heb = p.art === 'stoss' ? .16 * p.w / soll_ : S.heb + ((p.w > .5 ? .22 : 0) - S.heb) * (1 - exp(-dt * 3)); if (p.art === 'aus') { gekippt++; const um = p.w > .5; ph = null; if (!um) ton.gut(); if (um) S.fahr('liegt', 1); geh(um ? 'liegt' : 'steht'); }
}
function aufstellen() { zug = { von: S.winkel, t: 0 }; S.zug = true; S.fahr('kipp', 1.5); geh('hoch'); }
function lastStart(a = 'last') { kg = 0; wahl = a === 'last' ? 'last' : 'd'; fest = .95 + random() * .08; S.stuhl.bruch = null; neu = true; puppeDa = false; soll = { hub: 26, hoch: a === 'last' ? .5 : 9 }; S.fahr('last', 1.2); geh(a); }
function belaste(v) {
  if (art !== 'last' || S.hoch > .6 && v > 0 && S.hub < 15) { if (art === 'last') v = min(v, 4); else return; } ton.start(); kg = v; const sp = rotGlut(); S.stuhl.zeigeLast(sp); if (sp > .6 && random() < .16) ton.aechz(); if (sp >= 1) { kg = bruchlast(c) * fest; bruchBei = kg; rekord = max(rekord, 1); zieht = false; S.stuhl.brich(1); soll.hoch = 3.4; S.fahr('bruch', .9); if (STOFF[c.stoff].wand) { ton.ping(140, .6, .5, 'sawtooth', .4); } else { ton.rausch('highpass', 1400, 500, .12, 1); ton.rausch('bandpass', 500, 160, .35, .8); ton.ping(180, .2, .4, 'square', .4); } navigator.vibrate?.(60); geh('bruch'); }
}
function freiStart(o) { kg = 0; S.stuhl.bruch = null; neu = true; puppeDa = false; soll = { hub: 26, hoch: 26 }; f = { ...o }; gemerkt.length = 0; gruppe = 'vorlage'; fw = 'vorlage'; art = 'frei'; S.setzeFrei(f, H); S.fahr('frei', 1.2); geh('frei'); }

// ---------- Atelier ----------
const merke = () => { const s = JSON.stringify(f); if (gemerkt.at(-1) !== s) gemerkt.push(s); if (gemerkt.length > 80) gemerkt.shift(); };
function rueck() { ton.start(); const s = JSON.stringify(f); while (gemerkt.length && gemerkt.at(-1) === s) gemerkt.pop(); if (!gemerkt.length) return; f = JSON.parse(gemerkt.pop()); neu = true; if (!A.liste(f, gruppe).includes(fw)) fw = A.liste(f, gruppe)[0]; ton.ping(330, .1, .1, 'triangle'); zeige(); }
// Nur was sich bauen lässt, wird übernommen
function setzeF(k, v) { const alt = { ...f }; f[k] = v; if (k === 'form') f.bp = null; if (!baubar(f)) { if (A.TEILF[k]?.k) { f.sv = f.lv = null; } if (!baubar(f)) { f = alt; return false; } } neu = true; return true; }
function blick() { const z = A.TEILF[fw].zieh ? { sv: 'oben', lv: 'vorn', bp: 'bein' }[fw] : puppeDa ? 'mensch' : 'frei'; soll.hub = puppeDa && !A.TEILF[fw].zieh ? 0 : 26; if (S.ziel !== z || abs(S.dreh.a) + abs(S.dreh.b) > .01 && A.TEILF[fw].zieh) S.fahr(z, .7); }
function gruppeW(g) { if (g === gruppe) return; zuletzt[gruppe] = fw; gruppe = g; const L = A.liste(f, g); fw = L.includes(zuletzt[g]) && !A.TEILF[zuletzt[g]].zieh ? zuletzt[g] : L[0]; blick(); zeige(); }
function wuerfeln() { merke(); const g = A.wuerfeln(H); f = g; neu = true; for (let i = 0; i < 3; i++) ton.ping(260 + random() * 200, .06, .15, 'square', .5); if (!A.liste(f, gruppe).includes(fw) || A.TEILF[fw].zieh) fw = A.liste(f, gruppe)[0]; blick(); zeige(); }
const holzbild = a => { const h = A.HOLZF[a], m = { stahl: ['#6b7179', '#23262b'], chrom: ['#ffffff', '#7e868f'], messing: ['#f3d489', '#8d6422'], kupfer: ['#eda987', '#7d3d20'] }[a]; return h ? `repeating-linear-gradient(97deg,${h[0]} 0 5px,${h[1]} 7px 8px,${h[0]} 11px)` : m ? `linear-gradient(135deg,${m[0]},${m[1]} 55%,${m[0]})` : a; };
function zeigeFrei() {
  const L = A.liste(f, gruppe); if (!L.includes(fw)) { fw = L[0]; } const T = A.TEILF[fw], G_ = $('gruppen'), W = $('wahl'); if (!G_.firstChild) G_.innerHTML = Object.entries(A.GRUPPE).map(([k, n]) => `<button data-g="${k}">${n}</button>`).join(''); for (const b of G_.children) b.setAttribute('aria-pressed', b.dataset.g === gruppe);
  W.hidden = L.length < 2; if (W.dataset.l !== L.join()) { const links = W.scrollLeft, selbe = W.dataset.g === gruppe; W.dataset.l = L.join(); W.dataset.g = gruppe; W.innerHTML = L.map(x => `<button data-k="${x}">${A.TEILF[x].n}</button>`).join(''); W.scrollLeft = selbe ? links : 0; } for (const b of W.children) { b.classList.remove('gut'); b.setAttribute('aria-pressed', b.dataset.k === fw); } wahlStand = '';
  const R = !!T.w; $('rs').hidden = !R; $('stoffe').hidden = R; if (R) { const [a, b] = A.weite(fw), v = A.wertVon(f, fw); setzeT('rl', T.n); setzeT('wo', T.w(v)); if (!zieht) $('reg').value = round((v - a) / (b - a) * 1000); $('reg').setAttribute('aria-valuetext', T.w(v)); $('rs').querySelector('.schieb').hidden = true; $('reg').classList.remove('ruft'); return raender(); }
  const st = $('stoffe'), k = fw + gruppe; if (st.dataset.s !== k) { st.dataset.s = k; st.scrollLeft = 0; st.className = 'reihe ' + (T.zieh ? 'zieh' : T.farbe ? 'farben' : ''); st.innerHTML = fw === 'vorlage' ? Object.entries(A.VORLAGEN).map(([w, [n]]) => `<button class="bild" data-w="${w}"><canvas width="168" height="132"></canvas>${n}</button>`).join('') : T.zieh ? `<button data-z="spiegel">Spiegelgleich</button><button data-z="frei">Jede Seite einzeln</button><button data-z="neu">Zurücksetzen</button>` : T.bild ? T.k.map(([w, n]) => `<button class="bild" data-w="${w}"><canvas width="168" height="132"></canvas>${n}</button>`).join('') : [...(T.farbe === 'stoff' ? [] : A.HOELZER), ...(T.farbe === 'alles' ? A.METALLE : []), ...A.LACK].map(a => `<button class="farbe" data-w="${a}" aria-label="${A.ART[a]?.[0] || 'Farbe ' + a}" style="background:${holzbild(a)}"></button>`).join('') + '<label class="farbe eigen" aria-label="Eigene Farbe"><input type="color"></label>'; if (fw === 'bp') { st.children[0].remove(); st.children[0].remove(); } const an = st.querySelector(`[data-w="${f[fw]}"]`); if (an) st.scrollLeft = max(0, an.offsetLeft - st.clientWidth / 2 + 30); }
  raender(); for (const b of st.children) b.setAttribute('aria-pressed', b.dataset.z ? b.dataset.z === (spiegel ? 'spiegel' : 'frei') : b.classList.contains('eigen') ? !st.querySelector(`button[data-w="${f[fw]}"]`) : fw !== 'vorlage' && b.dataset.w === String(f[fw]));
}
let spiegel = true; const raender = () => { for (const i of ['gruppen', 'wahl', 'stoffe']) rand($(i)); };
// je Bild höchstens ein Vorschaubild, damit nichts stockt
function bilder() { if (art !== 'frei' || zieht || S.fahrt || $('stoffe').hidden || !A.TEILF[fw].bild) return; for (const b of $('stoffe').children) { const o = fw === 'vorlage' ? A.VORLAGEN[b.dataset.w][1] : { ...f, [fw]: b.dataset.w, ...(fw === 'form' ? { bp: null } : {}), ...(fw === 'lauf' ? { bogen: max(.6, f.bogen) } : {}) }, k = JSON.stringify(o); if (b.dataset.b === k) continue; if (!baubar(o)) { o.sv = o.lv = null; } b.dataset.b = k; S.bildchen(o, b.firstChild, fw === 'vorlage' ? 'ganz' : fw === 'stoff' ? f.sitzart === 'brett' ? 'ganz' : 'sitz' : fw === 'naht' ? gruppe : gruppe); return; } }
function waehleF(e) {
  const b = e.target.closest('button'); if (!b) return; ton.start(); merke(); if (b.dataset.z) { if (b.dataset.z === 'neu') { f[fw] = null; neu = true; } else spiegel = b.dataset.z === 'spiegel'; } else if (fw === 'vorlage') { f = { ...A.VORLAGEN[b.dataset.w][1] }; neu = true; } else { if (fw === 'sitzart' && b.dataset.w === 'gurte' && f.f1 === f.f2) f.f2 = '#f4f1ea'; setzeF(fw, b.dataset.w); if (fw === 'drall') f.kant = max(f.kant, .8); } b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); ton.ping(420, .12, .1, 'triangle'); zeige();
}

function los() {
  if ($('los').style.visibility === 'hidden') return; ton.start();
  if (art === 'start') return formen(); if (art === 'form') return kippStart(); if (art === 'kipp') return kippeln(); if (art === 'liegt') return aufstellen(); if (art === 'steht') return lastStart(); if (art === 'bruch') return lastStart('bau'); if (art === 'bau') return lastStart(); if (art === 'last') { direkt = false; return freiStart(A.ausGefuehrt(c)); } if (art === 'frei' || art === 'andere') return abschluss();
}
function noch() {
  ton.start(); if (art === 'start') { direkt = true; return freiStart(A.VORLAGEN.kueche[1]); } if (art === 'form') { const von = { h: c.h, t: c.t, l: c.l }, z = { h: 41, t: 38, l: 104 }; zeigen = { von, z, t: 0 }; return; } if (art === 'steht') { wahl = 's'; return geh('kipp'); } if (art === 'last') return lastStart('bau'); if (art === 'frei') wuerfeln();
}
function zurueck() {
  ton.start(); if (!$('karte').hidden) return zu(); zeigen = null; S.stuhl.bruch = null; neu = true; if (['kippt', 'liegt', 'hoch', 'steht'].includes(art)) { ph = zug = null; S.zug = false; S.winkel = S.heb = 0; S.fahr('kipp', .6); wahl = 's'; return geh('kipp'); } if (art === 'form') { S.fahr('sitz', .6); return geh('start'); } if (art === 'kipp') return formen(); if (art === 'last' || art === 'bau' || art === 'bruch') { soll = { hub: 0, hoch: 26 }; puppeDa = true; kg = 0; gekippt = 1; wahl = 's'; S.fahr('kipp', 1.2); return geh('kipp'); } if (art === 'frei') { f = null; if (!direkt) return lastStart('bau'); soll = { hub: 0, hoch: 26 }; puppeDa = true; S.fahr('sitz', .8); return geh('start'); } if (art === 'andere') return abschluss();
}
// ---------- Karten ----------
const SCHLUSS = { frage: 'Wann sitzt man gut?', antwort: 'Wenn der Stuhl zum Menschen passt, nicht umgekehrt.', punkte: [['<path d="M12 6v20h20v16M12 26v16"/><path d="M36 42V26" stroke="#7ff0a8"/>', 'Die Füße stehen auf, die Kniekehle bleibt frei.'], ['<path d="M24 5v32" stroke="#ffc52e" stroke-dasharray="4 5"/><path d="M14 14L8 42M34 14l6 28M12 14h24"/>', 'Das Gewicht bleibt zwischen den Beinen.'], ['<path d="M8 12h32M14 12l-4 30M34 12l4 30"/><path d="M11 28h26" stroke="#7ff0a8"/>', 'Streben machen leichte Stühle stark.']], mehr: [['andere', 'Passt er allen?'], ['echt', 'Was ist belegt?']] };
function abschluss() { ton.gut(); if (art === 'andere') { H = 16.5; neu = true; } art = 'frei'; if (A.TEILF[fw].zieh) fw = A.liste(f, gruppe)[0]; soll = { hub: puppeDa ? 0 : 26, hoch: 26 }; S.fahr(puppeDa ? 'mensch' : 'frei', .8); zeige(false); oeffne($('karte'), SCHLUSS, { zurueck: zu, fertig: heim, andere: () => { schliesse(); puppeDa = true; soll = { hub: 0, hoch: 26 }; S.fahr('mensch', 1.2); wahl = 'H'; geh('andere'); }, echt }); platz(); }
function schliesse() { $('karte').hidden = true; $('karte').classList.remove('ende'); document.body.classList.remove('tafelauf'); }
function zu() { schliesse(); zeige(); }
function echt() {
  const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.setAttribute('aria-label', 'Was ist belegt?');
  k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul><li><b>Sitzhöhe:</b> Schulstühle gibt es in mehreren Größen mit Farbpunkten. Ausgewählt wird nach der Länge des Unterschenkels (Norm EN${NB}1729, erklärt von der österreichischen Unfallversicherung AUVA).</li><li><b>Lehne:</b> Zurückgelehnt ist der Druck in den Bandscheiben kleiner als beim aufrechten Sitzen ohne Lehne. Das maß der schwedische Arzt Alf Nachemson. Über genaue Zahlen wird bis heute diskutiert. Am besten wechselt man oft die Haltung.</li><li><b>Holz:</b> Buche ist beim Biegen etwa doppelt so fest wie Fichte (Messungen an Schwarzwaldhölzern, 1930). Esche, Eiche und Ahorn liegen dazwischen (Bayerische Landesanstalt für Wald und Forstwirtschaft). Kirschbaum und Nussbaum haben wir ähnlich angesetzt.</li></ul><h3>Was haben wir vereinfacht?</h3><ul><li>Die Puppe hat durchschnittliche Maße. Echte Menschen sind verschieden.</li><li>Kippen und Brechen werden gerechnet, nicht gemessen. Löcher, Leim und Äste im Holz fehlen, sie machen echte Stühle schwächer.</li><li>Die Grenzen „15 Grad“ und „300${NB}kg“ haben wir selbst gewählt, beim freien Gestalten „10 Grad nach allen Seiten“.</li><li>Alle Stühle sind eigene Entwürfe, keine bekannten Möbel.</li></ul><div class="reihe"><button class="gold">Zum Abschluss</button></div>`;
  k.scrollTop = 0; k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = abschluss; platz(); k.focus({ preventScroll: true });
}

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0, zieht = false;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; bewege(min(.05, ganz)); male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
const ruck = (x, z, v, dt) => abs(z - x) < v * dt ? z : x + Math.sign(z - x) * v * dt;
function bewege(dt) {
  zeit += dt; const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k;
  if (zeigen) { const z = zeigen; z.t += dt; let fertig = true; ['h', 't', 'l'].forEach((n, i) => { const u = klemme((z.t - i * 1.1) / 1, 0, 1), f = u * u * (3 - 2 * u); if (u < 1) fertig = false; if (u > 0 && u < 1) wahl = n; c[n] = z.von[n] + (z.z[n] - z.von[n]) * f; }); neu = true; if (fertig) zeigen = null; }
  if (ph) kippt(dt); if (zug) { zug.t += dt; const u = min(1, zug.t / 1.6), f = u * u * (3 - 2 * u); S.winkel = zug.von * (1 - f); S.heb *= 1 - dt * 3; if (u >= 1) { zug = null; S.zug = false; S.winkel = S.heb = 0; ton.ping(190, .08, .2, 'square', .6); wahl = 's'; geh('kipp'); } }
  // Erst geht die Puppe am Seil hoch, dann kommt der Stempel. Zurück umgekehrt.
  const hubZiel = soll.hub < S.hub && S.hoch < 20 ? S.hub : soll.hub; S.hub = ruck(S.hub, hubZiel, 4 + min(S.hub, 26 - min(26, S.hub)) * 1.3 + 3, dt); const hz = soll.hoch < S.hoch && S.hub < 20 ? S.hoch : art === 'last' && kg > 0 && soll.hoch < 1 ? 0 : soll.hoch; S.hoch = S.stuhl.bruch ? ruck(S.hoch, soll.hoch, 9, dt) : ruck(S.hoch, hz, 3 + S.hoch * 1.6, dt);
  const lot = ['kippt', 'liegt', 'steht'].includes(art) || (art === 'kipp' && gekippt) ? 1 : 0; S.lotAn += (lot - S.lotAn) * k;
  if (neu) { neu = false; if (istFrei()) { S.setzeFrei(f, H); f.kg = S.werk.kg; } else S.setze(c, H); if (kg) S.stuhl.zeigeLast(rotGlut()); } if (S.stuhl.bruch) { const s = S.stuhl.falle(dt); S.hoch = max(S.hoch, S.platz()); if (s > .05) { ton.stoss('schlag', s * .8); S.ruettel = s; } } S.lauf(dt); drueckt();
  const s = inhalt().join() + wahl + [c.h, c.t, c.l, c.s, c.d, c.lh, c.b, c.rund, c.mulde, c.bein, c.schwung, kg, H, c.stoff, c.strebe, c.farbe, fw, gruppe, f && JSON.stringify(f)].join(); if (s !== stand) { stand = s; zeige(); }
}
let puls = 0, staerke = [0, 0, 0, 0];
function drueckt() {                                                            // rote Stellen am Körper
  const p = S.p, l = [null, null, null, null]; if (['start', 'form', 'andere'].includes(art) || (art === 'frei' && puppeDa)) { const c = stuhl(), q = sitzt(), h = c.h / 10, z = p.zk ?? M.knieZ * p.H, m = x => min(1, .5 + abs(x) * .12); if (q.h > 0) { l[0] = [V(c.t / 10 - .35, h + .25, z), .1 * p.H, m(q.h)]; l[1] = [V(c.t / 10 - .35, h + .25, -z), .1 * p.H, m(q.h)]; } else if (q.h < 0) { l[0] = [V(p.huefte[0] - .15, h + .1, z), .085 * p.H, m(q.h)]; l[1] = [V(p.huefte[0] - .15, h + .1, -z), .085 * p.H, m(q.h)]; }
    if (q.t) l[2] = q.t > 0 ? [V(p.knie[0] - .035 * p.H, p.knie[1] - .03 * p.H, z), .075 * p.H, m(q.t)] : [V(c.t / 10, h + .1, z), .07 * p.H, m(q.t)]; if (q.l) l[3] = q.l < 0 ? [V(p.mitte[0] - .03 * p.H, p.mitte[1] - .05 * p.H, 0), .095 * p.H, m(q.l)] : [V(p.schulter[0], p.schulter[1] + .05 * p.H, 0), .07 * p.H, m(q.l)]; }
  for (let i = 0; i < 4; i++) { staerke[i] += ((l[i] ? l[i][2] : 0) - staerke[i]) * .2; if (l[i]) l[i][2] = staerke[i]; } S.rot(l);
}
// ---------- Schilder und Anfasser ----------
const sch = {}, griff = {};
function schilder() {
  const o = {}; if (!S.fahrt && $('karte').hidden) { if (art === 'last' && S.hoch < 1 || art === 'bruch') o.kg = [S.punktBild(V(c.t / 20, c.h / 10 + 2.4 + S.hoch, 0)), 'zahl', round(kg) + NB + 'kg']; if (['liegt', 'steht'].includes(art) || (art === 'kipp' && gekippt)) { const k = kippen(c, sitze(c, H)); o.ab = [S.punktBild(art === 'liegt' ? V(k.dreh + 1.6, .9, 2) : V(k.dreh - 1.9, 1.5, 0)), 'zahl', 'kippt ab ' + round(k.winkel) + '°']; } if (art === 'start') { o.fuss = [S.punktBild(V(S.p.ferse[0] + 1.2, .55, 1)), '', 'baumelt']; } }
  for (const n in o) sch[n] ||= $('schilder').appendChild(Object.assign(document.createElement('div'), { className: 'sch' })); for (const n in sch) { const e = sch[n], q = o[n]; e.hidden = !q; if (!q) continue; e.className = 'sch ' + q[1]; if (e.textContent !== q[2]) e.textContent = q[2]; const w = e.offsetWidth / 2 + 6; e.style.transform = `translate(${max(w, min(innerWidth - w, q[0].x))}px,${max(F.y + 14, min(F.y + F.h - 14, q[0].y))}px) translate(-50%,-50%)`; }
  const zeig = $('karte').hidden && !S.fahrt && !ph && !zug && !zeigen ? art === 'form' || art === 'kipp' && gekippt ? LISTE[art] : [] : []; punkte();
  for (const k in TEIL) { if (!TEIL[k].g) continue; const e = griff[k] ||= neuerGriff(k), da = zeig.includes(k); e.hidden = !da; if (!da) continue; const p = S.punktBild(TEIL[k].g(c)), r = richtung(k); e.classList.toggle('an', k === wahl); e.style.transform = `translate(${p.x}px,${p.y}px)`; e.firstChild.style.transform = `rotate(${Math.atan2(r.y, r.x)}rad)`; }
}
function richtung(k) { const [a, b] = grenze(k), d = (b - a) * .02, p = S.punktBild(TEIL[k].g(c)), q = S.punktBild(TEIL[k].g({ ...c, [k]: c[k] + d })); return { x: (q.x - p.x) / d, y: (q.y - p.y) / d }; }
function neuerGriff(k) {
  const e = $('griffe').appendChild(Object.assign(document.createElement('div'), { className: 'griff', innerHTML: '<svg viewBox="-38 -38 76 76"><path d="M20 0h13M27 -6l7 6-7 6M-20 0h-13M-27 -6l-7 6 7 6" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' })); let z = null;
  e.addEventListener('touchmove', t => t.cancelable && t.preventDefault(), { passive: false }); e.onpointerdown = t => { ton.start(); e.setPointerCapture(t.pointerId); wahl = k; z = { x: t.clientX, y: t.clientY, v: c[k], r: richtung(k) }; zeige(); }; e.onpointermove = t => { if (!z) return; const n = z.r.x ** 2 + z.r.y ** 2, [a, b] = grenze(k); gezogen = true; setze(k, klemme(z.v + ((t.clientX - z.x) * z.r.x + (t.clientY - z.y) * z.r.y) / max(n, 1), a, b)); }; e.onpointerup = e.onpointercancel = () => { z = null; }; return e;
}
function male() { S.zeichne(1 / 60); bilder(); S.groesse(innerWidth, innerHeight, F); schilder(); S.male(); }

// ---------- Umriss ziehen: Punkte am Sitz, an der Lehne, am Bein ----------
const pkt = []; let zp = null;
function punktOrte() {                                                          // Ort im Raum und die beiden Richtungen, in die man ihn zieht
  if (fw === 'sv') { const P = sitzrand(f), y = f.h / 10; return Array.from({ length: K }, (_, i) => ({ i, o: (a, b) => V(P[i * 8][1] + b, y, P[i * 8][0] + a) })); }
  if (fw === 'lv') { const P = lehnrand(f), L = lehnmass(f), e = (f.l - 90) * G, h = L.o - L.unten, x = (z, y) => L.hohl * min(1.3, (z / L.B) ** 2) + f.schwung * .22 * (sin(PI * klemme((y - L.unten) / h * 1.5, 0, 1)) - 1); return Array.from({ length: K }, (_, i) => ({ i, o: (a, b) => { const z = P[i * 8][0] + a, y = P[i * 8][1] + b, q = x(z, y); return V(q * cos(e) - y * sin(e), f.h / 10 + q * sin(e) + y * cos(e), z); } })); }
  const r = f.d / 200 * (f.gestell === 'saeule' ? 1.7 : 1), B = beinorte(f).at(-1), L = B ? beinlinie(f, B) : u => [f.t / 20, .3 + (unterkante(f) - .3) * u, 0], R = new Vector3(1, 0, 0).applyQuaternion(S.k.quaternion).setY(0).normalize(), pr = profil(f); return Array.from({ length: 7 }, (_, i) => ({ i, o: a => V(...L(i / 6)).addScaledVector(R, r * pr(i / 6) + a) }));
}
function punkte() {
  const an = art === 'frei' && A.TEILF[fw].zieh && $('karte').hidden && !S.fahrt, O = an ? punktOrte() : []; for (let i = 0; i < 16; i++) { const e = pkt[i] ||= neuerPunkt(i); e.hidden = !O[i]; if (!O[i]) continue; const p = S.punktBild(O[i].o(0, 0)); e.style.transform = `translate(${p.x}px,${p.y}px)`; }
}
function neuerPunkt(i) {
  const e = $('griffe').appendChild(Object.assign(document.createElement('div'), { className: 'punkt' })); e.addEventListener('touchmove', t => t.cancelable && t.preventDefault(), { passive: false });
  e.onpointerdown = t => { ton.start(); e.setPointerCapture(t.pointerId); e.classList.add('zieht'); merke(); zieht = true; const q = punktOrte()[i], p = S.punktBild(q.o(0, 0)), a = S.punktBild(q.o(.1, 0)), b = fw === 'bp' ? p : S.punktBild(q.o(0, .1)); zp = { x: t.clientX, y: t.clientY, A: [(a.x - p.x) * 10, (a.y - p.y) * 10], B: [(b.x - p.x) * 10, (b.y - p.y) * 10], v: f[fw] ? f[fw].map(w => Array.isArray(w) ? [...w] : w) : fw === 'bp' ? Array.from({ length: 7 }, (_, j) => profil(f)(j / 6)) : leer() }; };
  e.onpointermove = t => { if (!zp) return; const dx = t.clientX - zp.x, dy = t.clientY - zp.y, { A: a, B: b, v } = zp; if (fw === 'bp') { const w = (dx * a[0] + dy * a[1]) / (a[0] ** 2 + a[1] ** 2), n = [...v]; n[i] = klemme(v[i] + w / (f.d / 200 * (f.gestell === 'saeule' ? 1.7 : 1)), .3, 2.2); setzeF('bp', n); return; }
    const D = a[0] * b[1] - a[1] * b[0]; if (abs(D) < 1) return; const da = (dx * b[1] - dy * b[0]) / D, db = (a[0] * dy - a[1] * dx) / D, L = lehnmass(f), [BB, HH] = fw === 'sv' ? [f.b / 20, f.t / 10 + .35] : [L.B, L.o - L.unten], n = v.map(w => [...w]), m = (K - i) % K; for (const s of [1, .75, .5, .25]) { n[i] = [klemme(v[i][0] + da * s / BB, -.8, .6), klemme(v[i][1] + db * s / HH, -.6, .5)]; if (spiegel) { if (m === i) n[i][0] = 0; else n[m] = [-n[i][0], n[i][1]]; } if (setzeF(fw, n)) break; } };
  e.onpointerup = e.onpointercancel = () => { zp = null; zieht = false; e.classList.remove('zieht'); zeige(); }; return e;
}

// ---------- Bedienung ----------
$('haupt').prepend($('zurueck')); $('los').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck; $('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
$('wahl').onclick = e => { const b = e.target.closest('button'); if (!b) return; ton.start(); if (art === 'frei') { fw = b.dataset.k; blick(); } else wahl = b.dataset.k; b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); zeige(); }; $('stoffe').onclick = e => { if (art === 'frei') return waehleF(e); const b = e.target.closest('button'); if (!b) return; ton.start(); const w = b.dataset.w; c[wahl] = wahl === 'stoff' ? w : +w; neu = true; ton.ping(420, .12, .1, 'triangle'); };
$('gruppen').onclick = e => { const b = e.target.closest('button'); if (b) { ton.start(); gruppeW(b.dataset.g); } }; $('rueck').onclick = rueck; $('mensch').onclick = () => { ton.start(); puppeDa = !puppeDa; $('mensch').setAttribute('aria-pressed', puppeDa); if (puppeDa && A.TEILF[fw].zieh) fw = A.liste(f, gruppe)[0]; blick(); zeige(); };
$('stoffe').addEventListener('input', e => { if (e.target.type !== 'color') return; if (!zieht) merke(); zieht = true; f[fw] = e.target.value; neu = true; }); $('stoffe').addEventListener('change', () => { zieht = false; zeige(); });
$('reg').oninput = () => { if (art === 'frei') { if (!zieht) merke(); zieht = true; const [a, b] = A.weite(fw), v = a + +$('reg').value / 1000 * (b - a); setzeF(fw, A.GANZ.includes(fw) ? round(v) : v); return; } zieht = true; zeigen = null; const k = wahl, [a, b] = grenze(k); if (+$('reg').value > 0 || art !== 'last') gezogen = true; setze(k, a + +$('reg').value / 1000 * (b - a)); }; $('reg').onchange = $('reg').onpointerup = () => { zieht = false; zeige(); };
// Zeilen zum Wischen gehen auch mit Rad und Maus. Am Rand verblasst die Zeile, solange dort noch etwas kommt
const rand = e => { e.classList.toggle('li', e.scrollLeft > 4); e.classList.toggle('re', e.scrollLeft < e.scrollWidth - e.clientWidth - 4); };
for (const e of [$('gruppen'), $('wahl'), $('stoffe')]) { let m = null, zog = false; e.addEventListener('scroll', () => rand(e), { passive: true }); e.addEventListener('wheel', w => { if (e.scrollWidth <= e.clientWidth + 1) return; w.preventDefault(); e.scrollLeft += w.deltaY + w.deltaX; }, { passive: false }); e.addEventListener('pointerdown', p => { zog = false; m = p.pointerType === 'mouse' ? [p.clientX, e.scrollLeft] : null; }); addEventListener('pointermove', p => { if (!m) return; const d = p.clientX - m[0]; if (abs(d) > 7) zog = true; if (zog) e.scrollLeft = m[1] - d; }); addEventListener('pointerup', () => { m = null; }); e.addEventListener('click', c => { if (zog) { c.stopPropagation(); c.preventDefault(); zog = false; } }, true); }
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) $('karte').classList.contains('ende') ? zu() : abschluss(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false }); document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
{ const g = $('gl'), P = new Map(); let tipp = null; g.addEventListener('pointerdown', e => { tipp = P.size ? null : [e.clientX, e.clientY, performance.now()]; P.set(e.pointerId, [e.clientX, e.clientY]); g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (P.size === 2) { const q = [...P.entries()].find(([i]) => i !== e.pointerId)[1], v = hypot(p[0] - q[0], p[1] - q[1]), n = hypot(e.clientX - q[0], e.clientY - q[1]); if (v > 5) S.zoom = klemme(S.zoom * n / v, .6, 3.5); } else if (!S.fahrt) { S.dreh.a -= dx * .008; S.dreh.b = klemme(S.dreh.b + dy * .005, -.12, 1.1); } P.set(e.pointerId, [e.clientX, e.clientY]); });
  const aus = e => P.delete(e.pointerId); g.addEventListener('pointerup', e => { aus(e); if (art !== 'frei' || !tipp || S.fahrt || hypot(e.clientX - tipp[0], e.clientY - tipp[1]) > 9 || performance.now() - tipp[2] > 600) return; const t = S.teilBei(e.clientX, e.clientY); if (t) { ton.start(); gruppeW({ gestell: 'beine' }[t] || t); } }); g.addEventListener('pointercancel', aus); g.addEventListener('wheel', e => { e.preventDefault(); S.zoom = klemme(S.zoom * exp(-e.deltaY * .0012), .6, 3.5); }, { passive: false }); }

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); S.setze(c, H); neu = false; $('los').disabled = false; zeige(false); Object.assign(F, frei); if (location.hash === '#frei') { S.hub = 26; direkt = true; freiStart(A.VORLAGEN.kueche[1]); S.fahr('frei', 0); } requestAnimationFrame(frame);
