"""Kleiner Zerleger fuer JavaScript: findet Zeichenketten, Vorlagen, Regex-Literale und zusammengehoerige Klammern."""
import re

MARK = '\ufffc'                                               # steht fuer ${…} in Vorlagen
TOK = re.compile(r'''//[^\n]*|/\*.*?\*/|'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|[`{}()\[\]/]''', re.S)
TPL = re.compile(r'\\.|`|\$\{', re.S)
REGEX = re.compile(r'/(?:[^/\\\[\n]|\\.|\[(?:[^\]\\\n]|\\.)*\])+/[a-z]*')
ESC = re.compile(r'\\(?:x([0-9A-Fa-f]{2})|u([0-9A-Fa-f]{4})|u\{([0-9A-Fa-f]+)\}|(\r?\n)|(.))', re.S)


def _esc(m):
    a, b, c, nl, ch = m.groups()
    if a:
        return chr(int(a, 16))
    if b:
        return chr(int(b, 16))
    if c:
        try:
            return chr(int(c, 16))
        except (ValueError, OverflowError):
            return ''
    if nl:
        return ''
    return {'n': ' ', 't': ' ', 'r': ' ', 'b': '', 'f': '', 'v': '', '0': ''}.get(ch, ch)


def entschluesselt(roh):
    if '\\' not in roh:
        return roh
    s = ESC.sub(_esc, roh)
    if any('\ud800' <= c <= '\udfff' for c in s):             # \ud83d\udd0a: zwei Haelften eines Zeichens zusammensetzen
        s = s.encode('utf-16', 'surrogatepass').decode('utf-16', 'replace')
    return s


def zerlege(js):
    """-> (texte, klammern). texte: (start, ende, roh, elternklammer). klammern: start -> [zeichen, ende, eltern];
    zeichen '$' = ${…} in einer Vorlage"""
    texte = []
    obj = {}
    stapel = []
    i = 0
    n = len(js)
    find = TOK.search

    def vorlage(i, start, teile):
        """liest ab i im Vorlagentext; gibt die neue Stelle zurueck; bei ${ wird der Zustand gestapelt"""
        a = i
        while True:
            m = TPL.search(js, i)
            if not m:
                return n
            t = m.group(0)
            if t[0] == '\\':
                i = m.end()
                continue
            teile.append(js[a:m.start()])
            if t == '`':
                texte.append((start, m.end(), MARK.join(teile), stapel[-1][1] if stapel else -1))
                return m.end()
            obj[m.start()] = ['$', n, stapel[-1][1] if stapel else -1]
            stapel.append(('$', m.start(), start, teile))
            return m.end()
    while True:
        m = find(js, i)
        if not m:
            break
        t = m.group(0)
        c = t[0]
        p = m.start()
        i = m.end()
        if c in '\'"':
            texte.append((p, i, t[1:-1], stapel[-1][1] if stapel else -1))
        elif c == '/':
            if len(t) > 1:
                continue
            j = p - 1
            while j >= 0 and js[j] in ' \t\n\r':
                j -= 1
            v = js[j] if j >= 0 else '('
            if v in '(,=:[!&|?{};+-*%<>~^' or js[max(0, j - 5):j + 1] == 'return':
                r = REGEX.match(js, p)
                if r:
                    i = r.end()
        elif c == '`':
            i = vorlage(i, p, [])
        elif c in '{([':
            obj[p] = [c, n, stapel[-1][1] if stapel else -1]
            stapel.append((c, p))
        else:
            while stapel:
                s = stapel.pop()
                if s[0] == '$':
                    obj[s[1]][1] = i
                    if c == '}':
                        i = vorlage(i, s[2], s[3])
                    break
                obj[s[1]][1] = i
                if (s[0], c) in (('{', '}'), ('(', ')'), ('[', ']')):
                    break
    return texte, obj
