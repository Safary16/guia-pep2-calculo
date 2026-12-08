#!/usr/bin/env python3
"""Verificación de la Prueba Blanca: nombre/curso/fecha, 8 ítems con rayas,
pauta con soluciones, cero [object, consola limpia. Móvil + desktop."""
import json, os, re
from playwright.sync_api import sync_playwright

BASE = "file:///home/shonores/Proyectos/guia-pep2-calculo/arcade/index.html"
OUT = os.path.dirname(os.path.abspath(__file__))

def check(pg):
    errores = []
    def on_err(m):
        if m.type == "error": errores.append(f"[{m.type}] {m.text}")
    return errores, on_err

def run(pg, tag, vw, vh):
    errores = []
    pg.on("console", lambda m: errores.append(f"[{m.type}] {m.text}") if m.type == "error" else None)
    pg.on("pageerror", lambda e: errores.append(f"[pageerror] {e}"))
    pg.goto(BASE, wait_until="load")
    pg.wait_for_timeout(1400)
    pg.evaluate("G.Modo.ver('slot-prueba')")
    pg.wait_for_timeout(600)
    r = pg.evaluate("""() => {
      const el = document.getElementById('slot-prueba');
      const txt = el.innerText || '';
      const items = [...el.querySelectorAll('.pb-item')].map(p => p.innerText.replace(/\\s+/g,' ').trim());
      const rayas = [...el.querySelectorAll('.pb-espacio')].length;
      const pautas = [...el.querySelectorAll('#pb-pauta .detalles')].map(d => ({
        resumen: d.querySelector('summary').innerText.replace(/\\s+/g,' ').trim(),
        abierto: d.open, cuerpo: d.innerText.length
      }));
      const cab = el.querySelector('#pb-hoja p').innerText.replace(/\\s+/g,' ');
      const reloj = document.getElementById('pb-reloj') ? document.getElementById('pb-reloj').textContent : '';
      // abrir todas las pautas para ver soluciones
      document.querySelectorAll('#pb-pauta .detalles').forEach(d => d.open = true);
      const pautaTxt = document.getElementById('pb-pauta').innerText;
      const respCount = (pautaTxt.match(/Respuesta:/g) || []).length;
      const obj = txt.includes('[object');
      return { cabecera: cab, reloj, n_items: items.length, rayas, items: items.map(i=>i.slice(0,90)),
               n_pautas: pautas.length, respCount, obj, alto: el.scrollHeight,
               pauta_ejemplo: pautaTxt.slice(0, 400) };
    }""")
    r["errores_consola"] = errores
    r["tag"] = tag
    pg.screenshot(path=f"{OUT}/parteB_{tag}_slot-prueba_full.png")
    # scroll a la pauta
    pg.evaluate("document.getElementById('pb-pauta').scrollIntoView()")
    pg.wait_for_timeout(300)
    pg.screenshot(path=f"{OUT}/parteB_{tag}_slot-prueba_pauta.png")
    print(f"[{tag} {vw}x{vh}] items={r['n_items']} rayas={r['rayas']} pautas={r['n_pautas']} respuestas={r['respCount']} [object={r['obj']} consola_err={len(errores)} alto={r['alto']}")
    print(f"  cabecera: {r['cabecera']}")
    print(f"  reloj: {r['reloj']}")
    for it in r["items"]: print("   ítem:", it)
    print("  pauta ejemplo:", r["pauta_ejemplo"][:250].replace("\n"," | "))
    return r

res = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for tag, vw, vh, mob in [("mob", 390, 844, True), ("dsk", 1440, 900, False)]:
        ctx = b.new_context(viewport={"width": vw, "height": vh}, device_scale_factor=2 if mob else 1,
                            user_agent="Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36" if mob else "Mozilla/5.0 (X11; Linux x86_64) Chrome/120 Safari/537.36")
        pg = ctx.new_page()
        res.append(run(pg, tag, vw, vh))
        ctx.close()
    b.close()
json.dump(res, open(f"{OUT}/resultados_prueba_blanca.json", "w"), ensure_ascii=False, indent=1)
print("OK")
