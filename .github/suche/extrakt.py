"""Texte und Stationen aus einer fertigen Lernseite lesen.

seite(name, roh) zerlegt eine HTML-Datei: base64 weg -> HTML-Text / Skripte trennen -> Skripte mit dem Zerleger
durchgehen -> Stationen (Objekte mit title + steps bzw. Aufrufe st('Titel', …)), Experimente, Kompass-Kapitel und
Rundgang-Raeume mit ihrer Sprungadresse erkennen und jeden Text der Station zuordnen, zu der er gehoert.
woerter(text) macht aus Text Suchwoerter.
"""
import bisect
import collections
import html
import json
import re
import unicodedata

from jswert import Quelle
from museum import lies_rundgang
from zerleger import MARK, entschluesselt, zerlege

# ---------------------------------------------------------------- Muster
B64 = re.compile(rb'[A-Za-z0-9+/=]{300,}')
B64A = re.compile(rb'base64,[A-Za-z0-9+/=]{40,}')
BLOCK = re.compile(r'<script\b([^>]*)>(.*?)</script\s*>|<style\b[^>]*>.*?</style\s*>|<!--.*?-->', re.S | re.I)
TITLE = re.compile(r'<title[^>]*>(.*?)</title>', re.S | re.I)
HEAD = re.compile(r'<(h[1-4])\b([^>]*)>(.*?)</\1>', re.S | re.I)
SVGDEF = re.compile(r'<(defs|title|desc)\b.*?</\1>', re.S | re.I)
ATTR = re.compile(r'\b(?:aria-label|alt|title|placeholder|data-titel)\s*=\s*(?:"([^"]*)"|\'([^\']*)\')', re.I)
TAG = re.compile(r'<[a-zA-Z/!][^<>]*>')
INLINE = re.compile(r'</?(?:b|i|em|strong|sup|sub|u|mark|wbr)\b[^<>]*>', re.I)
VOR = re.compile(r'''(?:([\w$]+)|['"]([\w\-]+)['"])\s*:\s*$''')
AUFRUF = re.compile(r'([\w$.]+)\(\s*$')
WORT = re.compile(r"[^\W\d_]+(?:\u00ad[^\W\d_]+)*")
DEF = re.compile(r'^(?:const|let|var|class|function\*?|async function)\s+([\w$]+)|^([A-Z][\w$]*\.[\w$]+)\s*=', re.M)
IDENT = re.compile(r"'[\w\-]+'|[A-Za-z_$][\w$]*")

KEY_WEG = set('''class id d fill stroke style type role href src viewBox viewbox transform points xmlns tag key icon ic pic svg
fontFamily font fontSize fontWeight cursor display position background color farbe col acc acc2 c rel target name_id for method
dominantBaseline textAnchor preserveAspectRatio x y w h1x tabindex event ev cls kl_id gate img bild datei ton file url path
strokeLinecap strokeLinejoin offset gradientUnits patternUnits rx ry cx cy dy dx mode align anchor side ref_id'''.split())
KEY_WEG |= {'text-anchor', 'font-size', 'font-weight', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'aria-hidden',
            'stroke-dasharray', 'dominant-baseline', 'stop-color', 'font-family', 'fill-opacity', 'clip-path', 'marker-end'}
FN_WEG = re.compile(r'(?:^|\.)(?:el|sv|\$|\$\$|createElement|createElementNS|getElementById|querySelector|querySelectorAll|addEventListener|'
                    r'removeEventListener|setAttribute|getAttribute|removeAttribute|hasAttribute|add|remove|toggle|contains|closest|matches|'
                    r'getItem|setItem|removeItem|getContext|split|join|replace|includes|startsWith|endsWith|indexOf|charAt|S|H|sn|import|require|'
                    r'getPropertyValue|setProperty|toDataURL|postMessage|dispatchEvent|KeyboardEvent|Event|CustomEvent|test|RegExp|url)$')
CSSIG = re.compile(r'[a-z\-]+\s*:\s*[^;:]+;\s*(?:[a-z\-]+\s*:|$)|^\s*[.#@][\w\-]+[^{]*\{|=>|\bfunction\s*\(|===|&&|\|\||'
                   r'#(?:define|include|ifdef|endif)\b|\b(?:vec[234]|gl_|uniform|varying|mat[34]|precision|void main)\b|\breturn\b.*;|translate\(|rotate\(|rgba?\(|var\(--|scale\(|calc\(')
PFAD = re.compile(r'^[MmLlHhVvCcSsQqTtAaZz0-9eE\s,.\-+' + MARK + r']+$')
PFADTEIL = re.compile(r'[MLHVCSQTAZmlhvcsqtaz]?-?\d+(?:\.\d+)?[ ,\-]-?\d')
KLASSEN = re.compile(r'^[a-z][a-z0-9]*(?:-[a-z0-9]+)*(?:\s+[a-z][a-z0-9]*(?:-[a-z0-9]+)*)*$')
BUCHST = re.compile(r'[^\W\d_]{3,}')

