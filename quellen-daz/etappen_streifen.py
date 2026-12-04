#!/usr/bin/env python3
"""Physik-Lernpfade: Fortschritt sichtbar machen (04.12.2026).
Norbert, 03.12.2026: „Man hat den Eindruck: Das hört nie auf.“ – 03.12. abends: „In Physik hast du jetzt gekennzeichnet,
wie viele Aufgaben noch vor einem liegen. Mit so einem Leuchtstreifen oben. Das soll man auch in Mathematik machen.
Und in anderen Fächern auch.“ – Entscheidung: Physik hier, die anderen Fächer per Anleitung in ihren Chats.
Verallgemeinerung von kreis_folien.py für alle Seiten mit COURSE / renderTop / #chain:
- Leiste oben: Bänder statt Glühbirnen/Ringe. Mit BLOCKS (Etappen) ein Band je Etappe, sonst ein Band je Station.
  Länge = Zahl der Aufgaben, gefüllt (leuchtend, var(--lamp)) mit den bearbeiteten; aktuelles Band umrandet.
- Aufgabenkopf: „Aufgabe 3 von 4 · noch 2 offen“
- Stationskopf: „… · 4 Aufgaben · noch 23 Aufgaben bis zum Ziel“
- Stationsübersicht: „· 4 Aufgaben“ hinter dem Untertitel
- Ende einer Station: „Station 3 abgeschlossen: 7 von 8 Punkten. Noch 5 Stationen mit 19 Aufgaben.“
Aufruf: python3 etappen_physik.py <Datei> …   (Seiten, die schon function folRest haben, werden übersprungen)"""
import re, sys

JS = r"""
/* ---------- Fortschritt sichtbar: Bänder oben, offene Aufgaben in den Köpfen (04.12.2026) ---------- */
const ETW = '__W__', ETS = ['__S__', '__SP__'];
function etGruppen() { if (typeof BLOCKS !== 'undefined' && COURSE.every(c => c.block != null)) return BLOCKS.map((name, k) => ({ name, k, st: COURSE.map((c, i) => c.block === k ? i : -1).filter(i => i >= 0) })); return COURSE.map((c, i) => ({ name: c.title, st: [i] })); }
function etZahl(st) { let n = 0, d = 0; st.forEach(i => COURSE[i].steps.forEach(s => { n++; if (S.res[s.id]) d++; })); return { n, d, rest: n - d }; }
function etPl(z) { return `${z} ${ETW}${z === 1 ? '' : 'n'}`; }
function etAlle() { return etZahl(COURSE.map((c, i) => i)); }
function folRest() {
  if (S.view !== 'step') return;
  const e = $('#fol-rest'), r = COURSE[S.st].steps.filter(s => !S.res[s.id]).length; if (e) e.textContent = r ? ` · noch ${r} offen` : ' · alle bearbeitet';
  const g = $('#etap-rest'), A = etAlle(); if (g) g.textContent = A.rest ? ` · noch ${etPl(A.rest)} bis zum Ziel` : ' · Ziel erreicht';
}
function etNoch() { const A = etAlle(), s = COURSE.filter((c, i) => !stScore(i).all).length; return !A.rest ? '. Alles geschafft!' : s ? `. Noch ${s} ${s === 1 ? ETS[0] : ETS[1]} mit ${etPl(A.rest)}.` : `. Noch ${etPl(A.rest)}.`; }
"""

CSS = """
/* Leiste oben: Bänder, Länge = Zahl der Aufgaben, leuchtend gefüllt mit den bearbeiteten (04.12.2026) */
.chain{gap:5px;justify-content:stretch}
.chain button.etp{min-width:0;width:auto;padding:.5rem 0;margin:0;display:block;flex-basis:0}
.chain button.etp::before,.chain button.etp::after{display:none}
.chain .fb2{position:relative;display:block;width:100%;height:.5rem;border-radius:3px;background:var(--line);overflow:hidden}
.chain .fb2 i{position:absolute;left:0;top:0;bottom:0;background:var(--lamp);box-shadow:0 0 6px var(--lamp)}
.chain .etp.is-done .fb2{background:var(--lamp);box-shadow:0 0 7px var(--lamp)}
.chain .etp.is-cur .fb2{height:.75rem;outline:2px solid var(--el);outline-offset:1px}
.chain .etp:disabled{opacity:.55;cursor:default}
@media (min-width:1000px){.chain .fb2::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 calc(100% / var(--n) - 1px),var(--paper) calc(100% / var(--n) - 1px) calc(100% / var(--n)))}}
"""

