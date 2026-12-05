#!/usr/bin/env python3
"""Startseiten Deutsch als Zweitsprache, Stufen A1 bis B2, nach claude/klassenseite-vorlage.html (CSS wörtlich aus physik8.html).
Der LehrplanPLUS DaZ der weiterführenden Schulen ist nicht nach Jahrgangsstufen, sondern nach Modulen steigender Komplexität
gegliedert (Nähe zu den Niveaus des GeR). Darum hier Stufen statt Klassen; Kapitel nach Themen, jedes Kapitel bringt
Hören und Sprechen, Lesen, Schreiben und Sprache untersuchen. Kein Kompass, keine Experimente, kein „Weiter gedacht“.
Aufruf: python3 klassen.py ../schule out"""
import pathlib, sys, re, math
REPO = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '../schule'); OUT = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else 'out'); OUT.mkdir(exist_ok=True)
FARBEN = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a']
STYLE = re.search(r'<style>(.*?)</style>', (REPO / 'physik8.html').read_text(encoding='utf8'), re.S).group(1)
S = 'stroke="currentColor" stroke-width="3.5" fill="none" stroke-linejoin="round" stroke-linecap="round"'
s2 = 'stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"'
A = 'stroke="var(--acc)" stroke-width="3.5" fill="none" stroke-linejoin="round" stroke-linecap="round"'
AF = 'fill="var(--acc)" fill-opacity=".4" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round"'
Y = '#ffc52e'
def T(x, y, s, size=14, col='currentColor'):
    return f'<text x="{x}" y="{y}" text-anchor="middle" style="font:700 {size}px var(--fd);fill:{col}">{s}</text>'
