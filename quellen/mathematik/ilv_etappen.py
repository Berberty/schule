#!/usr/bin/env python3
"""ILV-Seiten in Etappen mit Pausen (Norbert 13.12.2026: „Das wäre für den Schüler wahrscheinlich angenehmer,
wenn das in Etappen eingeteilt werden könnte und nicht am Stück durchgeht.“). Wiederholbar.
Je Block werden die Stationen zu Etappen von höchstens etwa 18 Folien gebündelt (nie über ein Blockende hinweg).
Am Ende einer Etappe folgt eine Pausenseite; im Kopf steht „Noch N Folien bis zur Pause“.
Aufruf: python3 ilv_etappen.py <Ordner> ilv-mathematik-9 …"""
import sys, re, pathlib
CSS = """<style id="ilv-etap-stil">
.st-rest{margin-top:.4rem;font:600 .9rem/1.2 var(--f-display);letter-spacing:.08em;text-transform:uppercase;color:var(--lamp)}
.st-rest:empty{display:none}
.ks-pause{margin:1.2rem auto 0;width:min(36rem,100%);border:2px solid var(--el);display:grid;gap:.7rem}
.ks-pause h1{font:700 1.9rem/1.05 var(--f-display);letter-spacing:.01em;text-transform:uppercase;text-wrap:balance}
.ks-pause .ks-pp{font-size:1.1rem;line-height:1.35}
.ks-pause .nav{margin-top:.4rem;display:flex;flex-wrap:wrap;gap:.6rem;justify-content:flex-end}
.ks-pause .btn.plain{border:2px solid var(--line);color:var(--ink);padding-left:.9rem;padding-right:.9rem}
</style>
"""
JS = r"""/* ==ILV-ETAP-A== Etappen mit Pausen (Norbert 13.12.2026): je Block Stationen zu höchstens etwa 18 Folien bündeln, danach eine Pausenseite. Gespeichert wird nichts Neues. */
const ETAP_MAX = 18; /* höchstens etwa so viele Folien am Stück */
const ETAP = (() => { const out = [];
  [...new Set(COURSE.map(c => c.block))].forEach(b => {
    const st = COURSE.map((c, i) => c.block === b ? i : -1).filter(i => i >= 0), n = st.map(i => COURSE[i].steps.length), T = n.reduce((a, x) => a + x, 0);
    const k = Math.min(st.length, Math.max(1, Math.ceil(T / ETAP_MAX)));
    /* gleichmäßig teilen: größte Etappe so klein wie möglich (dynamische Programmierung über Schnittstellen) */
    const P = [0]; n.forEach(x => P.push(P[P.length - 1] + x));
    const D = [...Array(k + 1)].map(() => Array(st.length + 1).fill(Infinity)), C = [...Array(k + 1)].map(() => Array(st.length + 1).fill(0)); D[0][0] = 0;
    for (let j = 1; j <= k; j++) for (let e = 1; e <= st.length; e++) for (let s = j - 1; s < e; s++) { const v = Math.max(D[j - 1][s], P[e] - P[s]); if (v < D[j][e]) { D[j][e] = v; C[j][e] = s; } }
    const cuts = []; let e = st.length; for (let j = k; j > 0; j--) { const s = C[j][e]; cuts.unshift(st.slice(s, e)); e = s; }
    cuts.forEach(g => out.push(g));
  });
  return out; })();
const etapVon = si => ETAP.findIndex(g => g.includes(si));
const etapEnde = si => { const g = ETAP[etapVon(si)]; return g && g[g.length - 1] === si; };
function restTxt(si) { if (S.wdh || S.free) return ''; const e = etapVon(si), g = ETAP[e] || [si]; let n = 0; g.filter(i => i >= si).forEach(i => COURSE[i].steps.forEach(s => { if (!S.res[s.id]) n++; }));
  return n ? `Noch ${etPl(n)} bis zur ${e + 1 < ETAP.length ? 'Pause' : 'Auswertung'}` : ''; }
function showPause(si) {
  teardown(); S.view = 'pause'; S.viewWas = 'step'; S.st = si + 1; S.sp = 0; save(); renderTop();
  const main = $('#main'); main.innerHTML = ''; window.scrollTo(0, 0); cur = { timers: [], objs: [] };
  const e = etapVon(si), g = ETAP[e], nx = ETAP[e + 1], t = total();
  let p = 0, m = 0, sk = 0, f = 0; g.forEach(i => { const s = stScore(i); p += s.p; m += s.m; sk += s.sk; f += COURSE[i].steps.length; });
  const nf = nx.reduce((a, i) => a + COURSE[i].steps.length, 0), von = nx[0] + 1, bis = nx[nx.length - 1] + 1;
  const weiter = el('button', { class: 'btn', type: 'button', id: 'pweiter', text: `Weiter mit Station ${si + 2}` });
  const genug = el('button', { class: 'btn plain', type: 'button', id: 'pgenug', text: 'Für heute genug' });
  weiter.addEventListener('click', () => gotoStation(si + 1)); genug.addEventListener('click', () => showStart());
  const blk = COURSE[nx[0]].block !== COURSE[si].block;
  main.append(el('section', { class: 'card ks-pause' },
    el('div', { class: 'eyebrow', text: `Etappe ${e + 1} von ${ETAP.length} · Pause` }),
    el('h1', { text: `${etPl(f)} geschafft` }),
    el('p', { class: 'ks-pp', text: (g.length > 1 ? `Stationen ${g[0] + 1} bis ${si + 1}` : `Station ${si + 1}`) + (m ? `: ${p} von ${m} Punkten` : '') + (sk ? ` · ${sk} übersprungen` : '') + `. Insgesamt bisher ${t.p} Punkt${t.p === 1 ? '' : 'e'}.` }),
    blk ? el('p', { class: 'ks-pp', text: `Damit ist der Block „${String(BLOCKS[COURSE[si].block]).replace(/­/g, '')}“ abgeschlossen.` }) : null,
    el('p', { class: 'note', text: `Als Nächstes: Etappe ${e + 2} mit ${von === bis ? 'Station ' + von : 'den Stationen ' + von + ' bis ' + bis}, zusammen ${etPl(nf)}. Der Stand gilt, solange diese Seite offen ist. Jede Station lässt sich auf der Startseite auch einzeln wählen.` }),
    el('div', { class: 'nav' }, genug, weiter)));
  fit();
}
/* ==ILV-ETAP-Z== */
"""
ordner = pathlib.Path(sys.argv[1])
for name in sys.argv[2:]:
    p = ordner / f'{name}.html'; s = p.read_text()
    s = re.sub(r'<style id="ilv-etap-stil">.*?</style>\n', '', s, flags=re.S)
    s = re.sub(r'/\* ==ILV-ETAP-A==.*?/\* ==ILV-ETAP-Z== \*/\n', '', s, flags=re.S)
    s = s.replace('</head>', CSS + '</head>', 1)
    a = '/* ---------- Eine Folie anzeigen ---------- */'
    assert s.count(a) == 1, name; s = s.replace(a, JS + a)
    # nach der letzten Station einer Etappe: Pausenseite
    alt = 'if (si + 1 < COURSE.length) showStep(si + 1, 0); else showSum();'
    neu = 'if (si + 1 < COURSE.length) { if (!S.free && etapEnde(si)) return showPause(si); showStep(si + 1, 0); } else showSum();'
    if alt in s: s = s.replace(alt, neu)
    assert s.count(neu) == 1, name
    # Kopf der Station: Zeile „Noch N Folien bis zur Pause“
    alt = "el('h1', { text: st.title }))),\n    el('div', { class: 'work'"
    neu = "el('h1', { text: st.title }), el('div', { class: 'st-rest', id: 'st-rest', text: restTxt(si) }))),\n    el('div', { class: 'work'"
    if alt in s: s = s.replace(alt, neu)
    assert s.count(neu) == 1, name
    # laufend aktualisieren
    alt = "function folRest() {\n  if (S.view !== 'step') return;\n"
    neu = "function folRest() {\n  if (S.view !== 'step') return;\n  { const rs = $('#st-rest'); if (rs && typeof restTxt === 'function') rs.textContent = restTxt(S.st); }\n"
    if alt in s: s = s.replace(alt, neu)
    assert s.count(neu) == 1, name
    # Startseite: Hinweis auf die Etappen
    alt = 'der Einstieg ist also überall möglich.'
    neu = alt + ' Der Weg ist in Etappen von höchstens etwa 18 Folien geteilt; nach jeder Etappe folgt eine Pause.'
    if neu not in s: s = s.replace(alt, neu, 1)
    assert s.count(neu) == 1, name
    # Leiste oben: Blöcke nicht mehr „Etappe“ nennen, das Wort gehört jetzt den Abschnitten bis zur Pause
    alt = "const wer = G.k != null ? `Etappe ${k + 1}` :"
    neu = "const wer = G.k != null ? `${(typeof CFG !== 'undefined' && CFG.tileWord) || 'Block'} ${k + 1}` :"
    if alt in s: s = s.replace(alt, neu)
    assert s.count(neu) == 1, name
    for bad in ('localStorage.setItem', 'window.__'): assert bad not in s, (name, bad)
    p.write_text(s); print(name, 'ok')
