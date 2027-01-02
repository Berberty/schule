"""Ordnet jede *.html-Seite der Lernplattform ein: Fach, Klasse, Art, Anzeigename, aufnehmen ja/nein.

Quellen, die unabhaengig voneinander gelesen und dann verglichen werden:
  links  Klassenseiten (Liste aus index.html, <script id="daten">), die die Seite verlinken
  titel  <title>
  datei  Dateiname (Familien, siehe FAM und ART_DATEI)
  text   Linktext der Seite auf Start- und Fachseiten ("Latein 6–13", "Klasse 5 bis 13")
  netz   Kapiteltabelle in lehrplan-netz.html (Gegenprobe, Kapitelname, Stichworte)

Ablauf: grunddaten(index.html) -> lies_seite(name, bytes, grund) je Seite -> ordne(grund, {name: gelesen})
"""
import collections
import html
import json
import os
import re

BASIS = ('https://berberty.github.io/schule/', 'https://goldrichtig-lernen.de/')   # alte und neue Adresse
RECHT = {'impressum.html', 'datenschutz.html'}
OK = frozenset(b'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-./%:')

# ---------- Dateinamen -> Fach (laengster Treffer zuerst) ----------
FAM = [  # (Muster am Anfang, Fach)
    (r'(?:ilv-)?mathe(?:matik)?', 'Mathematik'), (r'(?:physik|nt)', 'Physik'), (r'astro(?:physik)?', 'Physik'),
    (r'informatik', 'Informatik'), (r'chemie', 'Chemie'), (r'bio(?:logie)?', 'Biologie'),
    (r'religion', 'Religion RK'), (r'ethik', 'Ethik'), (r'englisch', 'Englisch'), (r'wortschatz', 'Englisch'),
    (r'deutsch', 'Deutsch'), (r'daz', 'Deutsch als Zweitsprache'), (r'latein', 'Latein'),
    (r'franzoesisch', 'Französisch'), (r'geschichte', 'Geschichte'), (r'geo(?:graphie)?', 'Geographie'),
    (r'(?:wr|wirtschaft)', 'Wirtschaft und Recht'), (r'ku(?:nst)?', 'Kunst'), (r'mu(?:sik)?', 'Musik'),
    (r'ar', 'Physik'),
]
VOR = r'(?:experimente|vertiefung|alltag|grundwissen|abitur|abschluss)-'
FAM_RE = [(re.compile(r'^(?:' + VOR + r')?' + p + r'(?=[\d\-.]|$)'), f) for p, f in FAM]

# ---------- Dateinamen -> Art (erster Treffer gilt) ----------
ART_DATEI = [(re.compile(p), a) for p, a in [
    (r'^(index|suche)$', 'Startseite'),
    (r'^(impressum|datenschutz)$', 'Rechtliches'),
    (r'^experimente-', 'Experimente'),
    (r'^alltag-', 'Alltag'),
    (r'^(vertiefung-.*|quantenphysik|kernphysik)$', 'Weiter gedacht'),
    (r'^grundwissen(-.*)?$', 'Kompass'),
    (r'^(max-und-moritz|sagen|ar|lehrplan-netz)$', 'Übersicht'),
    (r'-max-und-moritz$', 'Max und Moritz'),
    (r'-sagen$', 'Sagen der Griechen'),
    (r'^ar-marke$', 'Hilfsseite'),
    (r'^ar-', 'AR-Experiment'),
    (r'(^|-)wortschatz-\d+$|-vokabeln$', 'Wortschatz'),
    (r'^museum$', 'Museum'),
    (r'^museum-mitmachen', 'Mitmachen'),
    (r'^museum-fahrt-', 'Mitfahrt'),
    (r'^wilde-fahrt-', 'Mitfahrt'),
    (r'-(rundgang|raumstation|mondstation|villa|villa-meer|hoersaal|gluecksrad|atomhuelle|wellental|reise-ins-atom)$|^latein-roma?$', 'Rundgang'),
    (r'^(flucht-abgrund|kurz-und-klein|muschelschloss(-\d)?|mathe-stadt|informatik7-(roboter|mond))$', 'Spiel'),
    (r'^religion\d+-geschichte-', 'Geschichte zum Mitspielen'),
    (r'^informatik\d+-python(-\d)?$', 'Programmier-Werkstatt'),
    (r'^abitur-', 'Abitur'),
    (r'^(schulaufgabentrainer|abschluss-.*)$', 'Schulaufgabentrainer'),
    (r'^ilv-|-lernpfad$', 'Zusatz-Lernpfad'),
    (r'^geographie-karten$', 'Training'),
    (r'^audio-guide-', 'Audio-Guide'),
    (r'^(volta-saeule|michelson-morley|millikan|rutherford-streuversuch|stern-gerlach|laser|pound-rebka)$', 'Simulation'),
    (r'^(saturn-v|galilei-werkstatt|newton-prisma|gauss-observatorium|labor-kernspaltung|insel|lambda-.*)$', 'Simulation'),
    (r'^(stratosphere|follow-me-roboter|kinder-rennbob/.*)$', 'Projekt'),
]]
# CSS-Klasse des Links auf der Klassenseite -> erlaubte Arten (Gegenprobe zur Dateinamensregel)
ART_LINK = {
    'ch': {'Kapitel', 'Experimente'}, 'teil': {'Kapitel'},
    'mini ex': {'Experimente', 'Rundgang', 'Übersicht', 'Zusatz-Lernpfad', 'AR-Experiment'},
    'mini mm': {'Max und Moritz', 'Sagen der Griechen'}, 'mini ws': {'Wortschatz'},
    'mini wg': {'Weiter gedacht', 'Wortschatz'}, 'mini wk': {'Programmier-Werkstatt', 'Spiel'},
    'mini ge': {'Geschichte zum Mitspielen'}, 'mini abi': {'Abitur'}, 'mini alm': {'Alltag'},
    'sp-k': {'Spiel'}, 'wf-k': {'Mitfahrt'}, 'fu': {'Kompass'},
}
MUSEUM = {'Museum', 'Mitmachen'}

