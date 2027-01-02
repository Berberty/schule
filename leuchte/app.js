// Ablauf: Licht an, es blendet, Schirm umbauen, frei gestalten, dazwischen ausprobieren. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { Vector3 } from '../saturn-v/lib/three.module.min.js';
import { auftritt } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { N, pruefe, baubar, klemme, grenze, platz as stelle, inRaum, haengt, liegt, oben } from './masse.js';
import * as M from './masse.js';
import * as A from './atelier.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, random, PI, sin, cos } = Math, NB = '\u00a0', G = PI / 180, ton = new Ton(), V = (x, y, z) => new Vector3(x, y, z), komma = (x, n = 1) => x.toFixed(n).replace('.', ',');
let S, art = 'start', f = JSON.parse(JSON.stringify(A.ANFANG)), pr = pruefe(f), gruppe = 'vorlage', fw = 'vorlage', neu = true, zieht = false, fein = 1; const gemerkt = [], zuletzt = {}, regal = []; let ideen = [], ideenVon = ''; const Z = { kipp: 0 }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;
// Kippen: w Winkel (Bogenmaß), v Geschwindigkeit, um: liegt am Boden
const K = { w: 0, v: 0, um: false, ruht: true };
const probe = () => art === 'frei' && gruppe === 'probe' ? fw : '', zahl = (x, n = 1) => x.toFixed(n).replace('.', ',');

// ---------- Sätze ----------
const schwing = () => 2 * PI * Math.sqrt(-pr.B.P[1] / 10 / 9.81);
function inhalt() {                                                             // [Satz, gelb, blau]
  if (art === 'start') return ['Schalte die Leuchte ein. Kann die Puppe gut lesen?', 'Licht an', 'Frei gestalten'];
  if (art === 'erst') return ['Mit ihren Augen: Das blendet! Die Birne ist zu sehen.', 'Schirm umbauen'];
  const p = probe(); let s = fw === 'regal' ? regal.length ? regal.length + (regal.length > 1 ? ' Leuchten' : ' Leuchte') + ' im Regal, solange die Seite offen ist.' : 'Stell deine Leuchte ins Regal und bau die nächste!' : A.satz(f, pr, fw);
  if (p === 'auge') s = S && !S.zielAn ? 'Das Licht ist aus.' : A.leseSatz(pr); if (p === 'zimmer') s = f.loch !== 'ohne' ? 'Die Löcher malen ihr Muster an die Wand.' : 'So verteilt sich das Licht im Zimmer.';
  if (p === 'kipp') s = haengt(f) ? K.ruht ? 'Zieh sie am Faden zur Seite und lass los!' : `Hin und her dauert rund ${zahl(schwing())} Sekunden.` : K.um ? 'Umgefallen! Zieh am Regler, dann steht sie wieder.' : zieht ? K.w / G > pr.S.winkel ? 'Jetzt kippt sie, wenn du loslässt!' : 'Noch kommt sie zurück.' : K.ruht ? `Sie kippt erst bei ${round(pr.S.winkel)}°. Zieh am Faden!` : 'Sie wackelt und bleibt stehen.';
  return [s, 'Zum Schluss', 'Würfeln'];
}
let satzJetzt = '', stand = '';
const setzeT = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
function zeige(auf) {
  const [s, gold = '', blau = ''] = inhalt(), e = $('los'), n = $('noch'); if (s !== satzJetzt) { satzJetzt = s; $('satz').innerHTML = `<p>${s}</p>`; } const war = e.style.visibility; e.textContent = gold || NB; e.style.visibility = gold ? '' : 'hidden'; n.textContent = blau; n.hidden = !blau; document.body.classList.toggle('idle', art === 'start'); $('zurueck').hidden = art === 'start'; document.body.classList.toggle('frei', art === 'frei'); $('gruppen').hidden = $('werkzeug').hidden = $('ampel').hidden = art !== 'frei';
  if (art === 'frei') { zeigeFrei(); const h = `<span class="${pr.hell ? 'gut' : ''}">Hell</span><span class="${pr.blendet ? '' : 'gut'}">Blendfrei</span><span class="${pr.fest ? 'gut' : ''}">Standfest</span><b style="color:#fff">${round(pr.lux / 10) * 10}${NB}lx</b>`; if ($('ampel').innerHTML !== h) $('ampel').innerHTML = h; } else { $('wahl').hidden = $('rs').hidden = $('stoffe').hidden = true; }
  $('schalter').setAttribute('aria-pressed', !!S?.zielAn); weit($('unten'), { start: 0, erst: .3, frei: .8 }[art] ?? null); platz(); if (gold && war === 'hidden' && auf !== false && !zieht) auftritt(e);
}
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = art === 'start' && !quer && ti.height ? ti.bottom + 12 : flach ? 10 : 56; let r = quer ? u.left : w; if (quer && !flach && art === 'frei') { const q = $('werkzeug').getBoundingClientRect(); if (q.width && q.right < u.left) r = q.left; } let d = quer ? h - 10 : u.top - 8;
  if (k) { if (quer) r = min(r, k.left); else d = min(d, max(k.top - 6, o + 110)); } if (art === 'frei' && !quer) d -= $('ampel').offsetHeight + 8; frei = { x: l + 6, y: o, w: max(180, r - l - 12), h: max(110, d - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); neu = true; });
