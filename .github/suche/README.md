# Suchverzeichnis der Lernplattform

`suchindex.py` liest die fertigen Lernseiten im Wurzelordner und die Räume aus `museum.html` und schreibt daraus das Verzeichnis, in dem die Suche nachschlägt:

- `suche-orte.json` – alle Seiten, Stationen, Experimente, Rundgang- und Museumsräume mit Titel und Sprungadresse
- `suche-woerter.json` – welches Wort an welchen dieser Orte steht
- `suche-bilder/*.webp` – ein kleines Vorschaubild je Museumsraum

Neue Seiten, neue Stationen und neue Museumsräume kommen von selbst hinein. Niemand muss sie irgendwo eintragen. Bedingung: Mindestens eine andere Seite verlinkt auf sie. Entwürfe ohne Link bleiben draußen, der Lauf nennt sie im Protokoll. Soll eine fertige Seite schon ohne Link gefunden werden, ihren Namen in `taxonomie.py` unter `OHNE_LINK` eintragen.

## Wer es aufruft

Der Ablauf `.github/workflows/suchindex.yml` baut das Verzeichnis tagsüber alle zwei Stunden auf `main` neu und schreibt es nur dann zurück, wenn sich etwas geändert hat. Sofort geht es über Actions → Suchverzeichnis → Run workflow.

Nach 60 Tagen ohne Änderung im Repo schaltet GitHub den Zeitplan ab. Wieder einschalten: Actions → Suchverzeichnis → Enable workflow, danach einmal Run workflow.

**`suche-orte.json`, `suche-woerter.json` und `suche-bilder/` gehören nie von Hand in einen Pull Request.** Zwei Zweige, die beide ein neues Verzeichnis mitbringen, stehen sich sonst immer im Weg.

Zum Ausprobieren in einen anderen Ordner schreiben (dauert knapp eine Minute):

    python3 .github/suche/suchindex.py --ausgabe /tmp/suche

Weitere Optionen: `--wurzel` (Ordner mit den Seiten), `--stichworte` (andere Stichwortdatei), `--kerne` (Zahl der Prozesse). Es braucht Python ab 3.12 und sonst nichts; nur für neue Vorschaubilder zusätzlich Pillow.

## Stichwörter ergänzen

Findet eine Suche etwas nicht, weil das Wort dort nirgends steht (im Museumsraum „In der Blutbahn“ fällt das Wort „Blutkreislauf“ nicht), trägt man es in `stichworte.json` ein. Diese Datei darf und soll in Pull Requests geändert werden:

    {
      "museum":      { "blutbahn": ["Blutkreislauf", "Blutzirkulation"] },
      "experimente": { "museum-mitmachen-herz.html#kreislauf": ["Körperkreislauf"] },
      "seiten":      { "bio5-mensch.html#Atmung und Blutkreislauf": ["Blutgefäß"], "latein7-caesar.html": ["Rubikon"] },
      "gleich":      [ ["Leukozyt", "weißes Blutkörperchen"] ]
    }

- `museum`: Kennung des Raums (der Teil hinter `museum.html#`)
- `experimente`: Seite mit `#` und Kennung des Experiments
- `seiten`: eine ganze Seite, oder mit `#` und dem Titel eine ihrer Stationen. Der Titel hält, auch wenn vorne eine Station dazukommt; `#st=N` (die N-te Station) geht ebenfalls, verrutscht dann aber
- `gleich`: Wörter, die dasselbe meinen; wer eines sucht, findet auch die anderen

Gibt es einen Schlüssel nicht (mehr), etwa weil eine Station umbenannt wurde, meldet der Lauf eine Warnung und macht weiter.

## Wenn etwas nicht stimmt

Der Lauf bricht mit einer Meldung ab und lässt die bisherigen Dateien stehen, wenn das Ergebnis nicht stimmen kann: weniger als 85 % der bisherigen Orte, keine Museumsräume gefunden, mehr als 5 % der Kursseiten ohne Station, Startseite nicht auswertbar, Verzeichnis nicht zurücklesbar. Eine einzelne kaputte Seite stoppt nichts, sie steht dann nur mit ihrem Titel darin.

Seiten behalten ihren Platz aus der bisherigen `suche-orte.json`, neue kommen hinten dran. So ändert sich je Lauf nur wenig, und das Repo wächst langsam. Sollen wirklich viele Seiten auf einmal verschwinden, `suche-orte.json` löschen und neu bauen.

| Datei | Aufgabe |
| --- | --- |
| `suchindex.py` | Ablauf, Schwellen, Selbstschutz |
| `extrakt.py` | Texte, Stationen und Sprungadressen einer Seite |
| `museum.py` | Räume, Tafeln und Vorschaubilder; Tabelle `AUSSCHNITT` für Räume, deren üblicher Bildausschnitt nichts zeigt |
| `taxonomie.py` | Fach, Klasse und Art jeder Seite; Tabelle `NEIN` mit den Seiten, die nicht in die Suche sollen, und `NUR_TITEL` mit denen, die nur über Titel und Beschreibung gefunden werden, jeweils mit Grund |
| `zerleger.py`, `jswert.py` | lesen die Daten aus dem JavaScript der Seiten, ohne es auszuführen |
| `kodierung.py` | Dateiformat |
| `test_suchindex.py` | Prüfungen: `python3 .github/suche/test_suchindex.py` |

Liest eine Seite ihre Texte aus einer eigenen Skriptdatei (`latein-rom/orte.js`), muss der Ablauf diese Datei mit auschecken. Fehlt sie, steht das als Warnung im Protokoll.