# ---------- Von Hand gesetzt, jeweils mit Grund (klein halten!) ----------
FEST = {
    'franzoesisch-vokabeln.html': dict(klasse=(6, 13), grund='Klassenseiten 9–13 verlinken sie, sie deckt laut Fachseite Stufe 1–3 ab Klasse 6 ab'),
    'ilv-mathematik-repetitorium.html': dict(klasse=(10, 10), grund='Ende Jahrgangsstufe 10, vor dem Sprung in die 12 (Seitentext, ILV-Stand)'),
    'galilei-werkstatt.html': dict(faecher=['Physik'], grund='Versuch zur beschleunigten Bewegung, Station im Museum; keine Klasse genannt'),
    'newton-prisma.html': dict(faecher=['Physik'], grund='Versuch zur Zerlegung des Sonnenlichts, Station im Museum; keine Klasse genannt'),
    'gauss-observatorium.html': dict(faecher=['Physik'], grund='Versuch zur Stärke des Erdmagnetfelds, Station im Museum; keine Klasse genannt'),
    'labor-kernspaltung.html': dict(faecher=['Physik', 'Geschichte', 'Chemie'], grund='Versuch von 1938 zur Kernspaltung, Station im Museum; keine Klasse genannt'),
    'volta-saeule.html': dict(faecher=['Physik'], grund='Batterie, Versuch in einem Saal des Museums; kein Lehrplanstoff (Norbert, 28.12.2026)'),
    'michelson-morley.html': dict(faecher=['Physik'], grund='Lichtgeschwindigkeit und Äther, Versuch in einem Saal des Museums; kein Lehrplanstoff (Norbert, 28.12.2026)'),
    'millikan.html': dict(faecher=['Physik'], grund='Elementarladung, Versuch in einem Saal des Museums; kein Lehrplanstoff (Norbert, 28.12.2026)'),
    'rutherford-streuversuch.html': dict(faecher=['Physik'], grund='Atomkern, Versuch in einem Saal des Museums; kein Lehrplanstoff (Norbert, 28.12.2026)'),
    'stern-gerlach.html': dict(faecher=['Physik'], grund='Spin, Versuch in einem Saal des Museums; kein Lehrplanstoff (Norbert, 28.12.2026)'),
    'laser.html': dict(faecher=['Physik'], grund='Funktionsweise des Lasers, Versuch in einem Saal des Museums; kein Lehrplanstoff (Norbert, 28.12.2026)'),
    'pound-rebka.html': dict(faecher=['Physik'], grund='Gravitationsrotverschiebung, Versuch in einem Saal des Museums; kein Lehrplanstoff (Norbert, 28.12.2026)'),
    'saturn-v.html': dict(faecher=['Physik'], grund='Schub, Gewicht, Resultierende; keine Klasse genannt'),
    'lambda-viertel-plaettchen.html': dict(faecher=['Physik'], grund='Polarisation, Wellenoptik; keine Klasse genannt'),
    'muschelschloss-2.html': dict(faecher=['Physik'], klasse=(7, 13), grund='wie Runde 1 (Startseite: Physik 7–13)'),
    'muschelschloss-3.html': dict(faecher=['Physik'], klasse=(7, 13), grund='wie Runde 1 (Startseite: Physik 7–13)'),
}
NEIN = {
    'index.html': 'Startseite, dort sitzt die Suche selbst',
    'museum-eingang.html': 'Eingang des Museums mit eigener Suche, gefunden wird museum.html',
    'suche.html': 'die Suchseite selbst',
    'impressum.html': 'Rechtliches, steht auf jeder Seite',
    'datenschutz.html': 'Rechtliches, steht auf jeder Seite',
    'ar-marke.html': 'technische Hilfsseite: Druckblatt für die AR-Kamera, wird aus jeder AR-Seite erreicht',
    'physik-13-reise-ins-atom.html': 'bewusst nicht mehr verlinkt (seit 16.12.2026)',
    'physik-13-atom-lernpfad.html': 'gehört zur „Reise ins Atom“, bewusst nicht mehr verlinkt (seit 16.12.2026)',
    'muschelschloss-2.html': 'Runde 2, wird über Runde 1 erreicht (sonst drei fast gleiche Treffer)',
    'muschelschloss-3.html': 'Runde 3, wird über Runde 1 erreicht (sonst drei fast gleiche Treffer)',
    'kinder-rennbob/plan/index.html': 'Bauplan, wird über die Projektseite erreicht',
    'lambda-viertel-plaettchen.html': 'nirgends verlinkt; aufnehmen, sobald die Seite einen Link bekommt',
}
# Ausserdem fallen von selbst weg: Lehrkraft-Fassungen, Weiterleitungen und Seiten, auf die keine andere Seite verlinkt.
# Nur mit Titel und Beschreibung aufnehmen, nicht mit ihrem Text:
NUR_TITEL = {'stratosphere.html': 'Projektseite: Ihr Skript enthält viele Einzelwörter, die nicht zum Thema führen'}