BILD = {
 # A1
 'schild': ('Ein Namensaufkleber „Hallo, ich heiße“',
   f'<rect x="10" y="20" width="76" height="56" rx="9" {AF}/><rect x="16" y="44" width="64" height="26" rx="4" {S}/>' + T(48, 38, 'HALLO', 13)
   + f'<path d="M24 60c6-8 10 4 16-2s8 4 14-2" stroke="currentColor" stroke-width="2.2" fill="none"/><circle cx="74" cy="28" r="3" fill="{Y}"/>'),
 'rucksack': ('Ein Schulrucksack',
   f'<path d="M36 22c0-12 24-12 24 0" {S}/><rect x="20" y="22" width="56" height="64" rx="14" {S}/><rect x="28" y="54" width="40" height="24" rx="6" {AF}/><path d="M28 62h40" {s2}/><circle cx="48" cy="38" r="3" fill="{Y}"/>'),
 'haus': ('Ein Haus mit einem Herz im Fenster',
   f'<path d="M14 44L48 16L82 44" {S}/><rect x="22" y="44" width="52" height="40" {S}/><rect x="40" y="62" width="16" height="22" {s2}/>'
   f'<path d="M48 40c-6-6-14 0-8 6l8 7l8-7c6-6-2-12-8-6Z" fill="var(--acc)"/><circle cx="66" cy="22" r="3" fill="{Y}"/>'),
 'brezel': ('Eine Brezel',
   f'<path d="M30 74C8 66 6 30 30 22C42 18 52 26 48 40C44 26 54 18 66 22C90 30 88 66 66 74" stroke="var(--acc)" stroke-width="9" fill="none" stroke-linecap="round"/>'
   f'<path d="M30 74C40 62 50 54 60 38M66 74C56 62 46 54 36 38" stroke="var(--acc)" stroke-width="9" fill="none" stroke-linecap="round"/>'
   f'<path d="M30 74C8 66 6 30 30 22C42 18 52 26 48 40C44 26 54 18 66 22C90 30 88 66 66 74M30 74C40 62 50 54 60 38M66 74C56 62 46 54 36 38" stroke="currentColor" stroke-width="1.6" fill="none" opacity=".55"/>'
   + ''.join(f'<circle cx="{x}" cy="{y}" r="1.8" fill="currentColor"/>' for x, y in [(16, 46), (28, 28), (70, 28), (82, 48), (48, 58)]) + f'<circle cx="48" cy="40" r="3" fill="{Y}"/>'),
 'wecker': ('Ein klingelnder Wecker',
   f'<circle cx="48" cy="52" r="28" {S}/><circle cx="48" cy="52" r="22" fill="var(--acc)" fill-opacity=".3"/><path d="M48 52V36M48 52h12" {S}/>'
   f'<path d="M22 30a10 10 0 0 1 14-10M74 30a10 10 0 0 0-14-10M30 80l-6 8M66 80l6 8" {S}/><path d="M12 22l-6-4M84 22l6-4" stroke="{Y}" stroke-width="3" stroke-linecap="round"/>'),
 'wegweiser': ('Ein Wegweiser mit zwei Schildern',
   f'<path d="M48 10V88M36 88h24" {S}/><path d="M48 20h30l8 9-8 9H48Z" {AF}/><path d="M48 46H18l-8 9 8 9h30Z" {S}/><circle cx="48" cy="10" r="3" fill="{Y}"/>'),
 'thermometer': ('Ein Fieberthermometer',
   f'<rect x="40" y="10" width="16" height="62" rx="8" {S}/><circle cx="48" cy="76" r="12" fill="var(--acc)"/><rect x="45" y="34" width="6" height="40" fill="var(--acc)"/>'
   + ''.join(f'<path d="M58 {20 + i * 9}h8" {s2}/>' for i in range(5)) + f'<circle cx="72" cy="30" r="3" fill="{Y}"/>'),
 # A2
 'kamera': ('Ein Fotoapparat',
   f'<rect x="12" y="30" width="72" height="48" rx="8" {S}/><path d="M34 30l6-10h16l6 10" {S}/><circle cx="48" cy="54" r="15" {AF}/><circle cx="48" cy="54" r="6" {s2}/><circle cx="74" cy="40" r="3" fill="{Y}"/>'),
 'ball': ('Ein Fußball',
   f'<circle cx="48" cy="48" r="34" {S}/><path d="M48 34l13 9-5 15H40l-5-15Z" fill="var(--acc)"/><path d="M48 34V16M61 43l16-6M56 58l10 14M40 58L30 72M35 43l-16-6" {s2}/><circle cx="70" cy="22" r="3" fill="{Y}"/>'),
 'schluessel': ('Ein Schlüssel',
   f'<circle cx="30" cy="48" r="16" {AF}/><circle cx="30" cy="48" r="6" {s2}/><path d="M46 48H86M74 48v12M82 48v8" {S}/><circle cx="24" cy="42" r="2.6" fill="{Y}"/>'),
 'kranz': ('Ein Adventskranz mit vier Kerzen',
   f'<ellipse cx="48" cy="70" rx="38" ry="12" {AF}/>' + ''.join(f'<rect x="{x - 4}" y="{y}" width="8" height="{70 - y}" rx="2" {s2}/>' for x, y in [(22, 44), (40, 40), (58, 40), (76, 44)])
   + ''.join(f'<path d="M{x} {y - 2}c-3-4 0-9 0-11c3 4 5 7 0 11Z" fill="{Y}"/>' for x, y in [(22, 44), (40, 40)])),
 'schirm': ('Ein Regenschirm im Regen',
   f'<path d="M10 50C14 26 34 16 48 16S82 26 86 50C78 44 70 44 64 50C58 44 50 44 48 50C46 44 38 44 32 50C26 44 18 44 10 50Z" {AF}/><path d="M48 50V80c0 6-10 6-10 0" {S}/>'
   f'<path d="M14 70l-3 8M80 70l-3 8M28 82l-2 6" stroke="var(--acc)" stroke-width="2.4" stroke-linecap="round"/><circle cx="48" cy="12" r="3" fill="{Y}"/>'),
 'krone': ('Eine Krone',
   f'<path d="M14 70L10 30L30 48L48 20L66 48L86 30L82 70Z" {AF}/><path d="M14 70h68v10H14Z" {S}/><circle cx="48" cy="20" r="3.4" fill="{Y}"/><circle cx="10" cy="30" r="2.6" fill="currentColor"/><circle cx="86" cy="30" r="2.6" fill="currentColor"/>'),
 'handy': ('Ein Smartphone mit Nachricht',
   f'<rect x="28" y="10" width="40" height="76" rx="7" {S}/><path d="M42 16h12" {s2}/><path d="M34 28h28v18H44l-6 6v-6h-4Z" {AF}/><path d="M34 60h20M34 68h14" {s2}/><circle cx="48" cy="78" r="3" fill="{Y}"/>'),
 # B1
 'klemmbrett': ('Ein Klemmbrett mit Aufgabenliste',
   f'<rect x="18" y="16" width="60" height="72" rx="6" {S}/><rect x="36" y="10" width="24" height="12" rx="3" {AF}/>'
   + ''.join(f'<path d="M30 {38 + i * 14}l4 4 7-8" stroke="var(--acc)" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M46 {38 + i * 14}h22" {s2}/>' for i in range(3)) + f'<circle cx="68" cy="24" r="3" fill="{Y}"/>'),
 'messbecher': ('Ein Messbecher mit Skala',
   f'<path d="M24 18h44l-4 66H28Z" {S}/><path d="M27 48h38l-2 36H29Z" fill="var(--acc)" fill-opacity=".45"/>' + ''.join(f'<path d="M30 {30 + i * 12}h10" {s2}/>' for i in range(5))
   + f'<path d="M68 26c8 0 12 6 12 12s-4 12-12 12" {S}/><circle cx="54" cy="58" r="3" fill="{Y}"/>'),
 'blasen': ('Zwei Sprechblasen im Gespräch',
   f'<path d="M8 14h48v30H26l-10 10V44H8Z" {AF}/><path d="M40 50h48v28H80v10l-10-10H40Z" {S}/><path d="M16 26h30M16 34h20" stroke="currentColor" stroke-width="2"/><circle cx="64" cy="64" r="3" fill="{Y}"/>'),
 'feder': ('Eine Vogelfeder',
   f'<path d="M20 84C28 56 44 30 78 12C80 40 62 66 26 82Z" {AF}/><path d="M20 84L70 22" {S}/><path d="M38 60l-8-6M48 48l-8-8M58 36l-6-8" {s2}/><circle cx="78" cy="12" r="3" fill="{Y}"/>'),
 'bausteine': ('Drei Bausteine, aufeinandergesteckt',
   f'<rect x="14" y="56" width="34" height="26" rx="3" {S}/><rect x="48" y="56" width="34" height="26" rx="3" {AF}/><rect x="30" y="30" width="36" height="26" rx="3" {AF}/>'
   + ''.join(f'<rect x="{x}" y="{y}" width="8" height="5" rx="1.5" fill="currentColor"/>' for x, y in [(36, 25), (52, 25), (18, 51), (68, 51)]) + f'<circle cx="48" cy="44" r="3" fill="{Y}"/>'),
 'mappe': ('Eine Bewerbungsmappe mit Lebenslauf',
   f'<rect x="14" y="18" width="56" height="70" rx="4" {AF}/><rect x="26" y="10" width="56" height="70" rx="4" fill="var(--paper,#121a36)" {S.replace("fill=\"none\" ", "")}/><circle cx="42" cy="30" r="7" {s2}/>'
   f'<path d="M54 26h20M54 34h14M34 48h40M34 56h40M34 64h28" stroke="currentColor" stroke-width="2"/><circle cx="74" cy="72" r="3" fill="{Y}"/>'),
 'globus': ('Ein Globus auf einem Ständer',
   f'<circle cx="48" cy="42" r="28" {S}/><path d="M34 26c6 4 4 10 10 12s2 10 8 12M58 18c-4 6 2 10 8 10M60 54c-4 4-8 4-10 10" stroke="var(--acc)" stroke-width="3" fill="none" stroke-linecap="round"/>'
   f'<path d="M78 42a30 30 0 0 1-54 18" {S}/><path d="M48 72v10M34 86h28" {S}/><circle cx="40" cy="46" r="3" fill="{Y}"/>'),
 # B2
 'zeitung': ('Eine gefaltete Zeitung',
   f'<rect x="12" y="16" width="72" height="66" rx="3" {S}/><rect x="20" y="24" width="56" height="12" fill="var(--acc)"/><rect x="20" y="42" width="24" height="20" {AF}/>'
   f'<path d="M50 44h26M50 52h26M50 60h20M20 70h56" stroke="currentColor" stroke-width="2"/><circle cx="78" cy="20" r="3" fill="{Y}"/>'),
 'mikrofon': ('Ein Mikrofon auf einem Ständer',
   f'<rect x="36" y="10" width="24" height="40" rx="12" {AF}/><path d="M28 36c0 14 8 22 20 22s20-8 20-22M48 58v20M34 86h28" {S}/><path d="M40 22h16M40 30h16" stroke="currentColor" stroke-width="1.8"/><circle cx="70" cy="16" r="3" fill="{Y}"/>'),
 'waage': ('Eine Waage mit zwei Schalen',
   f'<path d="M48 14V80M32 84h32M18 28h60" {S}/><path d="M18 28L8 54M18 28L28 54M78 28L68 54M78 28L88 54" stroke="currentColor" stroke-width="2"/>'
   f'<path d="M6 54h24a12 7 0 0 1-24 0ZM66 54h24a12 7 0 0 1-24 0Z" fill="var(--acc)"/><circle cx="48" cy="14" r="4" fill="{Y}"/>'),
 'mond': ('Eine Mondsichel über Tannen',
   f'<path d="M58 10a26 26 0 1 0 22 40a20 20 0 1 1-22-40Z" {AF}/><path d="M14 86l12-26 12 26ZM34 86l14-32 14 32ZM56 86l12-24 12 24Z" {S}/><circle cx="24" cy="20" r="3" fill="{Y}"/>'),
 'radio': ('Ein Radio mit Antenne',
   f'<rect x="10" y="32" width="76" height="50" rx="8" {S}/><path d="M26 32L62 10" {S}/><circle cx="34" cy="57" r="14" {AF}/><rect x="56" y="44" width="22" height="10" rx="2" {s2}/><path d="M58 66h18M58 72h18" {s2}/><circle cx="62" cy="10" r="3" fill="{Y}"/>'),
 'bleistift': ('Ein Bleistift mit Radiergummi',
   f'<path d="M18 78L66 30L78 42L30 90Z" {AF}/><path d="M18 78L12 92L30 90" {S}/><path d="M66 30l8-8a6 6 0 0 1 8 0l4 4a6 6 0 0 1 0 8l-8 8" fill="#ff6f9f" stroke="#ff6f9f" stroke-width="2"/><path d="M60 36l12 12" {s2}/><circle cx="16" cy="88" r="2.6" fill="{Y}"/>'),
}

