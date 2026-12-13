#!/usr/bin/env python3
"""Setzt die Ansicht „Auftrag aus der Mathe-Stadt“ in grundwissen-mathe.html ein (wiederholbar).
Aufruf: python3 kompass_patch.py <Pfad zu grundwissen-mathe.html> [--test]   (--test: Hürde 0, nur für lokale Prüfungen, nie hochladen)"""
import sys, re
d = '/home/claude/spiel/auf/'
p = sys.argv[1]; test = '--test' in sys.argv
s = open(p).read()
A, Z = "/* ==AUF-ANFANG== */", "/* ==AUF-ENDE== */"
s = re.sub(re.escape(A) + r".*?" + re.escape(Z) + r"\n?", "", s, flags=re.S)
s = s.replace("/* ==AUF-WEICHE== */ ", "")
s = re.sub(r"/\* ==AUF-WEICHE-A== \*/.*?/\* ==AUF-WEICHE-Z== \*/ ", "", s, flags=re.S)
CSS = A + """
.aufb{display:flex;align-items:center;gap:.8rem;flex-wrap:wrap;margin:.35rem 0 .6rem}
.bau{display:block;width:100%;max-width:22rem;height:auto;border-radius:9px}
.aufb .bau{width:12rem}.aufb.gross .bau{width:100%}
@keyframes bauein{from{opacity:0;transform:translateY(-7px)}to{opacity:1;transform:none}}
.bau .neu{animation:bauein .9s ease both}
@media (prefers-reduced-motion:reduce){.bau .neu{animation:none}}
.card.auf .kh{font-size:1.7rem}
""" + Z + "\n"
i = s.index('.kapk{border:2px solid var(--el)}'); j = s.index('</style>', i)
s = s[:j] + CSS + s[j:]
JS = A + r"""
/* ---------- Auftrag aus der Mathe-Stadt (Quelle: auf_daten.py, eingesetzt von kompass_patch.py) ----------
   Aufruf aus mathe-stadt.html: …?k=8&t=5,8&i=0#auf=8-5-1 (Klasse-Station-Stufe; Stufe 1 Grundwissen, Stufe 2 leichte Aufgaben).
   Sechs Aufgaben mit neuen Zahlen, es zählt der erste Versuch. Ab zwei Dritteln führt der Knopf zurück in die Stadt (Zähler i + 1).
   AUF je Station: [Auftrag, Art der Baustelle, Fertigkeiten Stufe 1, Fertigkeiten Stufe 2, Ort, Kapitel]. STU: Namen der drei Stufen je Art.
   Das Bild der Baustelle (bauBild aus auf_bau.js) hat 18 Bauschritte, 6 je Stufe; jede richtige Antwort setzt einen Schritt dazu. */
""" + open(d + 'auf_kompass.js').read() + open(d + 'auf_bau.js').read() + r"""const AUFN = 6, AUFZ = __AUFZ__;
function viewAuf(A) {
  const a = AUF[A.k][A.n], gs = s => { const e = kapE(s); return e && e[2] != null ? s.gens.filter(g => (g.kl || 0) === e[2]) : s.gens.filter(g => (g.kl || 0) <= A.k); };
  const sk = (A.s ? a[3] : a[2]).map(byId).filter(s => s && gs(s).length), stufe = ['Grundwissen', 'Leichte Aufgaben'][A.s], b0 = 6 * A.s, bn = STU[a[1]][A.s];
  const stadt = i => `mathe-stadt.html?k=${A.k}&t=${A.t}&i=${i}`, kk = [A.k, A.n, A.s, A.t, A.i].join('-');
  /* Eine geschaffte Stufe bleibt geschafft, auch nach einer misslungenen Übungsrunde (Norbert 12.12.2026); Stand nur in sessionStorage */
  const best = () => (S.aufOk && S.aufOk[kk]) || 0, weiter = () => stadt(best() ? A.i + 1 : A.i), zur = () => `<a class="link" href="${weiter()}" style="text-decoration:none">← Stadtplan</a>`;
  const UEB = '<button class="btn ghost" id="aufgo">Diese Stufe noch einmal üben</button>', UEBH = '<p class="sm dim" style="margin:.45rem 0 0">Die Baustelle wächst nur über „Zurück in die Stadt“.</p>';
  const eye = `<div class="eyebrow">Mathe-Stadt · ${a[4]} · Runde ${A.s + 1} von 3 · ${stufe}</div>`, namen = [...new Set(sk.map(nmK))];
  if (!sk.length) return viewHome();
  const start = () => { app.innerHTML = top(zur()) + `<div class="card kapk auf">${eye}<h1 class="kh">${a[0]}: ${bn}</h1>
    <p class="lead"><b>${GESCH[a[1]][0][A.s]}</b></p>
    <div class="aufb gross">${bauBild(a[1], b0)}</div>
    <p class="lead">${AUFN} Aufgaben mit neuen Zahlen. Es zählt der erste Versuch; eine Uhr läuft nicht. Mit jeder richtigen Antwort wächst die Baustelle ein Stück. Mit ${AUFZ} von ${AUFN} ist diese Stufe erledigt.</p>
    <p class="sm dim" style="margin:.5rem 0 .8rem">Darum geht es: ${namen.join(' · ')}</p>
    <div class="row"><button class="btn" id="aufgo">Auftrag beginnen</button></div></div>`; bindHome(); $('#aufgo').onclick = run; window.scrollTo(0, 0); };
  function run() {
    const plan = Array.from({ length: AUFN }, (_, i) => sk[i % sk.length]), erg = [], last = {}; let t, s;
    const stand = neu => { const r = erg.filter(Boolean).length; return bauBild(a[1], b0 + r, neu ? b0 + r - 1 : null) + `<span class="sm dim">${erg.length === AUFN ? r + ' von ' + AUFN + ' richtig' : 'Aufgabe ' + Math.min(AUFN, erg.length + 1) + ' von ' + AUFN + (erg.length ? ' · ' + r + ' richtig' : '')}<br>nötig: ${AUFZ}</span>`; };
    const task = () => {
      s = plan[erg.length]; const G = gs(s); let k; do k = R(0, G.length - 1); while (G.length > 1 && k === last[s.id]); last[s.id] = k; t = cur = G[k](); curId = s.id;
      app.innerHTML = top(zur()) + `${eye}<h2>${nmK(s)}</h2><div class="aufb" id="stt">${stand()}</div>
      <div class="card" id="tk">${askHtml(t)}<div id="fb"></div><div class="row" id="act"><button class="btn" id="ok">Prüfen</button></div></div>`;
      bindHome(); wire(t, go); $('#ok').onclick = go; window.scrollTo(0, 0);
    };
    const finish = (ok, msg) => {
      erg.push(ok ? 1 : 0); trBuche(s.id, ok); save(); const ende = erg.length === AUFN;
      $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b class="h">${ok ? 'Richtig' : 'Nicht richtig'}</b>${msg ? msg + ' ' : ''}${t.sol}</div>`;
      document.querySelectorAll('.ans input, .ans button').forEach(e => e.disabled = true); if (t.kind === 'plot') { t.lock = true; t.draw(!ok); }
      $('#stt').innerHTML = stand(ok); $('#act').innerHTML = `<button class="btn" id="more">${ende ? 'Zum Ergebnis' : 'Nächste Aufgabe'}</button>`;
      $('#more').onclick = () => ende ? schluss(plan, erg) : task();
    };
    function go() {
      if (!$('#ok')) return; const v = read(t); if (v === null) { const f = $('#iz') || $('#iv') || $('.sin'); if (f) f.focus(); return; }
      const c = check(t, v);
      /* richtiger Wert, nur nicht vollständig gekürzt: zählt nicht als Fehlversuch */
      if (!c.ok && t.reduced && c.msg && /weiter kürzen/.test(c.msg)) { $('#fb').innerHTML = `<div class="fb no"><b class="h">Noch kürzen</b>${c.msg} Gib den vollständig gekürzten Bruch ein; das zählt nicht als Fehler.</div>`; return; }
      finish(c.ok, c.ok ? '' : (c.msg || ''));
    }
    task();
  }
  function schluss(plan, erg) {
    const n1 = erg.filter(Boolean).length, ok = n1 >= AUFZ, fehl = [...new Set(plan.filter((s, i) => !erg[i]))], vorher = best();
    if (ok) { S.aufOk = S.aufOk || {}; S.aufOk[kk] = Math.max(vorher, n1, 1); save(); }
    const bleibt = !ok && vorher > 0;
    app.innerHTML = top(zur()) + `<div class="card kapk auf">${eye}<h1 class="kh">${ok ? 'Erledigt: ' + bn : bleibt ? 'Übungsrunde: ' + n1 + ' von ' + AUFN : 'Noch nicht geschafft'}</h1>
    <div class="aufb gross">${bauBild(a[1], b0 + (bleibt ? vorher : n1))}</div>
    <p class="lead">${bleibt ? `${n1} von ${AUFN} richtig. Deine Stufe bleibt trotzdem erledigt, du hast sie schon mit ${vorher} von ${AUFN} geschafft.` : ok ? `<b>${GESCH[a[1]][1][A.s]}</b> ${n1} von ${AUFN} richtig – diese Stufe ist erledigt.` : `${n1} von ${AUFN} richtig, nötig sind ${AUFZ}. Eine neue Runde bringt neue Zahlen; die Baustelle beginnt dann wieder beim alten Stand.`}</p>
    ${fehl.length ? `<p class="sm dim" style="margin:.5rem 0 .8rem">Nicht im ersten Versuch richtig: ${fehl.map(nmK).join(' · ')}</p>` : ''}
    <div class="row">${ok || bleibt ? `<a class="btn" href="${stadt(A.i + 1)}">Zurück in die Stadt →</a>${UEB}</div>${UEBH}<div>` : `<button class="btn" id="aufgo">Neue Runde</button><a class="btn ghost" href="${stadt(A.i)}">Stadtplan</a>`}</div></div>`;
    bindHome(); $('#aufgo').onclick = run; window.scrollTo(0, 0);
  }
  start();
}
""".replace('__AUFZ__', '0' if test else 'Math.ceil(AUFN * 2 / 3)') + Z + "\n"
anker = "const HK = /^#(?:kap=(\\d+)-(\\d+)(-n)?|fund=(\\d+)|tr=(\\d+)-(\\d+)|sa=(\\d+)-(\\d+))$/.exec(location.hash)"
assert s.count(anker) == 1
i = s.index(anker)
# Kommentar vor HK mitnehmen: JS davor einsetzen
k = s.rfind('/*', 0, i); assert i - k < 600
s = s[:k] + JS + s[k:]
weiche = "if (HK && hk >= 5 && hk <= 10 &&"
assert s.count(weiche) == 1
W = """/* ==AUF-WEICHE-A== */const HA = /^#auf=(\\d+)-(\\d+)-([12])$/.exec(location.hash), QA = new URLSearchParams(location.search);
if (HA && AUF[HA[1]] && AUF[HA[1]][HA[2] - 1]) { const ka = +HA[1], kp = '#' + ka + '-' + AUF[ka][HA[2] - 1][5]; S.kl = Math.min(ka, 10); S.von = Math.min(ka, 10); setCh(kapP(kp) ? kp : '#' + Math.min(ka, 10) + '-1'); save(); viewAuf({ k: ka, n: HA[2] - 1, s: HA[3] - 1, t: (QA.get('t') || '').replace(/[^\\d,]/g, ''), i: Math.max(0, +QA.get('i') || 0) }); } else /* ==AUF-WEICHE-Z== */ """
s = s.replace(weiche, W + weiche)
for bad in ('window.__', "'#test'", 'localStorage.setItem'):
    assert bad not in s, bad
open(p, 'w').write(s); print(p, len(s), 'TEST' if test else '')