# Fertige Seiten, die in die Suche sollen, auch solange noch keine andere Seite auf sie verlinkt (Entdeckungen und Medizin, seit 02.01.2027).
# Gibt es die Datei noch nicht, geschieht nichts: Sie kommt von selbst dazu, sobald sie online ist.
OHNE_LINK = {
    'kontinente.html', 'erde-sonne.html', 'erdkern.html', 'sternenlicht.html', 'leuchttuerme.html',
    'co2-waerme.html', 'luftdruck.html', 'verbrennung.html', 'periodensystem.html', 'atome-zaehlen.html',
    'zeitpfeil.html', 'auslese.html', 'doppelhelix.html', 'verschluckt.html', 'ursuppe.html',
    'doppelspalt.html', 'lichtgeschwindigkeit.html', 'funkwellen.html', 'radioaktivitaet.html', 'neutrino.html',
    'schluesselloch.html', 'tablette.html', 'durchblick.html',
    'koerper.html',
    'stuhl.html',
    'museumsstadt.html',
    'proportionen.html',
    'tasse.html',
    'sofa.html',
    'leuchte.html',
    'gemuese-pflanzen.html',
    'mondlandung.html',
    'mondauto.html',
    'mondbeben.html',
    'radioteleskop-mond.html',
    'mond-entstehung.html',
    'mondkrater.html',
    'mond-sauerstoff.html',
    'raumanzug.html',
    'saturn-v-zerlegen.html',
    'stromkreis-fehler.html',
    'hoehenenergie.html',
    'obstbaumschnitt.html',
    'sage-androklus-loewe.html',
    'sage-persephone.html',
    'sage-arion-delfin.html',
    'sage-ariadne-faden.html',
    'sage-schiffbruechiger-schlange.html',
    'sage-alexander-bukephalos.html',
    'sage-agnodike.html',
    'sage-amor-psyche.html',
    'sage-damon-phintias.html',
    'falsche-erinnerungen.html', 'zahlenraetsel.html', 'testeffekt.html',
    'gemischtes-ueben.html', 'illusion-des-verstehens.html', 'wahlblindheit.html', 'veraenderungsblindheit.html', 'ankereffekt.html', 'besitztumseffekt.html', 'ultimatumspiel.html', 'gummihand.html', 'replikationskrise.html',
    'sage-gilgamesch.html',
    'sage-philemon-baukis.html',
    'sage-stadtmaus-feldmaus.html',
}


def text(h):
    """HTML-Schnipsel -> reiner Text ohne Trennstriche."""
    h = re.sub(r'<svg.*?</svg>|<script.*?</script>|<style.*?</style>', ' ', h, flags=re.S)
    h = html.unescape(re.sub(r'<[^>]*>', '', re.sub(r'<br\s*/?>|</(b|small|span|p|div)>', ' ', h)))
    return re.sub(r'\s+', ' ', h.replace('\xad', '').replace('\u200b', '')).strip()


