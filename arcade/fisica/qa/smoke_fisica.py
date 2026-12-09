#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""SMOKE KaTeX en vivo — 'Misión Apolo' (shell_head_fisica.html).
Verifica: render KaTeX real (.katex + .katex-mathml), 0 consoleErrors,
nav completo, simulador de alunizaje vivo, capturas móvil + desktop."""
import pathlib, sys, json
from playwright.sync_api import sync_playwright

BASE = pathlib.Path(__file__).resolve().parent.parent   # .../arcade/fisica
SHELL = (BASE / 'shell_head_fisica.html').as_uri()
QA = BASE / 'qa'

errores_consola = []

with sync_playwright() as p:
    browser = p.chromium.launch()

    # ---------- DESKTOP ----------
    ctx = browser.new_context(viewport={'width': 1280, 'height': 900})
    pg = ctx.new_page()
    pg.on('console', lambda m: errores_consola.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errores_consola.append('pageerror: ' + str(e)))
    pg.goto(SHELL)
    pg.wait_for_load_state('networkidle')
    pg.wait_for_timeout(1200)

    n_katex = pg.locator('.katex').count()
    n_mathml = pg.locator('.katex-mathml').count()
    n_misiones = pg.locator('section.mision h3').count()
    n_contenedores_mision = pg.locator('section.mision').count()
    campana_txt = pg.locator('#slot-protocolo').inner_text()[:400]
    campana_fecha_ok = ('17-dic' in campana_txt) or ('17-dic' in pg.locator('main').inner_text()[:2000])
    n_ejercicios = pg.locator('.carta[id^="ej-"]').count()
    n_briefings = pg.locator('#slot-jefe .carta, #ldn-carta').count()
    adu_btns = pg.locator('#slot-jefe [data-c]').count()
    has_katex_js = pg.evaluate("typeof window.katex !== 'undefined'")
    has_autorender = pg.evaluate("typeof window.renderMathInElement === 'function'")
    fuente_cargada = pg.evaluate("""() => {
        try { return document.fonts.check('1em KaTeX_Main'); } catch(e){ return 'err:'+e; } }""")
    # mini-test del motor: G.ok normaliza física
    ok_norm = pg.evaluate("G.ok('38.4 m/s','38,4 m/s') && G.ok('9.8','9,80')")
    # latexpatch presente y con 30 claves
    n_latex = pg.evaluate("Object.keys(window.PACK_FISICA_LATEX||{}).length")
    # fórmulas formales renderizadas (5 misiones)
    n_formales = pg.evaluate("document.querySelectorAll('.slot-formal .katex').length")
    # simulador: leer readouts y dar un paso
    readouts_before = pg.locator('#lab-read .readout strong').all_text_contents()
    pg.click('#lab-paso')
    pg.wait_for_timeout(300)
    readouts_after = pg.locator('#lab-read .readout strong').all_text_contents()
    lab_vivo = readouts_before != readouts_after
    # flashcards: voltear la primera y verificar dorso KaTeX
    n_katex_antes_flip = pg.locator('#fc-area .katex').count()
    try:
        pg.click('#fc-area .btn >> nth=0', timeout=3000)
        pg.wait_for_timeout(400)
    except Exception:
        pass
    n_katex_dorso = pg.locator('#fc-area .katex').count()
    flip_ok = n_katex_dorso > n_katex_antes_flip
    pg.screenshot(path=str(QA / 'apolo_desktop.png'), full_page=False)
    ctx.close()

    # ---------- MÓVIL (390px) ----------
    ctx2 = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True)
    pg2 = ctx2.new_page()
    pg2.on('console', lambda m: errores_consola.append('movil: ' + m.text) if m.type == 'error' else None)
    pg2.on('pageerror', lambda e: errores_consola.append('movil pageerror: ' + str(e)))
    pg2.goto(SHELL)
    pg2.wait_for_load_state('networkidle')
    pg2.wait_for_timeout(1000)
    pg2.screenshot(path=str(QA / 'apolo_mobile.png'), full_page=False)
    n_katex_movil = pg2.locator('.katex').count()
    ctx2.close()
    browser.close()

reporte = {
    'katex_js': has_katex_js, 'auto_render': has_autorender,
    'fuente_KaTeX_Main': fuente_cargada,
    'katex_renders_desktop': n_katex, 'katex_mathml': n_mathml,
    'katex_renders_movil': n_katex_movil,
    'formales_mision': n_formales, 'latexpatch_claves': n_latex,
    'misiones_contenedores': n_contenedores_mision, 'misiones_pobladas': n_misiones,
    'campana_fecha_17dic': bool(campana_fecha_ok), 'ejercicios': n_ejercicios,
    'leyes_botones_aduanero': adu_btns,
    'G_ok_normaliza': bool(ok_norm),
    'lab_alunizaje_vivo': bool(lab_vivo),
    'flashcard_dorso_katex': bool(flip_ok),
    'console_errors': errores_consola,
}
print(json.dumps(reporte, ensure_ascii=False, indent=1))
fallos = []
if not has_katex_js: fallos.append('katex.min.js no cargó')
if not has_autorender: fallos.append('auto-render no cargó')
if n_katex < 10: fallos.append(f'katex renders insuficientes: {n_katex}')
if n_mathml < 10: fallos.append(f'sin .katex-mathml (output htmlAndMathml falló): {n_mathml}')
if fuente_cargada is not True: fallos.append(f'fuente KaTeX_Main no cargó: {fuente_cargada}')
if n_formales != 5: fallos.append(f'fórmulas formales KaTeX: {n_formales} (esperado 5)')
if n_latex != 34: fallos.append(f'latexpatch claves: {n_latex} (esperado 34)')
if n_contenedores_mision != 7: fallos.append(f'contenedores mision: {n_contenedores_mision} (esperado 7)')
if n_misiones != 5: fallos.append(f'misiones pobladas por pack actual: {n_misiones} (esperado 5 hasta que lleguen energia/colisiones)')
if not campana_fecha_ok: fallos.append('campaña sin referencia a la fecha 17-dic')
if adu_btns != 5: fallos.append(f'botones de ley: {adu_btns} (esperado 5)')
if not ok_norm: fallos.append('G.ok normalización falló')
if not lab_vivo: fallos.append('simulador de alunizaje no reacciona al paso')
if not flip_ok: fallos.append('dorso de flashcard sin KaTeX tras voltear')
if errores_consola: fallos.append(f'{len(errores_consola)} consoleErrors')
if fallos:
    print('\nFALLOS:'); [print(' -', f) for f in fallos]; sys.exit(1)
print('\nSMOKE OK — KaTeX en vivo, 0 consoleErrors, capturas en qa/')