def kap(name, bild, stich, href=None, frage='', lp='', folien=0):
    return dict(name=name, bild=bild, stich=stich, href=href, frage=frage, lp=lp, folien=folien)

DATEN = {
 'A1': dict(titel='Ankommen', lead='Die ersten Wörter und Sätze für Schule und Alltag: sich vorstellen, die Schule, die Familie, Essen, der Tag, die Stadt, der Körper.', kap=[
   kap('Hallo! Wer bist du?', 'schild', 'Begrüßen und verabschieden, du und Sie, sich vorstellen, Länder, Alphabet und Laute, Zahlen, Sätze für den Unterricht · ich und du, Ja-Nein-Fragen'),
   kap('Meine Schule', 'rucksack', 'Schulsachen, Räume, Stundenplan, Fächer, Uhrzeit · der, die, das; ein, eine; Plural'),
   kap('Familie und Freunde', 'haus', 'Familie, Alter, Hobbys, Wochentage, Max und Moritz · Verben im Präsens, mein und dein'),
   kap('Essen und Einkaufen', 'brezel', 'Lebensmittel, Mengen, Preise, im Laden, beim Bäcker · möchten, Akkusativ, kein'),
   kap('Mein Tag', 'wecker', 'Tagesablauf, Uhrzeit, Termine · trennbare Verben, das Verb auf Platz 2'),
   kap('In der Stadt', 'wegweiser', 'Wege beschreiben, Bus und Bahn, Geschäfte, Ämter · Präpositionen, Imperativ'),
   kap('Körper und Gesundheit', 'thermometer', 'Körperteile, beim Arzt, krank melden · „Mir tut … weh“, Imperativ mit Sie')]),
 'A2': dict(titel='Sich zurechtfinden', lead='Erzählen, was war, sich verabreden, wohnen, feiern, über das Wetter sprechen, Märchen lesen und Nachrichten schreiben.', kap=[
   kap('Was hast du erlebt?', 'kamera', 'vom Wochenende und von den Ferien erzählen · Perfekt mit haben und sein'),
   kap('Freizeit und Verein', 'ball', 'Sport, Musik, Vereine, sich verabreden · Modalverben, Sätze mit weil'),
   kap('Wohnen und Nachbarn', 'schluessel', 'Zimmer, Möbel, Hausordnung, Nachbarn · Dativ, Wechselpräpositionen'),
   kap('Feste im Jahreskreis', 'kranz', 'Geburtstag, Advent, Nikolaus, Weihnachten, Fasching, Ostern · Datum, Ordnungszahlen, Glückwünsche'),
   kap('Wetter und Jahreszeiten', 'schirm', 'Wetterbericht, Kleidung, Jahreszeiten · Komparativ und Superlativ'),
   kap('Märchen und Sagen', 'krone', 'Märchen der Brüder Grimm, Sagen aus Bayern, griechische Mythen · Präteritum, erzählen'),
   kap('Nachrichten schreiben', 'handy', 'E-Mail, Chat, Einladung, Entschuldigung, Max und Moritz · formell und informell, Satzzeichen')]),
 'B1': dict(titel='Mitlernen im Fachunterricht', lead='Arbeitsaufträge verstehen, die Sprache der Fächer, Meinungen begründen, Texte erschließen und Wörter bauen.', kap=[
   kap('Arbeitsaufträge verstehen', 'klemmbrett', 'nennen, beschreiben, erklären, begründen, vergleichen · Fachsprache der Aufgaben'),
   kap('Sprache in Mathematik und Physik', 'messbecher', 'Zahlen, Formen, Größen, Versuche beschreiben · Passiv, man-Sätze'),
   kap('Meinung sagen', 'blasen', 'diskutieren, zustimmen, widersprechen · weil, obwohl, deshalb, Satzgefüge'),
   kap('Fabeln und Mythen lesen', 'feder', 'Fabeln nach Äsop, König Midas, Max und Moritz · Lesestrategien, W-Fragen, Lehre'),
   kap('Wörter bauen', 'bausteine', 'zusammengesetzte Wörter, Vorsilben, Nachsilben · Wörter aus Griechisch und Latein'),
   kap('Bewerbung und Formulare', 'mappe', 'Praktikum, Formulare, Lebenslauf · formelle Briefe, Sie oder du'),
   kap('Sprachen vergleichen', 'globus', 'verwandte Wörter, falsche Freunde, Satzstellung im Vergleich · Babel')]),
 'B2': dict(titel='Bereit für die Regelklasse', lead='Sachtexte erschließen, ein Referat halten, erörtern, Gedichte verstehen, berichten und sicher schreiben.', kap=[
   kap('Sachtexte erschließen', 'zeitung', 'Nominalstil, Funktionsverbgefüge, Diagramme lesen, zusammenfassen'),
   kap('Ein Referat halten', 'mikrofon', 'gliedern, Folien gestalten, frei sprechen, Fragen beantworten'),
   kap('Erörtern', 'waage', 'These, Argument, Beispiel, Gegenargument · Konnektoren'),
   kap('Gedichte und Balladen', 'mond', 'Goethe: Erlkönig, Wandrers Nachtlied, Busch: Max und Moritz · Reim, Rhythmus, Deutung'),
   kap('Berichten und zitieren', 'radio', 'Bericht, Präteritum, indirekte Rede · Konjunktiv I, Plinius, zitieren'),
   kap('Richtig schreiben', 'bleistift', 'das oder dass, Kommasetzung, Groß und klein · Verlängern und Ableiten')]),
}
STUFEN = list(DATEN)
# Frage je Kapitel (aus dem Lernpfad, vor dem Einbau gegen die Folien geprüft); gebaute Kapitel aus zahlen.json (build.py)
import json
ZAHLEN = json.loads(pathlib.Path('zahlen.json').read_text()) if pathlib.Path('zahlen.json').exists() else {}
FRAGEN = {
 'A1-1': 'Guten Morgen oder Guten Abend: Was sagst du um 19 Uhr?',
 'A1-2': 'Halb neun: Ist das 8:30 Uhr oder 9:30 Uhr?',
 'A1-3': 'Warum heißt der Donnerstag Donnerstag?',
 'A1-4': 'Brezel 1 €, Milch 1,50 €: Wie viel bekommst du von 5 € zurück?',
 'A1-5': 'Viertel vor acht: Wann fährt dein Bus?',
 'A1-6': 'Mit dem Bus oder mit der Bus?',
 'A1-7': 'Wo war der Held Achilles verwundbar?',
 'A2-1': 'Odysseus war zehn Jahre unterwegs: Ist er gereist oder hat er gereist?',
 'A2-2': 'Ich gehe in den Verein, weil …: Wo steht das Verb?',
 'A2-3': 'Liegt die Katze auf dem Sofa oder auf das Sofa?',
 'A2-4': 'Woher hat der Januar seinen Namen?',
 'A2-5': 'Morgens −3 °C, mittags 5 °C: Um wie viel Grad wird es wärmer?',
 'A2-6': 'Warum hat der Watzmann sieben kleine Gipfel?',
 'A2-7': 'Sehr geehrte oder Hallo: Wie schreibst du deiner Lehrerin?',
 'B1-1': 'Beschreibe, begründe, vergleiche: Was genau verlangt die Aufgabe?',
 'B1-2': 'Wie sagt man in Mathe und Physik, was man rechnet und beobachtet?',
 'B1-3': 'Ich finde, dass …: Wie sagst du deine Meinung höflich und klar?',
 'B1-4': 'Warum redet der Fuchs die Trauben schlecht – und was lernte König Midas?',
 'B1-5': 'Haus + Tür + Schlüssel: Warum heißt es der Haustürschlüssel?',
 'B1-6': 'Wie bewirbst du dich um ein Praktikum?',
 'B1-7': 'Mutter, mother, madre, matka: Was haben deine Sprachen gemeinsam?',
 'B2-1': 'Die Verdunstung des Wassers: Wie liest man Sachtexte und Diagramme?',
 'B2-2': 'Was kann man von Demosthenes für ein Referat lernen?',
 'B2-3': 'Soll die Schule erst um 9 Uhr beginnen? These, Argument, Beispiel.',
 'B2-4': 'Über allen Gipfeln ist Ruh: Wie klingen Reim und Rhythmus?',
 'B2-5': 'Die Wolke habe wie eine Pinie ausgesehen: Wie berichtet man genau?',
 'B2-6': 'das oder dass, Rad oder Rat: Welche Probe hilft?',
}
for st, d in DATEN.items():
    for i, k in enumerate(d['kap']):
        z = ZAHLEN.get(f'{st}-{i + 1}')
        if z and f'{st}-{i + 1}' in FRAGEN: k.update(href=z['file'], lp=z['name'], folien=z['folien'], frage=FRAGEN[f'{st}-{i + 1}'])