UNTER1 = re.compile(r"\(\s*(?:\d+\s*,\s*)?'(?:[^'\\]|\\.)*'\s*,\s*'((?:[^'\\]|\\.)*)'")
UNTER2 = re.compile(r"\bsub\s*:\s*'((?:[^'\\]|\\.)*)'")
KUERZEL = re.compile(r'^[A-Z][a-z]?\d+(?:/\d+)?(?: (SG|WWG|eA|gA))?(?: \d+(?:\.\d+)*(?:(?:,| und| bis) \d+(?:\.\d+)*)*)?(?:\s*·\s*|$)')   # »C9 SG 3«, »G12 eA 4«, »M1/2 1.1 und 1.2«, »F12/13 · Kultur«
RESTE = re.compile(r'[\w:\-]+\s*=\s*"[^"]*"?|\b(?:stroke|fill|font|display|width|height|opacity|margin|padding|color|background|transform|text|letter|max|min|flex|grid|border|position|top|left)(?:-[a-z]+)*\s*:\s*[^;\s][^;]*;?(?=\s*$|\s*[a-z\-]+\s*:)')
TECH = set('''middle none dim hidden canvas num multi tile start end auto left right center top bottom button click change input keydown keyup
pointerdown pointermove pointerup touchstart true false null undefined string number object function block flex grid inline absolute relative
order check match hide show open close play pause ready error success step view team solo score text label title value class style width height
round butt bevel miter linear square sine triangle sawtooth lowpass highpass bandpass noise white black red green blue yellow orange
resize scroll load focus blur submit checked disabled selected visible opacity transform fill stroke path circle rect line polygon polyline group
smooth instant nearest bold italic normal numeric decimal image video audio paused running polite assertive dialog status alert presentation
'''.split())

KARTE = re.compile(r'<a\b[^>]*\bhref="([\w\-]+\.html)"[^>]*>((?:(?!</a>).)*)</a>', re.S)

def sauber(s):
    """HTML-Schnipsel oder Klartext -> sichtbarer Text; dazu Bildbeschreibungen aus Attributen."""
    if '<' in s or '>' in s:
        extra = ' '.join(a or b for a, b in ATTR.findall(s)) if '="' in s or "='" in s else ''
        s = SVGDEF.sub(' ', s); s = INLINE.sub('', s); s = TAG.sub(' ', s)
        s = re.sub(r'^[^<>]*"\s*/?>', ' ', s); s = re.sub(r'<[a-zA-Z/][^<>]*$', ' ', s)
        if extra: s += ' ' + extra
    if '=' in s or ':' in s: s = RESTE.sub(' ', s)
    if '&' in s: s = html.unescape(s)
    s = s.replace('\u00ad', '').replace('\u200b', '').replace('\u2060', '').replace('\xa0', ' ').replace('\u202f', ' ')
    s = re.sub(r'\{([^{}|]*)\|([^{}|]*)\}', r'\1 \2', s)          # Du/Ihr-Varianten {tippe|tippt}
    return unicodedata.normalize('NFC', re.sub(r'\s+', ' ', s)).strip()

def brauchbar(js, a, e, raw, in_station):
    """Zeichenkette -> bereinigter Text oder ''"""
    if len(raw) < 2 or not BUCHST.search(raw): return ''
    vor = js[max(0, a - 32):a]
    k = VOR.search(vor)
    if k and not vor.rstrip()[:-1].rstrip().endswith('?'):
        key = k.group(1) or k.group(2)
        if key in KEY_WEG and not (key in ('pic', 'icon', 'svg') and 'aria-label' in raw): return ''
    f = AUFRUF.search(vor)
    if f and FN_WEG.search(f.group(1)): return ''
    v1 = vor.rstrip()[-1:]; n1 = js[e:e + 12].lstrip()[:1]
    if n1 == ':' and v1 in '{,': return ''                                 # Objektschluessel
    if re.search(r"(?:===?|!==?|case)\s*$", vor) or re.match(r"\s*[!=]==?", js[e:e + 6]): return ''   # Vergleich
    if v1 == '[' and n1 == ']' and re.search(r'[\w$)\]]\[$', vor.rstrip()): return ''
    s = sauber(entschluesselt(raw))
    if not BUCHST.search(s): return ''
    if ' ' in s:
        if CSSIG.search(s): return ''
        if PFAD.match(s) or (PFADTEIL.search(s) and len(BUCHST.findall(s)) < 2): return ''
        if not in_station and KLASSEN.match(s) and '-' in s: return ''
        return s
    if re.search(r'[/#@={}<>_$\\]|\.\w|\d', s) or s in TECH: return ''
    if in_station or s[:1].isupper() or not s.isascii(): return s
    return s if (v1 in '[,' and n1 in ',]') else ''                        # kleingeschriebenes Einzelwort: nur aus Listen

# ---------------------------------------------------------------- Einheiten je Familie (Seitenmuster, Titelfelder, Adresse)
# Merkmal, an dem man sieht, dass eine Kursseite #st=N aus der Adresse liest (nicht: Verweise wie seite.html#st=3)
SPRUNG_ST = re.compile(r"""\^#?st=|(?:startsWith|indexOf|includes|replace|split|match)\(\s*['"`/]\^?#?st=""")
KURS = re.compile(r'\bconst COURSE\s*=')

