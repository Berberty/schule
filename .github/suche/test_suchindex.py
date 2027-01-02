#!/usr/bin/env python3
"""Pruefungen fuer das Suchverzeichnis:  python3 .github/suche/test_suchindex.py

Arbeitet nur mit kleinen, selbst geschriebenen Seiten in einem Zwischenordner, liest die echten Seiten nicht und braucht
nur die Standardbibliothek (die Bildpruefung laeuft, wenn Pillow da ist).
"""
import contextlib
import io
import json
import os
import random
import re
import shutil
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import extrakt
import kodierung
import museum
import suchindex
import taxonomie

SPRUNG = "const hs = /^#st=(\\d+)$/.exec(location.hash);"


def kurs(titel, stationen, sprung=True):
    st = ',\n'.join(f"{{ title: '{t}', sub: 'Station {i}', steps: [{{ id: 'a{i}', q: '{f}' }}] }}" for i, (t, f) in enumerate(stationen, 1))
    return f'<!DOCTYPE html><html><head><title>{titel}</title></head><body><h1>{titel}</h1><script>const COURSE = [\n{st}\n];\n{SPRUNG if sprung else ""}</script></body></html>'


MUSEUM = r'''<!DOCTYPE html><html><head><title>Das Museum · in 360°</title></head><body><script>
var G="museum-mitmachen-mini.html#",Bl="museum-bilder/blut-AAAAAAAA.webp",He="museum-bilder/herz-BBBBBBBB.webp";
var Rx=[{id:"herzraum",name:"Im Herzen",kurz:"Herz",leiste:!0,bild:He,reise:"Mit dem U-Boot",ziele:[[700,300,[{titel:"Die Pumpe",art:"karte",text:"Das Herz pumpt Blut in den Körper."}]],[200,300,[{titel:"Weiter",art:"geh",ziel:"adernraum"}]]]},
{id:"adernraum",name:"In der Ader",zu:"herzraum",bild:Bl,blick:100,ziele:[[600,300,[{titel:"Die Fresszelle",art:"karte",text:"Wei\xDFe Blutk\xF6rperchen fressen <b>Bakterien</b>."}]]]}];
var Tx=[{id:"leib",name:"K\xF6rper und Zellen",pfade:[["Herz",He]]}];
var Fx={herzraum:[["Wie oft schl\xE4gt das Herz am Tag?",["100-mal","100 000-mal"],1,"Ein Leben lang."]],adernraum:[["Was fressen Fresszellen?",["Bakterien","Salat"],0,"Lecker."]]};
var Mx={adernraum:[G+"kreislauf","Einmal rund"]};
</script></body></html>'''

INDEX = '''<!DOCTYPE html><html><head><title>Active Recall</title></head><body>
<script type="application/json" id="daten">{"fa":[{"n":"Biologie","k":"B","s":"biologie.html","kl":[["5","biologie5.html",[]]]},{"n":"Latein","k":"L","s":"latein.html","kl":[["7","latein7.html",[]]]}]}</script>
<a href="museum.html">Museum</a><a href="biologie.html">Biologie</a><a href="latein.html">Latein</a></body></html>'''


def karte(datei, titel, text):
    return f'<a class="k" href="{datei}"><b>{titel}</b><span>{text}</span></a>'


def verlinkt(*dateien):
    """Klassenseite Biologie 5, die zusaetzlich auf diese Seiten verlinkt"""
    return {'biologie5.html': seiten()['biologie5.html'].replace('</body>', ''.join(karte(d, 'Neu', 'Neues Kapitel') for d in dateien) + '</body>')}


