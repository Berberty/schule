/* Goldschatz: Goldmünzen für richtige Antworten und Lernstand, nur auf diesem Gerät (Norbert, 02.01.2027).
   Eine Datei für alle Seiten, am Ende der Seite: <script src="gemeinsam/goldschatz.js"></script>
   Lernpfade (COURSE, S, save) laufen von selbst mit: Jeder Punkt ist eine Goldmünze. Vokabeltrainer (WS_KEY, LV, show, head, home) auch: eine Münze, wenn ein Wort auf Anhieb stimmt, eine für das Finden im Suchbild.
   Andere Seiten rufen Goldschatz.gib('aufgabe-3', 1, element) auf.
   Dieselbe Aufgabe gibt erst nach RUHE Tagen wieder Münzen (Wiederholen lohnt sich, Durchklicken nicht). Verloren geht nie etwas.
   Gespeichert wird in sessionStorage (weg beim Schließen), nach „Behalten“ in localStorage. Nichts wird verschickt.
     gold.an   1 = behalten             gold.m   Münzen {Seite: {Aufgabe: [Anzahl, Tag, bestes Ergebnis seit diesem Tag]}}
     gold.i    Verzeichnis der Lernpfade {Seite: {n Name, f Fach, z Zeit, o offen, g gesamt, w zu wiederholen, a 'w' = zählt Wörter statt Aufgaben, p Fortschritt in Prozent}}
     gold.s.<Seite>  Lernstand (S der Seite, beim Vokabeltrainer {lv Stufen, th Thema})      gold.e   Einstellungen {aus, ton}      gold.g   so viele Münzen lagen zuletzt im Glas */
(() => {
'use strict';
const hier = document.currentScript, BILD = new URL('goldmuenze.webp', hier.src).href, KLEIN = new URL('goldmuenze-klein.webp', hier.src).href, BILDER = 24, RUHE = 7;
const SEITE = decodeURIComponent(location.pathname.split('/').pop() || 'index.html');
const ruhig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const heute = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);

/* ---------- Speicher ---------- */
const notfall = new Map(), ohne = { getItem: k => notfall.has(k) ? notfall.get(k) : null, setItem: (k, v) => notfall.set(k, String(v)), removeItem: k => notfall.delete(k), key: i => [...notfall.keys()][i], get length() { return notfall.size; } };
const probe = n => { try { const s = window[n]; s.setItem('gold.?', 1); s.removeItem('gold.?'); return s; } catch (e) { return null; } };
const KURZ = probe('sessionStorage') || ohne, LANG = probe('localStorage');
const behalten = () => !!LANG && LANG.getItem('gold.an') === '1', lager = () => behalten() ? LANG : KURZ;
const lies = (k, sonst) => { try { const v = JSON.parse(lager().getItem('gold.' + k)); return v == null ? sonst : v; } catch (e) { return sonst; } };
const schreib = (k, v) => { try { lager().setItem('gold.' + k, JSON.stringify(v)); } catch (e) { /* voll oder gesperrt: dann eben ohne */ } };
const alle = s => Array.from({ length: s.length }, (_, i) => s.key(i)).filter(k => k && k.startsWith('gold.'));
function verbinde(neu) {   // zwei Stände zusammenführen: je Aufgabe die größere Zahl, je Lernpfad der jüngere Stand
  const m = lies('m', {}); for (const [s, A] of Object.entries(neu.m || {})) { m[s] = m[s] || {}; for (const [a, v] of Object.entries(A)) if (Array.isArray(v) && (!m[s][a] || v[0] > m[s][a][0])) m[s][a] = v; } schreib('m', m);
  const v = lies('i', {}); for (const [s, e] of Object.entries(neu.i || {})) if (neu.s && neu.s[s] && (!v[s] || e.z > v[s].z)) { v[s] = e; schreib('s.' + s, neu.s[s]); } schreib('i', v);
}
const packen = () => { const i = lies('i', {}), s = {}; Object.keys(i).forEach(k => { s[k] = lies('s.' + k, null); }); return { goldrichtig: 1, m: lies('m', {}), i, s }; };
function setzeBehalten(an) {
  if (an === behalten() || !LANG) return; const p = packen(), e = lies('e', {}), g = lies('g', 0);
  if (an) LANG.setItem('gold.an', '1'); else alle(LANG).forEach(k => LANG.removeItem(k));
  verbinde(p); schreib('e', e); schreib('g', g); melde();
}
/* „Alles löschen“ meint alles, was goldrichtig-lernen.de auf diesem Gerät abgelegt hat: Münzen, Lernstand, gelesene Sagen, Einstellungen und die für unterwegs geladenen Seiten (app.html) */
async function loeschen() {
  [LANG, KURZ].forEach(s => s && s !== ohne && s.clear()); notfall.clear(); melde();
  try { for (const k of await caches.keys()) await caches.delete(k); for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); } catch (e) { /* kann der Browser nicht */ }
}
const melde = () => dispatchEvent(new Event('goldschatz'));
const zahl = () => Object.values(lies('m', {})).reduce((n, A) => n + Object.values(A).reduce((k, v) => k + (v[0] || 0), 0), 0);

