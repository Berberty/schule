"""Mathe 7: zusätzliche Hinweise zu typischen Prozentfehlern (Grundwert/Prozentwert) und Division als Bruch. Wiederholbar."""
import sys
p = sys.argv[1] + '/mathe-7.html'; s = open(p, encoding='utf-8').read()
R = [
 ("diag: v => v === 19 ? 'Das ist die Steuer. Sie kommt zum Preis dazu.' : null,",
  "diag: v => v === 19 ? 'Das ist die Steuer. Sie kommt zum Preis dazu.' : v === 81 ? 'Die Steuer kommt zum Preis dazu, sie wird nicht abgezogen.' : null,"),
 ("diag: v => Math.abs(v - 192.78) < 0.01 ? 'Hier wurden 19 % von 238 € abgezogen. Die 19 % beziehen sich aber auf den Preis ohne Steuer.' : null,",
  "diag: v => Math.abs(v - 192.78) < 0.01 ? 'Hier wurden 19 % von 238 € abgezogen. Die 19 % beziehen sich aber auf den Preis ohne Steuer.' : Math.abs(v - 283.22) < 0.01 ? 'Grundwert und Prozentwert verwechselt: Die 238 € sind schon der Preis mit Steuer, also 119 % des Grundwerts. Hier wurden noch einmal 19 % aufgeschlagen.' : v === 219 ? '19 % sind nicht 19 €. Die 238 € sind 119 % des gesuchten Preises.' : null,"),
 ("diag: v => v === 20 ? 'Das ist die Erhöhung. Sie kommt zum alten Preis dazu.' : null,",
  "diag: v => v === 20 ? 'Das ist die Erhöhung. Sie kommt zum alten Preis dazu.' : v === 80 ? 'Der Preis steigt. Die 20 % kommen dazu, sie werden nicht abgezogen.' : null,"),
 ("diag: v => Math.abs(v - 78.2) < 0.01 ? 'Hier wurden 15 % auf 68 € aufgeschlagen. Der Rabatt bezog sich aber auf den alten Preis.' : null,",
  "diag: v => Math.abs(v - 78.2) < 0.01 ? 'Hier wurden 15 % auf 68 € aufgeschlagen. Der Rabatt bezog sich aber auf den alten Preis.' : Math.abs(v - 57.8) < 0.01 ? 'Grundwert und Prozentwert verwechselt: Die 68 € sind schon der Preis nach dem Rabatt, also 85 % des alten Preises. Hier wurden noch einmal 15 % abgezogen.' : v === 83 ? '15 % sind nicht 15 €. Die 68 € sind 85 % des alten Preises.' : null,"),
 ("${Z('<i>x</i> = 238 : 1,19 = 200')}", "${Z('<i>x</i> = ' + F('238', '1,19') + ' = 200')}"),
 ("${Z('<i>x</i> = 68 : 0,85 = 80')}", "${Z('<i>x</i> = ' + F('68', '0,85') + ' = 80')}"),
 ("'Das ist das arithmetische Mittel (28 : 7). Gesucht ist der Wert in der Mitte der Reihe.'",
  "`Das ist das arithmetische Mittel: ${Z(F(28, 7) + ' = 4')}. Gesucht ist der Wert in der Mitte der Reihe.`"),
 ("kostet ohne Steuer 100 €. Dazu kommen 19 % Mehrwertsteuer. Wie viel kostet sie mit Steuer?'", "kostet ohne Steuer 100 €. Dazu kommen 19&nbsp;% Mehrwertsteuer. Wie viel kostet sie mit Steuer?'"),
]
for a, b in R:
    if b in s: continue
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
open(p, 'w', encoding='utf-8').write(s); print('ok')
