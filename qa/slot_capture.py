"""Cazador de slots vacíos — recorrido EN VIVO 390x844, captura + DOM probe por pantalla."""
import asyncio, json, os, sys
from playwright.async_api import async_playwright

URL = "https://safary16.github.io/guia-pep2-calculo/"
OUT = "/home/shonores/Proyectos/guia-pep2-calculo/qa"
os.makedirs(OUT, exist_ok=True)

# pantalla -> nombre de archivo
SCREENS = [
    ("mapa",          "01_mapa"),
    ("slot-prueba",   "02_prueba_blanca"),
    ("slot-prologo",  "03_prologo"),
    ("slot-protocolo","04_campana"),
    ("mision-1",      "05_mision1"),
    ("mision-2",      "06_mision2"),
    ("mision-3",      "07_mision3"),
    ("mision-4",      "08_mision4"),
    ("mision-5",      "09_mision5"),
    ("mision-6",      "10_mision6"),
    ("mision-7",      "11_mision7"),
    ("slot-lab",      "12_lab"),
    ("slot-aduanero", "13_aduanero"),
    ("slot-minijefe", "14_minijefe"),
    ("slot-jefe",     "15_jefe"),
    ("slot-torre",    "16_torre"),
    ("slot-taller",   "17_taller"),
    ("slot-audios",   "18_audios"),
    ("slot-flashcards","19_flashcards"),
    ("slot-ficha",    "20_ficha"),
    ("slot-vuelo",    "21_vuelo"),
]

PROBE = """(id) => {
  const res = {id, exists: !!document.getElementById(id)};
  if (!res.exists) return res;
  const el = document.getElementById(id);
  res.activa = el.classList.contains('activa');
  const cs = getComputedStyle(el);
  res.display = cs.display;
  res.rect = el.getBoundingClientRect().toJSON();
  const txt = (el.textContent||'').replace(/\\s+/g,' ').trim();
  res.textLen = txt.length;
  res.htmlLen = el.innerHTML.length;
  // anomalias de texto
  res.anomalias = [];
  for (const bad of ['undefined','NaN','[object Object]','null','Infinity']) {
    const re = new RegExp('\\\\b'+bad.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&')+'\\\\b');
    if (re.test(txt)) res.anomalias.push(bad);
  }
  // contenedores visibles vacios (caja con borde/fondo pero sin contenido)
  res.vacios = [];
  const walker = el.querySelectorAll('*');
  walker.forEach(c => {
    const s = getComputedStyle(c);
    if (s.display==='none' || s.visibility==='hidden') return;
    const r = c.getBoundingClientRect();
    if (r.width < 40 || r.height < 24) return;
    const inner = (c.textContent||'').trim();
    const hasMedia = c.querySelector('img,canvas,svg,audio,video,input,textarea,select,button,picture');
    const hasBg = s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent';
    const hasBorder = parseFloat(s.borderTopWidth)>0 || parseFloat(s.borderLeftWidth)>0;
    if (!inner && !hasMedia && (hasBg || hasBorder)) {
      // ignorar ancestros ya reportados (quedarse con el mas profundo)
      res.vacios.push({tag:c.tagName, id:c.id||null, cls:(c.className&&c.className.toString().slice(0,50))||null,
        w:Math.round(r.width), h:Math.round(r.height), bg:hasBg, border:hasBorder,
        txt: (c.parentElement? (c.parentElement.textContent||'').trim().slice(0,60):'')});
    }
  });
  // slots vacios del CSS original
  res.slotsEmpty = [...el.querySelectorAll('.slot:empty, [class*=slot]:empty')].map(s=>s.id||s.className.toString().slice(0,40));
  // imgs rotas
  res.imgsRotas = [...el.querySelectorAll('img')].filter(i=>i.complete && i.naturalWidth===0).map(i=>i.src.slice(0,100));
  // canvas sin pintar (0x0 o sin contexto 2d dibujado — solo senamos el tamano)
  res.canvas = [...el.querySelectorAll('canvas')].map(c=>({w:c.width,h:c.height}));
  return res;
}"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width":390,"height":844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg = await ctx.new_page()
        errs = []
        pg.on("console", lambda m: errs.append(("console", m.type, m.text[:200])) if m.type in ("error","warning") else None)
        pg.on("pageerror", lambda e: errs.append(("pageerror","",str(e)[:300])))
        await pg.goto(URL, wait_until="networkidle", timeout=90000)
        await pg.wait_for_timeout(3000)

        results = {}
        for sid, name in SCREENS:
            # navegar
            if sid == "slot-prueba":
                # click real del boton del mapa
                await pg.evaluate("G.Modo.ver('mapa')")
                await pg.wait_for_timeout(400)
                try:
                    btn = pg.locator("#mapa .leyenda button", has_text="Prueba Blanca")
                    if await btn.count() > 0:
                        await btn.first.click()
                    else:
                        await pg.evaluate("G.Modo.ver('slot-prueba')")
                except Exception as e:
                    await pg.evaluate("G.Modo.ver('slot-prueba')")
            else:
                await pg.evaluate(f"G.Modo.ver('{sid}')")
            await pg.wait_for_timeout(1200)
            # verificar que quedo activa (ver() cae a mapa si no existe)
            activa = await pg.evaluate("document.querySelector('.pantalla.activa') ? document.querySelector('.pantalla.activa').id : null")
            probe = await pg.evaluate(PROBE, sid)
            probe["activa_real"] = activa
            shot = f"{OUT}/slot_{name}.png"
            try:
                await pg.screenshot(path=shot, full_page=(sid != "mapa"))
                probe["shot"] = shot
            except Exception as e:
                probe["shot_err"] = str(e)[:120]
            results[sid] = probe
            print(json.dumps(probe, ensure_ascii=False)[:1500], flush=True)

        print("=== JS ERRORS/WARNINGS ===")
        for e in errs[:40]:
            print(e, flush=True)
        with open(f"{OUT}/slot_probe_results.json","w") as f:
            json.dump({"results":results,"errs":errs}, f, ensure_ascii=False, indent=1)
        await b.close()

asyncio.run(main())