/* ---------- Münzen gutschreiben ---------- */
function gutschreiben(id, p) {   // gibt zurück, wie viele neue Münzen es waren
  if (!(p > 0) || lies('e', {}).aus) return 0;
  const m = lies('m', {}), A = m[SEITE] = m[SEITE] || {}, v = A[id], t = heute(); let neu;
  if (!v) { neu = p; A[id] = [p, t, p]; }
  else if (t - v[1] >= RUHE) { neu = p; A[id] = [v[0] + p, t, p]; }
  else { neu = Math.max(0, p - v[2]); A[id] = [v[0] + neu, v[1], Math.max(p, v[2])]; }
  if (neu) schreib('m', m); return neu;
}
function wort(id, stufe) {   // Vokabeln: eine Münze je höherer Stufe (1 bis 3), nach RUHE Tagen wieder eine; [Anzahl, Tag, höchste Stufe]
  if (lies('e', {}).aus) return 0; const m = lies('m', {}), A = m[SEITE] = m[SEITE] || {}, v = A[id], t = heute();
  if (v && stufe <= v[2] && t - v[1] < RUHE) return 0; A[id] = [(v ? v[0] : 0) + 1, t, Math.max(stufe, v ? v[2] : 0)]; schreib('m', m); return 1;
}

/* ---------- Aussehen ---------- */
const st = document.createElement('style'); st.textContent = `
.gs-m{display:inline-block;width:1em;height:1em;background:url("${BILD}") 0 0/${BILDER * 100}% 100% no-repeat;vertical-align:-.14em;flex:none}
.gs-k{background:url("${KLEIN}") 50%/100% 100% no-repeat}
.gs-flug{position:fixed;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;z-index:9000;pointer-events:none;will-change:transform;filter:drop-shadow(0 3px 5px #0007)}
.readout .gs-m{font-size:1.15em;margin-left:.12em}
.gs-hier{position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;pointer-events:none}
.gs-zahl{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.15rem;min-width:1.9rem;color:#f5d27a;text-decoration:none;font:700 1.0625rem/1 "Barlow Condensed",system-ui,sans-serif;font-variant-numeric:tabular-nums;position:relative}.gs-zahl .gs-m{font-size:1.3rem;vertical-align:0}.gs-zahl::after{content:"";position:absolute;inset:-9px -4px}
@media(min-width:700px){.gs-zahl{flex-direction:row;gap:.35rem;font-size:1.3rem}.gs-zahl .gs-m{font-size:1.6rem}}
.top:has(.gs-zahl) .ws-logo{white-space:nowrap}@media(max-width:480px){.top .gs-zahl~.readout small,.top:has(.gs-zahl) .ws-logo{letter-spacing:.02em}}
.gs-runde{display:flex;align-items:center;gap:.45rem;color:#f5d27a;font-weight:600}.gs-runde .gs-m{font-size:1.5rem}
.gs-frage{border:1.5px solid #f5d27aa6;border-radius:.8rem;background:#140b55;color:#f5f7ff;padding:.8rem .9rem;display:flex;flex-wrap:wrap;align-items:center;gap:.6rem .8rem;font-size:1rem;line-height:1.35}
.gs-frage p{margin:0;flex:1 1 13rem}.gs-frage small{display:block;color:#c3c8ee;font-size:.88rem;margin-top:.15rem}
.gs-frage button{font:700 1.05rem/1 "Barlow Condensed",system-ui,sans-serif;letter-spacing:.03em;border-radius:10px;padding:.7rem 1rem;min-height:44px;cursor:pointer;border:1.5px solid #f5d27a;background:#f5d27a;color:#170b6b}
.gs-frage button+button{background:none;color:#fff;border-color:#f5d27aa6}`;
document.head.append(st);
new Image().src = BILD;
const stell = (e, k) => { e.style.backgroundPosition = `${((k % BILDER + BILDER) % BILDER) / (BILDER - 1) * 100}% 0`; };