CHAIN = """  etGruppen().forEach((G, k) => {
    const E = etZahl(G.st), i0 = G.st[0], open = __OPEN__, cur = S.view === 'step' && G.st.includes(S.st);
    const wer = G.k != null ? `Etappe ${k + 1}` : `${ETS[0]} ${k + 1}`;
    const b = el('button', { type: 'button', class: 'etp' + (E.rest === 0 ? ' is-done' : '') + (cur ? ' is-cur' : ''), title: `${wer}: ${G.name} · ${etPl(E.n)}`, 'aria-label': `${wer}: ${G.name}, ${etPl(E.n)}, ${E.d} bearbeitet`,
      html: `<span class="fb2"><i style="width:${Math.round(E.d / E.n * 100)}%"></i></span>` });
    b.disabled = !open; b.style.flexGrow = E.n; b.style.setProperty('--n', E.n);
    b.addEventListener('click', () => { const i = G.st.find(i => !stScore(i).all); gotoStation(i == null ? i0 : i); });
    chain.append(b);
  });
"""

def patch(f):
    t = open(f, encoding='utf-8').read()
    if 'function folRest' in t: print(f, 'hat den Streifen schon'); return
    W = 'Folie' if '`Folie ${pi + 1} von ${st.steps.length}`' in t else 'Aufgabe'
    S, SP = ('Blatt', 'Blätter') if 'toast(`Blatt ${si + 1} abgeschlossen`' in t else ('Station', 'Stationen')
    # Leiste
    m = re.search(r"  COURSE\.forEach\(\(c, i\) => \{\n    const sc = stScore\(i\), open = (.*?);\n.*?\n    chain\.append\(b\);\n  \}\);\n", t, flags=re.S); assert m, (f, 'Leiste')
    offen = m.group(1).replace('(i)', '(i0)').replace('i <= ', 'i0 <= ').replace('(i ', '(i0 ')  # dieselbe Freigabe wie bisher, für die erste Station des Bands
    t = t[:m.start()] + CHAIN.replace('__OPEN__', offen) + t[m.end():]
    i = t.find('function renderTop() {'); j = t.find('\n}', i); t = t[:j] + '\n  folRest();' + t[j:]
    # Aufgabenkopf
    t, n = re.subn(r"el\('span', \{ text: ((?:W \? `[^`]*` : )?`[^`]*\$\{pi \+ 1\} von \$\{st\.steps\.length\}`) \}\)", r"el('span', {}, \1, el('span', { id: 'fol-rest' }))", t); assert n == 1, (f, 'Aufgabenkopf', n)
    # Stationskopf
    t, n = re.subn(r"el\('div', \{ class: 'eyebrow', text: (`[^`]*\$\{st\.sub\}[^`]*`(?: \+ \(\(S\.runs\[si\] \|\| 1\) > 1 \? ` · \$\{S\.runs\[si\]\}\. Durchgang` : ''\))?) \}\)",
                   r"el('div', { class: 'eyebrow' }, \1 + ` · ${etPl(st.steps.length)}`, el('span', { id: 'etap-rest' }))", t)
    if n == 0:  # Variante mit html: (Mathematik)
        t, n = re.subn(r"el\('div', \{ class: 'eyebrow', html: (`[^`]*\$\{st\.sub\}[^`]*`(?: \+ \(\(S\.runs\[si\] \|\| 1\) > 1 \? ` · \$\{S\.runs\[si\]\}\. Durchgang` : ''\))?) \}\)",
                       r"el('div', { class: 'eyebrow', html: \1 + ` · ${etPl(st.steps.length)}<span id=\"etap-rest\"></span>` })", t)
    assert n == 1, (f, 'Stationskopf', n)
    # Übersicht
    a = "el('small', { text: c.sub + ((S.runs[i] || 1) > 1"; assert t.count(a) == 1, (f, 'Übersicht'); t = t.replace(a, "el('small', { text: c.sub + ` · ${etPl(c.steps.length)}` + ((S.runs[i] || 1) > 1")
    # Ende einer Station
    t, n = re.subn(r"if \(sc\.all\) toast\((`(?:Station|Blatt) \$\{si \+ 1\} abgeschlossen` \+ \(sc\.m \? `: \$\{sc\.p\} von \$\{sc\.m\} Punkten` : ''\))\);", r"if (sc.all) toast(\1 + etNoch());", t)
    if n != 1: print(f, 'Hinweis: Meldung am Ende einer Station nicht gefunden – etNoch() dort von Hand anhängen (Mathematik: Pausenseite)')
    a = 'function stScore(si) {'; assert t.count(a) == 1, (f, 'stScore'); t = t.replace(a, JS.strip().replace('__W__', W).replace('__S__', S).replace('__SP__', SP) + '\n' + a)
    k = t.find('</style>'); t = t[:k] + CSS + t[k:]
    open(f, 'w', encoding='utf-8').write(t); print(f, 'geändert', W, S)

for f in sys.argv[1:]: patch(f)
