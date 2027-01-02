// Ablauf: probesitzen, umbauen, frei gestalten, dazwischen ausprobieren. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { Vector3 } from '../saturn-v/lib/three.module.min.js';
import { auftritt } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { N, pruefe, baubar, klemme, sanft, WEITE, lehnpunkt, groessen, hoehe, hochkantGeht } from './masse.js';
import * as M from './masse.js';
import * as A from './atelier.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, random, PI, sin, cos } = Math, NB = '\u00a0', G = PI / 180, ton = new Ton(), V = (x, y, z) => new Vector3(x, y, z), komma = (x, n = 1) => x.toFixed(n).replace('.', ',');
let S, art = 'start', f = JSON.parse(JSON.stringify(A.ANFANG)), pr = pruefe(f), gruppe = 'vorlage', fw = 'vorlage', neu = true, zieht = false, fein = 1; const gemerkt = [], zuletzt = {}, regal = []; let ideen = [], ideenVon = ''; const Z = { flur: 0, hoch: 0 }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;
// Puppe: will, wo sie hin soll ('', 'sitz', 'liege'), ist, wo sie gerade ist, haengt: so hoch am Faden (dm)
const OBEN = 40; let will = '', ist = '', haengt = OBEN, steht = 0, fest = false;
const probe = () => art === 'frei' && gruppe === 'probe' ? fw : '', imFlur = () => ['flur', 'hoch'].includes(probe());

// ---------- Sätze ----------
function inhalt() {                                                             // [Satz, gelb, blau]
  if (art === 'start') return ['Weich, tief, gemütlich? Lass die Puppe probesitzen!', 'Probesitzen', 'Frei gestalten'];
  if (art === 'erst') return haengt > 0 ? ['Langsam …'] : [A.sitzSatz(pr), 'Sofa umbauen'];
  const p = probe(); let s = fw === 'regal' ? regal.length ? regal.length + (regal.length > 1 ? ' Sofas' : ' Sofa') + ' im Lager, solange die Seite offen ist.' : 'Stell dein Sofa ins Lager und bau das nächste!' : A.satz(f, pr, fw);
  if (p === 'sitz') s = will ? haengt > 0 ? 'Langsam …' : A.sitzSatz(pr) : 'Setz die Puppe auf dein Sofa!'; if (p === 'liege') s = !pr.liegen.art || will && haengt === 0 ? A.liegeSatz(pr) : will ? 'Langsam …' : 'Leg die Puppe auf dein Sofa!';
  if (p === 'flur') s = fest ? pr.ecke.a == null ? 'Zu breit für den Flur. So ein Sofa kommt in Teilen.' : pr.hoch ? 'Steckt fest! Stell es hochkant.' : 'Steckt fest! Dieses Sofa ist zu groß.' : Z.flur < .01 ? 'Der Flur ist 1,20 m breit. Schieb!' : Z.flur > .97 ? 'Geschafft, es ist um die Ecke!' : 'Passt es um die Ecke?';
  if (p === 'hoch') s = !pr.hoch ? f.plan === 'gerade' || f.plan === 'bogen' ? 'Zu lang zum Aufrichten: Die Decke ist 2,50 m hoch.' : 'Hochkant geht das nicht. So ein Sofa kommt in Teilen.' : fest ? 'Auch hochkant steckt es fest!' : Z.hoch < .01 ? 'Jetzt steht es auf der Armlehne. Schieb!' : Z.hoch > .97 ? 'Geschafft, es ist um die Ecke!' : 'Hochkant braucht es viel weniger Platz.';
  return [s, 'Zum Schluss', 'Würfeln'];
}
let satzJetzt = '', stand = '';
const setzeT = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
function zeige(auf) {
  const [s, gold = '', blau = ''] = inhalt(), e = $('los'), n = $('noch'); if (s !== satzJetzt) { satzJetzt = s; $('satz').innerHTML = `<p>${s}</p>`; } const war = e.style.visibility; e.textContent = gold || NB; e.style.visibility = gold ? '' : 'hidden'; n.textContent = blau; n.hidden = !blau; document.body.classList.toggle('idle', art === 'start'); $('zurueck').hidden = art === 'start'; document.body.classList.toggle('frei', art === 'frei'); $('gruppen').hidden = $('werkzeug').hidden = $('ampel').hidden = art !== 'frei';
  if (art === 'frei') { zeigeFrei(); const h = `<span class="${pr.gut ? 'gut' : ''}">Sitzen</span><span class="${pr.liegen.passt ? 'gut' : ''}">Liegen</span><span class="${pr.flur ? 'gut' : ''}">Flur</span><b style="color:#fff">${round(M.laenge(f))}${NB}cm</b>`; if ($('ampel').innerHTML !== h) $('ampel').innerHTML = h; } else { $('wahl').hidden = $('rs').hidden = $('stoffe').hidden = true; }
  weit($('unten'), { start: 0, erst: .3, frei: .8 }[art] ?? null); platz(); if (gold && war === 'hidden' && auf !== false && !zieht) auftritt(e);
}
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = art === 'start' && !quer && ti.height ? ti.bottom + 12 : flach ? 10 : 56; let r = quer ? u.left : w; if (quer && !flach && art === 'frei') { const q = $('werkzeug').getBoundingClientRect(); if (q.width && q.right < u.left) r = q.left; } let d = quer ? h - 10 : u.top - 8;
  if (k) { if (quer) r = min(r, k.left); else d = min(d, max(k.top - 6, o + 110)); } if (art === 'frei' && !quer) d -= $('ampel').offsetHeight + 8; frei = { x: l + 6, y: o, w: max(180, r - l - 12), h: max(110, d - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); neu = true; });