def jsstr(s):
    return re.sub(r'\\x([0-9A-Fa-f]{2})|\\u([0-9A-Fa-f]{4})|\\(.)',
                  lambda m: chr(int(m.group(1) or m.group(2), 16)) if (m.group(1) or m.group(2)) else m.group(3), s)


def spanne(a, b=None):
    a, b = int(a), int(b or a)
    return (a, b) if 1 <= a <= b <= 13 else None


# ---------- 1. Seiten lesen ----------
def verzeichnis(root):
    """alle *.html unter root (ohne Punktordner): Name -> Pfad"""
    seiten = {}
    for dp, dn, fn in os.walk(root):
        dn[:] = sorted(d for d in dn if not d.startswith('.') and d != 'node_modules')
        for f in sorted(fn):
            if f.endswith('.html'):
                p = os.path.join(dp, f)
                seiten[os.path.relpath(p, root).replace(os.sep, '/')] = p
    return dict(sorted(seiten.items()))


def ist_lehrkraft(name):
    return 'lehrkraft' in name.lower()


def verweise(b):
    """Alle '….html'-Vorkommen: (Name, Anhang, Zeichen davor, Position). Sprungsuche, base64 kostet nichts."""
    out, i = [], b.find(b'.html')
    while i >= 0:
        j = i
        while j > 0 and i - j < 160 and b[j - 1] in OK:
            j -= 1
        k = e = i + 5
        if b[k:k + 1] in (b'#', b'?'):
            m = re.compile(rb'[^"\'<>`\\ )]{1,120}').match(b, k)
            e = m.end() if m else k
        out.append((b[j:k].decode('latin1'), b[k:e].decode('utf-8', 'replace'), b[j - 1:j].decode('latin1') if j else '', j))
        i = b.find(b'.html', k)
    return out


SAAL = re.compile(rb'\["([a-z][a-z0-9-]*)",[\w$]+,"')
H1_JS = [(a, re.compile(rb'((?:[^' + a[-1:] + rb'\\]|\\.){2,160})' + a[-1:])) for a in (b'"h1": "', b" h1: '", b"el('h1', { html: '")]
MERK = {'lernpfad': b'id="chain"', 'kurs': b'const COURSE', 'kugel': b'SphereGeometry', 'ar': b'immersive-ar', 'klassenkopf': b'Jahrgangsstufe '}


def leer():
    """Ersatz fuer eine Seite, die sich nicht lesen laesst"""
    return dict(refs=[], merk=set(), title='', beschreibung='', h1='', thema='', weiter=False, stufen=[], anker=[], netz={})


def lies_seite(name, b, grund):
    kopf = b[:max(4000, b.find(b'<style'))][:60000]
    d = leer()
    d.update(refs=[(n, pre) for n, _, pre, _ in verweise(b)], merk={k for k, v in MERK.items() if v in b})
    if name == 'museum.html':                                                  # Versuche in den Saelen: ["laser",Bild,"Der Laser, 1960",…], ".html" haengt erst das Skript an
        d['refs'] += [(m.decode() + '.html', '"') for m in SAAL.findall(b)]
    m = re.search(rb'<title[^>]*>(.*?)</title>', b[max(0, b.find(b'<title')):][:3000], re.S)
    d['title'] = text(m.group(1).decode('utf-8', 'replace')) if m else ''
    for n in (b'description', b'claude:search'):
        m = re.search(rb'<meta\s+name="' + n + rb'"\s+content="([^"]*)"', kopf)
        if m:
            d['beschreibung'] = text(m.group(1).decode('utf-8', 'replace'))
            break
    i = b.find(b'<h1')
    if i >= 0:
        roh = b[i:max(i, b.find(b'</h1>', i))]
        if len(roh) < 1500 and b'${' not in roh:
            d['h1'] = text(roh.decode('utf-8', 'replace'))
    if not d['h1']:
        # Manche Seiten (alle wr*-Seiten) tragen die Kapiteldaten des ganzen Fachs in sich: nur eindeutige oder zum <title> passende nehmen
        kand = []
        for a, r in H1_JS:
            i = b.find(a)
            while i >= 0 and len(kand) < 60:
                m = r.match(b, i + len(a))
                if m and b'${' not in m.group(1) and not m.group(1).startswith(b'#'):
                    kand.append(text(jsstr(m.group(1).decode('utf-8', 'replace'))))
                i = b.find(a, i + 5)
        gleich = [x for x in kand if x and d['title'].startswith(x)]
        if gleich or len(set(kand)) == 1:
            d['h1'] = (gleich or kand)[0]
    m = re.search(r'– (?:Lernpfad )?([^<]+?)\.?</p>', b[i:i + 400].decode('utf-8', 'replace')) if (i := b.find(b'<p class="frage">Exp')) >= 0 else None
    d['thema'] = text(m.group(1)) if m else ''                                 # museum-mitmachen-*: alle haben denselben <title>
    d['weiter'] = b'http-equiv="refresh"' in kopf or d['beschreibung'].startswith('Weiterleitung') \
        or len(b) < 3000 and bool(re.search(rb'location(?:\.href)?\s*=|location\.(?:replace|assign)\(', b))
    # Kompass: Klassen, zwischen denen man dort waehlt, z. B. [5, 7, 10].map(…)
    m = re.search(rb'\[((?:[5-9]|1[0-3])(?:, (?:[6-9]|1[0-3])){2,})\]\.map', b) if b'KAPK' in b else None
    d['stufen'] = [int(x) for x in m.group(1).split(b',')] if m else []
    if name in grund['naben']:
        d['anker'] = list(anker(b))
    if name == 'lehrplan-netz.html':
        d['netz'] = dict(netz_tabelle(b))
    return d