def karte(i, k):
    alt, pic = BILD[k['bild']]; acc = FARBEN[i % 5]
    pic = f'<span class="pic"><svg viewBox="0 0 96 96" role="img" aria-label="{alt}">{pic}</svg><span class="n">{i + 1}</span></span>'
    if k['href']:
        return (f'<div class="kap" style="--acc:{acc}">\n  <a class="ch" href="{k["href"]}">\n    {pic}\n'
                f'    <span class="tx"><b>{k["name"]}</b><span class="fr">{k["frage"]}</span><small>{k["stich"]} · Lernpfad „{k["lp"]}“ · {k["folien"]}&nbsp;Folien</small></span>\n'
                f'    <span class="go">Kapitel öffnen&nbsp;→</span>\n  </a>\n</div>')
    return (f'<div class="kap off" style="--acc:{acc}">\n  <div class="ch">\n    {pic}\n'
            f'    <span class="tx"><b>{k["name"]}</b><small>{k["stich"]}</small></span>\n'
            f'    <span class="go">in Vorbereitung</span>\n  </div>\n</div>')

def stufenzeile(st):
    a = ' '.join(f'<b style="color:#ffc52e">{x}</b>' if x == st else f'<a href="daz-{x.lower()}.html" style="color:#6ea0ff;text-decoration:none">{x}</a>' for x in STUFEN)
    return f'  <p class="lead" style="margin-top:.35rem;font-size:.95rem">Stufen: {a.replace("> <", "> · <")}</p>\n'

