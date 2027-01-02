#!/usr/bin/env python3
"""Baut offline-pakete.json: welche Dateien zu welcher Klasse und welchem Fach gehoeren.
  python3 pakete.py <klon von schule> [dateiliste.json]
Liest die Faecherliste aus index.html, folgt den Verweisen der Klassenseiten und nimmt Groesse und Fassung (Hash)
aus git, ohne die Dateien selbst zu lesen. Museum, Mathe-Stadt, Audio-Guide und Suche-Bilder bleiben draussen (zu gross).
Aufbau: {"d": [[pfad, bytes, hash], ...], "basis": [nr, ...], "k": {"8": [[fachname, kuerzel, farbe, [nr, ...]], ...]}}"""
import json, multiprocessing, os, re, subprocess, sys

DRAUSSEN = {'museum.html', 'museum-eingang.html', 'museumsstadt.html', 'mathe-stadt.html', 'audio-guide-ising.html', 'app.html', 'suche.html'}
BASIS = ['index.html', 'app.html', 'impressum.html', 'datenschutz.html', 'schulaufgabentrainer.html', 'suche.html',
         'suche-orte.json', 'suche-woerter.json', 'lernen-app.webmanifest', 'lernen_app_180.png', 'lernen_app_192.png', 'lernen_app_512.png', 'museum_app2_512.png',
         'gemeinsam/barlow.css', 'gemeinsam/np-logo.svg', 'gemeinsam/museum.webp',   # von allen Seiten benutzt (schlank.py)
         'schatz.html', 'gemeinsam/goldschatz.js', 'gemeinsam/goldmuenze.webp', 'gemeinsam/goldmuenze-klein.webp', 'gemeinsam/lapislazuli.webp',   # Goldschatz
         *('gemeinsam/sammelmuenze-%s.webp' % n for n in ('saturn', 'blatt', 'blitz', 'ammonit', 'helix', 'museum'))]
BASIS_BILDER = re.compile(r'start-bilder/')   # alles, was die Startseite selbst zeigt (3 MB), auch die Raumbilder je Klasse und Fach
ENDUNGEN = tuple('.' + e for e in 'html js mjs css mp3 mp4 webm webp jpg png json bin glb svg pdf'.split())
TON = ('deutsch-ton', 'englisch-ton', 'franzoesisch-ton')

def lesen(pfad):
    s = open(pfad, encoding='utf8', errors='replace').read()
    if '<!--teile-->' in s:   # Programmteile, die schlank.py nach gemeinsam/ ausgelagert hat, gehoeren zum Text der Seite: Tonkennungen und Ordner stehen sonst in verschiedenen Dateien
        for d in re.findall(r'src="(gemeinsam/teil-\w+\.js)"', s):
            s += '\n' + open(os.path.join(os.path.dirname(pfad), d), encoding='utf8', errors='replace').read()
    s = re.sub(r'base64,[A-Za-z0-9+/=]{60,}', 'D', s)   # eingebettete Bilder und Schriften weg
    worte = {w for w in re.findall(r'[A-Za-z0-9_][A-Za-z0-9_./-]*', s) if w.endswith(ENDUNGEN)}
    toene = [t for t in TON if t + '/' in s]
    return worte, set(re.findall(r'(?<![0-9a-f])[0-9a-f]{12}(?![0-9a-f])', s)) if toene else set(), toene