def anker(b):
    """<a …>-Links einer Seite: (Ziel, Anhang, CSS-Klasse, Titel, Text)."""
    s = re.sub(rb'base64,[A-Za-z0-9+/=]{100,}', b'', b).decode('utf-8', 'replace')
    for m in re.finditer(r'<a\b([^>]*)>(.*?)</a>', s, re.S):
        h = re.search(r'href="([^"#?$]+\.html)([^"]*)"', m.group(1))
        if h:
            c, t = re.search(r'class="([^"]+)"', m.group(1)), re.search(r'<b>(.*?)</b>', m.group(2), re.S)
            yield h.group(1), h.group(2), c.group(1) if c else '', text(t.group(1)) if t else '', text(m.group(2))


def kurzname(t, faecher):
    """'Zellen-Entdecker Biologie 5' -> 'Zellen-Entdecker'"""
    t = re.sub(r'\s*·\s*(Lernseiten|Lernpfade?|Active Recall|Goldrichtig|Lehrkraft)\b', '', t)
    f = '|'.join(sorted(faecher + ['Religion', 'Astrophysik'], key=len, reverse=True))
    n = re.sub(r'\s*[·–]?\s*(?:Vorschau und Rückblick\s+)?(?:Deutsch als Zweitsprache [AB][12]|\b(?:' + f + r')\s+\d{1,2}(?:\s*(?:–|/|→|bis)\s*\d{1,2})?(?:\s*\(?(?:SG|WWG|NTG)\)?)?)$', '', t).strip()
    return n or t


# ---------- 2. Einzelne Quellen auswerten ----------
def deute(s, faecher):
    """'… Physik 7 bis 13' -> (Fach, (7,13), Zweig). Fuer <title> und Linktexte."""
    m = re.search(r'Deutsch als Zweitsprache(?:\s+([AB][12]))?', s)
    if m:
        return 'Deutsch als Zweitsprache', None, m.group(1) or ''
    zahl = r'(\d{1,2})(?:\s*(?:–|-|/|→|bis)\s*(\d{1,2}))?(?!\d)'
    namen = sorted(faecher + ['Religion', 'Astrophysik'], key=len, reverse=True)
    alle = re.findall(r'\b(' + '|'.join(namen) + r')\s+' + zahl + r'(?:\s*\(?(SG|WWG|NTG)\b)?', s)
    gut = [(f, spanne(a, b), z) for f, a, b, z in alle if spanne(a, b)]
    if not gut:
        m = re.search(r'Wortschatz (\d{1,2}) · (' + '|'.join(namen) + ')', s)
        gut = [(m.group(2), spanne(m.group(1)), '')] if m else []
    if not gut:
        m = re.search(r'\b(' + '|'.join(namen) + r')\b', s)
        gut = [(m.group(1), None, '')] if m else []
    if not gut:
        return '', None, ''
    f, k, z = gut[-1]
    return {'Religion': 'Religion RK', 'Astrophysik': 'Physik'}.get(f, f), k, z


def deute_klasse(s):
    """'Klasse 5 bis 13', 'Jahrgangsstufen 8 bis 10', 'Klasse 6, 7 und 8'"""
    m = re.search(r'(?:Klassen?|Jahrgangsstufen?)\s+(\d{1,2})(?:(?:\s*,\s*\d{1,2})*\s*(?:bis|–|und|/)\s*(\d{1,2}))?', s)
    return spanne(m.group(1), m.group(2)) if m else None


