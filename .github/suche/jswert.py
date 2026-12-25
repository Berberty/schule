"""Liest Datenwerte (Objekte, Listen, Texte und was kleine Hilfsfunktionen daraus bauen) aus fertigem, auch
verkleinertem JavaScript.

Kein vollstaendiger JavaScript-Interpreter: Er versteht, was Datentabellen brauchen – Zeichenketten, Vorlagen, Zahlen,
[ ], { }, Ausbreitung …, Rechenzeichen, ?:, Pfeilfunktionen (auch mit let/const, if, for…of, return) und die ueblichen
Listen- und Textmethoden. Was er nicht versteht, wird UNKLAR; das umgebende Objekt bleibt lesbar. Es laeuft kein
Programm der Seite ab, es gibt keinen Zugriff auf Dateien oder Netz.
"""
import bisect
import functools
import math
import re
import sys

from zerleger import REGEX, TPL, entschluesselt, zerlege


class Unlesbar(Exception):
    pass


class _Unklar:
    def __repr__(self):
        return 'UNKLAR'

    def __bool__(self):
        return False


UNKLAR = _Unklar()
SCHRITTE_MAX = 3_000_000                                      # Notbremse gegen Endlosschleifen


class Objekt(dict):
    """Gelesenes { … }; von/bis = Stelle im Quelltext"""
    von = bis = -1


class Modul(Objekt):
    """module.exports eines eingebetteten Bausteins"""


class Funktion:
    def __init__(self, muster, rumpf, block, umgebung, ebene):
        self.muster, self.rumpf, self.block, self.umgebung, self.ebene = muster, rumpf, block, umgebung, ebene


class Eingebaut:
    def __init__(self, name):
        self.name = name


class Regel:
    """/muster/g – nur einfache Muster, die Python genauso liest"""
    def __init__(self, roh):
        i = roh.rindex('/')
        self.alle = 'g' in roh[i:]
        self.muster = re.compile(roh[1:i], re.I if 'i' in roh[i:] else 0)


LEER = re.compile(r'(?:\s+|//[^\n]*|/\*.*?\*/)+', re.S)
NAME = re.compile(r'[A-Za-z_$\u00a1-\uffff][\w$]*')
ZAHL = re.compile(r'0[xX][0-9a-fA-F]+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?')
OP = re.compile(r'\?\?|\|\||&&|===|!==|==|!=|<=|>=|\*\*|[+\-*/%<>](?![=])')
RANG = {'??': 1, '||': 1, '&&': 2, '===': 3, '!==': 3, '==': 3, '!=': 3, '<': 4, '>': 4, '<=': 4, '>=': 4, '+': 5, '-': 5, '*': 6, '/': 6, '%': 6, '**': 7}
WORTE = {'true': True, 'false': False, 'null': None, 'undefined': None, 'NaN': UNKLAR, 'Infinity': float('inf')}
EINGEBAUT = {'Object', 'Array', 'Math', 'String', 'Number', 'Boolean', 'Set', 'parseInt', 'parseFloat'}
MATHE = {'round': lambda x: math.floor(x + .5), 'floor': math.floor, 'ceil': math.ceil, 'abs': abs, 'sqrt': math.sqrt, 'min': min, 'max': max, 'sin': math.sin, 'cos': math.cos, 'hypot': math.hypot}
FEHLER = (KeyError, IndexError, TypeError, ValueError, AttributeError, OverflowError, ZeroDivisionError)


def als_text(x):
    if x is None or x is UNKLAR or isinstance(x, (dict, Funktion, Eingebaut, Regel)):
        return ''
    if isinstance(x, bool):
        return 'true' if x else 'false'
    if isinstance(x, float):
        return str(int(x)) if math.isfinite(x) and x == int(x) and abs(x) < 1e15 else repr(x)
    if isinstance(x, list):
        return ','.join(als_text(y) for y in x)
    return str(x)


def wahr(x):
    return True if isinstance(x, (list, dict, Funktion, Eingebaut, Regel)) else bool(x)


