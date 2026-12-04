import sys, asyncio, json
from playwright.async_api import async_playwright
SOLVE = r"""
() => {
  const st = COURSE[S.st].steps[S.sp], f = st.ui, o = f.o, k = f.kind;
  const norm = h => { const d = document.createElement('div'); d.innerHTML = String(h); return d.textContent.trim(); };
  const card = document.querySelector('.task');
  if (k === 'mc') { const ok = o.opts.find(x => x.ok); const b = [...card.querySelectorAll('.opt')].find(b => b.querySelector('.opt-t').textContent.trim() === norm(ok.t)); b.click(); }
  else if (k === 'classify') { card.querySelectorAll('.row').forEach(r => { const t = r.querySelector('.row-t').textContent.trim(); const it = o.items.find(i => norm(i.t) === t); r.querySelectorAll('.chips button')[it.a].click(); }); }
  else if (k === 'match') { o.pairs.forEach(([l, r]) => { const lb = [...card.querySelectorAll('.match .chip')].filter(b => !b.disabled && b.textContent.trim() === norm(l)); const rb = [...card.querySelectorAll('.match .chip')].filter(b => !b.disabled && b.textContent.trim() === norm(r)); lb[0].click(); rb[rb.length > 1 ? 1 : 0].click(); }); }
  else if (k === 'num') { const i = card.querySelector('.numrow input'); i.value = String(o.v).replace('.', ','); [...card.querySelectorAll('button')].find(b => b.textContent === 'Prüfen').click(); }
  else if (k === 'slots') { const slots = card.querySelectorAll('.cloze .slot'); o.want.forEach((w, i) => { const c = o.chips.find(c => c.v === [].concat(w)[0]); const b = [...card.querySelectorAll('.chips .chip')].find(b => b.innerHTML === c.h && !b.disabled); b.click(); slots[i].click(); }); [...card.querySelectorAll('button')].find(b => b.textContent === 'Prüfen').click(); }
  else return 'unbekannt ' + k;
  return st.id + ' ' + k;
}
"""
async def main(f, w, h, shots):
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': w, 'height': h})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        await pg.goto('file://' + f); await pg.wait_for_timeout(900)
        if shots: await pg.screenshot(path=f"{shots}/start.png")
        await pg.click('text=Loslegen')
        n = 0; issues = []
        while True:
            await pg.wait_for_timeout(500)
            info = await pg.evaluate("() => ({ok: !!document.querySelector('.task'), id: document.querySelector('.task') ? COURSE[S.st].steps[S.sp].id : null})")
            if not info['ok']: break
            sid = info['id']
            # Knöpfe der Szene bedienen (Bewegung sichtbar machen)
            await pg.evaluate("() => { document.querySelectorAll('.scene .sc-btn').forEach((b, i) => { if (i === 0 && !b.disabled) b.click(); }); }")
            await pg.wait_for_timeout(1600 if shots else 300)
            m = await pg.evaluate("() => { const n = document.querySelector('#next'); const r = n ? n.getBoundingClientRect() : null; return {bot: r ? r.bottom : -1, ih: innerHeight, sw: document.documentElement.scrollWidth, cw: innerWidth}; }")
            if m['bot'] > m['ih'] + 1: issues.append(f"{sid}: Weiter unter Rand ({m['bot']:.0f}>{m['ih']})")
            if m['sw'] > m['cw'] + 1: issues.append(f"{sid}: Querscrollen {m['sw']}")
            if shots: await pg.screenshot(path=f"{shots}/{n:02d}-{sid}.png")
            r = await pg.evaluate(SOLVE)
            await pg.wait_for_timeout(300)
            if shots: await pg.screenshot(path=f"{shots}/{n:02d}-{sid}-ok.png")
            dis = await pg.evaluate("() => document.querySelector('#next').disabled")
            if dis: issues.append(f"{sid}: Weiter gesperrt nach Lösen ({r})"); break
            n += 1
            await pg.click('#next')
        t = await pg.evaluate("() => document.body.innerText.slice(0, 400)")
        print('Folien:', n, '| Fehler:', errs, '| Probleme:', issues)
        print(t.replace('\n', ' | ')[:300])
        await b.close()
asyncio.run(main(sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4] if len(sys.argv) > 4 else None))
