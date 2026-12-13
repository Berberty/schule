"""Kursdatei (courseN.js) als Liste von Stationen mit Schritt-Blöcken lesen und schreiben. Für Umbauten an einzelnen Aufgaben."""
import re
class Kurs:
    def __init__(self, pfad):
        self.pfad = pfad; self.s = open(pfad, encoding='utf-8').read()
        self.teile = re.split(r"(    steps: \[\n.*?\n    \])", self.s, flags=re.S)   # ungerade Indizes: Schrittlisten
        self.st = []
        for t in self.teile[1::2]:
            inner = t[len("    steps: [\n"):-len("\n    ]")]
            self.st.append(re.split(r"(?<=\n      \}),\n(?=      \{\n)", inner))
    @staticmethod
    def kennung(b): return re.search(r"id: '([^']+)'", b).group(1)
    def finde(self, i):
        for si, L in enumerate(self.st):
            for pi, b in enumerate(L):
                if self.kennung(b) == i: return si, pi
        raise KeyError(i)
    def ersetze(self, i, neu): si, pi = self.finde(i); self.st[si][pi] = neu.rstrip('\n')
    def entferne(self, i): si, pi = self.finde(i); return self.st[si].pop(pi)
    def davor(self, i, neu): si, pi = self.finde(i); self.st[si].insert(pi, neu.rstrip('\n'))
    def aendere(self, i, alt, neu):
        si, pi = self.finde(i); assert self.st[si][pi].count(alt) == 1, (i, alt[:50]); self.st[si][pi] = self.st[si][pi].replace(alt, neu)
    def szene(self, i, code):
        """Bild zu einer Aufgabe ohne Bild ergänzen: Zeile „scene: …,“ vor der Zeile mit „ui:“."""
        si, pi = self.finde(i); b = self.st[si][pi]; assert 'scene:' not in b and b.count('\n        ui: ') == 1, i
        self.st[si][pi] = b.replace('\n        ui: ', '\n        scene: ' + code + ',\n        ui: ')
    def zahlen(self): return [(len(L), sum(1 for b in L if re.search(r"\bein: 1\b", b))) for L in self.st]
    def schreibe(self):
        out = []
        for k, t in enumerate(self.teile):
            out.append(t if k % 2 == 0 else "    steps: [\n" + ",\n".join(self.st[k // 2]) + "\n    ]")
        open(self.pfad, 'w', encoding='utf-8').write(''.join(out))
