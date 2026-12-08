#!/usr/bin/env python3
"""Flujo completo de 2 misiones: elegir herramienta, verificar con FALLO,
pista1/2/3, diagnóstico (ruta), solución. Chequea '[object' en cada paso."""
import sys, json, os
from playwright.sync_api import sync_playwright

BASE = "file:///home/shonores/Proyectos/guia-pep2-calculo/arcade/index.html"
OUT = os.path.dirname(os.path.abspath(__file__))
VW, VH = 390, 844

def check_obj(pg):
    return pg.evaluate("""() => {
      const txt = document.body.innerText || '';
      if (!txt.includes('[object')) return {mala:false};
      const culp = [];
      document.querySelectorAll('*').forEach(n => {
        if (n.children.length===0 && n.textContent && n.textContent.includes('[object'))
          culp.push(n.tagName+'.'+(n.className||'')+' :: '+n.textContent.trim().slice(0,100));
      });
      return {mala:true, culpables:culp.slice(0,5)};
    }""")

def flujo_ejercicio(pg, mision, errores):
    """Toma el PRIMER ejercicio de la misión, recorre todo el flujo."""
    pg.evaluate(f"G.Modo.ver('{mision}')")
    pg.wait_for_timeout(500)
    id_ej = pg.evaluate(f"""() => {{
      const sec = document.getElementById('{mision}');
      const carta = sec.querySelector('.slot-ejercicios .carta');
      return carta ? carta.id.replace('ej-','') : null;
    }}""")
    if not id_ej:
        return {"mision": mision, "error": "sin ejercicio encontrado"}
    log = {"mision": mision, "ejercicio": id_ej, "pasos": []}
    def paso(nombre, fn):
        r = fn()
        c = check_obj(pg)
        errores_antes = len(errores)
        log["pasos"].append({"paso": nombre, "obj": c, "consola_nueva": errores[errores_antes:]})
        return r

    # datos del ejercicio para elegir bien/mal a propósito
    js_datos = ("() => { const e=G.problema[%r]; const P=(window.PACK_PISTAS||{})[%r]||{}; "
                "return {enunciado:e.enunciado, resp:e.resp, err:e.err, elige:P.elige||e.err_map||'', npistas:((P.pistas||[]).length)}; }") % (id_ej, id_ej)
    datos = pg.evaluate(js_datos)
    log["datos"] = datos

    herr_ok = datos.get("elige") or "directa"
    paso("elegir herramienta (la correcta a propósito)", lambda: pg.evaluate("G.elegirHerr(%r,%r)" % (id_ej, herr_ok)))
    paso("elegir herramienta (INCORRECTA a propósito)", lambda: pg.evaluate("G.elegirHerr(%r,'extremos')" % id_ej))
    # fallo: respuesta mala
    paso("verificar con FALLO", lambda: (pg.fill("#in-" + id_ej, "999mal"), pg.evaluate("G.verificar(%r)" % id_ej)))
    veredicto = pg.evaluate("() => document.getElementById('out-' + %r).innerText.slice(0,200)" % id_ej)
    log["veredicto_fallo"] = veredicto
    # diagnóstico: clic en primera ruta
    err_base = datos.get("err") or "E-ALG"
    paso("diagnóstico (ruta)", lambda: pg.evaluate("G.diag(%r,'E-ALG',%r)" % (id_ej, err_base)))
    # pistas 1..3
    for n in (1, 2, 3):
        paso("pista %d" % n, lambda n=n: pg.evaluate("G.pistaMas(%r,%d)" % (id_ej, n)))
    # solución
    paso("solución maestra (pasos)", lambda: pg.evaluate("G.pasos(%r)" % id_ej))
    # ahora verificar con la respuesta correcta
    resp = str(datos.get("resp"))
    paso("verificar con respuesta CORRECTA", lambda: (pg.fill("#in-" + id_ej, resp), pg.evaluate("G.verificar(%r)" % id_ej)))
    log["veredicto_ok"] = pg.evaluate("() => document.getElementById('out-' + %r).innerText.slice(0,120)" % id_ej)
    # texto de la carta completo para revisar rarezas
    log["carta_texto"] = pg.evaluate("() => document.getElementById('ej-' + %r).innerText.slice(0, 1500)" % id_ej)
    pg.screenshot(path=f"{OUT}/flujo_{mision}_{id_ej}.png")
    log["shot"] = f"flujo_{mision}_{id_ej}.png"
    return log

def main():
    res = {"flujos": []}
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={"width": VW, "height": VH}, device_scale_factor=2)
        pg = ctx.new_page()
        errores = []
        pg.on("console", lambda m: errores.append(f"[{m.type}] {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: errores.append(f"[pageerror] {e}"))
        pg.goto(BASE, wait_until="load")
        pg.wait_for_timeout(1200)
        res["flujos"].append(flujo_ejercicio(pg, "mision-1", errores))
        res["flujos"].append(flujo_ejercicio(pg, "mision-3", errores))
        res["errores_totales"] = errores
        b.close()
    with open(f"{OUT}/resultados_flujos.json", "w") as f:
        json.dump(res, f, ensure_ascii=False, indent=1)
    for fl in res["flujos"]:
        print(f"== {fl['mision']} / {fl.get('ejercicio')} :: {fl['datos']['enunciado'][:60]}")
        for p_ in fl["pasos"]:
            flag = "❌[object]" if p_["obj"].get("mala") else "ok"
            ce = f" consola+{len(p_['consola_nueva'])}" if p_["consola_nueva"] else ""
            print(f"   - {p_['paso']}: {flag}{ce}")
    print("errores consola totales:", res["errores_totales"][:10])

if __name__ == "__main__":
    main()
