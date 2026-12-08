import asyncio
from playwright.async_api import async_playwright

URL = "https://safary16.github.io/guia-pep2-calculo/"
OUT = "/home/shonores/Proyectos/guia-pep2-calculo/qa"

async def run(p, label, vp):
    b = await p.chromium.launch()
    pg = await b.new_page(viewport=vp, device_scale_factor=2 if label=="mobile" else 1)
    await pg.goto(URL, wait_until="networkidle", timeout=60000)
    await pg.wait_for_timeout(2000)
    await pg.locator("#slot-flashcards").first.scroll_into_view_if_needed()
    await pg.wait_for_timeout(400)
    await pg.locator("#slot-flashcards button").first.click()
    await pg.wait_for_timeout(700)
    await pg.locator("#slot-flashcards").first.scroll_into_view_if_needed()
    await pg.wait_for_timeout(400)
    await pg.screenshot(path=f"{OUT}/flashcards_{label}_volteada.png")
    print("OK flashcards volteeada", label)
    await b.close()

async def main():
    async with async_playwright() as p:
        await run(p, "mobile", {"width":390,"height":844})
        await run(p, "desktop", {"width":1440,"height":900})

asyncio.run(main())
