"""Liste „Einzelne Station wählen (N)“ je Block bzw. Sitzung auf den ILV-Startseiten (Norbert 12.12.2026).
Wiederholbar: python3 ilv_stationen.py <Datei> ..."""
import re, sys
CSS = '''<style id="ilv-st-stil">
.ilv-bl{margin-top:1.5rem}
.ilv-bh{display:flex;flex-wrap:wrap;align-items:baseline;gap:.2rem 1rem;margin:0 0 .6rem}
.ilv-bh b{font:700 1.25rem/1.1 var(--f-display);letter-spacing:.06em;text-transform:uppercase}
.ilv-bh span{color:var(--ink2);font-size:.9rem}
.ilv-bg{display:grid;gap:.6rem;grid-template-columns:minmax(0,1fr)}
@media (min-width:700px){.ilv-bg{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}}
.ilv-k{--acc:#ffc52e;background:var(--bench);border:1px solid var(--bench3);border-left:4px solid var(--acc);border-radius:.75rem;padding:.55rem .2rem .1rem .1rem}
.ilv-k:nth-child(4n+2){--acc:#7fb2ff}.ilv-k:nth-child(4n+3){--acc:#5fd39a}.ilv-k:nth-child(4n+4){--acc:#ff8f6b}
.ilv-kt{display:flex;align-items:baseline;gap:.55rem;padding:0 .7rem}
.ilv-kt i{font:700 .85rem/1 var(--f-display);letter-spacing:.08em;text-transform:uppercase;color:var(--acc);font-style:normal;white-space:nowrap}
.ilv-kt b{font-weight:600;font-size:1.02rem;line-height:1.2}
.ilv-kt small{display:block;color:var(--ink2);font-size:.82rem;margin-top:.15rem}
.ilv-st{margin:.25rem .7rem .4rem}
.ilv-st summary{display:flex;align-items:center;gap:.4rem;min-height:2.4rem;cursor:pointer;list-style:none;font-weight:600;font-size:.92rem;line-height:1.2}
.ilv-st summary::-webkit-details-marker{display:none}
.ilv-st summary::before{content:"";width:.5rem;height:.5rem;margin:0 .2rem 0 .15rem;border-right:2px solid var(--acc);border-bottom:2px solid var(--acc);transform:rotate(-45deg)}
.ilv-st[open] summary::before{transform:rotate(45deg)}
.ilv-st ol{list-style:none;margin:.15rem 0 0;padding:0;border-top:1px solid var(--line)}
.ilv-st li{border-bottom:1px solid var(--line)}
.ilv-st li:last-child{border-bottom:0}
.ilv-st a{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:.6rem;align-items:center;min-height:2.75rem;padding:.3rem .2rem;text-decoration:none;color:inherit;font-size:.95rem;line-height:1.2}
.ilv-st a b{width:1.7rem;height:1.7rem;border-radius:50%;display:grid;place-items:center;border:1.5px solid var(--acc);color:var(--acc);font:700 .95rem/1 var(--f-display)}
.ilv-st a.fertig b{background:var(--acc);color:#0a1126}
.ilv-st a small{color:var(--ink2);font-size:.8rem;white-space:nowrap}
.ilv-st a::after{content:"→";color:var(--acc);font-weight:700}
.ilv-st a:hover span{text-decoration:underline}
.road span{hyphens:auto;-webkit-hyphens:auto;overflow-wrap:anywhere}
</style>
'''
JS = r'''/* ==ILV-ST-A== Je Block bzw. Sitzung: „Einzelne Station wählen (N)“, jede Station frei, Direktlink #st=N (Norbert 12.12.2026) */
function stListe() {
  const G = etGruppen(), WORT = (typeof CFG !== 'undefined' && CFG.tileWord) || 'Block', ROEM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  const nAufg = COURSE.reduce((a, c) => a + c.steps.length, 0), mehr = G.length === 1 ? WORT : ({ Sitzung: 'Sitzungen', Block: 'Blöcke', Phase: 'Phasen', Etappe: 'Etappen', Teil: 'Teile' }[WORT] || WORT);
  let h = `<div class="ilv-bh"><b>Die ${G.length} ${mehr}</b><span>${COURSE.length} Stationen · ${nAufg} Aufgaben · jede Station frei wählbar</span></div><div class="ilv-bg">`;
  G.forEach((g, gi) => {
    const f = g.st.reduce((a, i) => a + COURSE[i].steps.length, 0), hier = started() && g.st.includes(S.st);
    const T = typeof CFG !== 'undefined' && CFG.tiles && CFG.tiles[gi], kopf = `<i>${WORT} ${T ? T[0] : ROEM[gi] || gi + 1}</i><b>${T ? T[1] : g.name}</b>`;
    h += `<div class="ilv-k"><div class="ilv-kt">${kopf}</div><div class="ilv-kt"><small>${g.st.length}&nbsp;Station${g.st.length > 1 ? 'en' : ''} · ${f}&nbsp;Aufgaben</small></div>`
      + `<details class="ilv-st"${hier ? ' open' : ''}><summary>Einzelne Station wählen (${g.st.length})</summary><ol>`
      + g.st.map(i => { const sc = stScore(i), n = COURSE[i].steps.length; return `<li><a href="#st=${i + 1}" data-st="${i}"${sc.all ? ' class="fertig"' : ''}><b>${i + 1}</b><span>${COURSE[i].title}</span><small>${sc.all ? 'geschafft' : n + '&nbsp;Aufgabe' + (n > 1 ? 'n' : '')}</small></a></li>`; }).join('')
      + '</ol></details></div>';
  });
  const sec = el('section', { class: 'ilv-bl', 'aria-label': 'Stationen nach ' + mehr }); sec.innerHTML = h + '</div>';
  sec.addEventListener('click', e => { const a = e.target.closest('a[data-st]'); if (!a) return; e.preventDefault(); gotoStation(+a.dataset.st); });
  return sec;
}
function stHash() { const m = /^#st=(\d+)$/.exec(location.hash); if (!m || !COURSE[m[1] - 1]) return; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* egal */ } gotoStation(m[1] - 1); }
addEventListener('hashchange', stHash);
/* ==ILV-ST-Z== */
'''
for f in sys.argv[1:]:
    s = open(f, encoding='utf-8').read()
    s = re.sub(r'<style id="ilv-st-stil">.*?</style>\n', '', s, flags=re.S)
    s = re.sub(r'/\* ==ILV-ST-A==.*?/\* ==ILV-ST-Z== \*/\n', '', s, flags=re.S)
    s = s.replace("main.append(el('div', { class: 'start' }, left, right)); stListe && main.append(stListe());", "main.append(el('div', { class: 'start' }, left, right));")
    s = s.replace("  showStart();\n  stHash();\n}\nstart();", "  showStart();\n}\nstart();")
    s = s.replace("if (S.view === 'start' || innerWidth < 700", "if (innerWidth < 700")
    assert s.count('</head>') == 1 and s.count("main.append(el('div', { class: 'start' }, left, right));") == 1, f
    assert s.count("  showStart();\n}\nstart();") == 1 and s.count('function roadmap()') == 1 and s.count('  if (innerWidth < 700 || innerHeight < 420) {') == 1, f
    s = s.replace('</head>', CSS + '</head>', 1)
    s = s.replace("main.append(el('div', { class: 'start' }, left, right));", "main.append(el('div', { class: 'start' }, left, right)); stListe && main.append(stListe());", 1)
    s = s.replace('function roadmap()', JS + 'function roadmap()', 1)
    s = s.replace("  showStart();\n}\nstart();", "  showStart();\n  stHash();\n}\nstart();", 1)
    s = s.replace('  if (innerWidth < 700 || innerHeight < 420) {', "  if (S.view === 'start' || innerWidth < 700 || innerHeight < 420) {", 1)
    assert 'localStorage.setItem' not in s and 'window.__' not in s
    open(f, 'w', encoding='utf-8').write(s); print(f, len(s))

# Lehrkraft-Modus (fünfmal auf Punkte/Zeit tippen) entfernen – kein Testzugang in der öffentlichen Fassung (Norbert 12.12.2026)
for f in sys.argv[1:]:
    s = open(f, encoding='utf-8').read()
    s2 = re.sub(r"  /\* Lehrkraft: fünfmal schnell.*?\n  let taps = \[\];\n  \$\('#readout'\)\.addEventListener\('click', \(\) => \{\n.*?\n.*?\n  \}\);\n", '', s, flags=re.S)
    s2 = s2.replace("  if (OPEN) S.free = true;\n", "  S.free = OPEN;\n", 1)
    assert 'Lehrkraft-Modus' not in s2, f
    if s2 != s: open(f, 'w', encoding='utf-8').write(s2); print(f, 'Lehrkraft-Modus entfernt')