const geh = (a, auf) => { art = a; zeige(auf); };

// ---------- Atelier ----------
const merke = () => { const s = JSON.stringify(f); if (gemerkt.at(-1) !== s) gemerkt.push(s); if (gemerkt.length > 80) gemerkt.shift(); };
function rueck() { ruhig(); ton.start(); const s = JSON.stringify(f); while (gemerkt.length && gemerkt.at(-1) === s) gemerkt.pop(); if (!gemerkt.length) return; f = JSON.parse(gemerkt.pop()); geaendert(); sortiere(); blick(); ton.ping(330, .1, .1, 'triangle'); zeige(); }
function geaendert() { neu = true; pr = pruefe(f, zieht ? pr : null); }
function setzeF(k, v) { const n = A.passe(f, k, v); if (!n || !baubar(n)) return false; f = n; geaendert(); return true; }
const ruhig = () => { Z.kipp = 0; Object.assign(K, { w: 0, v: 0, um: false, ruht: true }); S.neige(0); };
const SICHT = { auge: 'auge', kipp: 'kipp', zimmer: 'zimmer', v: 'linie', g: 'zieh', loch: 'zimmer', fuss: 'fuss', fm: 'fuss', fb: 'fuss', lm: 'ganz', ke: 'ganz', ab: 'ganz', art: 'ganz', vorlage: 'ganz', regal: 'ganz', variante: 'ganz' };
function blick(d = .9) { const z = art === 'start' ? 'ganz' : art === 'erst' ? 'auge' : SICHT[fw] || { schirm: 'kopf', material: 'kopf' }[gruppe] || 'lampe'; S.probe(probe() === 'kipp' ? 'kipp' : 'lesen'); S.ohne(art === 'frei' && f.art === 'steh' && ['v', 'g'].includes(fw)); if (S.ziel !== z || ['v', 'g'].includes(fw) && abs(S.dreh.a) + abs(S.dreh.b) > .01) S.fahr(z, d); }
function waehle(k) { if (k !== fw) ruhig(); fw = k; blick(); zeige(); }
const gruppen = () => Object.keys(A.GRUPPE).filter(g => A.liste(f, g).length);
function gruppeW(g) { if (g === gruppe || !A.liste(f, g).length) return; zuletzt[gruppe] = fw; gruppe = g; ruhig(); const L = A.liste(f, g); fw = L.includes(zuletzt[g]) && !A.TEILF[zuletzt[g]].zieh ? zuletzt[g] : A.TEILF[L[0]].zieh ? L[1] : L[0]; blick(); zeige(); }
const sortiere = () => { if (!A.liste(f, gruppe).length) gruppe = 'form'; const L = A.liste(f, gruppe); if (!L.includes(fw)) fw = L[0]; };
function wuerfeln() { merke(); f = A.wuerfeln(); geaendert(); ruhig(); for (let i = 0; i < 3; i++) ton.ping(260 + random() * 200, .06, .15, 'square', .5); sortiere(); if (A.TEILF[fw].zieh) fw = A.liste(f, gruppe)[1]; blick(); zeige(); }
function zeigeFrei() {
  sortiere(); const L = A.liste(f, gruppe), T = A.TEILF[fw], G_ = $('gruppen'), W = $('wahl'); if (!G_.firstChild) G_.innerHTML = Object.entries(A.GRUPPE).map(([k, n]) => `<button data-g="${k}">${n}</button>`).join(''); for (const b of G_.children) b.hidden = !A.liste(f, b.dataset.g).length; for (const b of G_.children) b.setAttribute('aria-pressed', b.dataset.g === gruppe);
  W.hidden = L.length < 2; if (W.dataset.l !== L.join()) { const links = W.scrollLeft, selbe = W.dataset.g === gruppe; W.dataset.l = L.join(); W.dataset.g = gruppe; W.innerHTML = L.map(x => `<button data-k="${x}">${A.TEILF[x].n}</button>`).join(''); W.scrollLeft = selbe ? links : 0; const d = [...W.children].find(b => b.dataset.k === fw); if (d && (d.offsetLeft < W.scrollLeft || d.offsetLeft + d.offsetWidth > W.scrollLeft + W.clientWidth)) W.scrollLeft = d.offsetLeft - W.clientWidth / 2 + d.offsetWidth / 2; } for (const b of W.children) b.setAttribute('aria-pressed', b.dataset.k === fw);
  const R = !!T.w; $('rs').hidden = !R; $('stoffe').hidden = R; $('rs').querySelector('.schieb').hidden = true; if (R) { const [a, b] = A.weite(f, fw), v = T.probe ? Z[fw] : f[fw]; setzeT('rl', T.probe ? 'Ziehen' : T.n); setzeT('wo', T.w(v)); if (!zieht) $('reg').value = round((v - a) / (b - a) * 1000); $('reg').setAttribute('aria-valuetext', T.w(v)); return raender(); }
  if (fw === 'variante' && (!ideen.length || ideenVon !== JSON.stringify(f))) { ideen = A.varianten(f); ideenVon = JSON.stringify(f); } const st = $('stoffe'), k = fw + gruppe + (fw === 'variante' ? ideenVon + ideen.nr : fw === 'regal' ? regal.length : ''); if (st.dataset.s !== k) { st.dataset.s = k; st.scrollLeft = 0; st.className = 'reihe ' + (T.zieh || T.knopf ? 'zieh' : T.farbe ? 'farben' : ''); const bild = (w, n) => `<button class="bild" data-w="${w}"><canvas width="168" height="132"></canvas>${n}</button>`;
    st.innerHTML = fw === 'variante' ? '<button data-z="misch">Andere Ideen</button>' + ideen.map((_, i) => bild(i, '')).join('') : fw === 'regal' ? '<button data-z="merk">Ins Regal stellen</button>' + regal.map((_, i) => bild(i, 'Nr. ' + (i + 1))).join('') : fw === 'vorlage' ? Object.entries(A.VORLAGEN).map(([w, [n]]) => bild(w, n)).join('') : T.knopf ? '<button data-z="licht">Licht aus</button>' : T.zieh ? '<button data-z="neu">Zurücksetzen</button>' : T.bild ? T.k.map(([w, n]) => bild(w, n)).join('') : Object.entries(A.FARBEN).map(([a, n]) => `<button class="farbe" data-w="${a}" aria-label="${n}" style="background:radial-gradient(circle at 34% 28%,#fff9 0 5%,#fff0 26%),${a}"></button>`).join('') + '<label class="farbe eigen" aria-label="Eigene Farbe"><input type="color"></label>'; const an = st.querySelector(`[data-w="${f[fw]}"]`); if (an) st.scrollLeft = max(0, an.offsetLeft - st.clientWidth / 2 + 30); }
  if (T.knopf) setzeB(st.firstChild, S.zielAn ? 'Licht ausschalten' : 'Licht einschalten'); raender(); for (const b of st.children) if (!b.dataset.z) b.setAttribute('aria-pressed', b.classList.contains('eigen') ? !st.querySelector(`button[data-w="${f[fw]}"]`) : !['vorlage', 'variante', 'regal'].includes(fw) && b.dataset.w === String(f[fw]));
}
const setzeB = (b, t) => { if (b.textContent !== t) b.textContent = t; }, raender = () => { for (const i of ['gruppen', 'wahl', 'stoffe']) rand($(i)); };
// je Bild höchstens ein Vorschaubild, damit nichts stockt
function bilder() { if (art !== 'frei' || zieht || S.fahrt || $('stoffe').hidden || !A.TEILF[fw].bild) return; for (const b of $('stoffe').children) { if (!b.dataset.w) continue; const o = fw === 'variante' ? ideen[b.dataset.w] : fw === 'regal' ? regal[b.dataset.w] : fw === 'vorlage' ? A.VORLAGEN[b.dataset.w][1] : A.passe(f, fw, b.dataset.w) || f, k = JSON.stringify(o); if (b.dataset.b === k) continue; b.dataset.b = k; S.bildchen(o, b.querySelector('canvas'), { fuss: 'fuss', fm: 'fuss', mat: 'kopf', loch: 'kopf', eck: 'kopf', deck: 'kopf', bf: 'kopf' }[fw] || 'ganz'); return; } }
function waehleF(e) {
  const b = e.target.closest('button'); if (!b) return; ton.start(); if (b.dataset.z === 'licht') return schalte(); if (b.dataset.z === 'misch') { ideen = A.varianten(f); ideen.nr = random(); ton.ping(380, .08, .1, 'triangle'); return zeige(); } if (b.dataset.z === 'merk') { const s = JSON.stringify(f); if (!regal.some(r => JSON.stringify(r) === s)) { regal.unshift(JSON.parse(s)); if (regal.length > 12) regal.pop(); } ton.ping(520, .12, .12, 'triangle'); return zeige(); } merke(); if (fw === 'variante' || fw === 'regal') { f = JSON.parse(JSON.stringify((fw === 'regal' ? regal : ideen)[b.dataset.w])); geaendert(); } else if (b.dataset.z) { const V = { gelenk: 'gelenk', haenge: 'haenge', steh: f.stf === 'bogen' ? 'bogen' : 'drei', tisch: 'tisch' }[f.art], c = A.VORLAGEN[V][1]; if (fw === 'v') f.v = [...c.v]; else f = A.richte({ ...f, ...Object.fromEntries(['sth', 'bg', 'ab', 'a1', 'a2', 'w1', 'w2', 'hh', 'nk', 'sb', 'sh'].map(k => [k, c[k]])) }) || f; geaendert(); } else if (fw === 'vorlage') { f = JSON.parse(JSON.stringify(A.VORLAGEN[b.dataset.w][1])); geaendert(); } else if (!setzeF(fw, b.dataset.w)) ton.ping(180, .1, .08, 'triangle'); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); ton.ping(420, .12, .1, 'triangle'); blick(); zeige();
}
function schalte(an = !S.zielAn) { ton.start(); S.zielAn = an ? 1 : 0; ton.stoss('schlag', .12); ton.ping(an ? 620 : 420, .03, .12, 'square'); zeige(); }
function freiStart(g, k) { gemerkt.length = 0; S.zielAn = 1; gruppe = g; fw = k; art = 'frei'; blick(1.1); zeige(); }
function los() { if ($('los').style.visibility === 'hidden') return; ton.start(); if (art === 'start') { art = 'erst'; blick(1.3); return schalte(true); } if (art === 'erst') return freiStart('schirm', 'sh'); abschluss(); }
function noch() { if ($('noch').hidden) return; ton.start(); if (art === 'start') { f = JSON.parse(JSON.stringify(A.VORLAGEN.tisch[1])); geaendert(); return freiStart('vorlage', 'vorlage'); } wuerfeln(); }
function zurueck() { ton.start(); if (!$('karte').hidden) return zu(); ruhig(); f = JSON.parse(JSON.stringify(A.ANFANG)); geaendert(); art = 'start'; gruppe = fw = 'vorlage'; S.probe('lesen'); S.zielAn = 0; S.fahr('ganz', .8); zeige(); }

