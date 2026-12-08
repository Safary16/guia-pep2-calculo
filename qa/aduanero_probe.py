import asyncio, json
from playwright.async_api import async_playwright

URL = "https://safary16.github.io/guia-pep2-calculo/"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width":390,"height":844}, device_scale_factor=2)
        errs=[]
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL, wait_until="networkidle", timeout=60000)
        await pg.wait_for_timeout(2500)
        info = await pg.evaluate("""() => {
          const a = document.getElementById('slot-aduanero');
          return {html: a.innerHTML.slice(0,1500), btns: [...a.querySelectorAll('button')].map(x=>x.textContent.trim())};
        }""")
        print(json.dumps(info, ensure_ascii=False, indent=1))
        # scroll to aduanero, click SUSTITUCION to see verdict behavior, then screenshot game area
        await pg.locator("#slot-aduanero").scroll_into_view_if_needed()
        await pg.wait_for_timeout(600)
        await pg.screenshot(path="/home/shonores/Proyectos/guia-pep2-calculo/qa/aduanero_mobile_top.png")
        # click a classification button
        try:
            await pg.locator("#slot-aduanero button", has_text="SUSTITUCIÓN").first.click(timeout=5000)
            await pg.wait_for_timeout(900)
        except Exception as e:
            print("click:", e)
        await pg.locator("#slot-aduanero").scroll_into_view_if_needed()
        await pg.wait_for_timeout(400)
        await pg.screenshot(path="/home/shonores/Proyectos/guia-pep2-calculo/qa/aduanero_mobile_clasificado.png")
        st = await pg.evaluate("""() => document.getElementById('slot-aduanero').innerText.slice(0,400)""")
        print("AFTER CLICK TEXT:", st)
        print("ERRS:", errs[:5])
        await b.close()

asyncio.run(main())
