import asyncio, json
from playwright.async_api import async_playwright

URL = "https://safary16.github.io/guia-pep2-calculo/"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width":390,"height":844}, device_scale_factor=2)
        errs=[]
        pg.on("console", lambda m: errs.append(m.text) if m.type=="error" else None)
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL, wait_until="networkidle", timeout=60000)
        await pg.wait_for_timeout(2500)
        info = await pg.evaluate("""() => {
            const secs = [...document.querySelectorAll('main > *')].map(el => ({
                tag: el.tagName, id: el.id || null, cls: el.className && el.className.toString().slice(0,60),
                h: (el.querySelector('h1,h2,h3')||{}).textContent || null
            }));
            const nav = [...document.querySelectorAll('.nav-anclas a')].map(a=>a.getAttribute('href'));
            const imgs = [...document.querySelectorAll('img')].map(i=>({src:i.src.slice(0,120), ok:i.complete&&i.naturalWidth>0, w:i.naturalWidth}));
            const vids = [...document.querySelectorAll('video')].map(v=>({src:v.currentSrc||v.src, rs:v.readyState}));
            const audios = [...document.querySelectorAll('audio')].length;
            const sliders = [...document.querySelectorAll('input[type=range]')].length;
            const details = document.querySelectorAll('details').length;
            const canvases = document.querySelectorAll('canvas').length;
            const overflowX = document.documentElement.scrollWidth > window.innerWidth + 2;
            const scrollW = document.documentElement.scrollWidth, innerW = window.innerWidth;
            const docH = document.documentElement.scrollHeight;
            return {secs, nav, imgs, vids, audios, sliders, details, canvases, overflowX, scrollW, innerW, docH};
        }""")
        print(json.dumps(info, ensure_ascii=False, indent=1))
        print("JS_ERRORS:", json.dumps(errs[:20], ensure_ascii=False))
        await b.close()

asyncio.run(main())