def adressart(name, js_all):
    """'st' = Stationen mit #st=N, 'st-ohne' = Stationen ohne Sprung, 'id' = #id je Experiment, 'kap' = Kompass, 'raum' = Rundgang"""
    if KURS.search(js_all) or name.startswith('ilv-'): return 'st' if SPRUNG_ST.search(js_all) else 'st-ohne'
    if re.match(r'(experimente|alltag|vertiefung|museum-mitmachen)', name): return 'id'
    if name.startswith('grundwissen-'): return 'kap'
    if 'location.hash' in js_all and name != 'museum.html' and re.search(r'\bziele\s*:\s*\[|\bconst ORTE\s*=', js_all): return 'raum'
    return ''

BEHAELTER = re.compile(r'\b(?:EXPS|LABS|BEREICHE|SIMS)\s*=\s*$|\b(?:EXP|SIMS\.push|EXPS\.push|LABS\.push)$')

RUFST = re.compile(r'(?<![\w$.])(st|ST|SK|W|station)$')
ARGST = re.compile(r"""\(\s*(?:(\d+)\s*,\s*|([A-Z]\w*)\s*,\s*)?('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")\s*,\s*['"`\[]""")

def ordne(js, obj, alle):
    """Reihenfolge wie zur Laufzeit: benannte Stationen, splice hinter einen Titel, COURSE.sort nach block"""
    m = re.search(r'\bconst (?:ALL)?COURSE\s*=\s*(?=\[)', js)
    if m and alle:
        a0 = m.end(); e0 = obj[a0][1]; feld = js[a0:e0]; pos = {}
        for x in alle:
            o = x[0]; pos[o] = (o, 0)
            if not a0 <= o < e0:
                n = re.search(r'\b(?:const|let|var)\s+([\w$]+)\s*=\s*(?:\w+)?$', js[max(0, o - 60):o])
                q = n and re.search(r'(?<![\w$.\'"])' + re.escape(n.group(1)) + r'(?![\w$\'":])', feld)
                if q: pos[o] = (a0 + q.start(), 0)
                else:
                    z = re.compile(r"findIndex\(c => c\.title === '([^']+)'\);\s*COURSE\.splice\(i( \+ 1)?, 0, " + (re.escape(n.group(1)) if n else r'\0')).search(js, x[1], x[1] + 400)
                    y = z and next((y for y in alle if y[2] == z.group(1)), None)
                    if y: pos[o] = (y[0], 1 if z.group(2) else -1)
        alle = sorted(alle, key=lambda x: pos[x[0]])
    if re.search(r'\bCOURSE\.sort\(\(a, b\) => a\.block - b\.block\)', js): alle = sorted(alle, key=lambda x: x[3] if x[3] is not None else 99)
    return alle

def kapitel(js, obj, alle, key):
    """KAP-Paket: Stationen des eigenen Kapitels in der richtigen Reihenfolge, Rest ist fremd"""
    k = re.escape(key); spannen = []
    m = re.search(r"\bkap\('" + k + r"'", js)
    if m: a = js.index('(', m.start()); spannen.append((a, obj[a][1]))
    else:
        for m in re.finditer(r"'" + k + r"'\s*:\s*(?:\w+)?(?=[{(])|KAP\['" + k + r"'\](?:\.st\.push(?=\()|\s*=\s*(?=\{))", js):
            a = m.end(); spannen.append((a, obj[a][1] if a in obj else a))
    defs = {}
    for m in re.finditer(r'(?:^|[;,])\s*(?:const\s+|let\s+)?([A-Z]\w*)\s*=\s*(?=(?:\w+)?[\[({])', js, re.M): defs.setdefault(m.group(1), m.end())
    eigen = []; seh = set()
    for a, e in spannen:
        eigen += [x for x in alle if a <= x[0] < e]
        for w in IDENT.findall(js, a, e):
            w = w.strip("'")
            if w in defs and w not in seh:
                seh.add(w); q = defs[w]; b = re.compile(r'[\[({]').search(js, q); z = obj.get(b.start(), (0, q))[1] if b else q
                neu = [x for x in alle if q <= x[0] < z and x not in eigen]
                for m in re.finditer(r'(?<![\w$.])(dazu|W)(?=\(' + w + r'\s*,)', js):
                    z2 = obj[m.end()][1]; nn = [x for x in alle if m.end() <= x[0] < z2 and x not in neu and x not in eigen]
                    i = next((i for i, y in enumerate(neu) if re.search(r'ea-mark|\bEA\b', js[y[0]:y[0] + 700]) or re.search(r',\s*(?:1|true)\)$', js[y[1] - 8:y[1]])), len(neu)) if m.group(1) == 'dazu' else len(neu)
                    neu[i:i] = nn
                eigen += neu
    if not eigen: return [], []
    # Kapiteltexte (Vorspann) der Geschwister ebenfalls ausblenden
    fr = [(x[0], x[1]) for x in alle if x not in eigen]
    for m in re.finditer(r"'(\w[\w\-]*)'\s*:\s*(?:K0)?(?=[{(]\s*(?:st\s*:|\d))|\bkap(?=\('([\w\-]+)')", js):
        if (m.group(1) or m.group(2)) != key and m.end() in obj: fr.append((m.end(), obj[m.end()][1]))
    aussen = []                                                          # verschachtelte Spannen zusammenlegen
    for a, e in sorted(fr):
        if aussen and a < aussen[-1][1]: continue
        aussen.append((a, e))
    return eigen, aussen

