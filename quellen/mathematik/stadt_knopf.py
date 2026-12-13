"""Mathe 5–13: Knopf „Mathe-Stadt“ über die ganze Breite direkt unter dem Schulaufgabentrainer-Knopf (Norbert 12.12.2026). Wiederholbar.
Aufruf: python3 stadt_knopf.py <Ordner>"""
import sys, re
SVG = ('<svg viewBox="0 0 120 64" aria-hidden="true"><rect width="120" height="64" rx="8" fill="#1d3a6b"/>'
       '<circle cx="96" cy="14" r="7" fill="#ffc52e"/>'
       '<path d="M0 64V40h14V30h12v10h8V22h16v42z" fill="#2e4f86"/>'
       '<path d="M50 64V34l12-10 12 10v30z" fill="#e8a400"/><path d="M58 64V50h8v14z" fill="#1d3a6b"/>'
       '<path d="M74 64V28h18v36z" fill="#5b8fff"/><path d="M78 34h4v4h-4zM86 34h4v4h-4zM78 44h4v4h-4zM86 44h4v4h-4z" fill="#dfe8ff"/>'
       '<path d="M92 64V42h12V36h10v28z" fill="#2e4f86"/><path d="M0 60h120v4H0z" fill="#5fd17a"/></svg>')
CSS = ('<style id="stadt-knopf-stil">.stadt-k{display:flex;align-items:center;gap:.8rem;margin:.6rem 0 0;padding:.5rem .95rem .5rem .55rem;'
       'border:2px solid #ffc52e;border-radius:.6rem;background:linear-gradient(135deg,#1b2650,#121a36 60%);color:#eef2fb;text-decoration:none;'
       'box-shadow:0 0 0 1px rgba(255,197,46,.15),0 6px 22px rgba(255,197,46,.12)}'
       '.ks-kopf>.stadt-k{grid-column:1/-1;margin-top:0}@media (min-width:900px){.ks-kopf>.stadt-k{margin-top:-1rem}}.stadt-k svg{flex:none;width:4.6rem;height:auto;border-radius:.4rem}'
       '.stadt-k span{flex:1;display:flex;flex-direction:column;gap:.25rem;min-width:0}'
       '.stadt-k b{font:700 1.25rem/1 "Barlow Condensed","Arial Narrow",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#ffc52e}'
       '.stadt-k small{font:500 .9rem/1.3 "Barlow",system-ui,sans-serif;color:#c3cde6}'
       '.stadt-k::after{content:"→";color:#ffc52e;font:700 1.2rem/1 system-ui,sans-serif}.stadt-k:hover{background:linear-gradient(135deg,#223062,#16204a 60%)}</style>')
def js(k):
    return ('<script id="stadt-knopf">(function(){\n'
            'function setz() { if (document.querySelector(\'.stadt-k\')) return; const sat = document.querySelector(\'.sat-k\'); if (!sat) return;\n'
            f'  const a = document.createElement(\'a\'); a.className = \'stadt-k\'; a.href = \'mathe-stadt.html?k={k}\';\n'
            f'  a.innerHTML = \'{SVG}<span><b>Mathe-Stadt</b><small>Schnitzeljagd zur Schulaufgabe: Stationen wählen, durch die Stadt ziehen, Baustellen fertig bauen.</small></span>\';\n'
            '  sat.insertAdjacentElement(\'afterend\', a); }\n'
            'new MutationObserver(setz).observe(document.body, { childList: true, subtree: true }); setz();\n'
            '})();</script>')
for k in range(5, 14):
    p = f'{sys.argv[1]}/mathe-{k}.html'; s = open(p, encoding='utf-8').read()
    s = re.sub(r'<style id="stadt-knopf-stil">.*?</style>', '', s, flags=re.S)
    s = re.sub(r'<script id="stadt-knopf">.*?</script>', '', s, flags=re.S)
    a = '<script id="sat-knopf">'
    assert s.count(a) == 1, p
    e = s.index('</script>', s.index(a)) + len('</script>')
    s = s[:e] + CSS + js(k) + s[e:]
    assert 'localStorage' not in s[e:e + 4000]
    open(p, 'w', encoding='utf-8').write(s); print('ok', p)
