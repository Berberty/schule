import sys, asyncio
from playwright.async_api import async_playwright
from PIL import Image
async def main(f, out):
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 390, 'height': 844}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file://' + f); await pg.wait_for_timeout(700)
        ims = [await pg.screenshot()]
        idx = await pg.evaluate("COURSE.flatMap((c, i) => c.steps.map((s, j) => [i, j]))")
        for i, j in idx:
            await pg.evaluate(f"showStep({i}, {j})"); await pg.wait_for_timeout(250)
            await pg.evaluate("() => { const b = document.querySelector('.scene .sc-btn'); if (b && !b.disabled) b.click(); }")
            await pg.wait_for_timeout(1400); ims.append(await pg.screenshot())
        await b.close()
    import io
    I = [Image.open(io.BytesIO(x)) for x in ims]; s = 0.5; w, h = int(390 * s), int(844 * s); cols = 8; rows = (len(I) + cols - 1) // cols
    sh = Image.new('RGB', (w * cols, h * rows)); [sh.paste(im.resize((w, h)), ((k % cols) * w, (k // cols) * h)) for k, im in enumerate(I)]; sh.save(out)
    print(out, len(I) - 1, 'Folien', errs)
asyncio.run(main(sys.argv[1], sys.argv[2]))