const geh = (a, auf) => { art = a; zeige(auf); };

// ---------- Atelier ----------
const merke = () => { const s = JSON.stringify(f); if (gemerkt.at(-1) !== s) gemerkt.push(s); if (gemerkt.length > 80) gemerkt.shift(); };
function rueck() { ton.start(); const s = JSON.stringify(f); while (gemerkt.length && gemerkt.at(-1) === s) gemerkt.pop(); if (!gemerkt.length) return; f = JSON.parse(gemerkt.pop()); geaendert(); if (!A.liste(f, gruppe).includes(fw)) fw = A.liste(f, gruppe)[0]; ton.ping(330, .1, .1, 'triangle'); zeige(); }
function geaendert() { neu = true; pr = pruefe(f, zieht ? pr : null); }
function setzeF(k, v) { const alt = f; f = A.TEILF[k]?.w ? { ...f, [k]: v } : A.passe(f, k, v); if (!baubar(f)) { f = alt; return false; } geaendert(); return true; }
const ruhig = () => { Z.flur = Z.hoch = 0; fest = false; };
function blick(d = .9) { const p = probe(), z = imFlur() ? 'flur' : p === 'sitz' && will ? 'sitz' : A.TEILF[fw]?.zieh && fw === 'v' ? 'linie' : art === 'erst' ? 'sitz' : 'ganz'; if (S.ziel !== z || fw === 'v' && abs(S.dreh.a) + abs(S.dreh.b) > .01) S.fahr(z, d); }
// Im Flur, beim Ziehen und bei den Ideen ist die Puppe weg, sonst bleibt sie sitzen und zeigt gleich, was sich ändert
function puppeFuer() { if (gruppe === 'probe' && !imFlur()) will = fw === 'liege' && !pr.liegen.art ? '' : fw; else if (imFlur() || gruppe === 'vorlage' || A.TEILF[fw].zieh) will = ''; }
function waehle(k) { if (k !== fw) ruhig(); fw = k; puppeFuer(); blick(); zeige(); }
function gruppeW(g) { if (g === gruppe) return; zuletzt[gruppe] = fw; gruppe = g; ruhig(); const L = A.liste(f, g); fw = L.includes(zuletzt[g]) && !A.TEILF[zuletzt[g]].zieh ? zuletzt[g] : A.TEILF[L[0]].zieh ? L[1] : L[0]; puppeFuer(); blick(); zeige(); }
function wuerfeln() { merke(); f = A.wuerfeln(); geaendert(); ruhig(); for (let i = 0; i < 3; i++) ton.ping(260 + random() * 200, .06, .15, 'square', .5); if (!A.liste(f, gruppe).includes(fw) || A.TEILF[fw].zieh) fw = A.liste(f, gruppe)[0]; blick(); zeige(); }
function zeigeFrei() {
  const L = A.liste(f, gruppe); if (!L.includes(fw)) fw = L[0]; const T = A.TEILF[fw], G_ = $('gruppen'), W = $('wahl'); if (!G_.firstChild) G_.innerHTML = Object.entries(A.GRUPPE).map(([k, n]) => `<button data-g="${k}">${n}</button>`).join(''); for (const b of G_.children) b.setAttribute('aria-pressed', b.dataset.g === gruppe);
  W.hidden = L.length < 2; if (W.dataset.l !== L.join()) { const links = W.scrollLeft, selbe = W.dataset.g === gruppe; W.dataset.l = L.join(); W.dataset.g = gruppe; W.innerHTML = L.map(x => `<button data-k="${x}">${A.TEILF[x].n}</button>`).join(''); W.scrollLeft = selbe ? links : 0; const d = [...W.children].find(b => b.dataset.k === fw); if (d && (d.offsetLeft < W.scrollLeft || d.offsetLeft + d.offsetWidth > W.scrollLeft + W.clientWidth)) W.scrollLeft = d.offsetLeft - W.clientWidth / 2 + d.offsetWidth / 2; } for (const b of W.children) b.setAttribute('aria-pressed', b.dataset.k === fw);
  const R = !!T.w; $('rs').hidden = !R; $('stoffe').hidden = R; $('rs').querySelector('.schieb').hidden = true; if (R) { const [a, b] = A.weite(fw), v = T.probe ? Z[fw] : f[fw]; setzeT('rl', T.probe ? 'Schieben' : T.n); setzeT('wo', T.w(v)); if (!zieht) $('reg').value = round((v - a) / (b - a) * 1000); $('reg').setAttribute('aria-valuetext', T.w(v)); return raender(); }
  if (fw === 'variante' && (!ideen.length || ideenVon !== JSON.stringify(f))) { ideen = A.varianten(f); ideenVon = JSON.stringify(f); } const st = $('stoffe'), k = fw + gruppe + (fw === 'variante' ? ideenVon + ideen.nr : fw === 'regal' ? regal.length : ''); if (st.dataset.s !== k) { st.dataset.s = k; st.scrollLeft = 0; st.className = 'reihe ' + (T.zieh || T.probe ? 'zieh' : T.farbe ? 'farben' : ''); const bild = (w, n) => `<button class="bild" data-w="${w}"><canvas width="168" height="132"></canvas>${n}</button>`;
    st.innerHTML = fw === 'variante' ? '<button data-z="misch">Andere Ideen</button>' + ideen.map((_, i) => bild(i, '')).join('') : fw === 'regal' ? '<button data-z="merk">Ins Lager stellen</button>' + regal.map((_, i) => bild(i, 'Nr. ' + (i + 1))).join('') : fw === 'vorlage' ? Object.entries(A.VORLAGEN).map(([w, [n]]) => bild(w, n)).join('') : T.probe ? '<button data-z="los">Hinsetzen</button>' : T.zieh ? '<button data-z="neu">Zurücksetzen</button>' : T.bild ? T.k.map(([w, n]) => bild(w, n)).join('') : Object.entries(A.FARBEN).map(([a, n]) => `<button class="farbe" data-w="${a}" aria-label="${n}" style="background:radial-gradient(circle at 34% 28%,#fff9 0 5%,#fff0 26%),${a}"></button>`).join('') + '<label class="farbe eigen" aria-label="Eigene Farbe"><input type="color"></label>'; const an = st.querySelector(`[data-w="${f[fw]}"]`); if (an) st.scrollLeft = max(0, an.offsetLeft - st.clientWidth / 2 + 30); }
  if (T.probe) setzeB(st.firstChild, will === fw ? 'Aufstehen' : fw === 'liege' ? 'Hinlegen' : 'Hinsetzen'); raender(); for (const b of st.children) if (!b.dataset.z) b.setAttribute('aria-pressed', b.classList.contains('eigen') ? !st.querySelector(`button[data-w="${f[fw]}"]`) : !['vorlage', 'variante', 'regal'].includes(fw) && b.dataset.w === String(f[fw]));
}
const setzeB = (b, t) => { if (b.textContent !== t) b.textContent = t; }, raender = () => { for (const i of ['gruppen', 'wahl', 'stoffe']) rand($(i)); };
// je Bild höchstens ein Vorschaubild, damit nichts stockt
function bilder() { if (art !== 'frei' || zieht || S.fahrt || $('stoffe').hidden || !A.TEILF[fw].bild) return; for (const b of $('stoffe').children) { if (!b.dataset.w) continue; const o = fw === 'variante' ? ideen[b.dataset.w] : fw === 'regal' ? regal[b.dataset.w] : fw === 'vorlage' ? A.VORLAGEN[b.dataset.w][1] : A.passe(f, fw, b.dataset.w), k = JSON.stringify(o); if (b.dataset.b === k) continue; b.dataset.b = k; S.bildchen(o, b.querySelector('canvas'), { arm: 'arm', fuss: 'fuss', holz: 'fuss', muster: 'nah', keder: 'nah' }[fw] || 'ganz'); return; } }
function waehleF(e) {
  const b = e.target.closest('button'); if (!b) return; ton.start(); if (b.dataset.z === 'los') { will = will === fw ? '' : fw === 'liege' && !pr.liegen.art ? '' : fw; ton.ping(300, .08, .1, 'triangle'); blick(); return zeige(); } if (b.dataset.z === 'misch') { ideen = A.varianten(f); ideen.nr = random(); ton.ping(380, .08, .1, 'triangle'); return zeige(); } if (b.dataset.z === 'merk') { const s = JSON.stringify(f); if (!regal.some(r => JSON.stringify(r) === s)) { regal.unshift(JSON.parse(s)); if (regal.length > 12) regal.pop(); } ton.ping(520, .12, .12, 'triangle'); return zeige(); } merke(); if (fw === 'variante' || fw === 'regal') { f = JSON.parse(JSON.stringify((fw === 'regal' ? regal : ideen)[b.dataset.w])); geaendert(); } else if (b.dataset.z) { if (fw === 'v') f.v = Array(N).fill(1); else for (const k of ['b', 't', 'lh', 'el', 'tl']) f[k] = { ecke: A.VORLAGEN.ecke, liege: A.VORLAGEN.liege, bogen: A.VORLAGEN.bogen, gerade: A.VORLAGEN.dreier }[f.plan][1][k]; geaendert(); } else if (fw === 'vorlage') { f = JSON.parse(JSON.stringify(A.VORLAGEN[b.dataset.w][1])); geaendert(); } else setzeF(fw, b.dataset.w); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); ton.ping(420, .12, .1, 'triangle'); blick(); zeige();
}
function freiStart(g, k) { gemerkt.length = 0; gruppe = g; fw = k; art = 'frei'; blick(1.1); zeige(); }
function los() { if ($('los').style.visibility === 'hidden') return; ton.start(); if (art === 'start') { will = 'sitz'; art = 'erst'; blick(1.3); return zeige(); } if (art === 'erst') return freiStart('form', 't'); abschluss(); }
function noch() { if ($('noch').hidden) return; ton.start(); if (art === 'start') { f = JSON.parse(JSON.stringify(A.VORLAGEN.dreier[1])); geaendert(); return freiStart('vorlage', 'vorlage'); } wuerfeln(); }
function zurueck() { ton.start(); if (!$('karte').hidden) return zu(); ruhig(); will = ''; f = JSON.parse(JSON.stringify(A.ANFANG)); geaendert(); art = 'start'; gruppe = fw = 'vorlage'; S.fahr('ganz', .8); zeige(); }

