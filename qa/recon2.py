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
        await pg.wait_for_timeout(3000)
        info = await pg.evaluate("""() => {
          const hs = [...document.querySelectorAll('h1,h2,h3')].map(h=>h.textContent.trim().slice(0,70));
          const ranges = [...document.querySelectorAll('input[type=range]')].map(r=>{
            let el=r, path=[];
            while(el && el!==document.body){ if(el.id||el.className) path.unshift((el.id||'')+'|'+(el.className||'').toString().slice(0,40)); el=el.parentElement;}
            const sec = r.closest('section, .bloque, .ficha, .carta');
            return {path: path.join('>'), secH: sec ? (sec.querySelector('h2,h3')||{}).textContent : null};
          });
          const flash = [...document.querySelectorAll('*')].filter(e=>/flash/i.test(e.className||'')).slice(0,5).map(e=>e.className.toString().slice(0,60));
          const audios = document.getElementById('slot-audios');
          return {hs, ranges, flash, audiosHTML: audios? audios.innerHTML.slice(0,400):null,
                  slotIds: [...document.querySelectorAll('[id^=slot]')].map(e=>e.id)};
        }""")
        print(json.dumps(info, ensure_ascii=False, indent=1))
        print("JS_ERRORS:", json.dumps(errs[:30], ensure_ascii=False))
        await b.close()

asyncio.run(main())
