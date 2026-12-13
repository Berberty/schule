"""Mathe 6: zusätzliche Hinweise zu typischen Prozentfehlern (Grundwert/Prozentwert) und Division als Bruch. Wiederholbar."""
import sys
p = sys.argv[1] + '/mathe-6.html'; s = open(p, encoding='utf-8').read()
R = [
 ("diag: v => Math.abs(v - 0.7) < 1e-9 ? 'Der ganze Betrag ist größer als sein zehnter Teil: mal 10.' : null,",
  "diag: v => Math.abs(v - 0.7) < 1e-9 ? 'Der ganze Betrag ist größer als sein zehnter Teil: mal 10.' : Math.abs(v - 7.7) < 1e-9 ? 'Grundwert und Prozentwert verwechselt: Die 7 € sind schon 10 % des gesuchten Betrags. Hier wurden noch einmal 10 % aufgeschlagen.' : v === 17 ? '10 % sind nicht 10 €. Die 7 € sind schon die 10 %.' : null,"),
 ("diag: v => Math.abs(v - 13.5) < 0.01 ? 'Hier wurden 30 % von 45 berechnet. Die 45 Kinder sind aber schon die 30 %.' : v === 15 ? 'Das sind 10 %. Die ganze Schule sind 100 %.' : null,",
  "diag: v => Math.abs(v - 13.5) < 0.01 ? 'Hier wurden 30 % von 45 berechnet. Die 45 Kinder sind aber schon die 30 %.' : v === 15 ? 'Das sind 10 %. Die ganze Schule sind 100 %.' : Math.abs(v - 58.5) < 0.01 ? 'Grundwert und Prozentwert verwechselt: Die 45 Kinder sind schon 30 % der Schule. Hier wurden noch einmal 30 % aufgeschlagen.' : v === 75 ? '30 % sind nicht 30 Kinder. Die 45 Kinder sind die 30 %.' : null,"),
 ("v === 4 ? '20 : 5 = 4, also ein Viertel. In Prozent sind das 25 %.' : null,",
  "v === 4 ? `${Z(F(20, 5) + ' = 4')}, also ist 5 ein Viertel von 20. In Prozent sind das 25 %.` : v === 400 ? `Hier wurde das Ganze durch den Teil geteilt. Der Anteil ist Teil durch Ganzes: ${ZF([5, 20], ' = 0,25')}.` : null,"),
 ("${Z('20 € : 4 = 5 €')}. Jedes Kind", "${ZF(['20 €', 4], ' = 5 €')}. Jedes Kind"),
 ("Erst durch den Nenner teilen: ${Z('20 € : 4 = 5 €')}.", "Erst durch den Nenner teilen: ${ZF(['20 €', 4], ' = 5 €')}."),
 ("10 % sind ein Zehntel: ${Z('60 € : 10 = 6 €')}.", "10 % sind ein Zehntel: ${ZF(['60 €', 10], ' = 6 €')}."),
 ("20 % sind ein Fünftel: ${Z('60 € : 5 = 12 €')}.", "20 % sind ein Fünftel: ${ZF(['60 €', 5], ' = 12 €')}."),
 ("ok: `30 : 5 = 6, und 6 · 2 = 12.`", "ok: `${ZF([30, 5], ' = 6')}, und ${Z('6 · 2 = 12')}.`"),
 ("ok: `Die Hälfte: 20 : 2 = 10.", "ok: `Die Hälfte: ${ZF([20, 2], ' = 10')}."),
 ("ok: `6 · 3 : 2 = 9 m².", "ok: `${ZF(['6 · 3', 2], ' = 9')} m²."),
 ("25 % ist ein Viertel: ${Z('80 € : 4 = 20 €')}.", "25 % ist ein Viertel: ${ZF(['80 €', 4], ' = 20 €')}."),
 ("${Z('(3 + 7 + 5 + 9 + 6) : 5 = 30 : 5 = 6')}", "${ZF(['3 + 7 + 5 + 9 + 6', 5], ' = ', [30, 5], ' = 6')}"),
 ("2 + 4 + 9 = 15, und 15 : 3 = 5: Summe geteilt durch Anzahl.", "${Z('2 + 4 + 9 = 15')}, und ${ZF([15, 3], ' = 5')}: Summe geteilt durch Anzahl."),
 ("${Z('50 € : 5 = 10 €')}. Vier der fünf", "${ZF(['50 €', 5], ' = 10 €')}. Vier der fünf"),
]
for a, b in R:
    if b in s: continue
    assert s.count(a) == 1, a[:70]
    s = s.replace(a, b)
open(p, 'w', encoding='utf-8').write(s); print('ok')
