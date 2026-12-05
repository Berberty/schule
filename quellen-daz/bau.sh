#!/bin/bash
# bau.sh B1-1 → bauen, nachbau.py (Streifen und Marke), prüfen, Kontaktbogen
set -e
K=$1; python3 build.py ../schule out $K | tail -1
F=$(python3 -c "import json;print(json.load(open('zahlen.json'))['$K']['file'])")
python3 nachbau.py out/$F out/${F%.html}-pruefansicht.html
python3 ruhig.py out/$F out/${F%.html}-pruefansicht.html
for v in "360 640" "390 844" "1280 800"; do python3 walk.py $PWD/out/$F $v 2>/dev/null | head -1; done
python3 sheet.py $PWD/out/${F%.html}-pruefansicht.html shots/$K.png
