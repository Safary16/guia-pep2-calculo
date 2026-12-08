import asyncio
from playwright.async_api import async_playwright

URL = "https://safary16.github.io/guia-pep2-calculo/"
OUT = "/home/shonores/Proyectos/guia-pep2-calculo/qa"

async def run(p, label, vp):
    b = await p.chromium.launch()
    pg = await b.new_page(viewport=vp, device_scale_factor=2 if label=="mobile" else 1)
    await pg.goto(URL, wait_until="networkidle", timeout=60000)
    await pg.wait_for_timeout(2500)
    h = vp["height"]
    # Mission 1: scroll through the whole section in viewport steps
    el = pg.locator("#mision-1").first
    await el.scroll_into_view_if_needed()
    await pg.wait_for_timeout(500)
    top = await pg.evaluate("document.getElementById('mision-1').getBoundingClientRect().top + window.scrollY")
    height = await pg.evaluate("document.getElementById('mision-1').offsetHeight")
    print(label, "mision1 top", top, "h", height)
    step = int(h*0.85)
    n = 0
    y = top
    end = top + height
    while y < end and n < 6:
        await pg.evaluate(f"window.scrollTo(0,{int(y)})")
        await pg.wait_for_timeout(450)
        n += 1
        await pg.screenshot(path=f"{OUT}/mision1_{label}_s{n}.png")
        y += step
    # Taller: open first details then shot the solution
    t = pg.locator("#slot-taller").first
    await t.scroll_into_view_if_needed()
    await pg.wait_for_timeout(400)
    try:
        await pg.locator("#slot-taller details summary").first.click()
        await pg.wait_for_timeout(700)
    except Exception as e: print("taller click", e)
    top2 = await pg.evaluate("document.getElementById('slot-taller').getBoundingClientRect().top + window.scrollY")
    h2 = await pg.evaluate("document.getElementById('slot-taller').offsetHeight")
    print(label, "taller top", top2, "h", h2)
    n=0; y=top2
    while y < top2 + min(h2, h*2.2) and n < 3:
        await pg.evaluate(f"window.scrollTo(0,{int(y)})")
        await pg.wait_for_timeout(450)
        n+=1
        await pg.screenshot(path=f"{OUT}/taller_{label}_s{n}.png")
        y += step
    # Torre: check for veredicto element; if quiz, answer to reveal
    info = await pg.evaluate("""() => {
      const t=document.getElementById('slot-torre');
      const v=t.querySelector('.veredicto');
      const btns=[...t.querySelectorAll('button')].map(b=>b.textContent.trim().slice(0,30));
      return {hasVeredicto: !!v, vtxt: v? v.textContent.trim().slice(0,80):null, btns: btns.slice(0,10)};
    }""")
    print(label, "torre:", info)
    # Flashcards: click first card to flip if interactive
    await pg.locator("#slot-flashcards").first.scroll_into_view_if_needed()
    await pg.wait_for_timeout(400)
    fc = await pg.evaluate("""() => {
      const f=document.getElementById('slot-flashcards');
      return {html: f.innerHTML.slice(0,600)};
    }""")
    print(label, "flashcards html:", fc["html"][:500])
    await b.close()

async def main():
    async with async_playwright() as p:
        await run(p, "mobile", {"width":390,"height":844})
        await run(p, "desktop", {"width":1440,"height":900})

asyncio.run(main())