def deute_datei(stamm):
    s = stamm.split('/')[-1]
    fach = next((f for r, f in FAM_RE if r.match(s)), '')
    if re.match(r'daz-([ab][12])', s):
        return fach, None, s[4:6].upper()
    m = re.search(r'-(\d{1,2})-(\d{1,2})(?:-sagen)?$', s)                         # mathe-10-11-sagen, mathe-1-2
    if m and fach:
        return fach, spanne(m.group(1), m.group(2)), ''
    m = re.match(r'^(?:' + VOR + r')?(?:ilv-)?[a-z]+-?(\d{1,2})(sg|w)?(?=-|$)', s) or \
        re.search(r'(?:^|-)(?:wortschatz|physik|mathe)-(\d{1,2})()$', s)          # bio5-…, chemie9sg-…, wr10w-…
    if m and fach:
        return fach, spanne(m.group(1)), {'sg': 'SG', 'w': 'WWG'}.get(m.group(2) or '', '')
    return fach, None, ''


def netz_tabelle(b):
    s = b.decode('utf-8', 'replace')
    k = re.search(r'\[(?:\["[A-Za-z]+","[^"]+","#[0-9a-f]{6}"\],?){10,}\]', s)
    namen = [jsstr(x) for x in re.findall(r'\["[A-Za-z]+","([^"]+)","#[0-9a-f]{6}"\]', k.group(0))] if k else []
    aus = collections.defaultdict(list)
    S = r'"((?:[^"\\]|\\.)*)"'
    for m in re.finditer(r'\[(\d+),(\d+),(\d+),' + S + ',' + S + r',\d+,"([^"#]+\.html)[^"]*",' + S + r'\]', s):
        f = namen[int(m.group(1))] if int(m.group(1)) < len(namen) else ''
        z = 'SG' if f.endswith(' SG') else ''
        f = {'Religion': 'Religion RK', 'Astrophysik': 'Physik', 'Chemie SG': 'Chemie'}.get(f, f)
        aus[m.group(6)].append((f, int(m.group(2)), z, int(m.group(3)), jsstr(m.group(4)), jsstr(m.group(7))))
    return aus


# ---------- 3. Zusammenfuehren ----------
def grunddaten(index, namen):
    """Faecher und Klassenseiten aus dem Datenblock der Startseite"""
    m = re.search(rb'<script type="application/json" id="daten">(.*?)</script>', index, re.S)
    if not m:
        raise ValueError('index.html: Datenblock <script id="daten"> nicht gefunden – der Aufbau der Startseite hat sich geändert')
    daten = json.loads(m.group(1))['fa']
    kurz = {f['n']: f.get('k') or f['n'][:3] for f in daten}
    kurz['Deutsch als Zweitsprache'] = 'DaZ'
    fachseiten = {f['s']: f['n'] for f in daten}
    klassenseiten = {}                                                         # Klassenseite -> (Fach, Klasse, Zweig)
    for f in daten:
        for name, seite, *_ in f['kl']:
            n, _, z = name.partition(' ')
            klassenseiten[seite] = (f['n'], int(n), z)
    if 'astrophysik13.html' in namen:                                          # steht nicht in der Startseitenliste
        klassenseiten['astrophysik13.html'] = ('Physik', 13, '')
    daz = {f for f in namen if re.fullmatch(r'daz-[ab][12]\.html', f)}
    return dict(faecher=[f['n'] for f in daten], kurz=kurz, fachseiten=fachseiten, klassenseiten=klassenseiten, daz=daz,
                naben={'index.html'} | set(fachseiten) | set(klassenseiten) | daz)


