import re, json
#!/usr/bin/env python3
"""Baut die Lernpfade Deutsch als Zweitsprache (LehrplanPLUS DaZ, weiterführende Schulen; Stufen A1 bis B2).
Engine, Stil, App und Wertungsregeln (Überspringen, Noch einmal, Hinweis kostenlos, Einstieg 1 Punkt)
stammen aus dem fertigen Lernpfad chemie8-stoffe.html des Repositorys; nur die Stationen werden ersetzt.
Neu für DaZ: Vor jeder Frage ein Lautsprecher-Knopf (Sprachausgabe des Geräts, nichts wird geladen).
Danach Fortschritts-Streifen (etappen_streifen.py).
Aufruf: python3 build.py ../schule out"""
import sys, pathlib, subprocess

REPO = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '../schule')
OUT = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else 'out'); OUT.mkdir(exist_ok=True)
src = pathlib.Path('engine-chemie8.html').read_text(encoding='utf8')  # eingefrorene Engine (chemie8-stoffe.html, Stand e6a22ce, 02.12.2026)
LIB = pathlib.Path('dlib.js').read_text(encoding='utf8')
MENSCH_JS = pathlib.Path('mensch/mensch.js').read_text(encoding='utf8') + '\n'

M1 = 'const LB = 2;\n/* ===================== Die Stationen: Chemie 8 (NTG) ===================== */'
M2 = '/* ===== App: Zustand, Ablauf, Auswertung ===== */'
pre, rest = src.split(M1); _, app = rest.split(M2); app = M2 + app

# (Stufe, Kapitel): Datei, Quelle, Name des Lernpfads, Überschrift, Satz
KAP = [
  ('A1', 1, 'hallo', 'Hallo!', 'Hallo! <span>Wer bist du?</span>', 'Begrüßen, sich vorstellen, Buchstaben und Zahlen. Tippe auf den Lautsprecher: Die Seite liest vor.'),
  ('A1', 2, 'schule', 'Meine Schule', 'Meine <span>Schule</span>', 'Schulsachen, Räume, Fächer und die Uhrzeit. Tippe auf den Lautsprecher: Die Seite liest vor.'),
  ('A1', 3, 'familie', 'Familie und Freunde', 'Familie und <span>Freunde</span>', 'Die Familie, Verben, Hobbys und die Wochentage. Tippe auf den Lautsprecher: Die Seite liest vor.'),
  ('A1', 4, 'essen', 'Essen und Einkaufen', 'Essen und <span>Einkaufen</span>', 'Beim Bäcker, im Laden, Preise in Euro und Cent. Tippe auf den Lautsprecher: Die Seite liest vor.'),
  ('A1', 5, 'tag', 'Mein Tag', 'Mein <span>Tag</span>', 'Vom Aufstehen bis zum Schlafen: Tagesablauf, Uhrzeit und Satzbau. Tippe auf den Lautsprecher: Die Seite liest vor.'),
  ('A1', 6, 'stadt', 'In der Stadt', 'In der <span>Stadt</span>', 'Orte finden, den Weg beschreiben, mit Bus und Bahn fahren. Tippe auf den Lautsprecher: Die Seite liest vor.'),
  ('A1', 7, 'koerper', 'Körper und Gesundheit', 'Körper und <span>Gesundheit</span>', 'Körperteile, beim Arzt, sich krank melden. Tippe auf den Lautsprecher: Die Seite liest vor.'),
  ('A2', 1, 'erlebt', 'Was hast du erlebt?', 'Was hast du <span>erlebt?</span>', 'Vom Wochenende und von Reisen erzählen: das Perfekt.'),
  ('A2', 2, 'freizeit', 'Freizeit und Verein', 'Freizeit und <span>Verein</span>', 'Sport, Musik, Verabredungen: Modalverben und Sätze mit weil.'),
  ('A2', 3, 'wohnen', 'Wohnen und Nachbarn', 'Wohnen und <span>Nachbarn</span>', 'Zimmer, Möbel und Hausordnung: Wo ist was? Wohin kommt was?'),
  ('A2', 4, 'feste', 'Feste im Jahreskreis', 'Feste im <span>Jahreskreis</span>', 'Datum, Geburtstag, Advent, Weihnachten, Fasching und Ostern.'),
  ('A2', 5, 'wetter', 'Wetter und Jahreszeiten', 'Wetter und <span>Jahreszeiten</span>', 'Sonne, Regen, Schnee, Temperaturen und Vergleiche.'),
  ('A2', 6, 'maerchen', 'Märchen und Sagen', 'Märchen und <span>Sagen</span>', 'Es war einmal: erzählen im Präteritum, mit Märchen, Sagen und Mythen.'),
  ('A2', 7, 'nachrichten', 'Nachrichten schreiben', 'Nachrichten <span>schreiben</span>', 'Chat, E-Mail, Einladung, Entschuldigung: locker oder höflich?'),
  ('B1', 1, 'auftraege', 'Arbeitsaufträge verstehen', 'Arbeitsaufträge <span>verstehen</span>', 'Nennen, beschreiben, erklären, begründen, vergleichen: Was will die Aufgabe?'),
  ('B1', 2, 'fachsprache', 'Sprache in Mathematik und Physik', 'Die Sprache der <span>Fächer</span>', 'Rechnen, messen, Versuche beschreiben: Fachwörter und Passiv.'),
  ('B1', 3, 'meinung', 'Meinung sagen', 'Meinung <span>sagen</span>', 'Ich finde, dass …: begründen, zustimmen, widersprechen.'),
  ('B1', 4, 'fabeln', 'Fabeln und Mythen lesen', 'Fabeln und <span>Mythen</span>', 'Texte erschließen: Fabeln nach Äsop und griechische Mythen.'),
  ('B1', 5, 'woerter', 'Wörter bauen', 'Wörter <span>bauen</span>', 'Zusammensetzen, Vorsilben, Nachsilben: So entstehen neue Wörter.'),
  ('B1', 6, 'bewerbung', 'Bewerbung und Formulare', 'Bewerbung und <span>Formulare</span>', 'Praktikum, Lebenslauf, formelle Briefe und Formulare.'),
  ('B1', 7, 'sprachen', 'Sprachen vergleichen', 'Sprachen <span>vergleichen</span>', 'Was Deutsch mit deinen Sprachen gemeinsam hat und was nicht.'),
  ('B2', 1, 'sachtexte', 'Sachtexte erschließen', 'Sachtexte <span>erschließen</span>', 'Nominalstil, Funktionsverbgefüge, Diagramme und Zusammenfassungen.'),
  ('B2', 2, 'referat', 'Ein Referat halten', 'Ein Referat <span>halten</span>', 'Gliedern, Folien gestalten, frei sprechen.'),
  ('B2', 3, 'eroertern', 'Erörtern', '<span>Erörtern</span>', 'These, Argument, Beispiel: Pro und Kontra abwägen.'),
  ('B2', 4, 'gedichte', 'Gedichte und Balladen', 'Gedichte und <span>Balladen</span>', 'Reim, Rhythmus und Bild in der deutschen Dichtung.'),
  ('B2', 5, 'berichten', 'Berichten und zitieren', 'Berichten und <span>zitieren</span>', 'Sachlich berichten und wiedergeben, was andere sagen.'),
  ('B2', 6, 'schreiben', 'Richtig schreiben', 'Richtig <span>schreiben</span>', 'das oder dass, Kommas, Groß und klein, Wortstämme.'),
]
NUR = sys.argv[3].split(',') if len(sys.argv) > 3 else None   # z. B. A1-2,A1-3
LP = {}
for st, nr, slug, name, h1, lead in KAP:
    js = f'd-{st.lower()}-{nr}.js'
    if not pathlib.Path(js).exists() or (NUR and f'{st}-{nr}' not in NUR): continue
    LP[(st, nr)] = dict(file=f'daz-{st.lower()}-{slug}.html', js=js, name=name, h1=h1, lead=lead)