// ---------- Karten ----------
const SCHLUSS = { frage: 'Was macht eine Leuchte gut?', antwort: 'Licht auf dem Buch, nicht im Auge, und ein fester Stand.', punkte: [['<path d="M15 6h18l7 17H8z"/><path d="M14 29l-4 13M24 29v13M34 29l4 13" stroke="#ffc52e"/>', 'Der Schirm lenkt das Licht dorthin, wo du es brauchst.'], ['<path d="M5 26q19-18 38 0-19 16-38 0z"/><circle cx="24" cy="25" r="5"/><path d="M8 8l32 34" stroke="#ff9d4a"/>', 'Wer die Birne nicht sieht, wird nicht geblendet.'], ['<path d="M24 6v28M10 42h28M16 34h16"/><path d="M34 12q8 8 4 18M33 26l5 5 5-5" stroke="#7ff0a8"/>', 'Ein breiter, schwerer Fuß hält sie aufrecht.']], mehr: [['lampe', 'Lampe oder Leuchte?'], ['echt', 'Was ist belegt?']] };
function abschluss() { ton.gut(); ruhig(); if (gruppe === 'probe' || A.TEILF[fw].zieh) gruppe = fw = 'vorlage'; S.zielAn = 1; S.probe('lesen'); S.fahr('ganz', .8); zeige(false); oeffne($('karte'), SCHLUSS, { zurueck: zu, fertig: heim, echt, lampe }); platz(); }
function zu() { $('karte').hidden = true; $('karte').classList.remove('ende'); document.body.classList.remove('tafelauf'); zeige(); }
function tafel(titel, text) { const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.setAttribute('aria-label', titel); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${text}<div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.scrollTop = 0; k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = abschluss; platz(); k.focus({ preventScroll: true }); }
const lampe = () => tafel('Lampe oder Leuchte?', '<p>Fachleute unterscheiden: Die Lampe ist nur das Teil, das leuchtet, also die Birne. Das ganze Gerät mit Schirm, Ständer und Fuß heißt Leuchte.</p><p>Im Alltag sagen die meisten zu beidem Lampe. Das versteht jeder.</p><p>Wie viel Licht eine Lampe abgibt, misst man in Lumen. Wie viel davon auf dem Buch ankommt, misst man in Lux. Ein guter Schirm macht aus denselben Lumen mehr Lux.</p>');
const echt = () => tafel('Was ist belegt?', '<p>500 Lux: So hell soll es nach den Regeln für Arbeitsstätten am Schreibtisch im Büro sein. Zum gemütlichen Lesen reicht vielen weniger.</p><p>Licht: Wir rechnen das direkte Licht, das Licht vom Schirm und ein wenig Licht von den Wänden. Wie gut Stoff, Papier und Metall das Licht weitergeben, ist geschätzt.</p><p>Blenden: Es zählt, ob die Puppe die helle Birne sieht. Die Grenze haben wir selbst gewählt.</p><p>Standfest: Die Leuchte darf sich um mindestens 10 Grad neigen. Auch das ist unsere eigene Grenze. Das Gewicht ist aus Form und Material geschätzt.</p><p>Alle Leuchten sind selbst entworfen.</p>');

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; bewege(min(.05, ganz)); male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
const ruck = (x, z, v, dt) => abs(z - x) < v * dt ? z : x + Math.sign(z - x) * v * dt;
function bewege(dt) {
  const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; S.still = zieht && !!zp;
  if (neu) { neu = false; fein = zieht ? .4 : 1; S.setze(f, fein, pr); } else if (fein < 1 && !zieht) { fein = 1; pr = pruefe(f); S.setze(f, 1, pr); }
  if (probe() === 'kipp') kippe(dt); S.lauf(dt); const s = inhalt().join() + [fw, gruppe, art, regal.length, S.zielAn, Z.kipp, zieht].join() + JSON.stringify(f); if (s !== stand) { stand = s; zeige(); }
}
// Ziehen am Faden, loslassen: Unter der Grenze fällt sie zurück und wackelt aus, darüber fällt sie um. An der Decke pendelt sie
function kippe(dt) {
  const h = haengt(f), al = pr.S.winkel * G, w0 = K.w; if (zieht) { K.um = false; K.ruht = false; K.v = 0; K.w = ruck(K.w, Z.kipp * 40 * G, 1.6, dt); } else if (!K.ruht && !K.um) for (let i = 0; i < 8; i++) {
    const d = dt / 8; if (h) { K.v += (-9.81 / (-pr.B.P[1] / 10) * sin(K.w) - .28 * K.v) * d; K.w += K.v * d; if (abs(K.w) + abs(K.v) < .012) { K.w = K.v = 0; K.ruht = true; } continue; }
    const hoch = max(.06, hypot(pr.S.y, pr.S.r) / 10), a = abs(K.w), z = K.w < 0 ? -1 : 1; K.v += -z * 9.81 / 1.35 / hoch * sin(al - a) * d; const n = K.w + K.v * d; if (a < al && n * K.w < 0) { K.v *= .55; ton.stoss('schlag', min(.35, abs(K.v) * .25)); } K.w = n; if (abs(K.w) < .006 && abs(K.v) < .25) { K.w = K.v = 0; K.ruht = true; break; } const ende = liegt(f, pr.B, pr.S); if (abs(K.w) > ende) { K.w = ende * z; K.v = 0; K.um = true; ton.stoss('schlag', .8); navigator.vibrate?.(40); break; } }
  if (K.w !== w0 || S.w !== K.w) S.neige(K.w); S.zug(zieht || !K.ruht && zieht);
}
// ---------- Schilder und Anfasser ----------
const sch = {}, pkt = []; let zp = null;
function schilder() {
  const o = {}, p = probe(); if (!S.fahrt && $('karte').hidden && p === 'kipp' && !K.ruht && !K.um) o.w = [S.punktBild(S.welt([pr.B.P[0], pr.B.P[1] + (haengt(f) ? -pr.B.sh - .9 : 0), 0])), 'zahl' + (!haengt(f) && abs(K.w) / G > pr.S.winkel ? ' ruf' : ''), round(abs(K.w) / G) + '°'];
  for (const n in o) sch[n] ||= $('schilder').appendChild(Object.assign(document.createElement('div'), { className: 'sch' })); for (const n in sch) { const e = sch[n], q = o[n]; e.hidden = !q; if (!q) continue; e.className = 'sch ' + q[1]; if (e.textContent !== q[2]) e.textContent = q[2]; const w = e.offsetWidth / 2 + 6; e.style.transform = `translate(${max(w, min(innerWidth - w, q[0].x))}px,${max(F.y + 14, min(F.y + F.h - 14, q[0].y))}px) translate(-50%,-50%)`; } punkte();
}
// Ziehen: jeder Punkt gehört zu ein oder zwei Maßen. Welche Maße ihn unter den Finger bringen, sucht ein kleines Näherungsverfahren
const hol = (c, k) => k[0] === 'v' && k.length > 1 && k !== 'vv' && !(k in c) ? c.v[+k.slice(1)] : c[k], setz = (c, k, x) => k in c ? { ...c, [k]: klemme(x, ...grenze(c, k)) } : { ...c, v: c.v.map((w, j) => j === +k.slice(1) ? klemme(x, .1, 1.5) : w) };
const amOrt = h => c => { const B = M.bau(c); return inRaum(stelle(c), h(B, c)); };
function punktListe() {
  if (fw === 'v') return Array.from({ length: N }, (_, i) => ({ an: amOrt(B => B.P3(i / (N - 1), 0)), k: ['v' + i] })); const fussP = { an: amOrt((B, c) => [-c.fb / 20, 0, 0]), k: ['fb'] }, rand = { an: amOrt(B => B.P3(1, 0)), k: ['sb', 'sh'] }; if (haengt(f)) return [{ an: amOrt(B => B.P3(0, 0)), k: ['hh'] }, rand];
  if (f.art === 'gelenk') return [{ an: amOrt(B => B.weg[1]), k: ['w1', 'a1'] }, { an: amOrt(B => B.weg[2]), k: ['w2', 'a2'] }, { an: amOrt(B => B.P3(1, 0)), k: ['nk', 'sb'] }, fussP]; if (f.stf === 'bogen') return [{ an: amOrt(B => B.ende), k: ['bg', 'sth'] }, rand, fussP]; return [{ an: amOrt(B => B.P3(0, PI)), k: ['sth'] }, rand, fussP];
}
function punkte() { const an = art === 'frei' && A.TEILF[fw].zieh && $('karte').hidden && !S.fahrt, O = an ? punktListe() : []; for (let i = 0; i < N; i++) { const e = pkt[i] ||= neuerPunkt(i); e.hidden = !O[i]; if (!O[i]) continue; const p = S.punktBild(V(...O[i].an(f))); e.style.transform = `translate(${p.x}px,${p.y}px)`; } }
function neuerPunkt(i) {
  const e = $('griffe').appendChild(Object.assign(document.createElement('div'), { className: 'punkt' })); e.addEventListener('touchmove', t => t.cancelable && t.preventDefault(), { passive: false });
  e.onpointerdown = t => { const q = punktListe()[i]; if (!q) return; ton.start(); e.setPointerCapture(t.pointerId); e.classList.add('zieht'); merke(); zieht = true; const a = S.punktBild(V(...q.an(f))); zp = { dx: a.x - t.clientX, dy: a.y - t.clientY, q }; };
  e.onpointermove = t => { if (!zp) return; const { q } = zp, X = t.clientX + zp.dx, Y = t.clientY + zp.dy, ort = c => S.punktBild(V(...q.an(c))); let c = f; for (let r = 0; r < 3; r++) { const p = ort(c), J = q.k.map(k => { const [a, b] = k in c ? grenze(c, k) : [.1, 1.5], x = hol(c, k), d = (b - a) * .01 * (x > (a + b) / 2 ? -1 : 1), n = ort(setz(c, k, x + d)); return [(n.x - p.x) / d, (n.y - p.y) / d, (b - a) ** -2 * 4]; }), ex = X - p.x, ey = Y - p.y, [u, v] = J; let s; if (!v) s = [(u[0] * ex + u[1] * ey) / (u[0] ** 2 + u[1] ** 2 + u[2])]; else { const A_ = u[0] ** 2 + u[1] ** 2 + u[2], B_ = u[0] * v[0] + u[1] * v[1], C_ = v[0] ** 2 + v[1] ** 2 + v[2], D = A_ * C_ - B_ * B_, g = u[0] * ex + u[1] * ey, h = v[0] * ex + v[1] * ey; s = [(C_ * g - B_ * h) / D, (A_ * h - B_ * g) / D]; } q.k.forEach((k, j) => { c = setz(c, k, hol(c, k) + s[j]); }); } if (!baubar(c)) return; f = c; geaendert(); };
  e.onpointerup = e.onpointercancel = () => { zp = null; zieht = false; e.classList.remove('zieht'); zeige(); }; return e;
}
function male() { bilder(); S.groesse(innerWidth, innerHeight, F); schilder(); S.male(); }