def ordne(grund, S):
    """-> (Liste der Einordnungen, Warnungen [(Datei, Text)])"""
    faecher, kurz, FACHS, KL, DAZ = (grund[k] for k in ('faecher', 'kurz', 'fachseiten', 'klassenseiten', 'daz'))
    netz = S.get('lehrplan-netz.html', {}).get('netz') or {}
    ANK = {f: d['anker'] for f, d in S.items()}
    fehlend = sorted(x for x in list(KL) + list(FACHS) if x not in S)
    NABE = RECHT | grund['naben']

    # Kanten
    def ziel(n, von):
        n = next((n[len(b):] for b in BASIS if n.startswith(b)), n)
        n = os.path.normpath(os.path.join(os.path.dirname(von), n)).replace(os.sep, '/')
        return n if n in S else None
    kanten = collections.defaultdict(set)
    for f, d in S.items():
        for n, pre in d['refs']:
            if pre and pre in '"\'`=':
                z = ziel(n, f)
                if z and z != f:
                    kanten[f].add(z)
    rueck = collections.defaultdict(set)
    for f, zs in kanten.items():
        for z in zs:
            rueck[z].add(f)

    # Linkarten auf Klassen-, Fach- und Startseite
    larten, ltext, kap = collections.defaultdict(set), collections.defaultdict(list), collections.defaultdict(list)
    for f in ['index.html'] + sorted(FACHS) + sorted(KL) + sorted(DAZ):
        for z, fr, c, t, tx in ANK.get(f, []):
            z = ziel(z, f)
            if not z or z in NABE:
                continue
            if f in KL or f in DAZ:
                larten[z].add(c)
                if c == 'teil' and not t:                                          # "2.1 Vom Gen zum Protein öffnen →"
                    t = re.sub(r'^[\d.]+\s*|\s*öffnen\s*→$', '', tx)
                if c in ('ch', 'teil') and t and t not in kap[z] and '${' not in t:
                    kap[z].append(t)
            else:
                ltext[z].append(tx)

    aus, warn = [], []
    for f, d in S.items():
        stamm = f[:-5]
        basis, bst = f, stamm
        e = {'datei': f, 'title': d['title'], 'h1': d['h1'], 'beschreibung': d['beschreibung']}
        # --- Art ---
        la = {c for c in larten[basis] if c in ART_LINK}
        art_d = next((a for r, a in ART_DATEI if r.search(bst)), '')
        if d['weiter'] and f != 'index.html':
            art, aq = 'Weiterleitung', 'inhalt'
        elif basis in FACHS:
            art, aq = 'Fachseite', 'index'
        elif basis in KL or basis in DAZ:
            art, aq = 'Klassenseite', 'index'
        elif art_d:
            art, aq = art_d, 'datei'
        elif {'ch', 'teil'} & la:
            art, aq = 'Kapitel', 'link'
        elif basis in netz:
            art, aq = 'Kapitel', 'netz'
        elif d['merk'] & {'lernpfad', 'kurs'}:
            art, aq = 'Kapitel', 'inhalt'
        elif 'ar' in d['merk']:
            art, aq = 'AR-Experiment', 'inhalt'
        elif 'kugel' in d['merk']:
            art, aq = 'Rundgang', 'inhalt'
        else:
            art, aq = 'Sonstiges', ''
            warn.append((f, 'Art unbekannt'))
        wid = []
        if la and art != 'Weiterleitung' and not any(art in ART_LINK[c] for c in la):
            wid.append(f'Art: „{art}“ ({aq}), Link auf der Klassenseite als „{", ".join(sorted(la))}“')
        # --- Fach und Klasse aus vier Quellen ---
        tf, tk, tz = deute(d['title'], faecher)
        df, dk, dz = deute_datei(bst)
        # Klassenseiten verlinken sich in der Klassenleiste gegenseitig: dort zaehlt nur die Seite selbst
        L = sorted({KL[basis]} if basis in KL else {KL[x] for x in rueck[basis] if x in KL}, key=lambda x: (x[0], x[1], x[2]))
        LT = [deute(x, faecher) for x in ltext[basis]]
        xk = next((k for _, k, _ in LT if k), None) or next((k for k in map(deute_klasse, ltext[basis] + [d['beschreibung']]) if k), None)
        xf = next((x[0] for x in LT if x[0] and x[1]), '')
        ff = {FACHS[x] for x in rueck[basis] if x in FACHS} | ({FACHS[basis]} if basis in FACHS else set())
        mus = basis.startswith('museum') or art in MUSEUM
        if basis in RECHT or basis == 'index.html' or basis == 'lehrplan-netz.html' or basis in ('max-und-moritz.html', 'sagen.html'):
            fae, bereich, tk, dk, L, xk, tz, dz = [], 'Allgemein', None, None, [], None, '', ''
        elif mus:
            fae, bereich, tk, dk, L, xk, tz, dz = [], 'Museum', None, None, [], None, '', ''
        else:
            lf = sorted({x[0] for x in L}, key=(faecher + ['']).index)
            if tf or df:
                hf = tf or df
                if tf and df and tf != df:
                    wid.append(f'Fach: Titel „{tf}“, Dateiname „{df}“')
                fremd = [x for x in lf if x != hf]
                if lf and hf not in lf:
                    wid.append(f'Fach: Titel/Dateiname „{hf}“, verlinkt nur von {", ".join(lf)}')
                fae = [hf]
                e['auch_faecher'] = fremd
            else:
                fae = lf or ([xf] if xf else sorted(ff, key=faecher.index))
            bereich = 'Schule' if fae else 'Allgemein'
        lk = [x for x in L if not fae or x[0] in fae]
        ls = {x[1] for x in lk}
        kl, kq = None, ''
        if tk:
            kl, kq = tk, 'titel'
            if ls and not ls & set(range(tk[0], tk[1] + 1)):
                wid.append(f'Klasse: Titel {tk}, verlinkt von {sorted(ls)}')
        if dk:
            if kl and kl != dk:
                wid.append(f'Klasse: Titel {kl}, Dateiname {dk}')
            kl, kq = (kl, kq) if kl else (dk, 'datei')
        if not kl and d['stufen'] and art == 'Kompass':
            kl, kq = (d['stufen'][0], d['stufen'][-1]), 'inhalt'
        if not kl and xk and not (ls and min(ls) <= xk[0] and max(ls) >= xk[1]):
            kl, kq = xk, 'text'
        if not kl and ls:
            kl, kq = (min(ls), max(ls)), 'links'
        if art == 'Fachseite' and ls | {x[1] for x in KL.values() if x[0] in fae}:
            alle = [x[1] for x in KL.values() if x[0] in fae]
            kl, kq = (min(alle), max(alle)), 'index'
        fest = FEST.get(basis)
        if fest:
            fae = fest.get('faecher', fae)
            bereich = 'Schule' if fae else bereich
            kl, kq = (fest['klasse'], 'fest') if 'klasse' in fest else (kl, kq)
            e['fest'] = fest['grund']
        if bereich == 'Allgemein':
            kl, kq = None, ''
        # --- Zweig und Niveau ---
        zl = {x[2] for x in lk if kl and kl[0] <= x[1] <= kl[1]}
        zweig = tz or dz or (zl.pop() if len(zl) == 1 else '')
        if fae == ['Deutsch als Zweitsprache']:
            stufe, zweig = tz or dz, ''
        else:
            stufe = ''
        klasse = stufe or ('' if not kl else str(kl[0]) if kl[0] == kl[1] else f'{kl[0]}–{kl[1]}')
        # --- Gegenprobe Lehrplan-Netz ---
        nz = netz.get(basis, [])
        if nz and fae and bereich == 'Schule':
            if nz[0][0] not in fae:
                wid.append(f'Fach: {fae[0]}, Lehrplan-Netz {nz[0][0]}')
            if kl and {x[1] for x in nz} != set(range(kl[0], kl[1] + 1)):
                wid.append(f'Klasse: {klasse}, Lehrplan-Netz {sorted({x[1] for x in nz})}')
        # --- Aufnehmen? ---
        weil = 'leitet nur weiter' if art == 'Weiterleitung' else NEIN.get(f, '')
        if not weil and re.search(r'(?:^|[·–|(-]\s*)Lehrkraft\b', d['title']):
            weil = 'Lehrkraft-Fassung'
        if not weil and f not in OHNE_LINK and not any(not ist_lehrkraft(x) for x in rueck[f]):
            weil = 'von keiner anderen Seite verlinkt'
            warn.append((f, 'von keiner anderen Seite verlinkt, bleibt deshalb aus der Suche'))
        astro = basis.startswith('astro')
        name = 'Astrophysik' if astro else ' · '.join(fae)
        anzeige = 'Museum' if bereich == 'Museum' else ' '.join(x for x in (name, klasse, zweig if zweig != 'NTG' else '') if x)
        e['name'] = anzeige if art == 'Klassenseite' else kurzname(d['title'], faecher)
        if art in ('Kompass', 'Rundgang', 'Mitfahrt', 'Max und Moritz', 'Museum') and ' · ' in e['name']:
            a, b = e['name'].split(' · ')[:2]                             # »Raumstation · Physik 11 · Rundgang zu …« -> »Raumstation«, »Religion · Rundgang durch …« -> »Rundgang Religion«
            e['name'] = f'Rundgang {a}' if b.startswith('Rundgang') and a in (*faecher, 'Religion', 'Wirtschaft und Recht') else a
        if d['thema']:
            e['name'] = 'Mitmachen: ' + d['thema']
        e.update(bereich=bereich, faecher=fae, fach_kurz=[kurz.get(x, '') for x in fae], klasse=klasse, klasse_min=kl[0] if kl else 0, klasse_max=kl[1] if kl else 0,
                 anzeige=anzeige, art=art, aufnehmen=not weil, grund=weil, kapitel=kap[basis] or [x[4] for x in nz], stichworte=[x[5] for x in nz], widerspruch=wid)
        aus.append(e)
    if fehlend:
        warn.append(('index.html', 'verlinkt auf fehlende Seiten: ' + ', '.join(fehlend)))
    return aus, warn