LOGO = ('<svg viewBox="0 0 26 30" aria-hidden="true"><path d="M3 6h20v13H11l-5 5v-5H3Z" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round"/>'
        '<path d="M8 11h10M8 15h6" stroke="var(--ink)" stroke-width="1.7" stroke-linecap="round"/><circle cx="21" cy="6" r="2" fill="var(--lamp)"/></svg>')
CSS = ('/* Ergänzungen zur Engine (DaZ) */\n.de{color:#ffd98a}\n'
       '.q-hoer{display:inline-flex;align-items:center;justify-content:center;width:1.9rem;height:1.9rem;margin:0 .45rem 0 0;vertical-align:-.3rem;border-radius:50%;'
       'border:1px solid #3a4a80;background:#16213f;color:#7fb0ff;cursor:pointer;padding:0}\n.q-hoer:hover{border-color:#6ea0ff;color:#ffc52e}\n'
       '.sc-btn.hoer{color:#7fb0ff}\n')

def rep(s, a, b, n=1):
    if s.count(a) < 1: raise SystemExit('nicht gefunden: ' + a[:80])
    return s.replace(a, b, n)

def page(st, lb, open_=False):
    t = LP[(st, lb)]; title = f"{t['name']} · Deutsch als Zweitsprache {st}"; low = st.lower()
    h = pre
    h = rep(h, '<title>Teilchen-Werkstatt · Chemie 8</title>', f'<title>{title}</title>')
    h = rep(h, '/* Chemie: Ergänzungen zur Engine */', CSS)
    i = h.index('<button class="logo"'); j = h.index('</button>', i)
    h = h[:i] + '<button class="logo" id="logo" type="button" aria-label="Übersicht der Stationen öffnen">' + LOGO + f'<span>Deutsch {st}</span>' + h[j:]
    a = app
    if open_: a = rep(a, 'const OPEN = false;', 'const OPEN = true;')
    a = rep(a, "'chemie-8-lb2-v1'", f"'daz-{low}-k{lb}-v1'")
    a = rep(a, "href: 'chemie8.html', style: 'text-decoration:none', title: 'Alle Lernbereiche der Jahrgangsstufe 8', text: 'Klassenseite Chemie 8'",
            f"href: 'daz-{low}.html', style: 'text-decoration:none', title: 'Alle Kapitel der Stufe {st}', text: 'Startseite Deutsch {st}'")
    a = rep(a, "href: 'chemie8.html', style: 'text-decoration:none', text: 'Klassenseite'", f"href: 'daz-{low}.html', style: 'text-decoration:none', text: 'Startseite {st}'")
    a = rep(a, "'Chemie 8 · NTG · Lernbereich 2 · LehrplanPLUS'", f"'Deutsch als Zweitsprache · Stufe {st} · Kapitel {lb} · LehrplanPLUS'")
    a = rep(a, "'Stoffe und <span>Teilchen</span>'", repr(t['h1']))
    a = rep(a, "'Stoffe erkennen, Gemische trennen, Gase nachweisen. Und alles auf kleinste Teilchen zurückführen.'", repr(t['lead']))
    a = rep(a, "'Teilchen-Werkstatt · Chemie 8'", repr(title))
    # Lautsprecher vor jeder Frage; beim Folienwechsel verstummt die Sprachausgabe
    a = rep(a, "el('p', { class: 'q', html: T(step.q) })", "el('p', { class: 'q' }, hoerQ(step.q), el('span', { html: T(step.q) }))")
    a = rep(a, "function teardown() {\n", "function teardown() {\n  still();\n")
    js = pathlib.Path(t['js']).read_text(encoding='utf8')
    mm = sorted(set(re.findall(r"mmBild\(\s*\w+\s*,\s*'([0-9a-z\-]+)'", js)))
    mmjs = ''
    if mm:
        from PIL import Image; import io, base64
        d = {}
        for n in mm:
            f = next(pathlib.Path('mm').glob(n + '.jpg'), None) or next(pathlib.Path('mm').glob(n + '.png'))
            im = Image.open(f).convert('RGB'); buf = io.BytesIO(); im.save(buf, 'JPEG', quality=84, optimize=True)
            d[n] = ['data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode(), im.size[0], im.size[1]]
        mmjs = 'const MMB = ' + json.dumps(d) + ';\n'
    stations = mmjs + (MENSCH_JS if any(w in js for w in ('mensch(', 'bueste(', 'antikFig(', 'maxMoritz(', 'fensterBueste(')) else '') + LIB + js
    out = h + f'const LB = {lb};\n/* ===================== Die Stationen: Deutsch als Zweitsprache {st} ===================== */\n' + stations + '\n' + a
    for w in ('chemie', 'Chemie'):
        assert w not in out.split('<script>', 1)[1].replace('Chemiker', ''), w
    return out

files = []
for (st, lb), t in LP.items():
    f1 = OUT / t['file']; f2 = OUT / t['file'].replace('.html', '-pruefansicht.html')  # Prüfansicht nie ins Repository
    f1.write_text(page(st, lb), encoding='utf8'); f2.write_text(page(st, lb, True), encoding='utf8'); files += [str(f1), str(f2)]
subprocess.run([sys.executable, 'etappen_streifen.py', *files], check=True)
for f in files:  # ein Kapitel je Seite: ein Band je Station statt eines einzigen Bands
    p = pathlib.Path(f); t = p.read_text(encoding='utf8'); a = "if (typeof BLOCKS !== 'undefined' && COURSE.every(c => c.block != null))"
    assert t.count(a) == 1; p.write_text(t.replace(a, "if (typeof BLOCKS !== 'undefined' && COURSE.every(c => c.block != null) && new Set(COURSE.map(c => c.block)).size > 1)"), encoding='utf8')
import json, re
zf = pathlib.Path('zahlen.json'); Z = json.loads(zf.read_text()) if zf.exists() else {}
for (st, lb), t in LP.items():
    src = pathlib.Path(t['js']).read_text(encoding='utf8'); pts = [int(x) for x in re.findall(r"\{ id: '[^']+', pts: (\d)", src)]
    Z[f'{st}-{lb}'] = dict(file=t['file'], name=t['name'], folien=len(pts), punkte=sum(pts))
zf.write_text(json.dumps(Z, ensure_ascii=False, indent=1))
print('gebaut:', [pathlib.Path(f).name for f in files])