// ---------- Bedienung ----------
$('haupt').prepend($('zurueck')); $('los').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck; $('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
$('wahl').onclick = e => { const b = e.target.closest('button'); if (!b) return; ton.start(); waehle(b.dataset.k); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }; $('stoffe').onclick = waehleF;
$('gruppen').onclick = e => { const b = e.target.closest('button'); if (b) { ton.start(); gruppeW(b.dataset.g); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } }; $('rueck').onclick = rueck; $('schalter').onclick = () => schalte();
$('stoffe').addEventListener('input', e => { if (e.target.type !== 'color') return; if (!zieht) merke(); zieht = true; setzeF(fw, e.target.value); }); $('stoffe').addEventListener('change', () => { zieht = false; zeige(); });
$('reg').oninput = () => { const [a, b] = A.weite(f, fw), v = a + +$('reg').value / 1000 * (b - a); if (A.TEILF[fw].probe) { Z[fw] = v; zieht = true; return; } if (!zieht) merke(); zieht = true; setzeF(fw, A.GANZ.includes(fw) ? round(v) : v); }; $('reg').onchange = $('reg').onpointerup = () => { zieht = false; Z.kipp = 0; zeige(); };
// Zeilen zum Wischen gehen auch mit Rad und Maus. Am Rand verblasst die Zeile, solange dort noch etwas kommt
const rand = e => { e.classList.toggle('li', e.scrollLeft > 4); e.classList.toggle('re', e.scrollLeft < e.scrollWidth - e.clientWidth - 4); };
for (const e of [$('gruppen'), $('wahl'), $('stoffe')]) { let m = null, zog = false; e.addEventListener('scroll', () => rand(e), { passive: true }); e.addEventListener('wheel', w => { if (e.scrollWidth <= e.clientWidth + 1) return; w.preventDefault(); e.scrollLeft += w.deltaY + w.deltaX; }, { passive: false }); e.addEventListener('pointerdown', p => { zog = false; m = p.pointerType === 'mouse' ? [p.clientX, e.scrollLeft] : null; }); addEventListener('pointermove', p => { if (!m) return; const d = p.clientX - m[0]; if (abs(d) > 7) zog = true; if (zog) e.scrollLeft = m[1] - d; }); addEventListener('pointerup', () => { m = null; }); e.addEventListener('click', c => { if (zog) { c.stopPropagation(); c.preventDefault(); zog = false; } }, true); }
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) $('karte').classList.contains('ende') ? zu() : abschluss(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false }); document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
{ const g = $('gl'), P = new Map(); let tipp = null; g.addEventListener('pointerdown', e => { tipp = P.size ? null : [e.clientX, e.clientY, performance.now()]; P.set(e.pointerId, [e.clientX, e.clientY]); g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (P.size === 2) { const q = [...P.entries()].find(([i]) => i !== e.pointerId)[1], v = hypot(p[0] - q[0], p[1] - q[1]), n = hypot(e.clientX - q[0], e.clientY - q[1]); if (v > 5) S.zoom = klemme(S.zoom * n / v, .6, 3.5); } else if (!S.fahrt) { S.dreh.a -= dx * .008; S.dreh.b = klemme(S.dreh.b + dy * .005, -.5, 1.1); } P.set(e.pointerId, [e.clientX, e.clientY]); });
  const aus = e => P.delete(e.pointerId); g.addEventListener('pointerup', e => { aus(e); if (art !== 'frei' || gruppe === 'probe' || !tipp || S.fahrt || hypot(e.clientX - tipp[0], e.clientY - tipp[1]) > 9 || performance.now() - tipp[2] > 600) return; const t = S.teilBei(e.clientX, e.clientY); if (t) { ton.start(); gruppeW(t); } }); g.addEventListener('pointercancel', aus); g.addEventListener('wheel', e => { e.preventDefault(); S.zoom = klemme(S.zoom * exp(-e.deltaY * .0012), .6, 3.5); }, { passive: false }); }

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); S.an = S.zielAn = 0; S.setze(f, 1, pr); neu = false; $('los').disabled = false; zeige(false); Object.assign(F, frei); S.fahr('ganz', 0); if (location.hash === '#frei') { noch(); S.fahr('ganz', 0); } requestAnimationFrame(frame);