def alle_json(alle, e0): return bool(alle) and alle[0][0] == e0

FELD = re.compile(r'\b(title|titel|name|id|sub|t|n)\s*:\s*(?:[A-Za-z]\w*\()?\s*$')
SID = re.compile(r"\bid\s*:\s*'([\w\-]+)'")
SKRIPTDATEI = re.compile(r'<script\b[^>]*\bsrc="([\w\-]+(?:/[\w\-]+)*\.js)(?:\?[^"]*)?"', re.I)
ABSCHNITT = re.compile(r'<section\b[^>]*\bclass="ex"[^>]*>')


def karten(dom, name):
    """gepflegte Karten der Klassenseiten: [(Zielseite, Titel, [weitere Zeilen])]"""
    aus = []
    for m in KARTE.finditer(dom):
        z = m.group(1); inn = re.sub(r'<svg\b.*?</svg>', ' ', m.group(2), flags=re.S)
        b = re.search(r'<b\b[^>]*>(.*?)</b>', inn, re.S)
        if b and z != name:
            rest = [sauber(x) for x in re.findall(r'<(?:span|small)\b[^>]*>([^<]{6,400}(?:<(?:b|i|em|sup|sub)>[^<]*</(?:b|i|em|sup|sub)>[^<]*)*)</(?:span|small)>', inn[b.end():])]
            aus.append((z, sauber(b.group(1)), [x for x in rest if not re.search(r'öffnen|Ansehen|→', x)]))
    return aus


def ueberschriften(dom):
    """[[Text, '#id' oder '']]; steht die id am Abschnitt statt an der Ueberschrift, gilt sie fuer die erste darin"""
    heads = []
    for h in HEAD.finditer(dom):
        t = sauber(h.group(3))
        if t and BUCHST.search(t):
            i = re.search(r'\bid="([^"]+)"', h.group(2)); heads.append([t, '#' + i.group(1) if i else ''])
    for x in re.finditer(r'<(?:section|article|div)\b[^>]*\bid="([\w\-]+)"[^>]*>', dom):
        h = HEAD.search(dom, x.end(), x.end() + 1500)
        if h:
            t = sauber(h.group(3))
            for y in heads:
                if y[0] == t and not y[1]: y[1] = '#' + x.group(1); break
    return heads


def domtexte(dom):
    for t in re.split(r'</?(?:p|div|li|ul|ol|h\d|section|article|td|tr|a|span|button|details|summary|small|figcaption|text|nav|main|header|footer)\b[^>]*>', dom):
        t = sauber(t)
        if BUCHST.search(t): yield t
    for a in ATTR.findall(dom):
        t = sauber(a[0] or a[1])
        if BUCHST.search(t): yield t
    for q in re.findall(r"""\bdata-q='([^']*)'""", dom):                    # Quizfragen der Mitmachen-Seiten
        try: stack = [json.loads(html.unescape(q))]
        except ValueError: continue
        while stack:
            x = stack.pop()
            if isinstance(x, list): stack.extend(reversed(x))
            elif isinstance(x, str) and BUCHST.search(sauber(x)): yield sauber(x)