def seiten():
    lang = 'Die Leber entgiftet das Blut. Leber Leber Leber.'
    return {
        'index.html': INDEX,
        'museum.html': MUSEUM,
        'biologie.html': '<html><head><title>Biologie</title></head><body><h1>Biologie</h1><a href="biologie5.html">Klasse 5</a></body></html>',
        'biologie5.html': '<html><head><title>Biologie 5</title></head><body><h1>Biologie 5</h1>' + karte('bio5-koerper.html', 'Der Körper', 'Knochen, Muskeln und Blutkreislauf') + '</body></html>',
        'latein.html': '<html><head><title>Latein</title></head><body><h1>Latein</h1><a href="latein7.html">Klasse 7</a></body></html>',
        'latein7.html': '<html><head><title>Latein 7</title></head><body><h1>Latein 7</h1>' + karte('latein7-rom.html', 'Rom', 'Götter und Gladiatoren') + '</body></html>',
        'bio5-koerper.html': kurs('Der Körper Biologie 5', [('Das Skelett', 'Wie heißt der längste Knochen?'), ('Atmung und Kreislauf', lang)]),
        'latein7-rom.html': kurs('Rom Latein 7', [('Die Götter', 'Jupiter schleudert Blitze.'), ('Die Arena', 'Der Gladiator grüßt.')], sprung=False),
        'museum-mitmachen-mini.html': '<html><head><title>Mitmachen: Im Herzen</title></head><body><section class="ex" id="kreislauf" data-titel="Einmal rund durch den Körper"><h2>Einmal rund</h2><p>Die Hohlvene sammelt.</p></section></body></html>',
    }


