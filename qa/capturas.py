import asyncio, os
from playwright.async_api import async_playwright

URL = "https://safary16.github.io/guia-pep2-calculo/"
OUT = "/home/shonores/Proyectos/guia-pep2-calculo/qa"

MOBILE = {"width":390,"height":844}
DESKTOP = {"width":1440,"height":900}

TAP_CHECK = """() => {
  const bad=[];
  document.querySelectorAll('a,button,summary,input[type=range],audio').forEach(el=>{
    const r=el.getBoundingClientRect();
    if(r.width===0&&r.height===0) return;
    const st=getComputedStyle(el);
    if(st.display==='none'||st.visibility==='hidden') return;
    if(r.height<44 || r.width<44) bad.push({tag:el.tagName, cls:(el.className||'').toString().slice(0,40),
      w:Math.round(r.width), h:Math.round(r.height), txt:(el.textContent||'').trim().slice(0,30)});
  });
  return bad.slice(0,15);
}"""

async def shot_view(pg, name, selector, clicks=None, max_shots=3):
    """Scroll selector into view; take up to max_shots viewport shots."""
    el = pg.locator(selector).first
    try:
        await el.scroll_into_view_if_needed(timeout=15000)
    except Exception as e:
        print(f"WARN scroll {selector}: {e}")
    if clicks:
        for c in clicks:
            try:
                await pg.locator(c).first.click(timeout=8000)
                await pg.wait_for_timeout(600)
            except Exception as e:
                print(f"WARN click {c}: {e}")
    await pg.wait_for_timeout(900)
    shots=[]
    box = await el.bounding_box()
    for i in range(max_shots):
        path = f"{OUT}/{name}_{i+1}.png"
        await pg.screenshot(path=path)
        shots.append(path)
        if box and box["y"]+box["height"] < 844+await pg.evaluate("window.scrollY"):
            pass
        # advance: scroll one viewport down
        cur = await pg.evaluate("window.scrollY")
        if box is None or cur + 700 > box["y"] + box["height"] - 844:
            break
        await pg.evaluate("window.scrollBy(0, 700)")
        await pg.wait_for_timeout(500)
    taps = await pg.evaluate(TAP_CHECK)
    return shots, taps

async def run(p, label, vp):
    b = await p.chromium.launch()
    pg = await b.new_page(viewport=vp, device_scale_factor=2 if label=="mobile" else 1)
    errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.goto(URL, wait_until="networkidle", timeout=60000)
    await pg.wait_for_timeout(2500)
    all_taps={}
    plan = [
        ("portada_prologo", None, None, 2),
        ("campana", "#slot-protocolo", None, 2),
        ("mision1", "#mision-1", None, 4),
        ("taller", "#slot-taller", ["#slot-taller details summary"], 3),
        ("aduanero", "#slot-aduanero", None, 2),
        ("lab", "#slot-lab", None, 2),
        ("jefe", "#slot-jefe", None, 2),
        ("torre", "#slot-torre", None, 2),
        ("flashcards", "#slot-flashcards", None, 1),
        ("audios", "#slot-audios", None, 1),
    ]
    for name, sel, clicks, mx in plan:
        if sel is None:
            await pg.evaluate("window.scrollTo(0,0)")
            await pg.wait_for_timeout(800)
            await pg.screenshot(path=f"{OUT}/{name}_{label}_1.png")
            shots=[f"{OUT}/{name}_{label}_1.png"]
            # second shot: prologo
            try:
                await pg.locator("#slot-prologo").scroll_into_view_if_needed()
                await pg.wait_for_timeout(600)
                await pg.screenshot(path=f"{OUT}/{name}_{label}_2.png")
                shots.append(f"{OUT}/{name}_{label}_2.png")
            except Exception as e:
                print(f"WARN prologo: {e}")
            taps=[]
        else:
            shots, taps = await shot_view(pg, f"{name}_{label}", sel, clicks, mx)
        all_taps[name]=taps
        print(f"OK {name}: {len(shots)} shots, {len(taps)} small tap targets")
    print(f"== {label} JS_ERRORS:", errs[:10])
    import json
    with open(f"{OUT}/taps_{label}.json","w") as f:
        json.dump(all_taps, f, ensure_ascii=False, indent=1)
    await b.close()

async def main():
    async with async_playwright() as p:
        await run(p, "mobile", MOBILE)
        await run(p, "desktop", DESKTOP)

asyncio.run(main())