def seite(st, d):
    n = len(d['kap']); fertig = [k for k in d['kap'] if k['href']]
    los = f'<a class="los" href="{fertig[0]["href"]}">Loslegen&nbsp;→</a>\n' if fertig else ''
    zeile = (f'1 Lernpfad fertig, die übrigen in Vorbereitung' if len(fertig) == 1 else f'{len(fertig)} Lernpfade') if fertig else 'in Vorbereitung'
    return ('<!DOCTYPE html>\n<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n'
            f'<title>Deutsch als Zweitsprache {st} · Lernseiten</title>\n<style>{STYLE}</style></head>\n<body><main>\n'
            f'<section class="kopf"><div>\n  <a class="up" href="index.html">← Alle Lernseiten</a>\n  <div class="eye">Gymnasium · Deutsch als Zweitsprache · Stufe {st}: {d["titel"]}</div>\n'
            f'  <h1>Deutsch <span>{st}</span></h1>\n  <p class="lead">{d["lead"]}</p>\n' + stufenzeile(st) + f'</div>\n{los}</section>\n\n'
            f'<div class="h2"><b>Die {n} Kapitel</b><span>Der Stoff des Lehrplans: Hören und Sprechen, Lesen, Schreiben, Sprache untersuchen · {zeile}</span></div>\n'
            '<section class="list" aria-label="Die Kapitel">\n' + '\n'.join(karte(i, k) for i, k in enumerate(d['kap'])) + '\n</section>\n</main></body></html>\n')

for st, d in DATEN.items():
    (OUT / f'daz-{st.lower()}.html').write_text(seite(st, d), encoding='utf8'); print(f'daz-{st.lower()}.html')