// ---------- Karten ----------
const SCHLUSS = { frage: 'Was macht ein Sofa gut?', antwort: 'Es passt zum Körper, zum Zimmer und durch den Flur.', punkte: [['<path d="M9 8v24h22"/><path d="M31 32v10M9 32v10"/><path d="M17 12v13h15v15" stroke="#7ff0a8"/>', 'Der Rücken findet die Lehne, die Füße den Boden.'], ['<path d="M5 17q19 22 38 0v23H5z"/><path d="M24 5v17M18 17l6 6 6-6" stroke="#ffc52e"/>', 'Wer tief einsinkt, steht schwer wieder auf.'], ['<path d="M4 8h36v36M4 26h18v18"/><path d="M15 21l17-10 5 9-17 10z" stroke="#ff9d4a"/>', 'Je länger und tiefer, desto enger wird jede Ecke.']], mehr: [['groesstes', 'Das größte Sofa'], ['echt', 'Was ist belegt?']] };
function abschluss() { ton.gut(); ruhig(); will = ''; if (gruppe === 'probe' || A.TEILF[fw].zieh) gruppe = fw = 'vorlage'; S.fahr('ganz', .8); zeige(false); oeffne($('karte'), SCHLUSS, { zurueck: zu, fertig: heim, echt, groesstes }); platz(); }
function zu() { $('karte').hidden = true; $('karte').classList.remove('ende'); document.body.classList.remove('tafelauf'); zeige(); }
function tafel(titel, text) { const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.setAttribute('aria-label', titel); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${text}<div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.scrollTop = 0; k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = abschluss; platz(); k.focus({ preventScroll: true }); }
const groesstes = () => tafel('Das größte Sofa', '<p>Welche Form hat das größte Sofa, das noch um eine Ecke passt? Daran haben Mathematiker jahrzehntelang gerechnet. Es heißt wirklich das Sofa-Problem.</p><p>Gedacht ist ein Flur, überall 1 Meter breit, mit einer rechtwinkligen Ecke. Man schiebt flach über den Boden.</p><p>Joseph Gerver fand 1992 eine Form mit rund 2,22 Quadratmetern. Sie sieht aus wie ein alter Telefonhörer.</p><p>2024 legte Jineon Baek einen Beweis vor, dass es nicht größer geht. Ob er stimmt, prüfen andere Mathematiker.</p>');
const echt = () => tafel('Was ist belegt?', '<p>Puppe: 1,70 m groß, 64 kg schwer, gebaut nach üblichen Körpermaßen. Andere Menschen brauchen ein anderes Sofa.</p><p>Sitzen: Wir rechnen, ob der Rücken die Lehne erreicht, die Kniekehle frei bleibt und die Füße stehen. Wie weit das Polster nachgibt, ist geschätzt.</p><p>Flur: 1,20 m breit, 2,50 m hoch, selbst gewählt. Wir schieben flach oder hochkant, ohne zu kippen. Mit Geschick geht manchmal etwas mehr.</p><p>Alle Sofas sind selbst entworfen.</p>');

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; bewege(min(.05, ganz)); male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
const ruck = (x, z, v, dt) => abs(z - x) < v * dt ? z : x + Math.sign(z - x) * v * dt;
function bewege(dt) {
  const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; S.still = zieht && !!zp;
  if (neu) { neu = false; fein = zieht ? .4 : 1; S.setze(f, fein, pr); if (!pr.liegen.art && will === 'liege') will = ''; } else if (fein < 1 && !zieht) { fein = 1; pr = pruefe(f); S.setze(f, 1, pr); }
  // Erst zieht der Faden die Puppe hoch, dann kommt sie anders wieder herunter
  const halt = imFlur() && haengt >= OBEN ? 'flur' : ''; if (ist !== will && (ist === '' || haengt >= OBEN)) { ist = will; } if (haengt >= OBEN || ist === '') S.probe(ist || halt); haengt = ist && ist === will ? ruck(haengt, 0, min(30, 3.5 + haengt * 2), dt) : ruck(haengt, OBEN, min(44, 8 + haengt * 2.4), dt); if (S.modus === 'sitz' || S.modus === 'liege') S.haenge(haengt); if (haengt === 0 && !war0) { ton.stoss('schlag', .25); war0 = true; } if (haengt > 1) war0 = false;
  if (S.modus === 'flur') { const h = probe() === 'hoch' && pr.hoch; steht = ruck(steht, h ? 1 : 0, 1.2, dt); const E = h ? pr.auf : pr.ecke, u = h && steht < 1 || !h && steht > 0 ? 0 : probe() === 'hoch' && !pr.hoch ? 0 : Z[fw] || 0, q = S.schiebe(E, u, sanft(0, 1, steht)), w = q.fest && u > 0; if (w && !fest) { ton.stoss('schlag', .7); navigator.vibrate?.(40); } fest = w; } else { steht = 0; fest = false; }
  S.lauf(dt); const s = inhalt().join() + [fw, gruppe, art, will, regal.length, Z.flur, Z.hoch].join() + JSON.stringify(f); if (s !== stand) { stand = s; zeige(); }
}
let war0 = true;
// ---------- Schilder und Anfasser ----------
const sch = {}, pkt = []; let zp = null;
function schilder() {
  const o = {}, p = probe(); if (!S.fahrt && $('karte').hidden && S.modus === 'flur' && fest && pr.ecke.a != null && p === 'flur') o.w = [S.punktBild(V(0, 9, 0)), 'zahl ruf', 'Steckt fest!'];
  for (const n in o) sch[n] ||= $('schilder').appendChild(Object.assign(document.createElement('div'), { className: 'sch' })); for (const n in sch) { const e = sch[n], q = o[n]; e.hidden = !q; if (!q) continue; e.className = 'sch ' + q[1]; if (e.textContent !== q[2]) e.textContent = q[2]; const w = e.offsetWidth / 2 + 6; e.style.transform = `translate(${max(w, min(innerWidth - w, q[0].x))}px,${max(F.y + 14, min(F.y + F.h - 14, q[0].y))}px) translate(-50%,-50%)`; } punkte();
}
// Ziehen: jeder Punkt gehört zu einem Maß. Wie weit ein Zentimeter am Bildschirm reicht, misst ein kleiner Probeschritt
const punktListe = () => fw === 'v' ? Array.from({ length: N }, (_, i) => ({ an: c => lehnpunkt(c, i), lies: c => c.v[i], mit: (c, x) => ({ ...c, v: c.v.map((w, j) => j === i ? klemme(x, .25, 2.2) : w) }), d: .1 })) : groessen(f).map(([k, an]) => ({ an, lies: c => c[k], mit: (c, x) => ({ ...c, [k]: klemme(x, ...WEITE[k]) }), d: 5 }));
function punkte() { const an = art === 'frei' && A.TEILF[fw].zieh && $('karte').hidden && !S.fahrt, O = an ? punktListe() : []; for (let i = 0; i < N; i++) { const e = pkt[i] ||= neuerPunkt(i); e.hidden = !O[i]; if (!O[i]) continue; const p = S.punktBild(V(...O[i].an(f))); e.style.transform = `translate(${p.x}px,${p.y}px)`; } }
function neuerPunkt(i) {
  const e = $('griffe').appendChild(Object.assign(document.createElement('div'), { className: 'punkt' })); e.addEventListener('touchmove', t => t.cancelable && t.preventDefault(), { passive: false });
  e.onpointerdown = t => { const q = punktListe()[i]; if (!q) return; ton.start(); e.setPointerCapture(t.pointerId); e.classList.add('zieht'); merke(); zieht = true; const c = JSON.parse(JSON.stringify(f)), a = S.punktBild(V(...q.an(c))), x = q.lies(c), b = S.punktBild(V(...q.an(q.mit(c, x + q.d)))), A_ = [(b.x - a.x) / q.d, (b.y - a.y) / q.d]; zp = { x: t.clientX, y: t.clientY, A: A_, l: A_[0] ** 2 + A_[1] ** 2, w: x, q }; };
  e.onpointermove = t => { if (!zp || zp.l < 1e-6) return; const d = ((t.clientX - zp.x) * zp.A[0] + (t.clientY - zp.y) * zp.A[1]) / zp.l, n = zp.q.mit(f, zp.w + d); if (!baubar(n)) return; f = n; geaendert(); };
  e.onpointerup = e.onpointercancel = () => { zp = null; zieht = false; e.classList.remove('zieht'); zeige(); }; return e;
}
function male() { bilder(); S.groesse(innerWidth, innerHeight, F); schilder(); S.male(); }