class Quelle:
    def __init__(self, js, texte=None, klammern=None):
        self.js = js
        if texte is None:
            texte, klammern = zerlege(js)
        self.ende_text = {a: e for a, e, _, _ in texte}
        self.textstart = sorted(self.ende_text)
        self.klammern = klammern
        self.anfaenge = sorted(klammern)
        self.werte = {}
        self.stellen = None
        self.trocken = 0                                      # > 0: nur das Ende eines Ausdrucks suchen, nichts auswerten
        self.schritte = 0

    # ---------------------------------------------------------------- Namen und Stellen
    def umgebend(self, p):
        """Start der engsten Klammer, die die Stelle p enthaelt (-1: keine)"""
        i = bisect.bisect_left(self.anfaenge, p) - 1
        k = self.anfaenge[i] if i >= 0 else -1
        while k >= 0 and self.klammern[k][1] <= p:
            k = self.klammern[k][2]
        return k

    def im_text(self, p):
        """liegt die Stelle in einer Zeichenkette oder Vorlage (z. B. in Programmtext fuer die Grafikkarte)?"""
        j = i = bisect.bisect_right(self.textstart, p) - 1
        while i >= 0 and i > j - 40:
            if self.ende_text[self.textstart[i]] > p:
                return True
            i -= 1
        return False

    def definitionen(self, muster):
        """Stellen, an denen »name = <muster>« steht: [(name, stelle)]"""
        r = re.compile(r'(?<![\w$.])([A-Za-z_$][\w$]*)\s*=\s*(?=' + muster + ')')
        return [(m.group(1), m.end()) for m in r.finditer(self.js) if not self.im_text(m.start())]

    def _verzeichnis(self):
        self.stellen = {}
        for m in re.finditer(r'(?<![\w$.])([A-Za-z_$][\w$]*)\s*=(?![=>])', self.js):
            self.stellen.setdefault(m.group(1), []).append((m.start(), m.end(), None))
        for m in re.finditer(r'(?<=[\s,;])\{([\w$:,\s]*)\}\s*=(?![=>])', self.js):       # const {ORTE: a, TAFELN: b} = …
            for teil in m.group(1).split(','):
                feld, _, name = (x.strip() for x in teil.partition(':'))
                if feld:
                    self.stellen.setdefault(name or feld, []).append((m.start(), m.end(), feld))

    def nachschlagen(self, name, ebene):
        if self.stellen is None:
            self._verzeichnis()
        while True:                                             # von innen nach aussen
            for a, e, feld in self.stellen.get(name, ()):
                if self.umgebend(a) == ebene and not self.im_text(a):
                    s = (a, name)
                    if s not in self.werte:
                        self.werte[s] = UNKLAR                  # Schutz vor Kreisen
                        w = self._definition(e, ebene)
                        self.werte[s] = (w.get(feld) if isinstance(w, dict) else UNKLAR) if feld else w
                    return self.werte[s]
            if ebene < 0:
                return UNKLAR
            ebene = self.klammern[ebene][2]

    def _definition(self, e, ebene):
        # eingebetteter Baustein: name = huelle((exports, module) => { … module.exports = … })
        m = re.compile(r'\s*[\w$]+\(\s*(?:\(\s*(?:[\w$]+\s*,\s*)?([\w$]+)\s*\)|([\w$]+))\s*=>\s*(?=\{)').match(self.js, e)
        if m and m.end() in self.klammern:
            z = re.compile(r'(?<![\w$.])' + re.escape(m.group(1) or m.group(2)) + r'\.exports\s*=\s*(?=[\w${\[])').search(self.js, m.end(), self.klammern[m.end()][1])
            if z:
                try:
                    w = self.ausdruck(z.end(), {}, m.end())[0]
                except Unlesbar:
                    return UNKLAR
                return Funktion(None, Modul(w), False, None, ebene) if isinstance(w, dict) else UNKLAR
        try:
            return self.ausdruck(e, {}, ebene)[0]
        except Unlesbar:
            return UNKLAR

    def lies(self, stelle):
        """Wert des Ausdrucks an dieser Stelle; Namen gelten auf der Ebene, in der er steht"""
        alt = sys.getrecursionlimit()
        sys.setrecursionlimit(max(alt, 20000))
        self.schritte = 0
        try:
            return self.ausdruck(stelle, {}, self.umgebend(stelle))[0]
        except (Unlesbar, RecursionError):
            return UNKLAR
        finally:
            self.trocken = 0
            sys.setrecursionlimit(alt)

    def weiter(self, p):
        m = LEER.match(self.js, p)
        return m.end() if m else p

    def ueberspringe(self, p):
        """bis zum naechsten Komma, Strichpunkt oder zur schliessenden Klammer auf gleicher Hoehe"""
        js, n = self.js, len(self.js)
        while p < n:
            c = js[p]
            if c in ',;)]}':
                return p
            if c in '\'"`':
                p = self.ende_text.get(p, p + 1)
            elif c in '([{':
                p = self.klammern[p][1] if p in self.klammern else p + 1
            elif c == '/':
                m = LEER.match(js, p) or REGEX.match(js, p)
                p = m.end() if m else p + 1
            else:
                p += 1
        return n

    # ---------------------------------------------------------------- Ausdruecke: lesen und auswerten in einem
    def kette(self, p, u, ebene):
        """a, b, c -> Wert des letzten"""
        w, p = self.ausdruck(p, u, ebene)
        while self.js[self.weiter(p):self.weiter(p) + 1] == ',':
            w, p = self.ausdruck(self.weiter(p) + 1, u, ebene)
        return w, p

    def trocken_lesen(self, p, u, ebene, mind=0):
        self.trocken += 1
        try:
            return self.ausdruck(p, u, ebene, mind)
        finally:
            self.trocken -= 1

    def ausdruck(self, p, u, ebene, mind=0):
        self.schritte += 1
        if self.schritte > SCHRITTE_MAX:
            raise Unlesbar(p)
        a, p = self.einzeln(p, u, ebene)
        js = self.js
        while True:
            q = self.weiter(p)
            if js[q:q + 1] == '?' and (js[q + 1:q + 2] not in ('?', '.') or js[q + 1:q + 2] == '.' and js[q + 2:q + 3].isdigit()):
                if mind > 0:
                    return a, p
                ja = wahr(a)
                b, q = (self.ausdruck if ja else self.trocken_lesen)(q + 1, u, ebene)
                q = self.weiter(q)
                if js[q:q + 1] != ':':
                    raise Unlesbar(q)
                d, p = (self.trocken_lesen if ja else self.ausdruck)(q + 1, u, ebene)
                a = UNKLAR if a is UNKLAR else b if ja else d
                continue
            m = OP.match(js, q)
            if not m or RANG[m.group()] <= mind:
                return a, p
            o = m.group()
            if o in ('&&', '||', '??'):
                fertig = {'&&': not wahr(a), '||': wahr(a), '??': a is not None}[o]
                b, p = (self.trocken_lesen if fertig else self.ausdruck)(m.end(), u, ebene, RANG[o])
                a = a if fertig else b
            else:
                b, p = self.ausdruck(m.end(), u, ebene, RANG[o])
                a = self.rechne(o, a, b)

    @staticmethod
    def rechne(o, a, b):
        try:
            if o == '+':
                if isinstance(a, (str, list)) or isinstance(b, (str, list)):
                    return als_text(a) + als_text(b)
                return a + b
            if o in ('===', '=='):
                return a == b
            if o in ('!==', '!='):
                return a != b
            return {'-': lambda: a - b, '*': lambda: a * b, '/': lambda: a / b, '%': lambda: math.fmod(a, b) if isinstance(a, float) else a % b,
                    '**': lambda: a ** b, '<': lambda: a < b, '>': lambda: a > b, '<=': lambda: a <= b, '>=': lambda: a >= b}[o]()
        except FEHLER:
            return UNKLAR

    def einzeln(self, p, u, ebene):
        js, p = self.js, self.weiter(p)
        c = js[p:p + 1]
        if not c:
            raise Unlesbar(p)
        if c in '!-+~':
            w, q = self.einzeln(p + 1, u, ebene)
            if c == '!':
                return (UNKLAR if w is UNKLAR else not wahr(w)), q
            try:
                return (-w if c == '-' else w), q
            except TypeError:
                return UNKLAR, q
        if c in '\'"':
            q = self.ende_text.get(p)
            if q is None:
                raise Unlesbar(p)
            w = entschluesselt(js[p + 1:q - 1])
        elif c == '`':
            w, q = self.vorlage(p, u, ebene)
        elif c == '[':
            w, q = self.folge(p, u, ebene)
        elif c == '{':
            w, q = self.objekt(p, u, ebene)
        elif c == '(':
            if p not in self.klammern:
                raise Unlesbar(p)
            e = self.klammern[p][1]
            z = self.weiter(e)
            if js.startswith('=>', z):
                return self.pfeil(self.parameter(p), z + 2, u, ebene)
            w, q = self.kette(p + 1, u, ebene)
            if self.weiter(q) != e - 1:
                raise Unlesbar(q)
            q = e
        elif c.isdigit() or c == '.' and js[p + 1:p + 2].isdigit():
            m = ZAHL.match(js, p)
            t, q = m.group(), m.end()
            w = int(t, 16) if t[:2] in ('0x', '0X') else float(t) if re.search(r'[.eE]', t) else int(t)
            if isinstance(w, float) and w == int(w) and abs(w) < 1e15:
                w = int(w)
        elif c == '/':
            m = REGEX.match(js, p)
            if not m:
                raise Unlesbar(p)
            q = m.end()
            try:
                w = Regel(m.group())
            except (re.error, OverflowError):
                w = UNKLAR
        else:
            m = NAME.match(js, p)
            if not m:
                raise Unlesbar(p)
            n, q = m.group(), m.end()
            if n == 'new':
                m = NAME.match(js, self.weiter(q))
                if m and m.group() == 'Set' and js[self.weiter(m.end()):self.weiter(m.end()) + 1] == '(':
                    a, q = self.folge(self.weiter(m.end()), u, ebene)
                    w = []
                    for x in a[0] if a and isinstance(a[0], (list, str)) else []:
                        if x not in w:
                            w.append(x)
                    return self.anhang(w, q, u, ebene)
                return UNKLAR, self.trocken_lesen(q, u, ebene, 9)[1]
            if n in ('typeof', 'void', 'await', 'delete'):
                return UNKLAR, self.trocken_lesen(q, u, ebene, 9)[1]
            if n in ('function', 'class', 'async'):
                return UNKLAR, self.ueberspringe(q)
            z = self.weiter(q)
            if js.startswith('=>', z):
                return self.pfeil([('name', n, None)], z + 2, u, ebene)
            if n in u and js[z:z + 1] == '=' and js[z + 1:z + 2] not in '=>':   # Zuweisung an eine Hilfsvariable
                w, q = self.ausdruck(z + 1, u, ebene)
                if not self.trocken:
                    u[n] = w
                return w, q
            if n in u:
                w = u[n]
            elif self.trocken:
                w = UNKLAR
            elif n in WORTE:
                w = WORTE[n]
            else:
                w = self.nachschlagen(n, ebene)
                if w is UNKLAR and n in EINGEBAUT:
                    w = Eingebaut(n)
        return self.anhang(w, q, u, ebene)

    def anhang(self, w, q, u, ebene):
        """.feld  [i]  (…)  ?.feld hinter einem Wert"""
        js = self.js
        while True:
            z = self.weiter(q)
            c = js[z:z + 1]
            if c == '?' and js[z + 1:z + 2] == '.' and not js[z + 2:z + 3].isdigit():
                z += 1
                c = '.'
                if js[z + 1:z + 2] in '([':
                    z += 1
                    c = js[z]
            if c == '.' and js[z + 1:z + 2] != '.':
                m = NAME.match(js, self.weiter(z + 1))
                if not m:
                    raise Unlesbar(z)
                n, q = m.group(), m.end()
                z = self.weiter(q)
                if js[z:z + 1] == '(' and not (isinstance(w, dict) and isinstance(w.get(n), Funktion)):
                    a, q = self.folge(z, u, ebene)
                    w = UNKLAR if self.trocken else self.methode(w, n, a)
                elif n == 'length' and isinstance(w, (str, list)):
                    w = len(w)
                elif isinstance(w, Modul) and n == 'default' and n not in w:
                    pass
                elif isinstance(w, Eingebaut) and w.name == 'Math':
                    w = {'PI': math.pi, 'E': math.e}.get(n, UNKLAR)
                else:
                    w = w.get(n) if isinstance(w, dict) else UNKLAR
            elif c == '[':
                i, q = self.kette(z + 1, u, ebene)
                q = self.weiter(q)
                if js[q:q + 1] != ']':
                    raise Unlesbar(q)
                q += 1
                try:
                    w = w.get(als_text(i)) if isinstance(w, dict) else (w[i] if 0 <= i < len(w) else None) if isinstance(w, (list, str)) else UNKLAR
                except FEHLER:
                    w = UNKLAR
            elif c == '(':
                a, q = self.folge(z, u, ebene)
                w = UNKLAR if self.trocken else self.rufe(w, a)
            else:
                return w, q

    def folge(self, p, u, ebene):
        """Werte zwischen zwei Klammern, durch Kommas getrennt, mit Ausbreitung (Liste oder Aufruf)"""
        if p not in self.klammern:
            raise Unlesbar(p)
        js, aus, e, q = self.js, [], self.klammern[p][1] - 1, self.weiter(p + 1)
        while q < e:
            breit = js.startswith('...', q)
            if js[q] == ',':
                aus.append(None)
                q = self.weiter(q + 1)
                continue
            try:
                w, z = self.ausdruck(q + 3 * breit, u, ebene)
                z = self.weiter(z)
                if z < e and js[z] != ',':
                    raise Unlesbar(z)
            except Unlesbar:
                w, z = UNKLAR, self.ueberspringe(q)
                while z < e and js[z] != ',':
                    z = self.ueberspringe(z + 1)
            if breit:
                aus.extend(w if isinstance(w, (list, str)) else [])
            else:
                aus.append(w)
            q = self.weiter(z + 1) if z < e else e
        return aus, e + 1

    def objekt(self, p, u, ebene):
        if p not in self.klammern:
            raise Unlesbar(p)
        js, o, e, q = self.js, Objekt(), self.klammern[p][1] - 1, self.weiter(p + 1)
        o.von, o.bis = p, e + 1
        while q < e:
            anfang = q
            try:
                if js[q] == ',':
                    q = self.weiter(q + 1)
                    continue
                if js.startswith('...', q):
                    w, z = self.ausdruck(q + 3, u, ebene)
                    if isinstance(w, dict):
                        o.update(w)
                else:
                    if js[q] in '\'"':
                        z = self.ende_text[q]
                        k = entschluesselt(js[q + 1:z - 1])
                    elif js[q] == '[':
                        k, z = self.ausdruck(q + 1, u, ebene)
                        k, z = als_text(k), self.weiter(z) + 1
                    else:
                        m = ZAHL.match(js, q) or NAME.match(js, q)
                        if not m:
                            raise Unlesbar(q)
                        k, z = m.group(), m.end()
                    z = self.weiter(z)
                    if js[z] == ':':
                        w, z = self.ausdruck(z + 1, u, ebene)
                    elif js[z] == ',' or z == e:
                        w = u[k] if k in u else UNKLAR if self.trocken else self.nachschlagen(k, ebene)
                    else:                                       # Methode, get/set, async
                        raise Unlesbar(z)
                    o[k] = w
                z = self.weiter(z)
                if z < e and js[z] != ',':
                    raise Unlesbar(z)
            except (Unlesbar, KeyError):
                z = self.ueberspringe(anfang)
                while z < e and js[z] != ',':
                    z = self.ueberspringe(z + 1)
            q = self.weiter(z + 1) if z < e else e
        return o, e + 1

    def vorlage(self, p, u, ebene):
        js, aus, a, i = self.js, [], p + 1, p + 1
        while True:
            m = TPL.search(js, i)
            if not m:
                raise Unlesbar(p)
            t = m.group()
            if t[0] == '\\':
                i = m.end()
                continue
            aus.append(entschluesselt(js[a:m.start()]))
            if t == '`':
                return ''.join(aus), m.end()
            w, q = self.kette(m.end(), u, ebene)
            q = self.weiter(q)
            if js[q:q + 1] != '}':
                raise Unlesbar(q)
            aus.append(als_text(w))
            a = i = q + 1

    # ---------------------------------------------------------------- Funktionen
    def muster(self, q):
        """ein Parameter oder das Ziel einer Zuweisung: ('name', n, Vorgabe) | ('rest', n, None) | ('objekt', [(feld, muster)], Vorgabe) | ('liste', [muster], Vorgabe)"""
        js, q = self.js, self.weiter(q)
        if js.startswith('...', q):
            m = NAME.match(js, q + 3)
            if not m:
                raise Unlesbar(q)
            return ('rest', m.group(), None), m.end()
        if js[q] in '{[' and q in self.klammern:
            objekt, e, teile, z = js[q] == '{', self.klammern[q][1], [], self.weiter(q + 1)
            while z < e - 1:
                if js[z] == ',':
                    teile.append(('name', '', None))
                    z = self.weiter(z + 1)
                    continue
                if objekt and not js.startswith('...', z):
                    m = NAME.match(js, z)
                    if not m:
                        raise Unlesbar(z)
                    y = self.weiter(m.end())
                    t, y = self.muster(y + 1) if js[y] == ':' else self.vorgabe(('name', m.group(), None), y)
                    teile.append((m.group(), t))
                else:
                    t, y = self.muster(z)
                    teile.append((None, t) if objekt else t)
                z = self.weiter(self.weiter(y) + 1)
            return self.vorgabe(('objekt' if objekt else 'liste', teile, None), e)
        m = NAME.match(js, q)
        if not m:
            raise Unlesbar(q)
        return self.vorgabe(('name', m.group(), None), m.end())

    def vorgabe(self, t, q):
        q = self.weiter(q)
        if self.js[q:q + 1] == '=' and self.js[q + 1:q + 2] not in '=>':
            return (t[0], t[1], q + 1), self.ueberspringe(q + 1)
        return t, q

    def parameter(self, p):
        aus, e, q = [], self.klammern[p][1] - 1, self.weiter(p + 1)
        while q < e:
            t, q = self.muster(q)
            aus.append(t)
            q = self.weiter(self.weiter(q) + 1)
        return aus

    def pfeil(self, muster, q, u, ebene):
        q = self.weiter(q)
        f = Funktion(muster, q, self.js[q:q + 1] == '{', u, ebene)
        if f.block:
            return f, self.klammern[q][1]
        try:
            z = self.trocken_lesen(q, dict(u), ebene)[1]
        except Unlesbar:
            z = self.ueberspringe(q)
        return f, z

    def binde(self, t, w, u, ebene):
        art, x, vor = t
        if w is None and vor is not None:
            w = self.ausdruck(vor, u, ebene)[0]
        if art == 'objekt':
            for feld, tt in x:
                self.binde(tt, w if feld is None else w.get(feld) if isinstance(w, dict) else UNKLAR, u, ebene)
        elif art == 'liste':
            for i, tt in enumerate(x):
                self.binde(tt, w[i:] if tt[0] == 'rest' and isinstance(w, list) else (w[i] if i < len(w) else None) if isinstance(w, (list, str)) else UNKLAR, u, ebene)
        else:
            u[x] = w

    def rufe(self, f, a):
        if isinstance(f, Eingebaut):
            try:
                return {'String': lambda: als_text(a[0]), 'Number': lambda: float(a[0]) if isinstance(a[0], str) else a[0], 'Boolean': lambda: wahr(a[0]),
                        'parseInt': lambda: int(re.match(r'\s*-?\d+', als_text(a[0])).group()), 'parseFloat': lambda: float(a[0])}[f.name]()
            except FEHLER:
                return UNKLAR
        if not isinstance(f, Funktion):
            return UNKLAR
        if f.muster is None:                                    # eingebetteter Baustein
            return f.rumpf
        u = dict(f.umgebung)
        w = UNKLAR
        try:
            for i, t in enumerate(f.muster):
                self.binde(t, list(a[i:]) if t[0] == 'rest' else a[i] if i < len(a) else None, u, f.ebene)
            w = self.block(f.rumpf, u, f.ebene)[1] if f.block else self.ausdruck(f.rumpf, u, f.ebene)[0]
        except Unlesbar:
            pass
        return a[0] if w is UNKLAR and a and isinstance(a[0], Modul) else w

    def block(self, p, u, ebene):
        """{ … } -> (zurueckgekehrt?, Wert)"""
        q, e = self.weiter(p + 1), self.klammern[p][1] - 1
        while q < e:
            fertig, w, q = self.anweisung(q, u, ebene)
            if fertig:
                return True, w
            q = self.weiter(q)
        return False, None

    ANW = re.compile(r'(let|const|var|return|if|for|else)\b')

    def anweisung(self, q, u, ebene):
        """-> (return erreicht?, Wert, Stelle danach)"""
        js = self.js
        self.schritte += 1
        if js[q] == ';':
            return False, None, q + 1
        if js[q] == '{':
            f, w = (False, None) if self.trocken else self.block(q, u, ebene)
            return f, w, self.klammern[q][1]
        m = self.ANW.match(js, q)
        k, p = (m.group(1), self.weiter(m.end())) if m else ('', q)
        if k == 'return':
            w, p = (None, p) if js[p] in ';}' else self.kette(p, u, ebene)
            return not self.trocken, w, p
        if k in ('let', 'const', 'var'):
            while True:
                t, p = self.muster(p) if js[p] in '{[' else self._variable(p)
                w = None
                if t[2] is not None:                            # muster() liest »= Wert« als Vorgabe
                    w, p = self.ausdruck(t[2], u, ebene)
                self.binde((t[0], t[1], None), w, u, ebene)
                p = self.weiter(p)
                if js[p:p + 1] != ',':
                    return False, None, p
                p = self.weiter(p + 1)
        if k == 'if':
            c, z = self.kette(p + 1, u, ebene)
            p = self.weiter(self.klammern[p][1])
            f, w, p = self._zweig(wahr(c), p, u, ebene)
            z = self.weiter(p)
            if js[z:z + 1] == ';':
                z = self.weiter(z + 1)
            if re.compile(r'else\b').match(js, z):
                f2, w2, p = self._zweig(not wahr(c), self.weiter(z + 4), u, ebene)
                f, w = (f2, w2) if f2 else (f, w)
            return f, w, p
        if k == 'for':
            m = re.compile(r'\(\s*(?:let|const|var)\s+').match(js, p)
            rumpf = self.weiter(self.klammern[p][1])
            if not m:
                raise Unlesbar(p)
            t, z = self.muster(m.end())
            m = re.compile(r'\s*of\b').match(js, z)
            if not m:
                raise Unlesbar(p)
            w, _ = self.kette(m.end(), u, ebene)
            ende = self._zweig(False, rumpf, u, ebene)[2]
            for x in list(w) if isinstance(w, (list, str)) else []:
                self.binde(t, x, u, ebene)
                f, r, _ = self.anweisung(rumpf, u, ebene)
                if f:
                    return True, r, ende
            return False, None, ende
        if re.compile(r'(?:while|do|switch|try|throw|function|class|break|continue|async)\b').match(js, q):
            raise Unlesbar(q)
        _, p = self.kette(q, u, ebene)
        return False, None, p

    def _variable(self, p):
        m = NAME.match(self.js, p)
        if not m:
            raise Unlesbar(p)
        q = self.weiter(m.end())
        return ('name', m.group(), q + 1 if self.js[q] == '=' else None), q

    def _zweig(self, an, p, u, ebene):
        self.trocken += not an
        try:
            return self.anweisung(p, u if an else dict(u), ebene)
        finally:
            self.trocken -= not an

    # ---------------------------------------------------------------- Methoden
    def methode(self, w, n, a):
        try:
            return self._methode(w, n, a)
        except FEHLER:
            return UNKLAR

    def _methode(self, w, n, a):
        def f(*x):
            return self.rufe(a[0], list(x))
        flach = lambda L: [z for y in L for z in (y if isinstance(y, list) else [y])]
        if isinstance(w, Eingebaut):
            if w.name == 'Math':
                return MATHE[n](*a)
            if w.name == 'Object':
                if n == 'assign':
                    for x in a[1:]:
                        a[0].update(x if isinstance(x, dict) else {})
                    return a[0]
                if n == 'fromEntries':
                    return Objekt((als_text(x[0]), x[1]) for x in a[0])
                if n == 'freeze':
                    return a[0]
                return {'keys': lambda: list(a[0]), 'values': lambda: list(a[0].values()), 'entries': lambda: [[k, v] for k, v in a[0].items()]}[n]()
            if w.name == 'Array':
                if n == 'isArray':
                    return isinstance(a[0], list)
                L = list(a[0]) if isinstance(a[0], (list, str)) else [None] * a[0]['length']
                return [self.rufe(a[1], [x, i]) for i, x in enumerate(L)] if len(a) > 1 else L
            return UNKLAR
        if isinstance(w, list):
            if n == 'sort':
                w.sort(key=functools.cmp_to_key(lambda x, y: (lambda d: (d > 0) - (d < 0))(self.rufe(a[0], [x, y]))) if a else als_text)
                return w
            if n == 'reduce':
                L = list(w)
                r = a[1] if len(a) > 1 else L.pop(0)
                for i, x in enumerate(L):
                    r = self.rufe(a[0], [r, x, i])
                return r
            return {'map': lambda: [f(x, i, w) for i, x in enumerate(w)], 'filter': lambda: [x for i, x in enumerate(w) if wahr(f(x, i, w))],
                    'forEach': lambda: [f(x, i, w) for i, x in enumerate(w)] and None,
                    'flatMap': lambda: flach([f(x, i, w) for i, x in enumerate(w)]), 'flat': lambda: flach(w),
                    'join': lambda: (als_text(a[0]) if a else ',').join(als_text(x) for x in w), 'concat': lambda: w + flach(a),
                    'slice': lambda: w[slice(*a)] if len(a) > 1 else w[a[0] if a else 0:], 'indexOf': lambda: w.index(a[0]) if a[0] in w else -1, 'includes': lambda: a[0] in w,
                    'find': lambda: next((x for i, x in enumerate(w) if wahr(f(x, i))), None), 'findIndex': lambda: next((i for i, x in enumerate(w) if wahr(f(x, i))), -1),
                    'some': lambda: any(wahr(f(x)) for x in w), 'every': lambda: all(wahr(f(x)) for x in w),
                    'push': lambda: w.extend(a) or len(w), 'unshift': lambda: w.__setitem__(slice(0, 0), a) or len(w), 'pop': w.pop, 'reverse': lambda: w.reverse() or w}[n]()
        if isinstance(w, str):
            if n in ('replace', 'replaceAll') and isinstance(a[0], Regel):
                ersatz = (lambda m: als_text(self.rufe(a[1], [m.group(), *m.groups()]))) if isinstance(a[1], Funktion) else \
                    (lambda m: re.sub(r'\$(\d|&)', lambda k: (m.group() if k.group(1) == '&' else m.group(int(k.group(1)))) or '', a[1]))
                return a[0].muster.sub(ersatz, w, count=0 if a[0].alle else 1)
            return {'replace': lambda: w.replace(a[0], a[1], 1), 'replaceAll': lambda: w.replace(a[0], a[1]), 'trim': w.strip, 'toUpperCase': w.upper, 'toLowerCase': w.lower,
                    'charAt': lambda: w[a[0]:a[0] + 1], 'startsWith': lambda: w.startswith(a[0]), 'endsWith': lambda: w.endswith(a[0]), 'includes': lambda: a[0] in w, 'indexOf': lambda: w.find(a[0]),
                    'slice': lambda: w[slice(*a)] if len(a) > 1 else w[a[0]:], 'split': lambda: w.split(a[0]) if a[0] else list(w), 'concat': lambda: w + ''.join(map(als_text, a)),
                    'repeat': lambda: w * a[0], 'padStart': lambda: w.rjust(a[0], a[1] if len(a) > 1 else ' ')}[n]()
        return UNKLAR
