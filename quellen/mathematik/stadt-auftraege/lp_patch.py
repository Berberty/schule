#!/usr/bin/env python3
"""Setzt die Auftragsleiste der Mathe-Stadt in mathe-5 bis mathe-13.html ein (wiederholbar).
Aufruf aus der Stadt: mathe-8.html?auf=8&st=5&t=5,8&i=4#st=5 (Runde 3: ganze Station) oder mathe-12.html?auf=12&st=2&r=2&t=…&i=…#st=2
(Runde 2 in den Klassen 11–13: erste Hälfte der Station). Die Leiste zählt die Punkte und gibt den Rückweg
in die Stadt erst bei zwei Dritteln frei. Aufruf: python3 lp_patch.py <Ordner> ."""
import sys, re, json
d = '/home/claude/spiel/auf/'
BAU = open(d + 'auf_bau.js').read()
CSS = """<style id="auf-stil">
.auf-l{position:sticky;top:0;z-index:2000;display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;padding:.35rem .7rem;background:#1b2650;border-bottom:2px solid #5fd17a;color:#eef2fb;font:600 .82rem/1.2 "Barlow",system-ui,sans-serif}
.auf-l b{font:700 .9rem/1 "Barlow Condensed","Arial Narrow",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#5fd17a}
.auf-l .auf-n{flex:1 1 11rem;min-width:0;color:#c3cde6}
.auf-l .auf-p{display:inline-flex;align-items:center;gap:.5rem;white-space:nowrap}.auf-l .bau{width:6.4rem;height:auto;flex:none;border-radius:5px;cursor:zoom-in}
.auf-l .bau.gross{position:fixed;left:50%;top:4.5rem;transform:translateX(-50%);width:min(22rem,92vw);z-index:2001;box-shadow:0 8px 30px rgba(0,0,0,.5);cursor:zoom-out}
.auf-pop{position:fixed;left:50%;top:4.8rem;transform:translateX(-50%);z-index:2002;width:min(22rem,92vw);padding:.45rem .45rem .55rem;border-radius:12px;background:#1b2650;border:2px solid #5fd17a;box-shadow:0 10px 34px rgba(0,0,0,.55);color:#eef2fb;font:600 .9rem/1.25 "Barlow",system-ui,sans-serif;text-align:center;cursor:pointer;transition:opacity .35s}
.auf-pop .bau{display:block;width:100%;height:auto;border-radius:8px;margin-bottom:.4rem}
.auf-pop.weg{opacity:0}
@keyframes bauein{from{opacity:0;transform:translateY(-7px)}to{opacity:1;transform:none}}
.bau .neu{animation:bauein .9s ease both}
@media (prefers-reduced-motion:reduce){.bau .neu{animation:none}}
.auf-l .auf-b{position:relative;display:inline-block;width:5.5rem;height:.55rem;border-radius:.3rem;background:#34406b;overflow:visible}
.auf-l .auf-b i{position:absolute;left:0;top:0;bottom:0;border-radius:.3rem;background:#ffc52e;transition:width .4s}.auf-l.ok .auf-b i{background:#5fd17a}
.auf-l .auf-b u{position:absolute;top:-.2rem;bottom:-.2rem;width:2px;background:#fff}
.auf-l a,.auf-l button{display:inline-flex;align-items:center;min-height:1.9rem;padding:.15rem .7rem;border-radius:1rem;text-decoration:none;color:#eef2fb;border:1.3px solid #3a4a7a;background:none;font:inherit;white-space:nowrap;cursor:pointer}
.auf-l a.auf-w{background:#5fd17a;color:#0a1126;border-color:#5fd17a;font-weight:700}.auf-l button.auf-x{background:#ffc52e;color:#0a1126;border-color:#ffc52e;font-weight:700}
.auf-l [hidden]{display:none}
body.auf-modus header.top,body.auf-modus .st-head .eyebrow,body.auf-modus #st-rest{display:none!important}
.auf-k{font:700 .95rem/1.25 "Barlow Condensed","Arial Narrow",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#5fd17a;margin:0 0 .15rem}
.auf-ende{display:grid;gap:.7rem;justify-items:center;text-align:center}.auf-ende .bau{width:min(24rem,88vw);height:auto;border-radius:8px;box-shadow:0 6px 22px rgba(0,0,0,.45)}
.auf-ende .nav{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center}
@media print{.auf-l{display:none}}
</style>"""
JS = """<script id="auf-leiste">/* Auftrag aus der Mathe-Stadt, Runde 3 bzw. in 11–13 auch Runde 2 (Quelle: auf_daten.py, eingesetzt von lp_patch.py). Gespeichert wird nichts. */
(function(){
const Q = new URLSearchParams(location.search); if (!Q.has('auf')) return;
const K = __K__, AUF = __AUF__, STU = __STU__, GESCH = __GESCH__;
__BAU__
const n = Math.max(1, +Q.get('st') || 1) - 1, a = AUF[n]; if (!a) return;
const RD = Q.get('r') === '2' ? 2 : 3, t = (Q.get('t') || '').replace(/[^\\d,]/g, ''), i = Math.max(0, +Q.get('i') || 0), stadt = j => 'mathe-stadt.html?k=' + K + '&t=' + t + '&i=' + j;
const bar = document.createElement('div'); bar.className = 'auf-l';
const nameR = a[2] + ': ' + a[0] + ' · ' + STU[a[1]][RD - 1] + ' · Runde ' + RD + ' von 3';
bar.innerHTML = '<b>Auftrag</b><span class="auf-n">' + nameR + '</span><span class="auf-p" role="status"></span>'
  + '<button type="button" class="auf-x" hidden>Noch einmal</button><a href="' + stadt(i) + '">Stadtplan</a><a class="auf-w" hidden href="' + stadt(i + 1) + '">Erledigt – zurück in die Stadt →</a>';
document.body.insertBefore(bar, document.body.firstChild);
const N = bar.querySelector('.auf-n'), P = bar.querySelector('.auf-p'), W = bar.querySelector('.auf-w'), X = bar.querySelector('.auf-x'); let alt = '', vorn = null, gross = false;
P.addEventListener('click', e => { if (e.target.closest('.bau')) { gross = !gross; const b = P.querySelector('.bau'); if (b) b.classList.toggle('gross', gross); } });
/* Runde 2: nur die erste Hälfte der Station (die leichteren Aufgaben), Runde 3: die ganze Station */
const teil = () => { const st = COURSE[n].steps, z = RD === 2 ? Math.ceil(st.length / 2) : st.length; let p = 0, m = 0, k = 0; st.slice(0, z).forEach(x => { const r = S.res[x.id]; if (!(r && r.skip && x.ein)) m += x.pts; if (r) { p += r.p; k++; } }); return { p, m, all: k === z, z }; };
const stufe = (s, need) => 6 * (RD - 1) + (s.p <= 0 ? 0 : s.p >= need ? 4 + Math.min(2, Math.floor(2 * (s.p - need) / Math.max(1, s.m - need) + 1e-9)) : Math.max(1, Math.floor(4 * s.p / need + 1e-9)));
/* Jeder neue Bauschritt erscheint kurz groß, damit man die Baustelle wachsen sieht (Norbert 12.12.2026) */
let popT = 0; const pop = (bn, von, ok) => { document.querySelectorAll('.auf-pop').forEach(e => e.remove()); clearTimeout(popT);
  const d = document.createElement('div'); d.className = 'auf-pop'; d.setAttribute('role', 'status');
  d.innerHTML = bauBild(a[1], bn, von) + (ok ? 'Geschafft – ' + GESCH[a[1]][1][RD - 1] : 'Die Baustelle wächst.');
  const zu = () => { d.classList.add('weg'); setTimeout(() => d.remove(), 400); }; d.addEventListener('click', zu); document.body.append(d); popT = setTimeout(zu, 2600); };
const zeig = () => { let s; try { s = teil(); } catch (e) { return; } const need = Math.ceil(s.m * 2 / 3), sig = s.p + '|' + s.m + '|' + s.all; if (sig === alt) return; alt = sig;
  /* Bild: 4 Schritte bis zur Hürde, 2 weitere bis zur vollen Punktzahl; schon der erste Punkt zeigt etwas */
  const bn = stufe(s, need);
  P.innerHTML = bauBild(a[1], bn, vorn != null && bn > vorn ? vorn : null).replace('class="bau"', 'class="bau' + (gross ? ' gross' : '') + '"') + '<span class="auf-b"><i style="width:' + Math.min(100, s.m ? 100 * s.p / s.m : 0).toFixed(0) + '%"></i><u style="left:' + (s.m ? 100 * need / s.m : 67).toFixed(0) + '%"></u></span>' + s.p + ' von ' + s.m + ' Punkten · nötig ' + need;
  N.textContent = s.p >= need ? a[2] + ': ' + GESCH[a[1]][1][RD - 1] : nameR; N.title = s.p >= need ? '' : GESCH[a[1]][0][RD - 1];
  if (vorn != null && bn > vorn) pop(bn, vorn, s.p >= need);
  vorn = bn; W.hidden = s.p < need; X.hidden = !(s.all && s.p < need); bar.classList.toggle('ok', s.p >= need); };
X.addEventListener('click', () => { try { const q = [], z = teil().z; COURSE[n].steps.forEach((st, pi) => { if (pi >= z) return; const r = S.res[st.id]; if (r && st.pts > 0 && r.p < st.pts && !(st.ein && r.skip)) q.push([n, pi]); });
  if (q.length) { S.wdh = { q, k: 0, von: 'auf', b: null, d: {}, ok: 0, st: S.st, sp: S.sp }; save(); showStep(q[0][0], q[0][1]); } } catch (e) {} });
zeig(); setInterval(zeig, 700);
/* Auftragsmodus: kein Kursrahmen (Stationsleiste, Ziel, Pause), stattdessen der Bauauftrag; wer die Station verlässt, sieht die Abschlusskarte des Auftrags */
document.body.classList.add('auf-modus');
const kopf = () => { const h = document.querySelector('.st-head .st-tt'); if (!h || h.querySelector('.auf-k')) return; let z = COURSE[n].steps.length; try { z = teil().z; } catch (e) {}
  const d = document.createElement('div'); d.className = 'auf-k'; d.textContent = 'Bauauftrag · ' + a[0] + ' · ' + STU[a[1]][RD - 1] + ' · ' + z + ' Aufgaben'; h.insertBefore(d, h.firstChild); };
new MutationObserver(kopf).observe(document.getElementById('main') || document.body, { childList: true, subtree: true }); kopf();
const ende = () => { let s; try { s = teil(); } catch (e) { return; } const need = Math.ceil(s.m * 2 / 3), ok = s.p >= need; try { teardown(); } catch (e) {}
  S.view = 'auf'; const main = document.getElementById('main'); main.innerHTML = ''; window.scrollTo(0, 0);
  const sec = document.createElement('section'); sec.className = 'card ks-pause auf-ende';
  sec.innerHTML = '<div class="eyebrow">Auftrag · ' + a[2] + ' · Runde ' + RD + ' von 3</div><h1>' + (ok ? GESCH[a[1]][1][RD - 1] : 'Der Auftrag ist noch nicht erledigt') + '</h1>' + bauBild(a[1], stufe(s, need), null)
    + '<p class="ks-pp">' + s.p + ' von ' + s.m + ' Punkten, nötig sind ' + need + '.' + (ok ? '' : ' Mit „Noch einmal“ holst du dir die fehlenden Punkte.') + '</p><div class="nav">'
    + (ok ? '<button type="button" class="btn" data-z="' + stadt(i + 1) + '">Zurück in die Stadt →</button>' : '<button type="button" class="btn plain" data-z="' + stadt(i) + '">Stadtplan</button><button type="button" class="btn" id="auf-nochmal">Noch einmal</button>') + '</div>';
  main.append(sec); sec.addEventListener('click', e => { const z = e.target.closest('[data-z]'); if (z) location.href = z.dataset.z; else if (e.target.closest('#auf-nochmal')) X.click(); }); };
const _start = showStart, _pause = showPause, _sum = showSum, _step = showStep;
showStart = function () { return ende(); }; showPause = function () { return ende(); }; showSum = function () { return ende(); };
showStep = function (si, pi) { if (!S.wdh && (si > n || (si === n && RD === 2 && pi >= (() => { try { return teil().z; } catch (e) { return 1e9; } })()))) return ende(); return _step.apply(this, arguments); };
})();</script>"""
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
ordner = sys.argv[1].rstrip('/') + '/'
TX = json.load(open(d + 'auf_lp_text.json'))
for k in (5, 6, 7, 8, 9, 10, 11, 12, 13):
    p = ordner + f'mathe-{k}.html'; s = open(p).read()
    s = re.sub(r'<style id="auf-stil">.*?</style>\n?', '', s, flags=re.S); s = re.sub(r'<script id="auf-leiste">.*?</script>\n?', '', s, flags=re.S)
    auf = json.load(open(d + f'auf_lp_{k}.json'))
    assert len(auf) == len(re.findall(r"\n  \{\n\s+block: ", s[s.index('const COURSE = ['):])) or True
    for name in ('function stScore(', 'function showStep(', 'function save('): assert name in s, (k, name)
    blk = CSS + '\n' + JS.replace('__K__', str(k)).replace('__AUF__', J(auf)).replace('__STU__', J(TX[0])).replace('__GESCH__', J(TX[1])).replace('__BAU__', BAU) + '\n'
    assert s.count('</body>') == 1
    s = s.replace('</body>', blk + '</body>')
    for bad in ('window.__', 'localStorage.setItem'): assert bad not in s, (k, bad)
    open(p, 'w').write(s); print(p, len(s))