def stationen(js, strs, obj, kopf, art, name):
    """-> (alle, fremd): alle = [(start, ende, titel, block oder Adresse)], fremd = Spannen der Geschwisterkapitel"""
    alle = []; fremd = []
    if art.startswith('st'):
        schritte = {v[2] for k, v in obj.items() if v[0] == '[' and re.search(r'\bsteps\s*:\s*$', js[max(0, k - 12):k])}
        for o, (c, ende, elt) in sorted(obj.items()):
            if c == '{' and o in schritte:
                kf = kopf.get(o)
                if kf and 'title' in kf:
                    b = re.match(r'\{[^\[]{0,500}?\bblock\s*:\s*(\d+)', js[o:o + 700]); alle.append((o, ende, kf['title'], int(b.group(1)) if b else None))
            elif c == '(':
                v = RUFST.search(js[max(0, o - 9):o])
                q = v and ARGST.match(js, o)
                if q and not (v.group(1) == 'W') ^ bool(q.group(2)):
                    n1 = int(q.group(1)) if q.group(1) else None
                    alle.append((o, ende, sauber(entschluesselt(q.group(3)[1:-1])), None if n1 is None else n1 - (v.group(1) == 'ST')))
        alle = ordne(js, obj, alle)
        if not alle:
            p = re.search(r'\bPAR_ABSCHNITT\s*=\s*\[', js)
            if p:
                e0 = obj[p.end() - 1][1]
                alle = [(p.start(), p.start(), sauber(x), None) for x in re.findall(r"\[\s*'([^']+)'\s*,", js[p.end():e0])]
        kp = re.search(r"\bconst K\s*=\s*KAP\['([\w\-]+)'\]", js)
        if kp: alle, fremd = kapitel(js, obj, alle, kp.group(1))
    elif art == 'id':
        for o, kf in sorted(kopf.items()):
            t = kf.get('titel') or kf.get('title') or kf.get('name') or kf.get('t')
            if o in obj and obj[o][0] == '{' and 'id' in kf and t and BEHAELTER.search(js[max(0, obj[o][2] - 40):obj[o][2]]):
                if obj[obj[o][2]][0] == '[' and 'LABS' in js[max(0, obj[o][2] - 40):obj[o][2]] and not re.search(r'\bbauen\s*:', js[o:obj[o][1]]): continue
                alle.append((o, obj[o][1], t, kf['id']))
    elif art == 'kap':
        k0 = re.search(r'\bconst KAPK\s*=\s*\{', js)
        if k0:
            e0 = obj[k0.end() - 1][1]; kl = None
            try:
                for kl, v in json.loads(js[k0.end() - 1:e0]).items():
                    for z, x in enumerate(v.get('kap') or [], 1):
                        if x and x.get('name'): alle.append((e0, e0, sauber(x['name']), f'kap={kl}-{z}'))
            except ValueError: pass
            if not alle:
                kl = None
                for m in re.finditer(r'\n\s*(\d+)\s*:\s*\{|\{\s*(?:"?nr"?\s*:\s*(\d+)\s*,\s*)?"?name"?\s*:\s*"([^"]+)"', js[k0.end():e0]):
                    if m.group(1): kl = m.group(1); z = 0
                    elif kl:
                        z += 1; a = k0.end() + m.start(); alle.append((a, obj[a][1] if a in obj else a, sauber(m.group(3)), f'kap={kl}-{z}'))
    return alle, fremd


def seite(name, roh, nur_karten=False, lies_datei=None):
    """-> dict: titel, art, heads, einheiten [[Titel, Ziel, [Knopftitel]]], texte [(Text, Einheit, Anzahl)], karten, kurs (Kursseite?)
    Einheit: Nummer, -1 = ganze Seite, -2 = Skripttext einer Kursseite, der zu keiner Station gehoert"""
    s = B64.sub(b'', B64A.sub(b'', roh)).decode('utf-8', 'replace')
    m = TITLE.search(s); titel = sauber(m.group(1)) if m else name
    skripte = []; daten = []
    def weg(m):
        if m.group(2) is not None:
            a = m.group(1)
            if 'application/json' in a: daten.append((a, m.group(2)))
            elif 'src=' not in a and 'text/plain' not in a and 'importmap' not in a: skripte.append(m.group(2))
        return ' '
    dom = BLOCK.sub(weg, s); dom = re.sub(r'<head\b.*?</head>', ' ', dom, flags=re.S | re.I)
    aus = {'titel': titel, 'art': '', 'heads': [], 'einheiten': [], 'texte': [], 'karten': karten(dom, name), 'kurs': False}
    if nur_karten: return aus
    texte = collections.Counter(); einheiten = aus['einheiten']; aus['heads'] = ueberschriften(dom)
    if lies_datei:                                                        # eigene Skriptdateien neben der Seite (latein-rom/orte.js)
        for f in SKRIPTDATEI.findall(s):
            t = lies_datei(f)
            if t: skripte.append(t)
    js = '\n;\n'.join(skripte)
    for m in re.finditer(r"\bconst ([A-Z]{3,}) = [^;'\"\n]{1,60} \? '([^'\n]{1,30})' : '([^'\n]{1,30})';", js): js = js.replace('${' + m.group(1) + '}', m.group(3))   # ${SPRN} -> Python
    art = aus['art'] = adressart(name, js); aus['kurs'] = bool(KURS.search(js))
    if art == 'id':                                                       # Experimente, die als Abschnitt im HTML stehen
        reste = []; p = 0
        for m in ABSCHNITT.finditer(dom):
            i, t = re.search(r'\bid="([\w\-]+)"', m.group()), re.search(r'\bdata-titel="([^"]+)"', m.group())
            e = dom.find('</section>', m.end())
            if i and t and e > 0:
                for x in domtexte(dom[m.end():e]): texte[x, len(einheiten)] += 1
                einheiten.append([sauber(t.group(1)), '#' + i.group(1), []]); reste.append(dom[p:m.start()]); p = e
        dom = ' '.join(reste + [dom[p:]])
    for t in domtexte(dom): texte[t, -1] += 1
    for a, d in daten:                                                    # JSON-Daten (index.html): Textwerte
        try: stack = [json.loads(d)]
        except ValueError: continue
        while stack:
            x = stack.pop()
            if isinstance(x, dict): stack.extend(x.values())
            elif isinstance(x, list): stack.extend(x)
            elif isinstance(x, str) and not re.search(r'\.html|^#|^M\d', x):
                t = sauber(x)
                if BUCHST.search(t) and not CSSIG.search(t): texte[t, -1] += 1
    if js.strip(): skripttexte(js, name, art, einheiten, texte)
    aus['texte'] = [(t, k, n) for (t, k), n in texte.items()]
    return aus