// ---------- Bedienung ----------
$('haupt').prepend($('zurueck')); $('los').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck; $('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
$('wahl').onclick = e => { const b = e.target.closest('button'); if (!b) return; ton.start(); waehle(b.dataset.k); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }; $('stoffe').onclick = waehleF;
$('gruppen').onclick = e => { const b = e.target.closest('button'); if (b) { ton.start(); gruppeW(b.dataset.g); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } }; $('rueck').onclick = rueck;
$('stoffe').addEventListener('input', e => { if (e.target.type !== 'color') return; if (!zieht) merke(); zieht = true; setzeF(fw, e.target.value); }); $('stoffe').addEventListener('change', () => { zieht = false; zeige(); });
$('reg').oninput = () => { const [a, b] = A.weite(fw), v = a + +$('reg').value / 1000 * (b - a); if (A.TEILF[fw].probe) { Z[fw] = v; return; } if (!zieht) merke(); zieht = true; setzeF(fw, A.GANZ.includes(fw) ? round(v) : v); }; $('reg').onchange = $('reg').onpointerup = () => { zieht = false; zeige(); };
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
S = new Szene($('gl')); S.setze(f, 1, pr); neu = false; $('los').disabled = false; zeige(false); Object.assign(F, frei); S.fahr('ganz', 0); if (location.hash === '#frei') { noch(); S.fahr('ganz', 0); } requestAnimationFrame(frame);