class MitSeiten(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.addCleanup(shutil.rmtree, self.tmp)
        self.wurzel, self.aus = os.path.join(self.tmp, 'web'), os.path.join(self.tmp, 'aus')
        os.makedirs(self.wurzel)
        os.makedirs(self.aus)
        self.lege(seiten())

    def lege(self, dateien):
        for n, t in dateien.items():
            with open(os.path.join(self.wurzel, n), 'w', encoding='utf-8') as fh:
                fh.write(t)

    def lauf(self, *mehr, stichworte=None):
        pfad = os.path.join(self.tmp, 'stichworte.json')
        if stichworte is not None:
            with open(pfad, 'w', encoding='utf-8') as fh:
                fh.write(stichworte if isinstance(stichworte, str) else json.dumps(stichworte))
        meldungen = io.StringIO()
        with contextlib.redirect_stdout(meldungen), contextlib.redirect_stderr(meldungen):
            code = suchindex.main(['--wurzel', self.wurzel, '--ausgabe', self.aus, '--stichworte', pfad, '--kerne', '1', *mehr])
        return code, meldungen.getvalue()

    def lies(self):
        roh = {}
        for n in ('suche-orte.json', 'suche-woerter.json'):
            with open(os.path.join(self.aus, n), 'rb') as fh:
                roh[n] = fh.read()
        orte = json.loads(roh['suche-orte.json'])
        w = json.loads(roh['suche-woerter.json'])
        woerter = dict(kodierung.bloecke_lesen(w['w'], w['f']))
        return roh, orte, woerter

    def treffer(self, wort):
        """{(Datei, Ziel, Titel): ist Kernwort}"""
        _, d, w = self.lies()
        return {(d['seiten'][d['orte'][i][0]][0], d['orte'][i][2], d['orte'][i][1]): stark for i, stark in w.get(wort, ())}


class Kurzname(unittest.TestCase):
    def test_seitenname_faellt_weg(self):
        for name in ('Goldrichtig', 'Active Recall'):   # heutiger und früherer Name der Startseite
            self.assertEqual(taxonomie.kurzname(f'Mathematik · {name}', ['Mathematik']), 'Mathematik')


class Kodierung(unittest.TestCase):
    def test_zahlen_hin_und_zurueck(self):
        for x in [*range(3000), 2698, 2699, 2700, 10000, 19000, 19259]:
            z = kodierung.zahl(x)
            self.assertEqual(list(kodierung.zahlen(z)), [x], z)
            self.assertRegex(z, r'^[^"\\\s]+$')
        with self.assertRaises(ValueError):
            kodierung.zahl(10 ** 6)

    def test_bloecke_hin_und_zurueck(self):
        r = random.Random(7)
        ein = {}
        for i in range(700):
            wort = ''.join(r.choice('abcdeäöüß') for _ in range(r.randint(3, 9))) + 'x' * (i % 3)
            ein[wort] = [(o, r.random() < .3) for o in sorted(r.sample(range(4000), r.randint(1, 40)))]
        eintraege = sorted(ein.items(), key=lambda e: kodierung.ordnung(e[0]))
        orte, woerter = (json.loads(t) for t in kodierung.dateien(['Kapitel'], [], [], [], eintraege))
        self.assertEqual([(w, [(o, bool(s)) for o, s in f]) for w, f in kodierung.bloecke_lesen(woerter['w'], woerter['f'])], eintraege)
        self.assertEqual(orte['stand'], woerter['stand'])
        self.assertEqual([len(b.split(' ')) for b in woerter['w']], [256, 256, len(ein) - 512])

    def test_falten(self):
        for a, b in {'Fläche': 'flache', 'GRÖSSE': 'grosse', 'groß': 'gross', 'Übung': 'ubung', 'café': 'cafe', 'œuvre': 'oeuvre'}.items():
            self.assertEqual(kodierung.falte(a), b)


class Museum(unittest.TestCase):
    def test_raum(self):
        raeume, hinweise = museum.lies_museum(MUSEUM)
        self.assertEqual(hinweise, [])
        herz, ader = raeume
        self.assertEqual((ader['id'], ader['titel'], ader['lernpfad'], ader['thema']), ('adernraum', 'In der Ader', 'Herz', 'Körper und Zellen'))
        self.assertEqual(ader['tafeln'], [('Die Fresszelle', 'Weiße Blutkörperchen fressen Bakterien.', 'karte')])
        self.assertEqual(ader['mitmachen'], ('museum-mitmachen-mini.html#kreislauf', 'Einmal rund'))
        self.assertEqual(ader['raetsel'], ['Was fressen Fresszellen?'])
        self.assertTrue(herz['start'])
        self.assertEqual(len(herz['tafeln']), 1, 'Türen sind keine Tafeln')

    def test_andere_kurznamen(self):
        """Der Museumsbau vergibt bei jedem Lauf andere Kurznamen."""
        js = MUSEUM
        for a, b in {r'\bRx\b': 'q$1', r'\bTx\b': 'aa', r'\bFx\b': '_z', r'\bMx\b': 'Rx', r'\bHe\b': 'k9', r'\bBl\b': 'He', r'\bG\b(?=[=+])': 'a'}.items():
            js = re.sub(a, b, js)
        self.assertNotIn('Fx=', js)
        self.assertEqual(museum.lies_museum(js), museum.lies_museum(MUSEUM))

    def test_ohne_raeume(self):
        with self.assertRaises(museum.MuseumFehler):
            museum.lies_museum('var a=[{id:"x",name:"y"}];')

    def test_vorschaubild(self):
        try:
            from PIL import Image, features
        except ImportError:
            self.skipTest('Pillow fehlt')
        if not features.check('webp'):
            self.skipTest('Pillow ohne WebP')
        with tempfile.TemporaryDirectory() as d:
            p = os.path.join(d, 'a.png')
            im = Image.new('RGB', (1408, 704), (200, 30, 30))
            im.paste((20, 20, 200), (0, 0, 704, 704))
            im.save(p)
            daten, zeigt = museum.schneide(p, (0, 352, 420))      # ueber den linken Rand hinaus: rechts blau, links rot
            with Image.open(io.BytesIO(daten)) as b:
                self.assertEqual((b.size, b.format), ((112, 112), 'WEBP'))
                links, rechts = b.convert('RGB').getpixel((20, 56)), b.convert('RGB').getpixel((90, 56))
            self.assertGreater(links[0], links[2])
            self.assertGreater(rechts[2], rechts[0])
            self.assertTrue(zeigt)
            self.assertFalse(museum.schneide(p, (350, 352, 200))[1], 'einfarbiger Ausschnitt wird gemeldet')


class Verzeichnis(MitSeiten):
    def test_ganzer_lauf(self):
        code, m = self.lauf()
        self.assertEqual(code, 0, m)
        roh, d, _ = self.lies()
        s = {x[0]: x for x in d['seiten']}
        self.assertNotIn('index.html', s)
        self.assertEqual(s['bio5-koerper.html'][1:4], ['Der Körper', 'Biologie 5', 'S'])
        self.assertEqual(s['bio5-koerper.html'][6:8], [5, 5])
        self.assertIn('Blutkreislauf', s['bio5-koerper.html'][8])
        self.assertEqual(s['museum.html'][3], 'M')
        self.assertEqual({d['arten'][x[4]] for x in d['seiten']}, {'Fachseite', 'Kapitel', 'Klassenseite', 'Mitmachen', 'Museum'})
        self.assertEqual(self.treffer('Leber'), {('bio5-koerper.html', '#st=2', 'Atmung und Kreislauf'): 1})
        self.assertEqual(self.treffer('Jupiter'), {('latein7-rom.html', '', 'Die Götter'): 0}, 'Seite ohne Sprung: Titel, aber kein Ziel')
        self.assertEqual(self.treffer('Fresszelle'), {('museum.html', '#adernraum', 'In der Ader'): 1})
        self.assertEqual(self.treffer('Hohlvene'), {('museum-mitmachen-mini.html', '#kreislauf', 'Einmal rund durch den Körper'): 0})
        self.assertTrue(roh['suche-orte.json'].endswith(b'}\n') or roh['suche-orte.json'].endswith(b'}'))

    def test_neue_seite_und_neuer_sprung(self):
        self.lauf()
        vorher = len(self.lies()[1]['seiten'])
        self.lege({**verlinkt('bio5-auge.html'), 'bio5-auge.html': kurs('Das Auge Biologie 5', [('Die Netzhaut', 'Stäbchen sehen hell und dunkel.')]),
                   'latein7-rom.html': seiten()['latein7-rom.html'].replace('</script>', SPRUNG + '</script>')})
        code, m = self.lauf()
        self.assertEqual(code, 0, m)
        _, d, _ = self.lies()
        self.assertEqual(len(d['seiten']), vorher + 1)
        self.assertEqual(self.treffer('Stäbchen'), {('bio5-auge.html', '#st=1', 'Die Netzhaut'): 0})
        self.assertEqual(self.treffer('Jupiter'), {('latein7-rom.html', '#st=1', 'Die Götter'): 0})
        neu = next(x for x in d['seiten'] if x[0] == 'bio5-auge.html')
        self.assertEqual((neu[2], neu[5], neu[6]), ('Biologie 5', 'B', 5), 'Fach und Klasse aus Titel und Dateiname')
        self.assertEqual(d['seiten'][-1][0], 'bio5-auge.html', 'neue Seiten kommen hinten dran, damit sich die alten Nummern nicht verschieben')

    def test_unverlinkte_seite_bleibt_draussen(self):
        self.lege({'bio5-entwurf.html': kurs('Entwurf Biologie 5', [('Rohfassung', 'Noch geheim.')]),
                   'bio5-koerper-lehrkraft.html': '<html><head><title>Lehrkraft</title></head><body><a href="bio5-entwurf.html">Entwurf</a></body></html>'})
        code, m = self.lauf()
        self.assertEqual(code, 0, m)
        self.assertIn('bio5-entwurf.html: von keiner anderen Seite verlinkt', m)
        self.assertEqual(self.treffer('Rohfassung'), {})

    def test_freigegebene_seite_ohne_link(self):
        taxonomie.OHNE_LINK.add('bio5-entwurf.html')
        self.addCleanup(taxonomie.OHNE_LINK.discard, 'bio5-entwurf.html')
        self.lege({'bio5-entwurf.html': kurs('Entwurf Biologie 5', [('Rohfassung', 'Jetzt fertig.')])})
        code, m = self.lauf()
        self.assertEqual(code, 0, m)
        self.assertNotIn('von keiner anderen Seite verlinkt', m)
        self.assertNotEqual(self.treffer('Rohfassung'), {})

    def test_nur_titel(self):
        taxonomie.NUR_TITEL['bio5-koerper.html'] = 'Probe'
        self.addCleanup(taxonomie.NUR_TITEL.pop, 'bio5-koerper.html')
        self.assertEqual(self.lauf()[0], 0)
        self.assertEqual(self.treffer('Leber'), {})
        self.assertIn('bio5-koerper.html', {x[0] for x in self.lies()[1]['seiten']})

    def test_kompass_zaehlt_nach_der_stelle(self):
        js = 'const KAPK = {\n 7: { kap: [ { nr: 1, name: "Licht" }, { nr: 2, name: "Dichte · Teil 1" }, { nr: 2, name: "Dichte · Teil 2" }, { nr: 3, name: "Strom" } ] },\n 8: { kap: [ { nr: 1, name: "Druck" } ] } };'
        self.lege({**verlinkt('grundwissen-physik.html'), 'grundwissen-physik.html': f'<html><head><title>Physik-Kompass</title></head><body><script>{js}\nlocation.hash.match(/^#kap=(\\d+)-(\\d+)$/)</script></body></html>'})
        code, m = self.lauf()
        self.assertEqual(code, 0, m)
        ziele = {o[1]: o[2] for o in self.lies()[1]['orte'] if o[2].startswith('#kap')}
        self.assertEqual(ziele, {'Licht': '#kap=7-1', 'Dichte · Teil 1': '#kap=7-2', 'Dichte · Teil 2': '#kap=7-3', 'Strom': '#kap=7-4', 'Druck': '#kap=8-1'})

    def test_gleiche_seiten_gleiche_dateien(self):
        self.lauf()
        a = self.lies()[0]
        self.lauf()
        self.assertEqual(a, self.lies()[0])

    def test_mehrere_kerne(self):
        self.lege(verlinkt(*(f'bio5-reihe{i}.html' for i in range(20))))
        self.lege({f'bio5-reihe{i}.html': kurs(f'Reihe {i} Biologie 5', [(f'Folge {i}', 'Wie geht die Reihe weiter?')]) for i in range(20)})
        self.lauf()
        a = self.lies()[0]
        for start in ('spawn', 'forkserver'):                 # forkserver ist ab Python 3.14 die Voreinstellung
            code, m = self.lauf('--kerne', '2', '--start', start)
            self.assertEqual(code, 0, m)
            self.assertEqual(a, self.lies()[0], start)

    def test_vorschaubilder_bleiben(self):
        """Ohne Rundbild (oder ohne Pillow) behaelt ein Raum sein bisheriges Bild; Bilder verschwundener Raeume gehen weg."""
        ordner = os.path.join(self.aus, 'suche-bilder')
        os.makedirs(ordner)
        for n in ('herzraum-ALTALT00-abc.webp', 'wegraum-ALTALT00-abc.webp'):
            with open(os.path.join(ordner, n), 'wb') as fh:
                fh.write(b'x')
        self.assertEqual(self.lauf()[0], 0)
        self.assertEqual(os.listdir(ordner), ['herzraum-ALTALT00-abc.webp'])
        self.assertEqual({o[2]: o[4] for o in self.lies()[1]['orte'] if o[2] in ('#herzraum', '#adernraum')}, {'#herzraum': 'herzraum-ALTALT00-abc', '#adernraum': ''})

    def test_lehrkraft_und_weiterleitung_bleiben_draussen(self):
        self.lege({**verlinkt('bio5-koerper-lehrkraft.html', 'bio5-loesung.html', 'alt.html', 'aelter.html'), 'bio5-koerper-lehrkraft.html': kurs('Der Körper · Lehrkraft', [('Geheim', 'Musterlösung')]),
                   'bio5-loesung.html': kurs('Der Körper · Lehrkraft-Fassung', [('Geheim', 'Musterlösung')]),
                   'aelter.html': '<html><head><title>Umgezogen</title><script>location.replace("bio5-koerper.html")</script></head></html>',
                   'alt.html': '<html><head><meta http-equiv="refresh" content="0; url=bio5-koerper.html"><title>Umgezogen</title></head></html>'})
        self.assertEqual(self.lauf()[0], 0)
        namen = {x[0] for x in self.lies()[1]['seiten']}
        self.assertFalse(namen & {'bio5-koerper-lehrkraft.html', 'bio5-loesung.html', 'alt.html', 'aelter.html'})
        self.assertEqual(self.treffer('Musterlösung'), {})

    def test_stichworte(self):
        code, m = self.lauf(stichworte={
            'museum': {'adernraum': ['Blutzirkulation'], 'gibtsnicht': ['x']},
            'experimente': {'museum-mitmachen-mini.html#kreislauf': ['Körperkreislauf']},
            'seiten': {'bio5-koerper.html#st=2': ['Lungenbläschen'], 'latein7-rom.html': ['Imperium'], 'latein7-rom.html#st=2': ['Kolosseum']},
            'gleich': [['Leukozyt', 'weißes Blutkörperchen']]})
        self.assertEqual(code, 0, m)
        _, d, _ = self.lies()
        self.assertEqual(d['gleich'], [['leukozyt', 'weißes blutkörperchen']])
        nach_titel = {o[1]: o[5] for o in d['orte'] if o[1]}
        self.assertEqual(nach_titel['In der Ader'], 'Blutzirkulation¦Die Fresszelle')
        self.assertEqual(nach_titel['Die Arena'], 'Kolosseum')
        self.assertEqual(self.treffer('Blutzirkulation'), {('museum.html', '#adernraum', 'In der Ader'): 1})
        self.assertEqual(self.treffer('Lungenbläschen'), {('bio5-koerper.html', '#st=2', 'Atmung und Kreislauf'): 1})
        self.assertIn('„gibtsnicht“ gibt es nicht', m)
        self.assertIn('ohne Hand-Stichwörter: herzraum', m)

    def test_stichworte_wandern_mit_der_station(self):
        """Am Titel festgemacht bleibt das Stichwort bei seiner Station, auch wenn davor eine neue dazukommt."""
        w = {'seiten': {'bio5-koerper.html#Atmung und Kreislauf': ['Lungenbläschen'], 'bio5-koerper.html#Umbenannt': ['x']}}
        self.assertEqual(self.lauf(stichworte=w)[0], 0)
        self.assertEqual(self.treffer('Lungenbläschen'), {('bio5-koerper.html', '#st=2', 'Atmung und Kreislauf'): 1})
        self.lege({'bio5-koerper.html': kurs('Der Körper Biologie 5', [('Ganz neu', 'Was ist neu?'), ('Das Skelett', 'Wie heißt der längste Knochen?'), ('Atmung und Kreislauf', 'Die Leber entgiftet das Blut.')])})
        code, m = self.lauf(stichworte=w)
        self.assertEqual(code, 0, m)
        self.assertEqual(self.treffer('Lungenbläschen'), {('bio5-koerper.html', '#st=3', 'Atmung und Kreislauf'): 1})
        self.assertIn('„bio5-koerper.html#Umbenannt“ gibt es nicht', m)

    def test_titel_mit_sprache(self):
        """`Der Roboter versteht ${SPRN}`: die Voreinstellung der Seite gehört in den Titel."""
        t = kurs('Der Körper Biologie 5', [('TITEL', 'Was versteht er?')]).replace("'TITEL'", '`Der Roboter versteht ${SPRN}`').replace('const COURSE', "const SPRN = JAVA ? 'Java' : 'Python';\nconst COURSE")
        self.lege({'bio5-koerper.html': t})
        self.assertEqual(self.lauf()[0], 0)
        self.assertIn('Der Roboter versteht Python', {o[1] for o in self.lies()[1]['orte']})

    def test_stichworte_fehlen_oder_sind_kaputt(self):
        self.assertEqual(self.lauf()[0], 0)
        a = self.lies()[0]
        code, m = self.lauf(stichworte='{"museum": ')
        self.assertEqual(code, 0)
        self.assertIn('nicht lesbar', m)
        self.assertEqual(a, self.lies()[0])


class Selbstschutz(MitSeiten):
    def bleibt(self, meldung):
        """Lauf muss mit Fehler enden, die vorhandenen Dateien muessen unveraendert sein."""
        vorher = {n: os.stat(os.path.join(self.aus, n)).st_mtime_ns for n in sorted(os.listdir(self.aus))}, self.lies()[0]
        code, m = self.lauf()
        self.assertEqual(code, 1, m)
        self.assertIn(meldung, m)
        self.assertEqual(vorher, ({n: os.stat(os.path.join(self.aus, n)).st_mtime_ns for n in sorted(os.listdir(self.aus))}, self.lies()[0]))

    def setUp(self):
        super().setUp()
        self.assertEqual(self.lauf()[0], 0)

    def test_zu_wenig_orte(self):
        for n in ('latein7-rom.html', 'bio5-koerper.html'):
            os.remove(os.path.join(self.wurzel, n))
        self.bleibt('statt bisher')

    def test_museum_ohne_raeume(self):
        self.lege({'museum.html': '<html><head><title>Das Museum</title></head><body></body></html>'})
        self.bleibt('keine Räume')

    def test_museum_fehlt(self):
        os.remove(os.path.join(self.wurzel, 'museum.html'))
        self.bleibt('museum.html')

    def test_kurse_ohne_stationen(self):
        self.lege({'latein7-rom.html': '<html><head><title>Rom Latein 7</title></head><body><script>const COURSE = baue(ganzAnders);</script></body></html>'})
        self.bleibt('keine Station')

    def test_startseite_anders(self):
        self.lege({'index.html': '<html><head><title>Neu</title></head></html>'})
        self.bleibt('Startseite')

    def test_ruecklesen(self):
        echt = kodierung.stellen_schreiben
        kodierung.stellen_schreiben = lambda f: echt(f[:-1]) if len(f) > 1 else echt(f)
        self.addCleanup(setattr, kodierung, 'stellen_schreiben', echt)
        self.bleibt('Rücklesen')

    def test_eine_kaputte_seite_stoppt_nichts(self):
        echt = extrakt.stationen
        self.addCleanup(setattr, extrakt, 'stationen', echt)

        def kaputt(name, *a, **k):
            if 'Gladiator' in str(a) + name:
                raise RuntimeError('Probe')
            return echt(name, *a, **k)
        extrakt.stationen = kaputt
        self.lege({**verlinkt('latein7-arena.html'), 'latein7-arena.html': kurs('Arena Latein 7', [('Der Kampf', 'Ein Gladiator kämpft.')])})
        self.lege({'latein7-rom.html': seiten()['latein7-rom.html'].replace('Gladiator', 'Kämpfer')})
        code, m = self.lauf()
        self.assertEqual(code, 0, m)
        self.assertIn('latein7-arena.html', m)
        self.assertIn('nur der Titel', m)
        self.assertIn('latein7-arena.html', {x[0] for x in self.lies()[1]['seiten']})


class Woerter(unittest.TestCase):
    def test_zerlegen(self):
        w = {x for x, _ in extrakt.woerter(extrakt.sauber('Die CO<sub>2</sub>-Menge und 3D-Brillen: H₂O, Blut&shy;kreislauf, 20-mal in der <b>Haupt</b>-Schlagader.'))}
        self.assertTrue({'CO2', 'Menge', '3D', 'H2O', 'Blutkreislauf'} <= w, w)
        self.assertFalse({'und', 'Die', 'der', '20'} & w, w)

    def test_summenformeln(self):
        w = {x for x, _ in extrakt.woerter('Aus H₂SO₄ und CaCO₃ entsteht SO₄²⁻, aus C₆H₁₂O₆ wird CO₂. Die Variable x2 und Bild3 sind keine Formeln.')}
        self.assertTrue({'H2SO4', 'CaCO3', 'SO4', 'C6H12O6', 'CO2'} <= w, w)
        self.assertFalse({'x2', 'Bild3'} & w, w)

    def test_lehrplankuerzel(self):
        kurz = lambda t: extrakt.KUERZEL.sub(lambda m: 'eA-Kurs' if m.group(1) == 'eA' else '', t)
        self.assertEqual([kurz(t) for t in ('C9 SG 3', 'G12 eA 4', 'M1/2 1.1 und 1.2', 'F12/13 · Kultur', 'Götter und Gladiatoren', 'CO2 und Klima')], ['', 'eA-Kurs', '', 'Kultur', 'Götter und Gladiatoren', 'CO2 und Klima'])

    def test_lehrkraft(self):
        self.assertTrue(taxonomie.ist_lehrkraft('kraft-lehrkraft.html'))
        self.assertTrue(taxonomie.ist_lehrkraft('kraft-lehrkraft-neu.html'))
        self.assertFalse(taxonomie.ist_lehrkraft('kraft.html'))


if __name__ == '__main__':
    unittest.main()