def skripttexte(js, name, art, einheiten, texte):
    strs, obj = zerlege(js)
    endstr = {a: e for a, e, _, _ in strs}
    kopf = {}                                                             # Objektstart -> {feld: text}
    for a, e, raw, par in strs:
        f = FELD.search(js, max(0, a - 26), a)
        if f:
            if par in obj and obj[par][0] == '(' and par > f.start(): par = obj[par][2]
            kopf.setdefault(par, {}).setdefault(f.group(1), sauber(entschluesselt(raw)))
    LB = re.search(r'\bconst LB\s*=\s*(\d+)\s*[;,]', js); LB = int(LB.group(1)) if LB and 'ALLCOURSE.filter' in js else 0
    alle, fremd = stationen(js, strs, obj, kopf, art, name)
    spannen = []; nr = len(einheiten)
    for o, e, t, b in alle:
        if LB and b is not None and art.startswith('st') and b != LB - 1: fremd.append((o, e)); continue
        k = len(einheiten); spannen.append((o, e, k))
        ziel = f'#st={k + 1}' if art == 'st' else ('#' + b if art in ('id', 'kap') else '')
        einheiten.append([re.sub(r'\s+', ' ', t.replace(MARK, ' ')).strip(), ziel, []])
        if art.startswith('st'):
            m = UNTER1.match(js, o) or UNTER2.search(js, o, min(e, o + 500))
            u = sauber(entschluesselt(m.group(1))) if m else ''
            u = re.sub(r'^(?:Station|Kapitel|Teil)\s*\d+\s*(?:·\s*|$)', '', u)
            u = KUERZEL.sub(lambda m: 'eA-Kurs' if m.group(1) == 'eA' else '', u)
            if u and MARK not in u and not re.fullmatch(r'[A-Za-z]{1,3}\d*(?: ?\d+(?:[.,]\d+)*)?(?: ?[·,].*)?', u): einheiten[-1].append(u)
    if art == 'raum':
        raeume, weitere, unbenutzt = lies_rundgang(Quelle(js, strs, obj)); fremd += unbenutzt
        for r in raeume:
            k = len(einheiten); spannen.append((r['von'], r['bis'], k)); spannen += [(a, e, k) for a, e in weitere.get(r['id'], ())]
            einheiten.append([r['titel'], '#' + r['id'], r['knoepfe']])
            for t in r['texte']: texte[t, k] += 1
    # Hilfsdefinitionen (Szenen) den Stationen zuordnen, die sie nennen
    defs = [(m.start(), m.group(1) or m.group(2)) for m in DEF.finditer(js)] if len(einheiten) > nr and art not in ('kap', 'raum') else []
    dspan = {}
    for j, (a, nm) in enumerate(defs):
        dspan.setdefault(nm if '.' not in nm else "'" + nm.split('.')[-1] + "'", []).append((a, defs[j + 1][0] if j + 1 < len(defs) else len(js)))
    ohne = re.sub(r'^[ \t]*/\*.*?\*/', lambda m: ' ' * len(m.group()), js, flags=re.M | re.S)   # Kommentare zaehlen nicht als Nennung
    nutz = collections.defaultdict(set)                                   # Definitionsstart -> Stationen (>=0) / fremde (-9)
    alle_sp = []
    def verfolge(a, e, k):
        offen = [(a, e, 0)]; seh = set()
        while offen:
            x, y, tief = offen.pop()
            for w in dict.fromkeys(IDENT.findall(ohne, x, y)):              # feste Reihenfolge, sonst haengt das Ergebnis vom Hash ab
                if w in dspan and w not in seh:
                    seh.add(w)
                    for z in dspan[w]:
                        if any(z[0] <= sp[0] < z[1] for sp in alle_sp): continue
                        nutz[z[0]].add(k)
                        if tief < 2 and z[1] - z[0] < 60000: offen.append((z[0], z[1], tief + 1))
    if spannen and art.startswith('st'):
        tit = {t: k for k, (t, *_) in enumerate(einheiten)}; sid = {}
        for o, e, k in spannen:
            for m in SID.finditer(js, o, e): sid.setdefault(m.group(1), k)
        for o, e in fremd:
            for m in SID.finditer(js, o, e):
                if len(m.group(1)) >= 3: sid.setdefault(m.group(1), -9)
        inn = sorted([(o, e) for o, e, _ in spannen] + fremd); ia = [x[0] for x in inn]
        frei = lambda a: (lambda j: j < 0 or a >= inn[j][1])(bisect.bisect_right(ia, a) - 1)
        # Nachtraege: addTo('Titel', ...), einVor/sceneFor/uiFor('schritt-id', ...) und Tabellen { 'schritt-id': ... }
        neu = []
        for m in re.finditer(r"(?<![\w$.])(addTo|sceneMissing|einVor|sceneFor|uiFor)(?=\('([^'\n]+)'\s*,)|(?<![\w$.\-])'?([\w\-]+)'?\s*:\s*(?=[\[{'\"`(])", js):
            if m.group(3): k = sid.get(m.group(3))
            else: k = (tit if m.group(1) in ('addTo', 'sceneMissing') else sid).get(m.group(2))
            if k is None or not frei(m.start()): continue
            a = m.end(); e = obj[a][1] if a in obj else endstr.get(a)
            if e: neu.append((a, e, k))
        ende = -1
        for x in sorted(neu):
            if x[0] < ende: continue
            ende = x[1]
            if x[2] >= 0: spannen.append(x)
            else: fremd.append((x[0], x[1]))
    alle_sp += [(o, e) for o, e, _ in spannen] + fremd
    if dspan:
        for o, e, k in spannen: verfolge(o, e, k)
        for o, e, k in spannen:
            n = re.search(r'\b(?:const|let)\s+([\w$]+)\s*=\s*(?:\w+)?$', js[max(0, o - 60):o])
            if n:
                for m in re.finditer(r"\[" + re.escape(n.group(1)) + r",\s*'[\w\-]+'\]", js): verfolge(m.start(), m.end(), k)
        for o, e in fremd: verfolge(o, e, -9)
    dstart = [a for a, _ in defs]
    spst = sorted([(o, e, k) for o, e, k in spannen] + [(o, e, -9) for o, e in fremd]); spa = [x[0] for x in spst]
    nmax = max(2, len(einheiten) // 3)
    for a, e, raw, par in strs:
        j = bisect.bisect_right(spa, a) - 1; ks = None
        if j >= 0 and spst[j][0] <= a < spst[j][1]: ks = (spst[j][2],)
        if ks == (-9,): continue
        t = brauchbar(js, a, e, raw, ks is not None)
        if not t: continue
        if ks is None and dstart:
            j = bisect.bisect_right(dstart, a) - 1
            if j >= 0:
                u = nutz.get(dstart[j], ())
                if fremd and u == {-9}: continue                          # nur von Nachbarkapiteln benutzt
                u = sorted(x for x in u if x >= 0)
                if 0 < len(u) <= nmax: ks = tuple(u)
        for k in (ks or ((-2,) if spannen and art.startswith('st') else (-1,))): texte[t, k] += 1


# ---------------------------------------------------------------- Woerter
MIN_LEN = 3
KURZ_OK = {'KI', 'EU', 'UV', 'pH', 'UN', 'VR', 'IP', 'AR', 'Öl', 'Ei', 'PC', 'US', 'UK'}
FORMEL = {'CO2', 'H2O', 'O2', 'O3', 'N2', 'H2', 'CH4', 'NH3', 'SO2', 'NO2', '3D', '2D', 'C14', 'NaCl', 'mRNA', 'tRNA', 'rRNA', 'GmbH', 'kWh', 'YouTube', 'JavaScript', 'MeV', 'keV', 'WhatsApp', 'TikTok'}
STOPP = set('''
aber alle allem allen aller alles als also am an ander andere anderem anderen anderer anderes auch auf aus bei beim bin bis bist
da dabei dadurch dafür dagegen daher damit danach daneben dann daran darauf daraus darf darfst darin darüber darum darunter das dass davon dazu dazwischen
dein deine deinem deinen deiner deines dem den denen denn der deren des dessen desto dich die dies diese diesem diesen dieser dieses dir doch dort du durch
eben ein eine einem einen einer eines einmal er erst erste ersten es etwa etwas euch euer eure eurem euren eurer für ganz gar gegen genau gibt gibst ging hab habe haben habt hast hat hatte hatten hattest
her hier hin hinter ich ihm ihn ihnen ihr ihre ihrem ihren ihrer ihres im immer in indem ins ist ja je jede jedem jeden jeder jedes jedoch jene jetzt
kann kannst kein keine keinem keinen keiner können könnt konnte konnten mal man mehr mein meine meinem meinen meiner mich mir mit möchte mochte muss musst müssen mussten
nach nachdem nämlich neben nicht nichts nie noch nun nur ob oben oder ohne schon sehr sei seid sein seine seinem seinen seiner seines seit selbst sich sie sind so sobald sogar solche soll sollen sollte sondern sonst soviel sowie statt
über um und uns unser unsere unserem unseren unserer unter viel viele vielen vom von vor während war waren warst warum was weder wegen weil welche welchem welchen welcher welches wem wen wenig wenn wer werde werden werdet wessen weshalb wie wieder wieso will willst wir wird wirst wo wobei wodurch wofür woher wohin wollen womit woran worauf wurde wurden zu zum zur zwar zwischen
bitte deshalb deswegen trotzdem sodass bereits gerade jeweils links rechts beide beiden beides hätte hätten wäre wären würde würden könnte könnten
the and for are but not you all any can had her was one our out his has him its how did get may she too use that this with have from they will would there their what about which when make like been call who into them these than then some could other more very your here where while because does were being also just only over such each both between through
les des une est pas que qui dans sur pour par avec sont mais ont ses mes tes nos vos leur leurs elle elles ils nous vous aux cette ces cet tout tous toute toutes plus sans sous comme être avoir fait très bien quand puis donc alors ainsi chez lui moi toi son mon ton
est sunt esse erat erant fuit non sed atque neque nec enim autem etiam quod quae quem per pro sub apud ante post inter haec hic hoc ille illa illud eius eum eam ipse iam tamen igitur
daß muß mußt wußte läßt ließ laß
nbsp http https www html com org svg img
'''.split())
ELEMENT = '(?:He|Li|Be|Ne|Na|Mg|Al|Si|Cl|Ar|Ca|Ti|Cr|Mn|Fe|Co|Ni|Cu|Zn|Br|Ag|Sn|Ba|Pt|Au|Hg|Pb|[HBCNOFPSKI])'
SUMMENFORMEL = re.compile(r'(?=.*\d)(?:' + ELEMENT + r'\d{0,2}){2,}')         # H2SO4, C6H12O6, CaCO3
VOKAL = re.compile(r'[aeiouyäöüáàâéèêëíìîïóòôúùûœæāēīōūAEIOUYÄÖÜ]')
ANFANG = re.compile(r'(?:^|[.!?:;·•|…' + MARK + r'])[\s„“”»«›‹"\'‚‘’(\[–—-]*$')
KENNUNG = re.compile(r'[a-zäöüß][A-ZÄÖÜ]|(.)\1\1\1|^(.)\2\2|(.)\3\3$')     # zusammengeklebte Bezeichner, »aaaah«
ABKUERZUNG = re.compile(r'[A-ZÄÖÜ][A-Za-zäöüß]*[A-ZÄÖÜ]|^[a-z]{1,2}[A-ZÄÖÜ]')
WORTZIFFER = re.compile(r'[^\W_]+(?:\u00ad[^\W\d_]+)*')
TIEF = str.maketrans('₀₁₂₃₄₅₆₇₈₉', '0123456789')
LAENGE = str.maketrans('āēīōūȳĀĒĪŌŪ', 'aeiouyAEIOU')
EINHEIT = (r'(?:[cdmkµn]?m[²³]?|[kmµ]?g|t|[kmµM]?[VAWJN]|[kMG]?Hz|h?Pa|K|m?s|h|m?l|[kM]?eV|u|min|ct|Nm|mol|[%‰€°²³=·×*+Ω]|Euro|Hertz|Volt|Watt|Meter|Kilo\w*|Gramm|Liter|'
           r'Newton|Joule|Pascal|Kelvin|Grad|Mark|[Mm]al|Schritte|Bit|Byte|Stück|Jahre)(?!\w)')
JAHR = re.compile(r'(?<![\w.,/+−*·=:^–-])(1\d{3}|20[0-4]\d)(?:/\d\d(?!\d)|(?!\w|[,.]\d|[/^+*·=:]| \d|\s*' + EINHEIT + r'))(?:\s?[–-]\s?(1\d{3}|20[0-4]\d)(?!\w|[,.]\d|\s*' + EINHEIT + '))?')
_urteil = {}


def _brauchbar(w):
    if w in FORMEL or w in KURZ_OK or SUMMENFORMEL.fullmatch(w): return True
    if len(w) < MIN_LEN or len(w) > 45 or not w.isalpha() or KENNUNG.search(w): return False
    if not VOKAL.search(w) and not (w.isupper() and len(w) <= 5): return False
    k = w.lower()
    return k not in STOPP and k.translate(LAENGE) not in STOPP


def woerter(t):
    """Suchwoerter eines Textes: [(Wort in Originalschreibung, steht am Satzanfang?)]"""
    aus = []
    t = t.translate(TIEF)
    for m in WORTZIFFER.finditer(t):
        w = m.group(0).rstrip('¹²³⁴⁵⁶⁷⁸⁹⁰')                                   # SO₄²⁻
        if not w: continue
        g = _urteil.get(w)
        if g is None: g = _urteil[w] = _brauchbar(w)
        if not g and len(w) <= 14 and w.isalpha() and ABKUERZUNG.search(w) and t.count(' ') > 1 and w.lower() not in STOPP:
            g = True                                                      # »AcI«, »StGB«, »ChatGPT« mitten in einem Satz, nicht allein als Bezeichner
        teile = ((w, m.start()),) if g else ()
        if not g and not w.isalpha():                                     # »10cm«, »x2«: die Buchstabenteile einzeln pruefen
            teile = [(x.group(), m.start() + x.start()) for x in WORT.finditer(w) if _brauchbar(x.group())]
        for x, a in teile:
            e = a + len(x)
            if a and t[a - 1] == MARK or e < len(t) and t[e] == MARK: continue   # Wortstueck neben ${…}
            aus.append((x, bool(ANFANG.search(t, max(0, a - 6), a)) or a == 0))
    aus += [(z, False) for m in JAHR.finditer(t) for z in m.groups() if z]  # Jahreszahlen, keine Messwerte
    return aus
