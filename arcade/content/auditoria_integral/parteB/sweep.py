#!/usr/bin/env python3
"""Sweep de pantallas del arcade 'El Puerto de las Integrales'.
Uso: sweep.py <tag> <vw> <vh> <id1,id2,...> <informe.md>
Por cada pantalla: G.Modo.ver(id), captura, chequea [object, consola, alto>=80.
Append de resultados al informe (una sección por pantalla) + JSON por tanda.
"""
import sys, json, os, re, datetime
from playwright.sync_api import sync_playwright

BASE = "file:///home/shonores/Proyectos/guia-pep2-calculo/arcade/index.html"
OUT = os.path.dirname(os.path.abspath(__file__))

def main():
    tag, vw, vh, ids_csv, informe = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5]
    ids = [i.strip() for i in ids_csv.split(",") if i.strip()]
    resultados = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={"width": vw, "height": vh},
                            user_agent=("Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36"
                                        if vw <= 420 else
                                        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"),
                            device_scale_factor=2 if vw <= 420 else 1)
        pg = ctx.new_page()
        errores = []
        pg.on("console", lambda m: errores.append(f"[{m.type}] {m.text}") if m.type in ("error",) else None)
        pg.on("pageerror", lambda e: errores.append(f"[pageerror] {e}"))
        pg.goto(BASE, wait_until="load")
        pg.wait_for_timeout(1200)  # boot modo-puerto (300ms) + renders
        for pid in ids:
            errores.clear()
            pg.evaluate(f"G.Modo.ver('{pid}')")
            pg.wait_for_timeout(700)
            info = pg.evaluate("""(id) => {
              const el = document.getElementById(id);
              const activo = document.querySelector('.pantalla.activa') || el;
              const alto = activo ? activo.scrollHeight : 0;
              const txt = document.body.innerText || '';
              const mala = txt.includes('[object');
              let culpables = [];
              if (mala) {
                document.querySelectorAll('*').forEach(n => {
                  if (n.children.length === 0 && n.textContent && n.textContent.includes('[object')) {
                    culpables.push(n.tagName + '.' + (n.className||'') + ' :: ' + n.textContent.trim().slice(0,120));
                  }
                });
              }
              return { id, alto, mala, culpables: culpables.slice(0,5), nCulpables: culpables.length,
                       titulo: (el && el.querySelector('h2,h3')) ? el.querySelector('h2,h3').textContent.trim().slice(0,80) : '' };
            }""", pid)
            shot = f"{OUT}/parteB_{tag}_{pid}.png"
            pg.screenshot(path=shot, full_page=False)
            info["shot"] = os.path.basename(shot)
            info["errores_consola"] = list(errores)
            resultados.append(info)
            print(f"[{tag}] {pid}: alto={info['alto']} [object={info['mala']} ({info['nCulpables']}) consola_err={len(info['errores_consola'])} :: {info['titulo']}", flush=True)
        b.close()
    with open(f"{OUT}/resultados_{tag}_{ids[0]}_{ids[-1]}.json", "w") as f:
        json.dump(resultados, f, ensure_ascii=False, indent=1)
    with open(informe, "a") as f:
        f.write(f"\n### Tanda {tag} · pantallas: {', '.join(ids)} ({vw}x{vh})\n\n")
        f.write("| Pantalla | Alto(px) | [object Object] | Errores consola | Captura |\n|---|---|---|---|---|\n")
        for r in resultados:
            obj = "❌ SÍ" if r["mala"] else "✅ no"
            if r["mala"]:
                obj += " — nodos: " + " | ".join(r["culpables"])
            err = "✅ 0" if not r["errores_consola"] else "❌ " + " ; ".join(r["errores_consola"][:3])
            alto = "✅" if r["alto"] >= 80 else f"❌ {r['alto']}"
            f.write(f"| `{r['id']}` ({r['titulo']}) | {alto} | {obj} | {err} | `{r['shot']}` |\n")
        f.write("\n")
    print("OK informe actualizado:", informe)

if __name__ == "__main__":
    main()