/* ---------- Ton (nur wenn eingeschaltet) ---------- */
let ak = null;
function kling(i = 0) {
  if (!lies('e', {}).ton) return;
  try { ak = ak || new (window.AudioContext || window.webkitAudioContext)(); if (ak.state === 'suspended') ak.resume(); const t = ak.currentTime + .005, h = 1 + .035 * (i % 4);
    [[2450, .05, .34], [3980, .034, .24], [5630, .02, .15], [7900, .012, .08]].forEach(([f, g, d]) => { const o = ak.createOscillator(), v = ak.createGain(); o.frequency.value = f * h; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .003); v.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(v).connect(ak.destination); o.start(t); o.stop(t + d + .02); });
  } catch (e) { /* ohne Ton */ }
}

/* ---------- Flug: aus der richtigen Antwort in die Anzeige ---------- */
const mitte = e => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, b: r.width }; };
const imBild = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.bottom > 50 && r.top < innerHeight - 70; };
function quellen(wo) {
  if (wo) return [wo];
  const T = document.querySelector('.task') || document, ok = [...T.querySelectorAll('.opt.is-ok .opt-k')].filter(imBild); if (ok.length) return ok;
  const rest = [...T.querySelectorAll('.is-ok')].filter(e => imBild(e) && !e.querySelector('.is-ok')); if (rest.length) return rest;
  return [...T.querySelectorAll('.fb-i')].filter(imBild);
}
function fliege(n, von, ziel, an) {   // an(k): wird gerufen, wenn die k-te Münze ankommt
  const Q = quellen(von), z = ziel && imBildOben(ziel) ? ziel : null;
  if (!Q.length || !z) { for (let k = 1; k <= n; k++) an(k); return; }
  if (ruhig()) {   // ohne Flug: In der Antwort erscheint ruhig die Münze und bleibt liegen, die Zahl steigt
    Q.slice(0, n).forEach(q => { q = q.closest('.row.is-ok') || q; const p = mitte(q), e = document.createElement('i'), g = Math.min(34, Math.max(26, p.b > 60 ? 30 : p.b)); e.className = 'gs-m'; e.style.cssText = `position:absolute;left:50%;top:50%;width:${g}px;height:${g}px;margin:${-g / 2}px 0 0 ${-g / 2}px`;
      if (getComputedStyle(q).position === 'static') q.style.position = 'relative'; if (!q.matches('.opt-k,.fb-i,.gs-hier')) { e.style.left = 'auto'; e.style.top = e.style.right = '-11px'; e.style.margin = 0; e.style.width = e.style.height = '26px'; }   // wie ein Siegel auf der Ecke, nie über dem Text
      if (!/^(svg|g|path|rect|circle|text|input|select)$/i.test(q.tagName)) { q.append(e); e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: 'ease-out' }); } });
    an(n); z.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(1.6)' }, { filter: 'brightness(1)' }], { duration: 1100, easing: 'ease-in-out' }); kling(); return;
  }
  const m = Math.min(n, 8); let da = 0;
  for (let k = 0; k < m; k++) {
    const q = Q[k % Q.length], a = mitte(q), e = document.createElement('i'), start = performance.now() + k * 130, D = 900, dreh = 1.5 + (k % 3) * .5, seit = (k % 2 ? 1 : -1) * (10 + k * 4);
    e.className = 'gs-m gs-flug'; e.style.opacity = 0; document.body.append(e);
    const schritt = t => {
      const u = (t - start) / D; if (u < 0) return requestAnimationFrame(schritt);
      const b = mitte(z), s = u < 1 ? u * u * (3 - 2 * u) : 1;   // die Anzeige darf sich inzwischen bewegen
      if (u >= 1) { e.remove(); da++; an(da === m ? n : Math.round(da * n / m)); kling(k); z.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' }); return; }
      const hoch = Math.sin(Math.PI * Math.min(1, u * 1.15)) * Math.min(70, 24 + Math.abs(a.x - b.x) * .2), x = a.x + (b.x - a.x) * s + Math.sin(Math.PI * u) * seit, y = a.y + (b.y - a.y) * s - hoch * (1 - u);
      const g = (Math.min(44, Math.max(26, a.b > 60 ? 30 : a.b)) * (1 - s) + b.b * s) / 44 * (1 + .35 * Math.sin(Math.PI * u));
      e.style.opacity = Math.min(1, u * 9); e.style.transform = `translate(${x}px,${y}px) scale(${g})`; stell(e, Math.round(s * dreh * BILDER)); requestAnimationFrame(schritt);
    };
    requestAnimationFrame(schritt);
  }
}
const imBildOben = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight; };

