import re,json,sys
SCH='/home/claude/schule/'; A='/home/claude/spiel/auf/'; H='/home/claude/spiel/abschluss/'
v=open(SCH+'vertiefung-mathe-11.html').read()
t=open(SCH+'schulaufgabentrainer.html').read()
D=json.loads(re.search(r'const SAT_D = (\{.*?\});\n',t).group(1))
SD={k:D[k] for k in ['m11','m12','m13']}
KAP={int(k[1:]):[{'t':c['t'],'seite':c['seite'],'st':c['st']} for c in SD[k]['kap']] for k in SD}
stil=v[v.find('<style>'):v.find('</style>')+8]
npm=re.search(r'<style id="npm-stil">[\s\S]*?</style>',v).group(0)
satst=re.search(r'<style id="sat-rest">[\s\S]*?</style><style id="sat-stil">[\s\S]*?</style>',v).group(0)
leiste=re.search(r'<script id="sat-leiste">([\s\S]*?)</script>',v).group(1)
leiste=re.sub(r'const SAT_D = .*?;\n', lambda _: 'const SAT_D = '+json.dumps(SD,ensure_ascii=False,separators=(',',':'))+';\n', leiste, count=1)
kopfz=v[v.find('<body>')+6:v.find('<main id="app">')]
fuss=re.search(r'<div class="npm-fuss">[\s\S]*?<!--/npm-fuss-->',v)
fuss=fuss.group(0) if fuss else ''
css=open(H+'app.css').read()
js=open(A+'aufg_lib.js').read()+'\n'+open(A+'aufg11.js').read()+'\n'+open(A+'aufg12.js').read()+'\n'+open(A+'aufg13.js').read()+'\n'+open(H+'app.js').read().replace('__KAP__',json.dumps(KAP,ensure_ascii=False,separators=(',',':')))
html=f'''<!DOCTYPE html>
<html lang="de" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Schulaufgabe vorbereiten · Mathematik 11 bis 13</title>
{stil}
{npm}<style id="abschluss-stil">{css}</style>
</head>
<body>{kopfz}<main id="app"></main>
<script>
{js}
</script>
{fuss}{satst}<script id="sat-leiste">{leiste}</script>
</body>
</html>
'''
open(SCH+'abschluss-mathe.html','w').write(html); print(len(html), 'fuss' if fuss else 'ohne fuss')
