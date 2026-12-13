"""Baut mathe_figuren.js: die Menschenfiguren wortgleich aus bio5-mensch.html (Biologie), in einem eigenen Namensraum MFIG,
damit die Helfer (sv, lerp …) nicht mit denen der Mathematik-Seiten zusammenstoßen. Aufruf: python3 mfig_bau.py <bio5-mensch.html>"""
import sys, re
L = open(sys.argv[1], encoding='utf-8').read().split('\n')
def block(start_pat, end_pat=None, incl_end=True):
    i = next(k for k, l in enumerate(L) if l.startswith(start_pat))
    if end_pat is None: return [L[i]]
    j = next(k for k in range(i, len(L)) if L[k].startswith(end_pat) and (k > i or incl_end))
    return L[i:j + 1] if incl_end else L[i:j]
def fn(name):  # ganze Funktion: von "function name(" bis zur schließenden Klammer in Spalte 0
    i = [k for k, l in enumerate(L) if l.startswith(f'function {name}(')][-1]  # die letzte Fassung gilt
    if L[i].rstrip().endswith('}') and L[i].count('{') == L[i].count('}'): return [L[i]]
    j = next(k for k in range(i + 1, len(L)) if L[k].startswith('}'))
    return L[i:j + 1]
teile = [block("const SVGNS"), fn('setAttrs'), fn('addKids'), fn('sv'), block('const lerp ='), block('let GRN ='), fn('smoothPts'), fn('ribbon'), fn('artHand'), fn('person'),
         block('const FK = (() => {', '})();'), fn('personSide')]
code = '\n'.join('\n'.join(t) for t in teile)
assert 'longS' in code and 'tasche: [7.9, -49.6]' in code, 'Vorlage zu alt'
aus = ("/* ===== Menschenfiguren – wortgleich aus bio5-mensch.html (Biologie-Baukasten), siehe claude/menschenfiguren-anleitung.md =====\n"
       "   Nicht hier ändern: Verbesserungen gehören in die Biologie-Fassung. MFIG.html(g) gibt eine Figur als SVG-Text zurück. */\n"
       "const MFIG = (() => {\n" + code + "\n  return { sv, FK, person, personSide, artHand, html: g => g.outerHTML };\n})();\n")
open('mathe_figuren.js', 'w', encoding='utf-8').write(aus); print('ok', len(aus))