/* ---------- Für Lernpfade und Vokabeltrainer gemeinsam ---------- */
function frage(fb, merken) {   // einmal fragen, im Fluss der Seite, verschwindet nie von selbst
  if (behalten() || !LANG || KURZ.getItem('gold.nein') || !fb || document.querySelector('.gs-frage')) return; const neu = () => { if (typeof refit === 'function') refit(); };
  const d = document.createElement('div'); d.className = 'gs-frage'; d.innerHTML = '<p>Münzen und Lernstand behalten?<small>Nur auf deinem eigenen Gerät. Löschen geht jederzeit unter „Mein Goldschatz“.</small></p><button type="button">Behalten</button><button type="button">Nein</button>'; fb.after(d);
  const [ja, nein] = d.querySelectorAll('button'); ja.onclick = () => { setzeBehalten(true); merken(); d.innerHTML = '<p>Alles bleibt jetzt auf diesem Gerät.</p>'; neu(); }; nein.onclick = () => { KURZ.setItem('gold.nein', '1'); d.remove(); neu(); }; neu();
}
function wache(hat, merken) {   // beim Verlassen sichern; anderswo „Alles löschen“ getippt: auch diese offene Seite fängt leer an
  let fort = false; const leeren = () => { fort = true; try { sessionStorage.clear(); } catch (e) { /* gesperrt */ } location.reload(); };
  addEventListener('pagehide', () => { if (hat() && !fort) merken(); });
  addEventListener('storage', e => { if (e.key === null) leeren(); }); addEventListener('pageshow', e => { if (e.persisted && hat() && !lies('s.' + SEITE, null)) leeren(); });
}
const vergiss = () => { if (lies('s.' + SEITE, null)) { lager().removeItem('gold.s.' + SEITE); const i = lies('i', {}); delete i[SEITE]; schreib('i', i); } };   // „Von vorne“ leert auch den gespeicherten Stand, die Münzen bleiben
function verweis() { const pop = document.querySelector('.npm-pop'); if (pop && !pop.querySelector('[href="schatz.html"]')) { const a = document.createElement('a'); a.href = 'schatz.html'; a.textContent = 'Mein Goldschatz'; pop.prepend(a); } }
const ohneWeiter = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* egal */ } };