def main(klon, baum=None):
    da = {}
    if baum:   # Dateiliste von GitHub (git/trees?recursive=1). In der Action noetig: dort fehlen die Dateien, und git wuerde fuer jede Groesse einzeln nachladen
        liste = json.load(open(baum, encoding='utf8'))
        if liste['truncated']: sys.exit('Die Dateiliste von GitHub ist abgeschnitten.')
        for z in liste['tree']:
            if z['type'] == 'blob': da[z['path']] = (z['size'], z['sha'][:10])
    else:
        git = subprocess.run(['git', '-C', klon, 'ls-tree', '-r', '-l', '-z', 'HEAD'], capture_output=True, check=True).stdout.decode()
        for z in git.split('\0'):
            if not z: continue
            kopf, pfad = z.split('\t', 1); _, art, sha, gr = kopf.split()
            if art == 'blob': da[pfad] = (int(gr), sha[:10])
    for pfad in ('app.html', 'offline-pakete.json'):   # vor dem ersten Hochladen noch nicht in git
        p = os.path.join(klon, pfad)
        if pfad not in da and pfad == 'app.html' and os.path.isfile(p): da[pfad] = (os.path.getsize(p), 'neu')

    with multiprocessing.Pool() as pool:   # alle Seiten und Skripte einmal lesen, auf allen Kernen
        namen = [f for f in da if f.endswith(('.html', '.js', '.mjs')) and not f.startswith('.')]
        roh = dict(zip(namen, pool.map(lesen, [os.path.join(klon, f) for f in namen], chunksize=8)))
    def verweise(f):
        (worte, kennungen, toene), ort, r = roh[f], os.path.dirname(f), set()
        for x in worte:
            for b in {ort, ''}:
                p = os.path.normpath(os.path.join(b, x))
                if p in da: r.add(p)
        for t in toene: r |= {f'{t}/{i}.mp3' for i in kennungen if f'{t}/{i}.mp3' in da}   # Aufnahmen stehen als blosse Kennung in der Seite
        return r

    s = open(os.path.join(klon, 'index.html'), encoding='utf8').read()
    D = json.loads(re.search(r'<script[^>]*id="daten"[^>]*>(.*?)</script>', s, re.S).group(1))
    klassenseiten = {x[1] for f in D['fa'] for x in f['kl'] if x[1]}
    fachseiten = {f['s'] for f in D['fa'] if f.get('s') in da} - klassenseiten
    zentral = DRAUSSEN | set(BASIS) | klassenseiten | fachseiten

    def paket(seiten):
        dabei = set(seiten)
        for k in seiten: dabei |= {x for x in verweise(k) if x not in zentral}
        for h in [x for x in dabei if x.endswith('.html')]:   # Unterseiten: ihre Teile, und Seiten mit gleichem Namensanfang
            stamm = h[:-5]
            for y in verweise(h):
                if not y.endswith('.html'): dabei.add(y)
                elif y not in zentral and y.startswith(stamm): dabei.add(y)
        for j in [x for x in dabei if x.endswith(('.js', '.mjs'))]: dabei |= {x for x in verweise(j) if not x.endswith('.html')}
        return {x for x in dabei if not x.startswith(('museum-', 'suche-', 'mathe-stadt-'))}

    d, nr = [], {}
    def num(f):
        if f not in nr: nr[f] = len(d); d.append([f, *da[f]])
        return nr[f]
    basis = [f for f in BASIS if f in da] + sorted(f for f in da if BASIS_BILDER.match(f))
    aus = {'d': d, 'basis': [num(f) for f in basis], 'k': {}}
    for n in range(5, 14):
        zeilen = []
        for f in D['fa']:
            seiten = [x[1] for x in f['kl'] if x[1] in da and int(re.match(r'\d+', x[0]).group()) == n]
            if not seiten: continue
            for w in D['ws']:
                h = w['h'].replace('{n}', str(n))
                if w['f'] == f['n'] and h in da: seiten.append(h)
            zeilen.append([f['n'], f['k'], f['acc'], sorted(num(x) for x in sorted(paket(seiten) | ({f.get('s')} & fachseiten)))])
        aus['k'][str(n)] = zeilen
    if any(len(z) < 5 for z in aus['k'].values()): sys.exit('Die Faecherliste aus index.html ist unvollstaendig, nichts geschrieben.')
    ziel = os.path.join(klon, 'offline-pakete.json')
    json.dump(aus, open(ziel, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    mb = lambda ns: sum(d[i][1] for i in ns) / 1e6
    print('Basis %.1f MB, Verzeichnis %.0f kB' % (mb(aus['basis']), os.path.getsize(ziel) / 1e3))
    for n, z in aus['k'].items():
        alle = set().union(*[set(x[3]) for x in z])
        print(f'Klasse {n}: {len(alle)} Dateien, {mb(alle):.0f} MB:', ', '.join(f'{x[1]} {mb(x[3]):.0f}' for x in z))

if __name__ == '__main__': main(*sys.argv[1:3])
