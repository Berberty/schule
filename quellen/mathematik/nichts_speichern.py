import re,glob
NEU='Gespeichert wird nichts: Der Stand gilt, solange diese Seite offen ist.'
D='Dauerhaft gespeichert wird nichts; der Stand gilt, solange die Seite offen ist.'
T=[('Der Fortschritt bleibt auf diesem Gerät gespeichert, du kannst jederzeit unterbrechen.',NEU),
   ('Der Fortschritt bleibt auf diesem Gerät gespeichert.',NEU),
   ('Der Fortschritt bleibt in diesem Browser gespeichert.',NEU),
   ('Alles wird auf diesem Gerät gespeichert. Du kannst jederzeit unterbrechen und später weitermachen.',NEU),
   ('Der Fortschritt liegt nur im Browser des jeweiligen Geräts.',D),('Der Stand liegt nur im Browser des Geräts.',D),
   ('Der Bearbeitungsstand wird nur in diesem Browser gespeichert.','Der Bearbeitungsstand gilt, solange diese Seite offen ist; gespeichert wird nichts.'),
   ('Der Lernstand bleibt auf diesem Gerät. Niemand sonst sieht ihn.','Gespeichert wird nichts: Dein Stand gilt, solange diese Seite offen ist, und niemand sonst sieht ihn. Ein Foto der Übersicht hält ihn fest.'),
   ("'Dein Ergebnis ist gespeichert.'","'Dein Ergebnis steht bereit, solange diese Seite offen ist.'"),
   ('Du kannst jederzeit aufhören und später weitermachen.','Du kannst jederzeit eine Pause machen, solange die Seite offen bleibt.'),
   ('Du kannst gleich weitermachen oder später. Dein Stand ist gespeichert.','Du kannst gleich weitermachen oder dir erst die Übersicht ansehen.'),
   ('>Später weiter</button>','>Zur Übersicht</button>'),
   (' In ${STEPS[0]} Tagen kommt eine kurze Auffrischung.','')]
skip={'audio-guide-ising.html','grundwissen-mathe.html'}; n=0
for f in sorted(glob.glob('*.html')):
    if f in skip: continue
    s=open(f,encoding='utf-8').read()
    if 'localStorage' not in s: continue
    s=s.replace('localStorage.','sessionStorage.')
    for key in re.findall(r'sessionStorage\.getItem\(([A-Za-z_]+)\)',s)[:1]:
        a=f'sessionStorage.getItem({key})'
        s=s.replace(a,'(function(){try{localStorage.removeItem(%s)}catch(e){}return sessionStorage.getItem(%s)})()'%(key,key),1)
    for x,y in T: s=s.replace(x,y)
    open(f,'w',encoding='utf-8').write(s); n+=1
print('geändert:',n)
