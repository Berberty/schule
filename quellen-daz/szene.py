# Nahaufnahme einzelner Szenen: python3 szene.py datei.html "Textteil der Bildbeschreibung" out.png [klick]
import sys, asyncio
from playwright.async_api import async_playwright
async def main(f, key, out, klick):
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1280, 'height': 800}, device_scale_factor=2); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file://' + f); await pg.wait_for_timeout(600)
        idx = await pg.evaluate("COURSE.flatMap((c, i) => c.steps.map((s, j) => [i, j]))")
        for i, j in idx:
            await pg.evaluate(f"showStep({i}, {j})"); await pg.wait_for_timeout(200)
            lab = await pg.evaluate("[...document.querySelectorAll('.scene svg.board')].map(s => s.getAttribute('aria-label')).join(' | ')")
            if key in lab:
                if klick == 'btn': await pg.evaluate("() => { const b = document.querySelector('.scene .sc-btn'); if (b) b.click(); }")
                elif klick: await pg.evaluate(f"() => {{ const e = [...document.querySelectorAll('.scene [role=button]')].find(x => (x.getAttribute('aria-label') || '').includes({klick!r})); if (e) e.dispatchEvent(new MouseEvent('click', {{bubbles: true}})); }}")
                await pg.wait_for_timeout(int(__import__("os").environ.get("WARTE", "3200")))
                await (await pg.query_selector('.scene svg.board')).screenshot(path=out); print(out, errs); break
        await b.close()
asyncio.run(main(sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4] if len(sys.argv) > 4 else ''))
