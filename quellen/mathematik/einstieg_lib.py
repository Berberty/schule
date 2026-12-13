# Gemeinsame Hilfen für die Einstiegsaufgaben (pts 1, ein 1). Jede Aufgabe steht direkt vor der Kapitelaufgabe, auf die sie hinführt.
import pathlib, json, re
class Kurs:
    def __init__(self, n):
        self.n = n; self.pfad = pathlib.Path('course%s.js' % n); self.alt = pathlib.Path('course%s.vor_einstieg.js' % n)
        if not self.alt.exists(): self.alt.write_text(self.pfad.read_text(encoding='utf-8'), encoding='utf-8')
        self.c = self.alt.read_text(encoding='utf-8'); self.plan = {}
        # Kapitelaufgaben zählen mindestens 2 BE
        self.angehoben = re.findall(r"id: '(\w+)', pts: 1,", self.c); self.c = re.sub(r"(id: '\w+', pts: )1,", r"\g<1>2,", self.c)
        # Station je Folie: Stationen stehen im Kurs entweder ausgeschrieben oder als Verweis (ST_NAME,)
        self.station = {}; k0 = self.c.index('const COURSE = ['); marken = [(m.start() + k0, i + 1) for i, m in enumerate(re.finditer(r"\n  (?:\{\n    block: |ST_\w+,)", self.c[k0:]))]
        for m in re.finditer(r"\n        id: '(\w+)'", self.c[k0:]):
            self.station[m.group(1)] = [nr for pos, nr in marken if pos <= m.start() + k0][-1]
    def ins(self, vor, sid, art, loes, body):
        a = "      {\n        id: '%s', pts: 2,\n" % vor
        assert self.c.count(a) == 1, vor; assert ("id: '%s'" % sid) not in self.c, sid
        self.c = self.c.replace(a, "      {\n        id: '%s', pts: 1, ein: 1,\n%s\n      },\n" % (sid, body.strip('\n')) + a)
        self.plan.setdefault(str(self.station[vor]), []).append((sid, art, loes))
    @staticmethod
    def klar(t):
        """Text einer Antwortkarte, wie ihn die Prüfung auf der Seite liest (Brüche als (z/n))."""
        t = t.strip("'`")
        t = re.sub(r"\$\{BR\((\w+), (\w+)\)\}|^BR\((\w+), (\w+)\)$", lambda m: '(%s/%s)' % (m.group(1) or m.group(3), m.group(2) or m.group(4)), t)
        m = re.fullmatch(r"Z\('(.*)'\)", t); t = m.group(1) if m else t
        return re.sub(r'<[^>]+>', '', t).replace('-', '−')
    def num(self, vor, sid, q, sym, v, ok, diag='null', extra='', loes=None, how=None, tol=0):
        self.ins(vor, sid, 'num', loes if loes is not None else str(v).replace('.', ','),
                 "        q: %s,\n%s        ui: Task.num({ sym: %s, v: %s, tol: %s, %sdiag: v => %s,\n          ok: `%s` })" % (q, ('        how: %s,\n' % json.dumps(how, ensure_ascii=False)) if how else '', sym, v, tol, extra, diag, ok))
    def bruch(self, vor, sid, q, sym, z, n, ok, diag='null'):
        """Zahlaufgabe mit einem Bruch als Ergebnis."""
        self.num(vor, sid, q, sym, '%d / %d' % (z, n), ok, diag, "nopm: true, frac: true, show: '%d/%d', " % (z, n), loes='%d/%d' % (z, n), how='Gib den Bruch mit Schrägstrich ein, zum Beispiel 5/8.', tol=0.0005)
    def mc(self, vor, sid, q, opts, ok, keep=True, loes=None):
        # opts: [(Text als JS-Ausdruck, None für richtig oder Rückmeldung)]; die erste ist die richtige
        o = ', '.join("{ t: %s, ok: 1 }" % t if fb is None else "{ t: %s, fb: %s }" % (t, json.dumps(fb, ensure_ascii=False)) for t, fb in opts)
        self.ins(vor, sid, 'opt', loes if loes is not None else self.klar(opts[0][0]), "        q: %s,\n        ui: Task.mc({ %sopts: [%s],\n          ok: `%s` })" % (q, 'keep: true, ' if keep else '', o, ok))
    def slots(self, vor, sid, q, html, chips, want, ok, formula=True, reuse=False):
        self.ins(vor, sid, 'slots', [str(w) for w in want], "        q: %s,\n        ui: Task.slots({ %s%shtml: %s, chips: [%s], want: %s,\n          ok: `%s` })" % (q, 'formula: true, ' if formula else '', 'reuse: true, ' if reuse else '', html, ', '.join('C(%s)' % c for c in chips), json.dumps([str(w) for w in want]), ok))
    def fertig(self):
        self.pfad.write_text(self.c, encoding='utf-8')
        json.dump(self.plan, open('/home/claude/design/ke/plan%s.json' % self.n, 'w'), ensure_ascii=False)
        ids = re.findall(r"\n\s+id: '(\w+)', pts: (\d)(, ein: 1)?", self.c)
        print('Klasse', self.n, '| Folien', len(ids), '| Einstieg', sum(1 for i in ids if i[2]), '| BE', sum(int(i[1]) for i in ids), '| auf 2 BE angehoben:', self.angehoben, '| je Station:', {k: len(v) for k, v in self.plan.items()})
