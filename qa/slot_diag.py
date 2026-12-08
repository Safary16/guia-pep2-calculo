import asyncio, json
from playwright.async_api import async_playwright

URL = "https://safary16.github.io/guia-pep2-calculo/"
IDS = ["slot-prologo","slot-protocolo","mision-6","mision-7","slot-minijefe","slot-jefe",
       "slot-taller","slot-flashcards","slot-ficha","slot-vuelo","slot-aduanero","slot-torre","slot-lab",
       "mision-1","slot-audios","slot-prueba"]

DIAG = """(id) => {
  const el = document.getElementById(id);
  if (!el) return {id, missing:true};
  const chain = [];
  let n = el;
  while (n && n !== document.documentElement) {
    const s = getComputedStyle(n);
    chain.push({tag:n.tagName, id:n.id||null, cls:(n.className&&n.className.toString?n.className.toString().slice(0,44):''), display:s.display});
    n = n.parentElement;
  }
  const hidden = chain.filter(c => c.display === 'none');
  const r = el.getBoundingClientRect();
  return {id, activa: el.classList.contains('activa'), rect:[Math.round(r.width),Math.round(r.height)], hiddenAncestors: hidden, parent: chain[1]||null, self: chain[0]};
}"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width":390,"height":844})
        await pg.goto(URL, wait_until="networkidle", timeout=90000)
        await pg.wait_for_timeout(2500)
        for sid in IDS:
            await pg.evaluate(f"G.Modo.ver('{sid}')")
            await pg.wait_for_timeout(700)
            out = await pg.evaluate(DIAG, sid)
            print(json.dumps(out, ensure_ascii=False), flush=True)
        await b.close()

asyncio.run(main())