/* ---------- Lernpfade: laufen ohne Änderung an der Seite mit ---------- */
function lernpfad() {
  if (typeof S === 'undefined' || typeof COURSE === 'undefined' || typeof save !== 'function' || !S || !S.res) return;
  if ((typeof TEACHER !== 'undefined' && TEACHER) || (typeof OPEN !== 'undefined' && OPEN)) return;
  const wer = (() => { try { if (typeof CH !== 'undefined' && CH.name && CH.back) return { n: CH.name, f: String(CH.back).replace(/^←\s*/, '').split(' · ')[0] }; } catch (e) { /* anderes Gerüst */ } const t = document.title.split(' · '); return { n: t[0], f: t[1] || '' }; })();
  const hat = () => Object.keys(S.res).length > 0;
  /* gespeicherten Stand zurückholen, wenn diese Seite gerade leer ist */
  const alt = lies('s.' + SEITE, null);
  if (!hat() && alt && alt.res && Object.keys(alt.res).length) { const b = alt.view; S = Object.assign(fresh(), alt); S.wdh = null; S.viewWas = b === 'start' ? alt.viewWas || 'step' : b; if (S.viewWas === 'start') S.viewWas = 'step'; if (!/^#st=/.test(location.hash)) { try { showStart(); } catch (e) { /* Seite zeigt sich selbst */ } } }
  if (location.hash === '#weiter') { ohneWeiter(); if (hat() || S.st || S.sp) { if (S.viewWas === 'sum') showSum(); else { const q = []; COURSE.forEach((c, i) => c.steps.forEach((s, k) => q.push([i, k, s.id]))); const ab = Math.max(0, q.findIndex(x => x[0] === S.st && x[1] === S.sp)), z = [...q.slice(ab), ...q.slice(0, ab)].find(x => !S.res[x[2]]); if (z) showStep(z[0], z[1]); else showSum(); } } }   // zur nächsten offenen Aufgabe
  const punkte = () => Object.fromEntries(Object.entries(S.res).map(([k, r]) => [k, r && !r.skip ? r.p || 0 : 0]));
  let vorher = punkte(), zeit = 0;
  const merken = () => {
    if (!hat()) return vergiss();
    let g = 0, o = 0, w = 0; COURSE.forEach(c => c.steps.forEach(s => { g++; const r = S.res[s.id]; if (!r) o++; else if (s.pts > 0 && r.p < s.pts && !(s.ein && r.skip)) w++; }));
    schreib('s.' + SEITE, Object.assign({}, S, { names: undefined, name: undefined })); const i = lies('i', {}); i[SEITE] = Object.assign({ z: Date.now(), o, g, w, t: COURSE[S.st] ? COURSE[S.st].title : '' }, wer); schreib('i', i);
  };
  const ursprung = save;
  window.save = function () {
    ursprung.apply(this, arguments);
    const nun = punkte(); let neu = 0, schon = false;
    for (const k in nun) if (nun[k] > (vorher[k] || 0)) { const n = gutschreiben(k, nun[k]); neu += n; if (!n) schon = true; }
    vorher = nun; if (neu || schon || Date.now() - zeit > 3000 || !hat()) { zeit = Date.now(); merken(); } else clearTimeout(merken.t), merken.t = setTimeout(merken, 400);
    if (neu) setTimeout(() => zeigen(neu), 30); else if (schon && !lies('e', {}).aus) setTimeout(() => { const l = document.querySelector('.task .fb-p'); if (l) l.append(' · schon im Schatz'); }, 30);
  };
  wache(hat, merken);
  /* Anzeige oben: statt „P“ eine Münze */
  const pts = document.getElementById('pts'); let muenze = null;
  if (pts && !lies('e', {}).aus) { const h = pts.parentNode; [...h.childNodes].forEach(c => { if (c.nodeType === 3) c.remove(); }); muenze = document.createElement('i'); muenze.className = 'gs-m gs-k'; muenze.setAttribute('role', 'img'); muenze.setAttribute('aria-label', 'Goldmünzen'); h.append(muenze); }
  function zeigen(neu) {
    const ende = pts ? +pts.textContent || 0 : 0; if (pts && muenze) pts.textContent = Math.max(0, ende - neu);
    fliege(neu, null, muenze, k => { if (pts) pts.textContent = Math.max(0, ende - neu + k); }); frage(document.querySelector('.task .fb:not([hidden])[role=status]') || document.querySelector('.task .fb:not([hidden])'), merken); melde();
  }
  verweis();
}

/* ---------- Vokabeltrainer mit Suchbildern (wortschatz-*, *-wortschatz-*): laufen ohne Änderung an der Seite mit ----------
   Gebraucht werden nur die Namen, die alle Trainer teilen: WS_KEY, WS_GRADE, IDX, LV (Stufen je Wort), save, show(R, c), head(), home(), finish(R), round(Thema), die Klassen .ws-task, .ws-fb (ok/no)
   und am Suchbild das Etikett der Leinwand, das beim Finden von „Suchbild: …“ auf „Bild: …“ wechselt (gemeinsam/szene/trainer.js). */
function vokabeln() {
  if (typeof WS_KEY === 'undefined' || typeof LV === 'undefined' || typeof IDX === 'undefined' || [typeof save, typeof show, typeof head, typeof home].some(x => x !== 'function')) return;
  const key = w => w.id != null ? w.id : w.word, stufe = w => LV[key(w)] || 0, hat = () => Object.keys(LV).length > 0, aus = () => lies('e', {}).aus, nackt = s => String(s).replace(/[\s*]+/g, '');
  const wer = { n: 'Wortschatz', f: (/latein/i.test(WS_KEY) ? 'Latein ' : /franz/i.test(WS_KEY) ? 'Französisch ' : 'Englisch ') + (typeof WS_GRADE === 'undefined' ? '' : WS_GRADE) };
  let karte = null, thema = null, runde = 0;
  const alt = lies('s.' + SEITE, null); let geholt = false;
  if (alt && alt.lv) { thema = alt.th || null; if (!hat() && Object.keys(alt.lv).length) { LV = alt.lv; save(); geholt = true; } }
  const merken = () => { if (!hat()) return vergiss(); const o = IDX.filter(w => stufe(w) < 3).length; schreib('s.' + SEITE, { lv: LV, th: thema }); const i = lies('i', {}); i[SEITE] = Object.assign({ z: Date.now(), o, g: IDX.length, w: 0, a: 'w', p: Math.round(100 * IDX.reduce((s, w) => s + Math.min(3, stufe(w)), 0) / (3 * IDX.length)) }, wer); schreib('i', i); };

  /* Die Kopfzeile passt immer in den Schirm, auch mit großer Schrift: erst wird der Titel kleiner, dann auch der Rest */
  let breite = 0; function passt(neu) {
    const T = document.querySelector('.top'), E = T ? [...T.querySelectorAll('.ws-logo,.readout span,.readout small,.gs-zahl b')] : []; if (!E.length || (neu === 1 && breite === innerWidth)) return; breite = innerWidth; E.forEach(e => { e.style.fontSize = e.style.display = ''; });
    const G = E.map(e => parseFloat(getComputedStyle(e).fontSize)), frei = () => { const l = [...T.children].filter(e => e.offsetWidth).pop(); return !l || l.getBoundingClientRect().right <= T.getBoundingClientRect().right - parseFloat(getComputedStyle(T).paddingRight) + .5; };
    for (let k = 1; !frei() && k > .55; ) { k -= .03; E.forEach((e, i) => { e.style.fontSize = G[i] * (i ? Math.min(1, k + .2) : k) + 'px'; }); }
    if (!frei()) E.forEach(e => { if (e.tagName === 'SMALL') e.style.display = 'none'; });   // nur auf sehr schmalen Schirmen mit sehr großer Schrift
  }
  /* Anzeige oben: der ganze Schatz, antippen führt hin */
  const anz = document.createElement('a'), zahlE = document.createElement('b'); anz.className = 'gs-zahl gs-ziel'; anz.href = 'schatz.html'; anz.innerHTML = '<i class="gs-m gs-k"></i>'; anz.append(zahlE); const zeigZahl = n => { const breiter = String(n).length !== zahlE.textContent.length; zahlE.textContent = n; if (breiter) passt(); anz.setAttribute('aria-label', 'Mein Goldschatz: ' + n + (n === 1 ? ' Münze' : ' Münzen')); };
  const r = document.querySelector('.top .readout'); if (r && !aus()) r.before(anz); zeigZahl(zahl()); passt(); addEventListener('resize', () => passt(1)); addEventListener('load', passt); if (document.fonts) document.fonts.ready.then(passt);
  const gold = (von) => { const n = zahl(); runde++; fliege(1, von, anz.isConnected ? anz.firstChild : null, () => zeigZahl(n)); melde(); };

  const show0 = show, head0 = head, home0 = home, round0 = typeof round === 'function' ? round : null, finish0 = typeof finish === 'function' ? finish : null;
  window.show = function (R, c) { karte = null; const x = show0.apply(this, arguments); karte = c; thema = R && R.thk || null; return x; };
  if (round0) window.round = function () { runde = 0; return round0.apply(this, arguments); };
  window.head = function () { const x = head0.apply(this, arguments), c = karte; if (!hat()) vergiss(); if (c) queueMicrotask(() => antwort(c)); return x; };   // der Trainer ruft head() gleich nach dem Speichern einer Antwort
  function antwort(c) {
    const fb = document.querySelector('.ws-fb.ok,.ws-fb.no'); if (c !== karte || c.gs || !fb) return; c.gs = true; merken(); if (!fb.classList.contains('ok') || c.again || aus()) return;
    if (wort(key(c.w), Math.max(1, stufe(c.w)))) setTimeout(() => { gold(document.querySelector('.ws-task .ordline.is-ok,.ws-task .chip.is-ok,.ws-task .is-ok')); frage(fb, merken); }, 30); else fb.append(' Schon im Schatz.');
  }
  const text = () => document.querySelectorAll('.ws-how p').forEach(p => { if (/Gespeichert wird nichts/.test(p.textContent)) p.textContent = 'Was auf Anhieb stimmt, bringt eine Goldmünze. Stand und Münzen gelten, solange dieser Tab offen ist. Mit „Behalten“ bleiben sie auf eurem Gerät.'; });
  window.home = function () { karte = null; const x = home0.apply(this, arguments); text(); return x; };
  if (finish0) window.finish = function () { karte = null; const x = finish0.apply(this, arguments), g = document.querySelector('.ws-end .ws-big'); if (g && runde) { const p = document.createElement('p'); p.className = 'gs-runde'; p.innerHTML = '<i class="gs-m gs-k"></i>'; p.append(runde + (runde === 1 ? ' Goldmünze' : ' Goldmünzen') + ' in dieser Runde'); g.after(p); } runde = 0; return x; };

  /* Suchbild: selbst gefunden gibt eine Münze. „Zeigt es mir“ und mehr als zwei Fehlgriffe (dann hilft das Licht) nicht. */
  let tipp = null, daneben = 0; const such = s => /^Suchbild: /.test(s || '');
  document.addEventListener('click', e => { tipp = e; }, true);
  document.addEventListener('click', e => { const c = e.target; if (c.tagName === 'CANVAS' && such(c.getAttribute('aria-label')) && c.parentNode.querySelector('.sb-ring')) daneben++; });
  new MutationObserver(L => L.forEach(m => { const c = m.target, jetzt = c.getAttribute('aria-label') || ''; if (c.tagName !== 'CANVAS') return; if (such(jetzt)) { daneben = 0; return; } if (!such(m.oldValue)) return;
    const fehl = daneben, selbst = tipp && tipp.target === c; daneben = 0; if (!selbst || fehl > 2 || aus() || c.closest('dialog')) return;
    const was = nackt(jetzt.replace(/^[^:]*: /, '')), w = IDX.find(w => nackt(w.dt || w.de) === was); if (!w || !wort('bild:' + key(w), 1)) return;
    const H = c.parentNode, b = c.getBoundingClientRect(), a = document.createElement('i'); a.className = 'gs-hier'; if (ruhig()) a.style.cssText = 'right:8px;top:8px;margin:0'; else a.style.cssText = `left:${tipp.clientX - b.left}px;top:${tipp.clientY - b.top}px`; if (getComputedStyle(H).position === 'static') H.style.position = 'relative'; H.append(a); gold(a);
  })).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['aria-label'], attributeOldValue: true });

  addEventListener('goldschatz', () => { if (!document.querySelector('.gs-flug')) zeigZahl(zahl()); }); addEventListener('pageshow', e => { if (e.persisted) zeigZahl(zahl()); });
  wache(hat, merken); verweis(); text();
  if (location.hash === '#weiter') { ohneWeiter(); if (hat() && round0) return window.round(thema && IDX.some(w => w.th === thema && stufe(w) < 3) ? thema : null); }   // dort weiter, wo zuletzt geübt wurde
  if (geholt) window.home();
}

window.Goldschatz = { KLEIN, zahl, lies, schreib, packen, verbinde, behalten, setzeBehalten, loeschen, kling, stell, BILD, BILDER, RUHE, heute, kannBehalten: !!LANG,
  gib(id, p = 1, wo, ziel) { const n = gutschreiben(id, p); if (n) fliege(n, wo, ziel || document.querySelector('.gs-ziel'), () => melde()); return n; } };
lernpfad(); vokabeln();
})();
